import { TimesheetStatus } from "../enums/timesheet-status.enum";
import { UpdateTaskRequestDto } from "../../task/dtos/update-task-request.dto";

export class UpdateTimesheetRequestDto {
  id: number;
  tasks?: {
    id: number;
    prjHeadName?: string;
    prjLineName?: string;
    hoursWorked?: number;
    mon?: number;
    fri?: number;
    tue?: number;
    wed?: number;
    thur?: number;
    sat?: number;
    sun?: number;
  }[];

  status?: TimesheetStatus;

  constructor(request: Partial<UpdateTimesheetRequestDto> = {}) {
    Object.assign(this, request);
  }
}
