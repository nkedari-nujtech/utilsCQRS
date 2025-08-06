export class GetTimesheetByWeekRequestDto {
  userId: number;
  weekStartDate: Date;

  constructor(request: Partial<GetTimesheetByWeekRequestDto>) {
    Object.assign(this, request);
  }
}
