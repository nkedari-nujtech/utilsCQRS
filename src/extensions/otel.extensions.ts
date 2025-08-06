import { container } from "tsyringe";
import { Express } from "express";
import { PrometheusMetrics } from "utils/monitoring/prometheus.metrics";
import { OpenTelemetryTracer } from "utils/open-telemetry/open-telemetry";
import config from "src/app/config/config";

export const initialOpenTelemetry = async (
  app?: Express
): Promise<OpenTelemetryTracer> => {
  // tracing
  const openTelemetryTracer = container.resolve(OpenTelemetryTracer);
  await openTelemetryTracer.createTracer((builder) => {
    builder.serviceName(config?.serviceName);
  });

  // monitoring
  if (app) {
    PrometheusMetrics.registerMetricsEndpoint(app);
  }

  return openTelemetryTracer;
};
