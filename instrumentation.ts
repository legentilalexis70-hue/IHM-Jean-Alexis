// Server-side PostHog log export (OpenTelemetry OTLP). Only the lines emitted
// through the dedicated logger below are sent to PostHog; the app's existing
// console/logging output is untouched.
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') {
    return;
  }

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

  if (!token || !host) {
    if (process.env.NODE_ENV !== 'production') {
      const missing = !token
        ? 'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN'
        : 'NEXT_PUBLIC_POSTHOG_HOST';
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return;
  }

  try {
    const { BatchLogRecordProcessor, LoggerProvider } = await import(
      '@opentelemetry/sdk-logs'
    );
    const { OTLPLogExporter } = await import(
      '@opentelemetry/exporter-logs-otlp-http'
    );
    const { SeverityNumber } = await import('@opentelemetry/api-logs');
    const { resourceFromAttributes } = await import('@opentelemetry/resources');

    const loggerProvider = new LoggerProvider({
      resource: resourceFromAttributes({ 'service.name': 'projet-ihm' }),
      processors: [
        new BatchLogRecordProcessor(
          new OTLPLogExporter({
            url: `${host.replace(/\/$/, '')}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }),
        ),
      ],
    });

    // Dedicated logger taken from our own provider (not the global logs API).
    const logger = loggerProvider.getLogger('projet-ihm-server');

    logger.emit({
      body: 'Next.js server started',
      severityNumber: SeverityNumber.INFO,
      severityText: 'INFO',
      attributes: {
        runtime: 'nodejs',
        environment: process.env.NODE_ENV ?? 'unknown',
      },
    });

    // Flush only at shutdown; never block startup on delivery.
    let shuttingDown = false;
    const shutdown = () => {
      if (shuttingDown) return;
      shuttingDown = true;
      try {
        logger.emit({
          body: 'Next.js server shutting down',
          severityNumber: SeverityNumber.INFO,
          severityText: 'INFO',
          attributes: { runtime: 'nodejs' },
        });
      } catch {
        // ignore
      }
      loggerProvider.shutdown().catch(() => {});
    };
    process.once('SIGTERM', shutdown);
    process.once('SIGINT', shutdown);
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('PostHog log export could not be initialised', error);
    }
  }
}
