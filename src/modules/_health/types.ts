export interface HealthCheckResult {
  status: 'ok' | 'error';
  startedAt: string;
  uptime: number;
  memory: {
    rss: number;
    heapUsed: number;
    heapTotal: number;
  };
}
