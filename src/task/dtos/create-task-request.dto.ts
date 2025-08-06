export class CreateTaskRequestDto {
  prjHeadName: string;
  prjLineName: string;
  description?: string;
  hoursWorked: number;
  mon?: number;
  tue?: number;
  wed?: number;
  thur?: number;
  fri?: number;
  sat?: number;
  sun?: number;
  taskDate: Date;

  constructor(request: Partial<CreateTaskRequestDto> = {}) {
    Object.assign(this, request);
  }
}
