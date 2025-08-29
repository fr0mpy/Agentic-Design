import axios from 'axios';
import { UXEvent } from '../types';
import { logger } from '../utils/logger';

/**
 * Configuration interface for FullStory service
 * Contains authentication and organization details
 */
export interface FullStoryConfig {
  /** FullStory API key for authentication */
  apiKey: string;
  /** Organization ID in FullStory */
  orgId: string;
}

/**
 * Request structure for creating FullStory segment exports
 * Defines what data to export and in what format
 */
export interface SegmentExportRequest {
  /** ID of the FullStory segment to export */
  segmentId: string;
  /** Type of export - events or individual users */
  type: 'TYPE_EVENT' | 'TYPE_INDIVIDUAL';
  /** Output format for the exported data */
  format: 'FORMAT_NDJSON' | 'FORMAT_CSV' | 'FORMAT_JSON';
  /** Time range for the data export */
  timeRange: {
    start: string;
    end: string;
  };
  /** Optional specific fields to include in export */
  fields?: string[];
  /** Optional scope configuration for event details */
  eventDetails?: {
    scope: 'SCOPE_EVENTS' | 'SCOPE_INDIVIDUALS' | 'SCOPE_SESSIONS' | 'SCOPE_PAGES';
  };
}

/**
 * Response from FullStory when creating an export
 * Contains operation ID for tracking export progress
 */
export interface ExportResponse {
  /** Unique identifier for tracking the export operation */
  operationId: string;
}

/**
 * Status information for a FullStory export operation
 * Used for polling export completion
 */
export interface OperationStatus {
  /** Operation identifier */
  id: string;
  /** Current state of the export operation */
  state: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  /** URL to download results when completed */
  resultUrl?: string;
  /** Error message if operation failed */
  error?: string;
}

/**
 * FullStory Service
 * 
 * Provides access to FullStory's behavioral analytics data through their Export API.
 * This service handles the complete workflow of requesting, monitoring, and downloading
 * user behavior data for UX analysis.
 * 
 * Key Features:
 * - Segment-based data export (pre-configured user segments)
 * - Asynchronous export with polling for completion
 * - Automatic CSV parsing to structured UXEvent objects
 * - Support for various data scopes (events, sessions, pages)
 * - Rage click detection and behavioral pattern analysis
 * 
 * Workflow:
 * 1. Create export request for a specific segment and time range
 * 2. Poll operation status until export completes
 * 3. Download and parse CSV data into structured format
 * 4. Convert to UXEvent objects for pipeline processing
 * 
 * Usage:
 * - Fetch user interaction data for rage click analysis
 * - Export session recordings for detailed behavior study
 * - Gather funnel drop-off data for conversion optimization
 */
export class FullStoryService {
  private config: FullStoryConfig;
  private baseUrl = 'https://api.fullstory.com/v1';

  /**
   * Initialize FullStory service with authentication configuration
   * @param config - FullStory API configuration including API key and org ID
   */
  constructor(config: FullStoryConfig) {
    this.config = config;
  }

  /**
   * Create a new segment export request
   * 
   * Initiates an asynchronous export of event data for a specific FullStory segment.
   * The export will include user interaction events like clicks, form submissions,
   * and page navigation within the specified time range.
   * 
   * @param segmentId - FullStory segment ID (pre-configured in FullStory dashboard)
   * @param timeRange - Start and end timestamps for data export (ISO format)
   * @returns Promise resolving to export response with operation ID for tracking
   */
  async createSegmentExport(segmentId: string, timeRange: { start: string; end: string }): Promise<ExportResponse> {
    // Configure export request for event-level data in CSV format
    const request: SegmentExportRequest = {
      segmentId,
      type: 'TYPE_EVENT',        // Export individual events (not user summaries)
      format: 'FORMAT_CSV',      // CSV format for easy parsing
      timeRange,
      // Essential fields for UX behavior analysis
      fields: [
        'SessionId',         // Unique session identifier
        'EventStart',        // Timestamp of event
        'EventType',         // Type of interaction (click, rage_click, etc.)
        'PageUrl',          // URL where event occurred
        'Selector',         // CSS selector of target element
        'TargetText',       // Text content of clicked element
        'CustomEventName'   // Custom event names for special tracking
      ],
      eventDetails: {
        scope: 'SCOPE_EVENTS'    // Focus on event-level data
      }
    };

    const url = `${this.baseUrl}/segments/${segmentId}/exports`;
    const headers = this.getAuthHeaders();

    try {
      logger.info(`Creating FullStory segment export: ${segmentId}`);
      const response = await axios.post(url, request, { headers });
      return response.data;
    } catch (error) {
      this.handleApiError(error, 'Failed to create segment export');
      throw error;
    }
  }

  async getOperationStatus(operationId: string): Promise<OperationStatus> {
    const url = `${this.baseUrl}/operations/${operationId}`;
    const headers = this.getAuthHeaders();

    try {
      const response = await axios.get(url, { headers });
      return response.data;
    } catch (error) {
      this.handleApiError(error, 'Failed to get operation status');
      throw error;
    }
  }

  async downloadExportData(resultUrl: string): Promise<UXEvent[]> {
    try {
      logger.info('Downloading FullStory export data...');
      const response = await axios.get(resultUrl);
      
      // Parse CSV data
      const csvData = response.data;
      const events = this.parseCSVToEvents(csvData);
      
      logger.info(`✅ Parsed ${events.length} events from FullStory export`);
      return events;
    } catch (error) {
      logger.error(`Failed to download export data: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw error;
    }
  }

  /**
   * Poll for export completion and download results
   * 
   * Continuously checks the status of an export operation until it completes,
   * then downloads and parses the resulting data. Includes timeout protection
   * to prevent infinite polling.
   * 
   * @param operationId - Operation ID returned from createSegmentExport
   * @param maxWaitTime - Maximum time to wait in milliseconds (default: 15 minutes)
   * @returns Promise resolving to array of parsed UXEvent objects
   */
  async pollExportCompletion(operationId: string, maxWaitTime = 900000): Promise<UXEvent[]> {
    const startTime = Date.now();
    const pollInterval = 30000; // 30 seconds

    logger.info(`⏳ Polling for export completion (max wait: ${maxWaitTime / 1000}s)`);

    while (Date.now() - startTime < maxWaitTime) {
      const status = await this.getOperationStatus(operationId);
      
      logger.info(`Export status: ${status.state}`);

      if (status.state === 'COMPLETED' && status.resultUrl) {
        return await this.downloadExportData(status.resultUrl);
      }
      
      if (status.state === 'FAILED') {
        throw new Error(`Export failed: ${status.error || 'Unknown error'}`);
      }

      if (status.state === 'PENDING' || status.state === 'RUNNING') {
        logger.info(`⏱️  Export still ${status.state.toLowerCase()}, checking again in ${pollInterval / 1000}s...`);
        await new Promise(resolve => setTimeout(resolve, pollInterval));
        continue;
      }
    }

    throw new Error(`Export did not complete within ${maxWaitTime / 1000} seconds`);
  }

  private parseCSVToEvents(csvData: string): UXEvent[] {
    const lines = csvData.split('\n');
    const headers = lines[0]?.split(',') || [];
    const events: UXEvent[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const values = line.split(',');
      const event = this.parseCSVRowToEvent(headers, values);
      if (event) events.push(event);
    }

    return events;
  }

  private parseCSVRowToEvent(headers: string[], values: string[]): UXEvent | null {
    try {
      const row: Record<string, string> = {};
      headers.forEach((header, index) => {
        row[header] = values[index]?.replace(/"/g, '') || '';
      });

      // Detect rage clicks
      const isRage = row['EventType']?.toLowerCase().includes('rage') || 
                    row['CustomEventName']?.toLowerCase().includes('rage') || 
                    false;

      return {
        sessionId: row['SessionId'] || '',
        timestamp: row['EventStart'] || '',
        element: row['TargetText'] || row['Selector'] || 'Unknown element',
        pageUrl: row['PageUrl'] || '',
        clickCount: 1, // CSV doesn't typically have click count
        rage: isRage
      };
    } catch (error) {
      logger.warn(`Failed to parse CSV row: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return null;
    }
  }

  private getAuthHeaders() {
    return {
      'Authorization': `Basic ${Buffer.from(this.config.apiKey + ':').toString('base64')}`,
      'Content-Type': 'application/json'
    };
  }

  private handleApiError(error: any, context: string): void {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const statusText = error.response?.statusText;
      const errorData = error.response?.data;
      
      let errorMessage = `${context} (${status}): ${statusText}`;
      
      if (errorData) {
        if (typeof errorData === 'string') {
          errorMessage += ` - ${errorData}`;
        } else if (errorData.message) {
          errorMessage += ` - ${errorData.message}`;
        } else if (errorData.error) {
          errorMessage += ` - ${errorData.error}`;
        }
      }
      
      logger.error(errorMessage);
    } else {
      logger.error(`${context}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}