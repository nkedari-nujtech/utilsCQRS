export class UpdateTaskRequestDto {
  id?: number;
  prjHeadName?: string;
  prjLineName?: string;
  description?: string;
  hoursWorked?: number;
  mon?: number;
  wed?: number;
  tue?: number;
  thur?: number;
  fri?: number;
  sat?: number;
  sun?: number;

  constructor(request: Partial<UpdateTaskRequestDto> = {}) {
    Object.assign(this, request);
  }
}
