import {
  ITimesheetRepository,
  TimesheetRepository,
} from "src/data/repositories/timesheet.repository";
import { container } from "tsyringe";

export const registerRepositories = async (): Promise<void> => {
  container.register<ITimesheetRepository>(
    "ITimesheetRepository",
    TimesheetRepository
  );
};
