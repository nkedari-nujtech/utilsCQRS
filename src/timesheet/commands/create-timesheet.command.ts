import { IRequest, IRequestHandler } from "utils/mediatr-js/mediatr-js";
import { inject, injectable } from "tsyringe";
import z from "zod";
import { TimesheetDto } from "../dtos/timesheet.dto";
import { CreateTaskRequestDto } from "src/task/dtos/create-task-request.dto";
import {
  ITimesheetRepository,
  TimesheetRepository,
} from "src/data/repositories/timesheet.repository";
import { Timesheet } from "../entities/timesheet.entity";
import ConflictException from "utils/types/exception/conflict.exception";

export class CreateTimesheet implements IRequest<TimesheetDto> {
  userId: number;
  weekStartDate: Date;
  tasks: CreateTaskRequestDto[];

  constructor(request: Partial<CreateTimesheet> = {}) {
    Object.assign(this, request);
  }
}

const createTimesheetValidations = z.object({
  userId: z.number().int().positive(),
  weekStartDate: z.coerce.date(),
  tasks: z
    .array(
      z.object({
        prjHeadName: z.string().min(1),
        prjLineName: z.string().min(1),
        description: z.string().optional(),
        hoursWorked: z.coerce.date(),
        taskDate: z.coerce.date(),
      })
    )
    .min(1),
});

@injectable()
export class CreateTimesheetHandler
  implements IRequestHandler<CreateTimesheet, TimesheetDto>
{
  constructor(
    @inject("ITimesheetRepository")
    private timesheetRepository: ITimesheetRepository
  ) {}

  async handle(command: CreateTimesheet): Promise<TimesheetDto> {
    await createTimesheetValidations.parseAsync(command);

    // Check if timesheet already exists for this user and week
    const existingTimesheet =
      await this.timesheetRepository.getTimesheetByUserAndWeek(
        command.userId,
        command.weekStartDate
      );

    if (existingTimesheet) {
      throw new ConflictException("Timesheet already exists for this week");
    }

    const weekEndDate = new Date(command.weekStartDate);
    weekEndDate.setDate(weekEndDate.getDate() + 6);

    const timesheet = new Timesheet({
      userId: command.userId,
      weekStartDate: command.weekStartDate,
      weekEndDate,
      totalHours: 0,
    });

    const result = await this.timesheetRepository.createTimesheet(
      timesheet,
      command.tasks
    );

    return new TimesheetDto(result);
  }
}
