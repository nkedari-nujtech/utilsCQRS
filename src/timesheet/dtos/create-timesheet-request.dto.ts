import { CreateTaskRequestDto } from "../../task/dtos/create-task-request.dto";

export class CreateTimesheetRequestDto {
  userId: number;
  weekStartDate: Date;
  tasks: CreateTaskRequestDto[];

  constructor(request: Partial<CreateTimesheetRequestDto> = {}) {
    Object.assign(this, request);
  }
}
