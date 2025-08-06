import dotenv from "dotenv";
import path from "path";
import { z } from "zod";

// Load environment-specific .env file
const nodeEnv = process.env.NODE_ENV || "development";
dotenv.config({ path: path.join(process.cwd(), `.env.${nodeEnv}`) });

// Zod schema for environment variables
const envSchema = z.object({
  NODE_ENV: z.enum(["production", "development", "test"]),
  SERVICE_NAME: z.string().optional(),
  PORT: z.coerce.number().default(3000),

  MYSQL_HOST: z.string().default("localhost"),
  MYSQL_PORT: z.coerce.number().default(3306),
  MYSQL_USERNAME: z.string().default("root"),
  MYSQL_PASSWORD: z.string().default("root"),
  MYSQL_DATABASE: z.string().default("default_database"),
  MYSQL_LOGGING: z
    .string()
    .transform((val) => val === "true")
    .default(false),

  JWT_SECRET: z.string(),
  JWT_ACCESS_EXPIRATION_MINUTES: z.coerce.number().default(30),
  JWT_REFRESH_EXPIRATION_DAYS: z.coerce.number().default(30),

  RABBITMQ_HOST: z.string().default("localhost"),
  RABBITMQ_PORT: z.coerce.number().default(5672),
  RABBITMQ_USERNAME: z.string().default("guest"),
  RABBITMQ_PASSWORD: z.string().default("guest"),
  RABBITMQ_EXCHANGE: z.string().optional(),

  RETRY_COUNT: z.coerce.number().default(3),
  RETRY_FACTOR: z.coerce.number().default(2),
  RETRY_MIN_TIMEOUT: z.coerce.number().default(1000),
  RETRY_MAX_TIMEOUT: z.coerce.number().default(60000),

  MONITORING_JAEGER_ENDPOINT: z
    .string()
    .default("http://localhost:14268/api/traces"),
  MONITORING_ZIPKIN_ENDPOINT: z
    .string()
    .default("http://zipkin-server:9411/api/v2/spans"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:", parsedEnv.error.format());
  throw new Error("Config validation error");
}

const env = parsedEnv.data;

export default {
  env: env.NODE_ENV,
  serviceName: env.SERVICE_NAME,
  port: env.PORT,
  mysql: {
    host: env.MYSQL_HOST,
    port: env.MYSQL_PORT,
    username: env.MYSQL_USERNAME,
    password: env.MYSQL_PASSWORD,
    database: env.MYSQL_DATABASE,
    logging: env.MYSQL_LOGGING,
  },
  jwt: {
    secret: env.JWT_SECRET,
    accessExpirationMinutes: env.JWT_ACCESS_EXPIRATION_MINUTES,
    refreshExpirationDays: env.JWT_REFRESH_EXPIRATION_DAYS,
  },
  rabbitmq: {
    host: env.RABBITMQ_HOST,
    port: env.RABBITMQ_PORT,
    username: env.RABBITMQ_USERNAME,
    password: env.RABBITMQ_PASSWORD,
    exchange: env.RABBITMQ_EXCHANGE,
  },
  retry: {
    count: env.RETRY_COUNT,
    factor: env.RETRY_FACTOR,
    minTimeout: env.RETRY_MIN_TIMEOUT,
    maxTimeout: env.RETRY_MAX_TIMEOUT,
  },
  monitoring: {
    jaegerEndpoint: env.MONITORING_JAEGER_ENDPOINT,
    zipkinEndpoint: env.MONITORING_ZIPKIN_ENDPOINT,
  },
};
