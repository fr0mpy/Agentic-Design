import axios from 'axios';
import { logger } from '../utils/logger';
import { BallysAIModel } from '../types';

interface AIGatewayConfig {
  apiKey: string;
  baseUrl: string;
  model: BallysAIModel;
}

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class AIGatewayService {
  private config: AIGatewayConfig;

  constructor(config: AIGatewayConfig) {
    this.config = config;
  }

  async chatCompletion(messages: ChatMessage[], options?: {
    temperature?: number;
    maxTokens?: number;
    timeout?: number;
  }): Promise<ChatCompletionResponse> {
    const { temperature = 0.3, maxTokens = 2000, timeout = 30000 } = options || {};
    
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

    if (response.status !== 200) {
      throw new Error(`AI Gateway returned ${response.status}: ${response.statusText}`);
    }

    return response.data;
  }

  async generateCompletion(systemPrompt: string, userPrompt: string, options?: {
    temperature?: number;
    maxTokens?: number;
    timeout?: number;
  }): Promise<string> {
    const response = await this.chatCompletion([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ], options);

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content in AI response');
    }

    return content;
  }
}