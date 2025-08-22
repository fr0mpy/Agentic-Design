import chalk from 'chalk';
import ora, { Ora } from 'ora';

export class Logger {
  private spinner: Ora | null = null;
  private presentationMode: boolean = true;

  constructor(presentationMode: boolean = true) {
    this.presentationMode = presentationMode;
  }

  header() {
    if (!this.presentationMode) return;
    
    console.log(chalk.cyan.bold('🚀 Agentic Design Pipeline'));
    console.log(chalk.cyan('-'.repeat(26)));
  }

  stageStart(stage: string, description?: string) {
    if (!this.presentationMode) return;
    
    console.log(chalk.cyan.bold(`\n[ ${stage} ]`));
    if (description) {
      console.log(chalk.gray(`→ ${description}`));
    }
    this.spinner = ora('In progress...').start();
  }

  stageSuccess(message: string, durationSeconds: number) {
    if (!this.presentationMode) {
      console.log(`✓ ${message}`);
      return;
    }
    
    if (this.spinner) {
      this.spinner.succeed(chalk.green(`${message} (${durationSeconds.toFixed(2)}s)`));
      this.spinner = null;
    }
  }

  stageWarn(message: string, durationSeconds: number) {
    if (!this.presentationMode) {
      console.log(`⚠️ ${message}`);
      return;
    }
    
    if (this.spinner) {
      this.spinner.warn(chalk.yellow(`${message} (${durationSeconds.toFixed(2)}s)`));
      this.spinner = null;
    }
  }

  stageError(message: string, durationSeconds: number) {
    if (!this.presentationMode) {
      console.log(`✗ ${message}`);
      return;
    }
    
    if (this.spinner) {
      this.spinner.fail(chalk.red(`${message} (${durationSeconds.toFixed(2)}s)`));
      this.spinner = null;
    }
  }

  subLog(message: string) {
    if (!this.presentationMode) return;
    
    console.log(chalk.gray(`   → ${message}`));
  }

  complete(totalDurationSeconds: number, outputUrl?: string) {
    if (!this.presentationMode) {
      console.log('Pipeline completed');
      if (outputUrl) console.log(`Output: ${outputUrl}`);
      return;
    }
    
    console.log(chalk.cyan('-'.repeat(38)));
    console.log(chalk.green.bold(`✨ Pipeline Complete in ${totalDurationSeconds.toFixed(2)}s`));
    if (outputUrl) {
      console.log(chalk.blue(`📂 Output ready: ${outputUrl}`));
    }
  }

  error(message: string) {
    console.error(chalk.red.bold(`❌ ${message}`));
  }

  info(message: string) {
    console.log(chalk.blue(`ℹ️  ${message}`));
  }

  warn(message: string) {
    console.log(chalk.yellow(`⚠️  ${message}`));
  }

  // Simple stage success without spinner (for individual stage testing)
  simpleSuccess(message: string, duration: number) {
    console.log(chalk.green(`✔ ${message} (${duration.toFixed(2)}s)`));
  }

  // Simple stage error without spinner (for individual stage testing) 
  simpleError(message: string) {
    console.log(chalk.red(`✖ ${message}`));
  }
}

// Create default logger instance
export const logger = new Logger();