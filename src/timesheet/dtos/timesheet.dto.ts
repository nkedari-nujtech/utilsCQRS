import { TimesheetStatus } from "../enums/timesheet-status.enum";
import { TaskDto } from "../../task/dtos/task.dto";

export class TimesheetDto {
  id: number;
  userId: number;
  weekStartDate: Date;
  weekEndDate: Date;
  totalHours: number;
  status: TimesheetStatus;
  createdAt: Date;
  updatedAt?: Date;
  tasks?: TaskDto[];

  constructor(request: Partial<TimesheetDto> = {}) {
    Object.assign(this, request);
  }
}
