import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Route,
  Security,
  SuccessResponse,
  Query,
} from "tsoa";
import { mediatrJs } from "utils/mediatr-js/mediatr-js";
import { TimesheetDto } from "../dtos/timesheet.dto";
import { CreateTimesheetRequestDto } from "../dtos/create-timesheet-request.dto";
import { CreateTimesheet } from "../commands/create-timesheet.command";
import { GetTimesheetByUserAndWeek } from "../queries/get-timesheet-by-user-and-week.query";
import Statuscode from "http-status-codes";

@Route("/api/v1/timesheet")
export class TimesheetController extends Controller {
  @Post("create")
  @Security("jwt")
  @SuccessResponse("201", "CREATED")
  public async createTimesheet(
    @Body() request: CreateTimesheetRequestDto
  ): Promise<TimesheetDto> {
    const result = await mediatrJs.send<TimesheetDto>(
      new CreateTimesheet({
        userId: request.userId,
        weekStartDate: request.weekStartDate,
        tasks: request.tasks,
      })
    );

    this.setStatus(Statuscode.CREATED);
    return result;
  }

  @Get("by-week")
  @Security("jwt")
  @SuccessResponse("200", "OK")
  public async getTimesheetByWeek(
    @Query() userId: number,
    @Query() weekStartDate: string
  ): Promise<TimesheetDto | null> {
    const result = await mediatrJs.send<TimesheetDto | null>(
      new GetTimesheetByUserAndWeek({
        userId,
        weekStartDate: new Date(weekStartDate),
      })
    );
    return result;
  }
}
