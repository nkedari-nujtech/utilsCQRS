import { IRequest, IRequestHandler } from "utils/mediatr-js/mediatr-js";
import { inject, injectable } from "tsyringe";
import { TimesheetDto } from "../dtos/timesheet.dto";
import { ITimesheetRepository } from "src/data/repositories/timesheet.repository";

export class GetTimesheetByUserAndWeek
  implements IRequest<TimesheetDto | null>
{
  userId: number;
  weekStartDate: Date;

  constructor(request: Partial<GetTimesheetByUserAndWeek> = {}) {
    Object.assign(this, request);
  }
}

@injectable()
export class GetTimesheetByUserAndWeekHandler
  implements IRequestHandler<GetTimesheetByUserAndWeek, TimesheetDto | null>
{
  constructor(
    @inject("ITimesheetRepository")
    private timesheetRepository: ITimesheetRepository
  ) {}

  async handle(query: GetTimesheetByUserAndWeek): Promise<TimesheetDto | null> {
    const timesheet = await this.timesheetRepository.getTimesheetByUserAndWeek(
      query.userId,
      query.weekStartDate
    );

    return timesheet ? new TimesheetDto(timesheet) : null;
  }
}
