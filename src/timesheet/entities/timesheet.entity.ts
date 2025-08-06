import { TimesheetStatus } from "../enums/timesheet-status.enum";
import { Task } from "../../task/entities/task.entity";

export class Timesheet {
  id: number;
  userId: number;
  weekStartDate: Date;
  weekEndDate: Date;
  totalHours: number;
  status: TimesheetStatus;
  createdAt: Date;
  updatedAt?: Date | null;
  tasks?: Task[];

  constructor(partial?: Partial<Timesheet>) {
    Object.assign(this, partial);
    this.createdAt = partial?.createdAt ?? new Date();
    this.status = partial?.status ?? TimesheetStatus.DRAFT;
    this.totalHours = partial?.totalHours ?? 0;
  }
}
