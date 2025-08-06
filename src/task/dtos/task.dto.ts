export class TaskDto {
  id: number;
  timesheetId: number;
  prjHeadName: string;
  prjLineName: string;
  description?: string;
  hoursWorked: number;

  createdAt: Date;
  updatedAt?: Date;

  constructor(request: Partial<TaskDto> = {}) {
    Object.assign(this, request);
  }
}
