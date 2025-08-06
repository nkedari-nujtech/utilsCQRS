import { ILogger, Logger } from "utils/logging/logger";
import { container } from "tsyringe";

export const initialLogger = async (): Promise<Logger> => {
  const logger = container.resolve(Logger);

  container.registerSingleton<ILogger>("ILogger", Logger);

  return logger;
};
