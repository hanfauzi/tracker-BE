import { IsNotEmpty } from "class-validator";

export class CreateTaskDTO {
  parentId!: string;

  @IsNotEmpty()
  childId!: string;

  @IsNotEmpty()
  templateId!: string;
}
