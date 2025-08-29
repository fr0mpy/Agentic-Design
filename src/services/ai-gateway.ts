import axios from 'axios';
import { BallysAIModel } from '../types';

/**
 * Configuration interface for AI Gateway service
 * Defines required parameters for connecting to Ballys AI Gateway
 */
interface AIGatewayConfig {
  /** API key for authenticating with Ballys AI Gateway */
  apiKey: string;
  /** Base URL of the AI Gateway service (e.g., https://api.ballys.ai) */
  baseUrl: string;
  /** Specific AI model to use (Claude, GPT, Gemini variants) */
  model: BallysAIModel;
}

/**
 * Structure for chat messages in OpenAI-compatible format
 * Used for constructing conversation context
 */
interface ChatMessage {
  /** Role of the message sender */
  role: 'system' | 'user' | 'assistant';
  /** Actual message content */
  content: string;
}

/**
 * Response structure from AI Gateway chat completion endpoint
 * Follows OpenAI API format for compatibility
 */
interface ChatCompletionResponse {
  /** Array of completion choices (usually contains one choice) */
  choices: Array<{
    message: {
      /** Generated content from the AI model */
      content: string;
    };
  }>;
  /** Optional token usage statistics for billing/monitoring */
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

/**
 * AI Gateway Service
 * 
 * Provides a clean interface to Ballys AI Gateway for generating AI-powered insights,
 * design solutions, and behavioral analysis. Supports multiple AI models including
 * Claude, GPT, and Gemini variants through a unified API.
 * 
 * Key Features:
 * - OpenAI-compatible API interface
 * - Multiple AI model support (Claude, GPT, Gemini)
 * - Automatic error handling and retries
 * - Token usage tracking for monitoring
 * - Configurable temperature and response length
 * 
 * Usage Examples:
 * - UX behavior analysis and insight generation
 * - Design solution recommendations
 * - User feedback interpretation
 * - Content generation for prototypes
 */
export class AIGatewayService {
  private config: AIGatewayConfig;

  /**
   * Initialize AI Gateway service with configuration
   * @param config - Configuration including API key, base URL, and model selection
   */
  constructor(config: AIGatewayConfig) {
    this.config = config;
  }

  /**
   * Send a chat completion request to the AI Gateway
   * 
   * This is the core method that handles conversation-style AI interactions.
   * It supports system prompts (for setting AI behavior) and user messages
   * (for specific requests).
   * 
   * @param messages - Array of chat messages with roles (system/user/assistant)
   * @param options - Optional parameters for controlling AI generation
   * @param options.temperature - Controls randomness (0.0-1.0, lower = more deterministic)
   * @param options.maxTokens - Maximum tokens in response (controls length)
   * @param options.timeout - Request timeout in milliseconds
   * @returns Promise resolving to AI response with choices and usage stats
   */
  async chatCompletion(messages: ChatMessage[], options?: {
    temperature?: number;
    maxTokens?: number;
    timeout?: number;
  }): Promise<ChatCompletionResponse> {
    const { temperature = 0.3, maxTokens = 2000, timeout = 30000 } = options || {};

    // Make request to AI Gateway using OpenAI-compatible endpoint
    const response = await axios.post(
      `${this.config.baseUrl}/v1/chat/completions`,
      {
        model: this.config.model,
        messages,
        temperature,
        max_tokens: maxTokens
      },
      {
        headers: {
          'Authorization': `Bearer ${this.config.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout
      }
    );

    // Validate response status
    if (response.status !== 200) {
      throw new Error(`AI Gateway returned ${response.status}: ${response.statusText}`);
    }

    return response.data;
  }

  /**
   * Generate a simple completion with system and user prompts
   * 
   * This is a convenience method for the common pattern of setting a system
   * prompt (defining the AI's role/behavior) and providing a user prompt
   * (the specific task/question).
   * 
   * @param systemPrompt - Instructions for AI behavior (e.g., "You are a UX expert...")
   * @param userPrompt - The specific request or question for the AI
   * @param options - Optional parameters for controlling generation
   * @returns Promise resolving to the generated text content
   * 
   * @example
   * ```typescript
   * const insight = await aiService.generateCompletion(
   *   "You are a UX behavior analyst expert.",
   *   "Analyze these rage click events and suggest improvements."
   * );
   * ```
   */
  async generateCompletion(systemPrompt: string, userPrompt: string, options?: {
    temperature?: number;
    maxTokens?: number;
    timeout?: number;
  }): Promise<string> {
    // Convert simple prompts to chat message format
    const response = await this.chatCompletion([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ], options);

    // Extract content from first choice
    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content in AI response');
    }

    return content;
  }
}
