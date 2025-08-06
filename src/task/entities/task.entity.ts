import { Timesheet } from "../../timesheet/entities/timesheet.entity";

export class Task {
  id: number;
  timesheetId: number;
  prjHeadName: string;
  prjLineName: string;
  description?: string;
  hoursWorked: number;
  mon: number;
  tue: number;
  wed: number;
  thur: number;
  fri: number;
  sat: number;
  sun: number;
  createdAt: Date;
  updatedAt?: Date | null;
  timesheet?: Timesheet;

  constructor(partial?: Partial<Task>) {
    Object.assign(this, partial);
    this.createdAt = partial?.createdAt ?? new Date();
  }
}
