import { container } from "tsyringe";
import {
  CreateTimesheet,
  CreateTimesheetHandler,
} from "src/timesheet/commands/create-timesheet.command";
import { mediatrJs } from "utils/mediatr-js/mediatr-js";

export const registerMediatrHandlers = () => {
  mediatrJs.registerRequestHandler(
    new CreateTimesheet(),
    container.resolve(CreateTimesheetHandler)
  );
};
