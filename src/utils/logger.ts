/**
 * Logger Utility for Agentic Design Pipeline
 * 
 * Provides structured, visual logging for the pipeline execution with two modes:
 * 
 * 1. Presentation Mode (default):
 *    - Rich visual output with colors, spinners, and formatted stages
 *    - Perfect for development and demonstration
 *    - Shows animated spinners during stage execution
 *    - Includes timing information and visual hierarchy
 * 
 * 2. Quiet Mode:
 *    - Simple text output without animations
 *    - Better for CI/CD environments and logging
 *    - Faster execution without spinner overhead
 * 
 * Usage Patterns:
 * 
 * Stage-based logging:
 * ```typescript
 * logger.stageStart('STAGE 01: Data Ingestion', 'Fetching from FullStory...');
 * // ... do work ...
 * logger.stageSuccess('Processed 150 events', 2.5);
 * ```
 * 
 * Individual stage testing:
 * ```typescript
 * logger.simpleSuccess('Analysis completed', 1.2);
 * logger.simpleError('Failed to connect to API');
 * ```
 * 
 * General messaging:
 * ```typescript
 * logger.info('Starting pipeline validation...');
 * logger.warn('Missing optional configuration');
 * logger.error('Pipeline execution failed');
 * ```
 */

import chalk from 'chalk';
import ora, { Ora } from 'ora';

/**
 * Logger class providing rich visual feedback for pipeline execution
 */
export class Logger {
  private spinner: Ora | null = null;
  private presentationMode: boolean = true;

  /**
   * Initialize logger with specified mode
   * @param presentationMode - true for rich visual output, false for simple text
   */
  constructor(presentationMode: boolean = true) {
    this.presentationMode = presentationMode;
  }

  /**
   * Display pipeline header with branding
   */
  header() {
    if (!this.presentationMode) return;
    
    console.log(chalk.cyan.bold(`
╭─────────────────────────────────────────────────────────────────╮
│                   🚀 AGENTIC DESIGN PIPELINE                   │
│                  AI → UX Insights → Figma Magic                │
╰─────────────────────────────────────────────────────────────────╯`));
  }

  /**
   * Wrap text to fit within specified width
   */
  private wrapText(text: string, maxWidth: number): string[] {
    if (!text || text.length <= maxWidth) {
      return text ? [text] : [];
    }
    
    const words = text.split(' ');
    const lines: string[] = [];
    let currentLine = '';
    
    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      
      if (testLine.length <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          // Word itself is longer than maxWidth, truncate it
          lines.push(word.substring(0, maxWidth - 3) + '...');
          currentLine = '';
        }
      }
    }
    
    if (currentLine) {
      lines.push(currentLine);
    }
    
    return lines;
  }

  /**
   * Get stage theme colors and icons based on stage type
   */
  private getStageTheme(stage: string): { color: any, icon: string, category: string, accent: any } {
    if (stage.includes('UXR Insight Agent')) {
      return { color: chalk.blue, icon: '🔍', category: 'DATA COLLECTION', accent: chalk.blueBright };
    }
    if (stage.includes('UXR Insight Analysis')) {
      return { color: chalk.magenta, icon: '🧠', category: 'ANALYSIS', accent: chalk.magentaBright };
    }
    if (stage.includes('Design Agent')) {
      return { color: chalk.green, icon: '🎨', category: 'DESIGN', accent: chalk.greenBright };
    }
    if (stage.includes('Output Design Agent')) {
      return { color: chalk.green, icon: '🛠️', category: 'PROTOTYPING', accent: chalk.greenBright };
    }
    if (stage.includes('UXR Survey Agent')) {
      return { color: chalk.yellow, icon: '👥', category: 'VALIDATION', accent: chalk.yellowBright };
    }
    if (stage.includes('UXR Decision Agent')) {
      return { color: chalk.red, icon: '🎯', category: 'DECISION', accent: chalk.redBright };
    }
    // Default theme
    return { color: chalk.cyan, icon: '⚡', category: 'PROCESSING', accent: chalk.cyanBright };
  }

  /**
   * Start a new stage with beautiful color-coded ASCII art
   * @param stage - Stage name (e.g., "STAGE 01: Data Ingestion")
   * @param description - Optional description of what the stage is doing
   */
  stageStart(stage: string, description?: string) {
    if (!this.presentationMode) return;
    
    const theme = this.getStageTheme(stage);
    
    // Calculate available space for text (container width - padding - borders)
    // Container is 79 chars wide: │ + space + 69 chars of content + space + │
    const availableWidth = 69;
    const wrappedDescription = this.wrapText(description || '', availableWidth);
    const stageTitle = stage.length > 40 ? stage.substring(0, 37) + '...' : stage;
    
    let box = `
╭─────────────────────────────────────────────────────────────────────────────╮
│  ${theme.icon} ${theme.category.padEnd(12)} │ ${stageTitle.padEnd(40)} │`;

    if (wrappedDescription.length > 0) {
      wrappedDescription.forEach(line => {
        // Ensure each line is exactly the right length for the container
        const paddedLine = line.padEnd(availableWidth).substring(0, availableWidth);
        box += `\n│     ${theme.accent(paddedLine)} │`;
      });
    }

    box += `
╰─────────────────────────────────────────────────────────────────────────────╯`;
    
    console.log(theme.color.bold(box));
    
    this.spinner = ora({ 
      text: theme.accent('Processing...'), 
      color: theme.color === chalk.blue ? 'blue' : 
             theme.color === chalk.magenta ? 'magenta' :
             theme.color === chalk.green ? 'green' :
             theme.color === chalk.yellow ? 'yellow' :
             theme.color === chalk.red ? 'red' : 'cyan'
    }).start();
  }

  /**
   * Mark stage as successful with timing
   * @param message - Success message
   * @param durationSeconds - How long the stage took
   */
  stageSuccess(message: string, durationSeconds: number) {
    if (!this.presentationMode) {
      console.log(`✓ ${message}`);
      return;
    }
    
    if (this.spinner) {
      this.spinner.succeed(chalk.green.bold(`✨ ${message} (${durationSeconds.toFixed(2)}s)`));
      this.spinner = null;
    }
    
    // Add completion visual separator
    console.log(chalk.gray('   ' + '─'.repeat(75)));
  }

  /**
   * Mark stage as completed with warning
   * @param message - Warning message
   * @param durationSeconds - How long the stage took
   */
  stageWarn(message: string, durationSeconds: number) {
    if (!this.presentationMode) {
      console.log(`⚠️ ${message}`);
      return;
    }
    
    if (this.spinner) {
      this.spinner.warn(chalk.yellow.bold(`⚠️  ${message} (${durationSeconds.toFixed(2)}s)`));
      this.spinner = null;
    }
    
    // Add warning visual separator
    console.log(chalk.gray('   ' + '─'.repeat(75)));
  }

  /**
   * Mark stage as failed with timing
   * @param message - Error message
   * @param durationSeconds - How long the stage took before failing
   */
  stageError(message: string, durationSeconds: number) {
    if (!this.presentationMode) {
      console.log(`✗ ${message}`);
      return;
    }
    
    if (this.spinner) {
      this.spinner.fail(chalk.red.bold(`💥 ${message} (${durationSeconds.toFixed(2)}s)`));
      this.spinner = null;
    }
    
    // Add error visual separator with emphasis
    console.log(chalk.red('   ' + '═'.repeat(75)));
  }

  /**
   * Log additional information during stage execution
   * @param message - Sub-message to display
   */
  subLog(message: string) {
    if (!this.presentationMode) return;
    
    console.log(chalk.gray(`   → ${message}`));
  }

  /**
   * Display pipeline completion summary
   * @param totalDurationSeconds - Total pipeline execution time
   * @param outputUrl - Optional URL to generated output (e.g., Figma prototype)
   */
  complete(totalDurationSeconds: number, outputUrl?: string) {
    if (!this.presentationMode) {
      console.log('Pipeline completed');
      if (outputUrl) console.log(`Output: ${outputUrl}`);
      return;
    }
    
    // Build completion screen with precise character counting
    const contentWidth = 75; // Available content width (container - 4 for borders/padding)
    
    // Center-align the title
    const title = "🎉 PIPELINE COMPLETED!";
    const titlePadding = Math.floor((contentWidth - title.length) / 2);
    const centeredTitle = " ".repeat(titlePadding) + title + " ".repeat(contentWidth - title.length - titlePadding);
    
    // Format duration line with proper padding
    const durationText = `✨ Total Duration: ${totalDurationSeconds.toFixed(2)}s`;
    const durationLine = `   ${durationText}`.padEnd(contentWidth);
    
    // Format output line with proper padding and wrapping
    let outputLine = "".padEnd(contentWidth);
    if (outputUrl) {
      const outputPrefix = "   📂 Output: ";
      const availableUrlSpace = contentWidth - outputPrefix.length;
      const truncatedUrl = outputUrl.length > availableUrlSpace 
        ? outputUrl.substring(0, availableUrlSpace - 3) + "..."
        : outputUrl;
      outputLine = (outputPrefix + truncatedUrl).padEnd(contentWidth);
    }
    
    // Format ready line with proper padding
    const readyText = "Ready for deployment and user testing! 🚀";
    const readyPadding = Math.floor((contentWidth - readyText.length) / 2);
    const centeredReady = " ".repeat(readyPadding) + readyText + " ".repeat(contentWidth - readyText.length - readyPadding);
    
    // Empty line with proper padding
    const emptyLine = "".padEnd(contentWidth);
    
    console.log(chalk.cyan.bold(
`╭─────────────────────────────────────────────────────────────────────────────╮
│${centeredTitle}│
│${emptyLine}│
│${durationLine}│
│${outputLine}│
│${emptyLine}│
│${centeredReady}│
╰─────────────────────────────────────────────────────────────────────────────╯`));
  }

  /**
   * Log error message (always displayed regardless of mode)
   * @param message - Error message
   */
  error(message: string) {
    console.error(chalk.red.bold(`❌ ${message}`));
  }

  /**
   * Log informational message
   * @param message - Info message
   */
  info(message: string) {
    console.log(chalk.blue(`ℹ️  ${message}`));
  }

  /**
   * Log warning message
   * @param message - Warning message
   */
  warn(message: string) {
    console.log(chalk.yellow(`⚠️  ${message}`));
  }

  /**
   * Simple success message for individual stage testing (no spinner)
   * @param message - Success message
   * @param duration - Duration in seconds
   */
  simpleSuccess(message: string, duration: number) {
    console.log(chalk.green(`✔ ${message} (${duration.toFixed(2)}s)`));
  }

  /**
   * Simple error message for individual stage testing (no spinner)
   * @param message - Error message
   */
  simpleError(message: string) {
    console.log(chalk.red(`✖ ${message}`));
  }
}

/**
 * Default logger instance configured for presentation mode
 * 
 * Use this for most logging needs. For CI/CD or testing environments,
 * create a new Logger instance with presentationMode: false
 * 
 * @example
 * import { logger } from './utils/logger';
 * logger.info('Pipeline starting...');
 * logger.stageStart('Data Processing', 'Analyzing user events');
 * logger.stageSuccess('Processed 150 events', 2.5);
 */
export const logger = new Logger();