enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

class Logger {
  private static instance: Logger;
  private isDevelopment: boolean;

  private constructor() {
    this.isDevelopment = process.env.NODE_ENV === 'development';
  }

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  private formatMessage(level: LogLevel, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    const metaStr = meta ? `\n${JSON.stringify(meta, null, 2)}` : '';
    return `[${timestamp}] [${level}] ${message}${metaStr}`;
  }

  private log(level: LogLevel, message: string, meta?: any): void {
    const formattedMessage = this.formatMessage(level, message, meta);

    switch (level) {
      case LogLevel.DEBUG:
        if (this.isDevelopment) {
          console.debug(formattedMessage);
        }
        break;
      case LogLevel.INFO:
        console.info(formattedMessage);
        break;
      case LogLevel.WARN:
        console.warn(formattedMessage);
        break;
      case LogLevel.ERROR:
        console.error(formattedMessage);
        break;
    }
  }

  public debug(message: string, meta?: any): void {
    this.log(LogLevel.DEBUG, message, meta);
  }

  public info(message: string, meta?: any): void {
    this.log(LogLevel.INFO, message, meta);
  }

  public warn(message: string, meta?: any): void {
    this.log(LogLevel.WARN, message, meta);
  }

  public error(message: string, error?: Error | any): void {
    const meta = error instanceof Error
      ? {
          message: error.message,
          stack: error.stack,
          ...error,
        }
      : error;
    this.log(LogLevel.ERROR, message, meta);
  }

  // 特定场景的日志方法
  public database(message: string, meta?: any): void {
    this.info(`[DATABASE] ${message}`, meta);
  }

  public api(message: string, meta?: any): void {
    this.info(`[API] ${message}`, meta);
  }

  public queue(message: string, meta?: any): void {
    this.info(`[QUEUE] ${message}`, meta);
  }

  public video(message: string, meta?: any): void {
    this.info(`[VIDEO] ${message}`, meta);
  }
}

export default Logger.getInstance();
