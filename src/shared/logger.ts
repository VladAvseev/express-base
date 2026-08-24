import winston from 'winston';
import 'winston-daily-rotate-file';
import path from 'node:path';
import fs from 'node:fs';

const LOGS_DIR = path.join(process.cwd(), 'logs');

if (!fs.existsSync(LOGS_DIR)) {
	fs.mkdirSync(LOGS_DIR, { recursive: true });
}

const logFormat = winston.format.combine(
	winston.format.timestamp(),
	winston.format.printf(({ timestamp, method, url, status, duration, message }) => {
		const parts = [timestamp, method || '', url || '', status || ''];
		if (message) parts.push(message);
		else if (duration) parts.push(`${duration}ms`);
		return parts.join(' ');
	}),
);

const fileTransport = new winston.transports.DailyRotateFile({
	filename: path.join(LOGS_DIR, 'app-%DATE%.log'),
	datePattern: 'YYYY-MM-DD',
	maxSize: '10m',
	maxFiles: '14d',
	format: logFormat,
});

export const logger = winston.createLogger({
	level: 'info',
	transports: [fileTransport],
});
