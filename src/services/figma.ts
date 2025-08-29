import axios from 'axios';
import { FigmaComponent, DesignVariant, Prototype } from '../types';
import { logger } from '../utils/logger';

/**
 * Configuration interface for Figma service
 * Contains authentication and file access details
 */
export interface FigmaConfig {
  /** Figma personal access token for API authentication */
  accessToken: string;
  /** Figma file key (from the file URL) */
  fileKey: string;
  /** Optional template frame ID for creating new prototypes */
  templateFrameId?: string;
}

/**
 * Represents a node in the Figma file structure
 * Used for navigating and accessing design components
 */
export interface FigmaNode {
  /** Unique identifier for the node */
  id: string;
  /** Human-readable name of the node */
  name: string;
  /** Type of node (COMPONENT, FRAME, TEXT, etc.) */
  type: string;
  /** Component ID if this node is a component instance */
  componentId?: string;
  /** Component set ID for variant components */
  componentSetId?: string;
  /** Optional description of the component */
  description?: string;
}

/**
 * Structure representing a complete Figma file
 * Contains document hierarchy and component definitions
 */
export interface FigmaFile {
  /** Root document node containing all design elements */
  document: {
    id: string;
    name: string;
    children: FigmaNode[];
  };
  /** Component library with all reusable components */
  components: Record<string, {
    key: string;
    name: string;
    description: string;
    componentSetId?: string;
  }>;
}

/**
 * Request structure for creating new frames in Figma
 * Note: Actual frame creation requires Figma Plugin API
 */
export interface CreateFrameRequest {
  /** Name for the new frame */
  name: string;
  /** Background color in hex format */
  backgroundColor?: string;
  /** Frame width in pixels */
  width?: number;
  /** Frame height in pixels */
  height?: number;
  /** Child elements to include in the frame */
  children?: any[];
}

/**
 * Figma Service
 * 
 * Provides access to Figma's design system and prototype creation capabilities
 * through their REST API. This service handles component discovery, design variant
 * generation, and prototype creation for the UX improvement pipeline.
 * 
 * Key Features:
 * - Component library access and search
 * - Design system analysis and mapping
 * - Multi-variant prototype generation
 * - Theme-based design variations (seasonal, trending, visual)
 * - Automatic component type inference
 * - Mock prototype creation with realistic data
 * 
 * Workflow:
 * 1. Access design system components from Figma file
 * 2. Search and filter components by type and purpose
 * 3. Generate design variants based on UX insights
 * 4. Create prototypes with multiple themed variations
 * 5. Generate shareable URLs for user testing
 * 
 * Usage:
 * - Find existing design components for reuse
 * - Create new design variations for A/B testing
 * - Generate prototypes for user validation studies
 * - Build design system inventory for analysis
 * 
 * Note: Full prototype creation requires Figma Plugin API.
 * This service provides mock implementations with realistic structure.
 */
export class FigmaService {
  private config: FigmaConfig;
  private baseUrl = 'https://api.figma.com/v1';

  /**
   * Initialize Figma service with authentication configuration
   * @param config - Figma API configuration including access token and file key
   */
  constructor(config: FigmaConfig) {
    this.config = config;
  }

  async getFile(): Promise<FigmaFile> {
    const url = `${this.baseUrl}/files/${this.config.fileKey}`;
    const headers = this.getAuthHeaders();

    try {
      logger.info(`Fetching Figma file: ${this.config.fileKey}`);
      const response = await axios.get(url, { headers });
      return response.data;
    } catch (error) {
      this.handleApiError(error, 'Failed to fetch Figma file');
      throw error;
    }
  }

  async searchComponents(query: string): Promise<FigmaComponent[]> {
    try {
      const file = await this.getFile();
      const components: FigmaComponent[] = [];

      // Search through file components
      Object.entries(file.components).forEach(([componentId, component]) => {
        const name = component.name.toLowerCase();
        const description = component.description?.toLowerCase() || '';
        
        if (name.includes(query.toLowerCase()) || description.includes(query.toLowerCase())) {
          components.push({
            componentType: this.inferComponentType(component.name),
            componentId,
            key: component.key,
            name: component.name
          });
        }
      });

      logger.info(`Found ${components.length} components matching "${query}"`);
      return components;
    } catch (error) {
      logger.error(`Component search failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      throw error;
    }
  }

  async getComponentsByType(componentType: string): Promise<FigmaComponent[]> {
    const searchTerms = this.getSearchTermsForComponentType(componentType);
    const allComponents: FigmaComponent[] = [];

    for (const term of searchTerms) {
      const components = await this.searchComponents(term);
      allComponents.push(...components);
    }

    // Remove duplicates
    const uniqueComponents = allComponents.filter((component, index, self) => 
      index === self.findIndex(c => c.componentId === component.componentId)
    );

    logger.info(`Found ${uniqueComponents.length} ${componentType} components`);
    return uniqueComponents;
  }

  async createFrame(frameData: CreateFrameRequest): Promise<string> {
    // Note: Figma API doesn't support creating frames directly via REST API
    // This would typically require the Figma Plugin API or manual creation
    // For now, we'll simulate frame creation and return a mock frame ID
    
    logger.info(`🎨 Creating Figma frame: ${frameData.name}`);
    logger.warn('⚠️  Note: Actual frame creation requires Figma Plugin API');
    logger.info('💡 In production, this would integrate with Figma Plugin or use Web API');
    
    // Simulate frame creation delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return mock frame ID - in real implementation, this would be the actual frame ID
    const mockFrameId = `frame_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    logger.info(`✅ Mock frame created with ID: ${mockFrameId}`);
    return mockFrameId;
  }

  async createPrototype(variants: DesignVariant[]): Promise<Prototype> {
    const prototypeName = `UX Prototype - ${new Date().toISOString().split('T')[0]}`;
    
    logger.info(`🛠️  Creating prototype with ${variants.length} variants...`);
    
    // Create frames for each variant
    const variantFrameIds: string[] = [];
    
    for (const variant of variants) {
      const frameData: CreateFrameRequest = {
        name: `${prototypeName} - ${variant.name}`,
        backgroundColor: this.getBackgroundColorForTheme(variant.theme),
        width: 375,
        height: 812
      };
      
      const frameId = await this.createFrame(frameData);
      variantFrameIds.push(frameId);
    }
    
    // Generate prototype URL
    const prototypeUrl = `https://figma.com/proto/${this.config.fileKey}`;
    
    const prototype: Prototype = {
      prototypeId: `proto_${Date.now()}`,
      name: prototypeName,
      description: `Prototype with ${variants.length} design variants based on UX analysis`,
      figmaUrl: prototypeUrl,
      variants: variants.map((variant, index) => ({
        ...variant,
        figmaFrameId: variantFrameIds[index]
      }))
    };
    
    logger.info(`✅ Prototype created: ${prototype.name}`);
    return prototype;
  }

  async generateVariants(baseComponents: FigmaComponent[], theme: 'seasonal' | 'trending' | 'visual' | 'custom'): Promise<DesignVariant[]> {
    logger.info(`🎨 Generating ${theme} design variants...`);
    
    const variants: DesignVariant[] = [];
    const variantConfigs = this.getVariantConfigurations(theme);
    
    for (const config of variantConfigs) {
      const variant: DesignVariant = {
        variantId: `variant_${theme}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        name: config.name,
        description: config.description,
        components: baseComponents,
        theme,
        confidence: config.confidence
      };
      
      variants.push(variant);
    }
    
    logger.info(`✅ Generated ${variants.length} ${theme} variants`);
    return variants;
  }

  private getSearchTermsForComponentType(componentType: string): string[] {
    const searchMap: Record<string, string[]> = {
      'button': ['button', 'btn', 'cta', 'action'],
      'form': ['form', 'input', 'field', 'textbox'],
      'navigation': ['nav', 'menu', 'header', 'navigation'],
      'card': ['card', 'tile', 'panel', 'container'],
      'modal': ['modal', 'dialog', 'popup', 'overlay']
    };
    
    return searchMap[componentType.toLowerCase()] || [componentType];
  }

  private inferComponentType(componentName: string): string {
    const name = componentName.toLowerCase();
    
    if (name.includes('button') || name.includes('btn') || name.includes('cta')) return 'button';
    if (name.includes('form') || name.includes('input') || name.includes('field')) return 'form';
    if (name.includes('nav') || name.includes('menu') || name.includes('header')) return 'navigation';
    if (name.includes('card') || name.includes('tile') || name.includes('panel')) return 'card';
    if (name.includes('modal') || name.includes('dialog') || name.includes('popup')) return 'modal';
    
    return 'component';
  }

  private getBackgroundColorForTheme(theme: string): string {
    const themeColors: Record<string, string> = {
      'seasonal': '#F8F9FA',
      'trending': '#FFF5F5',
      'visual': '#F0F8FF',
      'custom': '#FFFFFF'
    };
    
    return themeColors[theme] || '#FFFFFF';
  }

  private getVariantConfigurations(theme: 'seasonal' | 'trending' | 'visual' | 'custom') {
    const configs = {
      seasonal: [
        {
          name: 'Seasonal Sports Focus',
          description: 'Highlights current sports season with themed navigation',
          confidence: 0.85
        },
        {
          name: 'Holiday Themed',
          description: 'Incorporates seasonal holidays and events',
          confidence: 0.75
        }
      ],
      trending: [
        {
          name: 'Live Events Priority',
          description: 'Emphasizes live matches and real-time odds',
          confidence: 0.90
        },
        {
          name: 'Popular Bets Showcase',
          description: 'Features trending bets and popular markets',
          confidence: 0.80
        }
      ],
      visual: [
        {
          name: 'Enhanced Visual Hierarchy',
          description: 'Improved visual contrast and element spacing',
          confidence: 0.88
        },
        {
          name: 'Interactive Elements',
          description: 'More prominent interactive states and feedback',
          confidence: 0.82
        }
      ],
      custom: [
        {
          name: 'Custom Layout',
          description: 'Tailored design based on specific requirements',
          confidence: 0.70
        }
      ]
    };
    
    return configs[theme];
  }

  private getAuthHeaders() {
    return {
      'X-Figma-Token': this.config.accessToken,
      'Content-Type': 'application/json'
    };
  }

  private handleApiError(error: any, context: string): void {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const statusText = error.response?.statusText;
      const errorData = error.response?.data;
      
      let errorMessage = `${context} (${status}): ${statusText}`;
      
      if (errorData?.message) {
        errorMessage += ` - ${errorData.message}`;
      }
      
      logger.error(errorMessage);
    } else {
      logger.error(`${context}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}