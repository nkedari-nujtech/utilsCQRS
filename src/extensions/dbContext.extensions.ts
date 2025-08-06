import { container } from "tsyringe";
import { DbContext } from "src/data/db.context";

export const initialDbContext = async (): Promise<DbContext> => {
  const dbContext = container.resolve(DbContext);

  container.registerSingleton<DbContext>("DbContext", DbContext);
  return dbContext;
};
