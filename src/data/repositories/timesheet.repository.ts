import { PrismaClient } from "@prisma/client";
import { Timesheet } from "../../timesheet/entities/timesheet.entity";
import { CreateTaskRequestDto } from "../../task/dtos/create-task-request.dto";
import { TimesheetStatus } from "src/timesheet/enums/timesheet-status.enum";

export interface ITimesheetRepository {
  createTimesheet(
    timesheet: Timesheet,
    tasks: CreateTaskRequestDto[]
  ): Promise<Timesheet>;
  getTimesheetByUserAndWeek(
    userId: number,
    weekStartDate: Date
  ): Promise<Timesheet | null>;
  //   updateTimesheet(timesheet: Timesheet): Promise<Timesheet>;
  //   getTimesheetsByUser(userId: number): Promise<Timesheet[]>;
}

export class TimesheetRepository implements ITimesheetRepository {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async createTimesheet(
    timesheet: Timesheet,
    tasks: CreateTaskRequestDto[]
  ): Promise<Timesheet> {
    const result = await this.prisma.timesheet.create({
      data: {
        userId: timesheet.userId,
        weekStartDate: timesheet.weekStartDate,
        weekEndDate: timesheet.weekEndDate,
        totalHours: timesheet.totalHours,
        status: timesheet.status,
        tasks: {
          create: tasks.map((task) => ({
            prjHeadName: task.prjHeadName,
            prjLineName: task.prjLineName,
            description: task.description,
            hoursWorked: task.hoursWorked,
            taskDate: task.taskDate,
          })),
        },
      },
      include: { tasks: true },
    });

    return new Timesheet({
      ...result,
      totalHours: result.totalHours.toNumber(),
      status: result.status as TimesheetStatus,
      tasks: result.tasks.map((task) => ({
        ...task,
        hoursWorked: task.hoursWorked.toNumber(),
        mon: task.mon.toNumber(),
        tue: task.tue.toNumber(),
        wed: task.wed.toNumber(),
        thur: task.thur.toNumber(),
        fri: task.fri.toNumber(),
        sat: task.sat.toNumber(),
        sun: task.sun.toNumber(),
      })),
    });
  }

  async getTimesheetByUserAndWeek(
    userId: number,
    weekStartDate: Date
  ): Promise<Timesheet | null> {
    const result = await this.prisma.timesheet.findUnique({
      where: {
        userId_weekStartDate: {
          userId,
          weekStartDate,
        },
      },
      include: { tasks: true },
    });

    if (!result) return null;

    return new Timesheet({
      ...result,
      totalHours: result.totalHours.toNumber(),
      status: result.status as TimesheetStatus,
      tasks: result.tasks.map((task) => ({
        ...task,
        hoursWorked: task.hoursWorked.toNumber(),
        mon: task.mon.toNumber(),
        tue: task.tue.toNumber(),
        wed: task.wed.toNumber(),
        thur: task.thur.toNumber(),
        fri: task.fri.toNumber(),
        sat: task.sat.toNumber(),
        sun: task.sun.toNumber(),
      })),
    });
  }
}
