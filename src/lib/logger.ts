
export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

export interface LogEntry {
    level: LogLevel;
    message: string;
    timestamp: string;
    data?: any;
}

class Logger {
    private log(level: LogLevel, message: string, data?: any) {
        const entry: LogEntry = {
            level,
            message,
            timestamp: new Date().toISOString(),
            data,
        };

        // In a real app, you might send this to Sentry, LogRocket, etc.
        if (process.env.NODE_ENV === 'development') {
            const color =
                level === 'error' ? '\x1b[31m' :
                    level === 'warn' ? '\x1b[33m' :
                        level === 'info' ? '\x1b[36m' : '\x1b[32m';
            // eslint-disable-next-line no-console
            console.log(`${color}[${entry.timestamp}] [${level.toUpperCase()}]: ${message}\x1b[0m`, data || '');
        } else {
            // Structured logging for production (e.g. for searching in CloudWatch, Datadog)
            // eslint-disable-next-line no-console
            console.log(JSON.stringify(entry));
        }
    }

    info(message: string, data?: any) {
        this.log('info', message, data);
    }

    warn(message: string, data?: any) {
        this.log('warn', message, data);
    }

    error(message: string, data?: any) {
        this.log('error', message, data);
    }

    debug(message: string, data?: any) {
        this.log('debug', message, data);
    }
}

export const logger = new Logger();
