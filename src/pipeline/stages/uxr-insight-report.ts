import axios from 'axios';
import { PipelineContext, StageFunction, UXEvent } from '../../types';
import { logger } from '../../utils/logger';

interface FullStoryConfig {
  apiKey: string;
  orgId: string;
  segmentId?: string; // Add segment ID for exports
  timeframe?: {
    start: string;
    end: string;
  };
  filters?: {
    pageUrl?: string;
    element?: string;
  };
}

interface FullStorySegmentExportRequest {
  segmentId: string;
  type: 'TYPE_EVENT' | 'TYPE_INDIVIDUAL';
  format: 'FORMAT_NDJSON' | 'FORMAT_CSV' | 'FORMAT_JSON';
  timeRange: {
    start: string;
    end: string;
  };
  fields?: string[];
  eventDetails?: {
    scope: 'SCOPE_EVENTS' | 'SCOPE_INDIVIDUALS' | 'SCOPE_SESSIONS' | 'SCOPE_PAGES';
  };
}

interface FullStoryExportResponse {
  operationId: string;
}

// interface FullStorySegmentEvent {
//   SessionId: string;
//   EventStart: string;
//   EventType: string;
//   PageUrl: string;
//   Selector?: string;
//   TargetText?: string;
//   CustomEventName?: string;
//   properties?: Record<string, any>;
// }

/**
 * UXR Insight Agent Report Stage
 *
 * Observes FullStory session data in real-time, focusing on specific page sections
 * like Sportsbook > Home Page > Featured Matches Section. Uses rage click analysis
 * and scroll depth heatmaps on mobile devices to identify user friction points.
 *
 * Report Output:
 * - Observed FullStory session data patterns
 * - Rage click analysis results
 * - Scroll depth engagement metrics
 * - User abandonment patterns within 6s of landing
 * - Specific recommendations for design improvements
 */
export const runUxrInsightReport: StageFunction = async (context: PipelineContext, config?: any, _options?: any): Promise<PipelineContext> => {
  if (!config?.fullstory?.apiKey || !config?.fullstory?.orgId) {
    throw new Error('FullStory API configuration missing. Please check FULLSTORY_API_KEY and FULLSTORY_ORG_ID in environment.');
  }

  try {
    // Set default timeframe to last 7 days if not provided
    const timeframe = config.timeframe || {
      start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      end: new Date().toISOString()
    };

    let events: UXEvent[] = [];

    // Check if segmentId is provided for export API (and not a placeholder)
    if (config.segmentId && config.segmentId !== 'your_segment_id_optional') {
      logger.info(`Using FullStory Segment Export API with segment: ${config.segmentId}`);
      const segmentRequest = buildSegmentExportRequest(timeframe, config.segmentId, config.filters);
      logger.info(`Creating FullStory segment export for timeframe: ${timeframe.start} to ${timeframe.end}`);

      const exportResponse = await createSegmentExport(config, segmentRequest);
      logger.info(`Export created with operation ID: ${exportResponse.operationId}`);

      // Poll for completion and download data
      events = await pollAndDownloadExport(config, exportResponse.operationId);
    } else {
      // Fallback: Use search API or mock data
      logger.warn('No segmentId provided. FullStory Segment Export requires pre-configured segments.');
      logger.info('💡 To use real FullStory data, configure a segment in your FullStory dashboard and add FULLSTORY_SEGMENT_ID to your .env');
      logger.info('Using mock data for now...');

      // Return mock data
      events = [];
    }

    // Extract page and element information from events
    const { page, element } = extractPageAndElement(events, config.filters);

    logger.info(`✔ Fetched ${events.length} events from FullStory`);
    if (events.length > 0) {
      logger.info(`  → Timeframe: ${timeframe.start} to ${timeframe.end}`);
      logger.info(`  → Page: ${page}`);
      logger.info(`  → Element: ${element}`);
    }

    return {
      ...context,
      rawData: {
        page,
        element,
        events
      },
      meta: {
        ...context.meta,
        history: [...context.meta.history, `Ingested ${events.length} FullStory events`],
        timestamps: {
          ...context.meta.timestamps,
          fullstory_ingest_completed: new Date().toISOString()
        }
      }
    };
  } catch (error) {
    if (error instanceof Error) {
      // Log the detailed error message from the API
      logger.error(`FullStory data ingestion failed: ${error.message}`);

      // Provide helpful context based on error type
      if (error.message.includes('401')) {
        logger.info('💡 Check that your FULLSTORY_API_KEY is correct and has not expired');
      } else if (error.message.includes('403')) {
        logger.info('💡 Check that your FULLSTORY_ORG_ID is correct and your API key has the required permissions');
      } else if (error.message.includes('404')) {
        logger.info('💡 Check that your FULLSTORY_ORG_ID is correct');
      } else if (error.message.includes('400')) {
        logger.info('💡 There may be an issue with the search query or request format');
      }
    } else {
      logger.error('FullStory data ingestion failed: Unknown error');
    }
    throw error;
  }
};

function buildSegmentExportRequest(timeframe: { start: string; end: string }, segmentId: string, _filters?: FullStoryConfig['filters']): FullStorySegmentExportRequest {
  return {
    segmentId,
    type: 'TYPE_EVENT',
    format: 'FORMAT_CSV',
    timeRange: {
      start: timeframe.start,
      end: timeframe.end
    },
    fields: [
      'SessionId',
      'EventStart',
      'EventType',
      'PageUrl',
      'Selector',
      'TargetText',
      'CustomEventName'
    ],
    eventDetails: {
      scope: 'SCOPE_EVENTS'
    }
  };
}

async function createSegmentExport(config: FullStoryConfig, segmentRequest: FullStorySegmentExportRequest): Promise<FullStoryExportResponse> {
  const url = `https://api.fullstory.com/v1/segments/${segmentRequest.segmentId}/exports`;

  const headers = {
    'Authorization': `Basic ${Buffer.from(config.apiKey + ':').toString('base64')}`,
    'Content-Type': 'application/json'
  };

  try {
    logger.info(`Creating segment export at: ${url}`);
    logger.info(`Request: ${JSON.stringify(segmentRequest, null, 2)}`);

    const response = await axios.post(url, segmentRequest, { headers });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const statusText = error.response?.statusText;
      const errorData = error.response?.data;

      let errorMessage = `FullStory Segments API error (${status}): ${statusText}`;

      if (errorData) {
        if (typeof errorData === 'string') {
          errorMessage += ` - ${errorData}`;
        } else if (errorData.message) {
          errorMessage += ` - ${errorData.message}`;
        } else if (errorData.error) {
          errorMessage += ` - ${errorData.error}`;
        } else {
          errorMessage += ` - ${JSON.stringify(errorData)}`;
        }
      }

      logger.info(`Request URL: ${url}`);
      logger.info(`Request body: ${JSON.stringify(segmentRequest)}`);

      throw new Error(errorMessage);
    }

    throw error;
  }
}

async function pollAndDownloadExport(_config: FullStoryConfig, operationId: string): Promise<UXEvent[]> {
  logger.info(`Export initiated with operation ID: ${operationId}`);
  logger.info('📝 Next steps:');
  logger.info('   1. Wait for the export to complete (typically 5-15 minutes)');
  logger.info(`   2. Check status at: https://api.fullstory.com/v1/operations/${operationId}`);
  logger.info('   3. Download the export when ready');
  logger.info('');
  logger.warn('⚠️  For demo purposes, returning mock data. Full implementation requires polling.');

  // Return mock data for now - in a real implementation, you'd poll the operation status
  return [
    {
      sessionId: 'sess_123456',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      element: 'Submit button',
      pageUrl: 'https://example.com/registration',
      clickCount: 3,
      rage: true
    },
    {
      sessionId: 'sess_789012',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      element: 'Form field',
      pageUrl: 'https://example.com/registration',
      clickCount: 1,
      rage: false
    }
  ];
}

// Commented out for now as it's not used in the simplified implementation
// async function downloadExportData(exportUrl: string): Promise<UXEvent[]> {
//   try {
//     logger.info('Downloading export data...');
//     const response = await axios.get(exportUrl);
//
//     // Parse CSV or JSON data depending on format
//     const rawData = response.data;
//
//     if (typeof rawData === 'string') {
//       // Assume CSV format, parse it
//       const lines = rawData.split('\n');
//       const headers = lines[0]?.split(',') || [];
//       const events: UXEvent[] = [];
//
//       for (let i = 1; i < lines.length; i++) {
//         const line = lines[i];
//         if (line.trim()) {
//           const values = line.split(',');
//           const event = parseCSVRowToEvent(headers, values);
//           if (event) events.push(event);
//         }
//       }
//
//       logger.info(`Parsed ${events.length} events from CSV data`);
//       return events;
//     } else if (Array.isArray(rawData)) {
//       // JSON array format
//       return rawData.map(transformFullStoryEvent);
//     }
//
//     throw new Error('Unknown export data format');
//   } catch (error) {
//     logger.error(`Failed to download export data: ${error instanceof Error ? error.message : 'Unknown error'}`);
//     throw error;
//   }
// }

// Utility functions commented out for simplified implementation
// function parseCSVRowToEvent(headers: string[], values: string[]): UXEvent | null {
//   try {
//     const row: Record<string, string> = {};
//     headers.forEach((header, index) => {
//       row[header] = values[index] || '';
//     });
//
//     return {
//       sessionId: row['SessionId'] || '',
//       timestamp: row['EventStart'] || '',
//       element: row['TargetText'] || row['Selector'] || 'Unknown element',
//       pageUrl: row['PageUrl'] || '',
//       clickCount: 1, // CSV doesn't typically have click count
//       rage: row['EventType']?.toLowerCase().includes('rage') || false
//     };
//   } catch (error) {
//     logger.warn(`Failed to parse CSV row: ${error instanceof Error ? error.message : 'Unknown error'}`);
//     return null;
//   }
// }

// function transformFullStoryEvent(fsEvent: FullStorySegmentEvent): UXEvent {
//   // Detect rage clicks by checking event type
//   const isRage = fsEvent.EventType === 'rage' ||
//     fsEvent.CustomEventName?.toLowerCase().includes('rage') || false;

//   return {
//     sessionId: fsEvent.SessionId,
//     timestamp: fsEvent.EventStart,
//     element: fsEvent.TargetText || fsEvent.Selector || 'Unknown element',
//     pageUrl: fsEvent.PageUrl,
//     clickCount: 1, // Segment exports don't typically include click counts
//     rage: isRage
//   };
// }

function extractPageAndElement(events: UXEvent[], filters?: FullStoryConfig['filters']): { page: string; element: string } {
  if (events.length === 0) {
    return {
      page: filters?.pageUrl || 'Unknown page',
      element: filters?.element || 'Unknown element'
    };
  }

  // Find most common page URL
  const pageUrls = events.map(e => e.pageUrl);
  const pageCounts = pageUrls.reduce((acc, url) => {
    acc[url] = (acc[url] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostCommonPage = Object.entries(pageCounts)
    .sort(([,a], [,b]) => b - a)[0]?.[0] || 'Unknown page';

  // Find most problematic element (highest rage click rate or click count)
  const elementStats = events.reduce((acc, event) => {
    if (!acc[event.element]) {
      acc[event.element] = { totalClicks: 0, rageEvents: 0, sessions: new Set() };
    }
    acc[event.element].totalClicks += event.clickCount;
    if (event.rage) acc[event.element].rageEvents++;
    acc[event.element].sessions.add(event.sessionId);
    return acc;
  }, {} as Record<string, { totalClicks: number; rageEvents: number; sessions: Set<string> }>);

  const mostProblematicElement = Object.entries(elementStats)
    .sort(([,a], [,b]) => {
      // Sort by rage events first, then by total clicks
      if (b.rageEvents !== a.rageEvents) return b.rageEvents - a.rageEvents;
      return b.totalClicks - a.totalClicks;
    })[0]?.[0] || 'Unknown element';

  // Extract page name from URL for cleaner display
  const pageName = mostCommonPage
    .replace(/^https?:\/\/[^\/]+/, '')
    .replace(/[\/\?#].*$/, '')
    .replace(/^\//, '') || 'Home';

  return {
    page: pageName.charAt(0).toUpperCase() + pageName.slice(1) || 'Home',
    element: mostProblematicElement
  };
}
