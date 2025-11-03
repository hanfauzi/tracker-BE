import { AppError } from "../../utils/app.error";
import prisma from "../prisma/prisma.service";
import { CreateTaskDTO } from "./dto/create-task.dto";

export class TasksService {
  constructor() {}

  createTask = async ({ parentId, childId, templateId }: CreateTaskDTO) => {
    if (!parentId) {
      throw new AppError("Parent Id must be provided!", 400);
    }

    if (!childId) {
      throw new AppError("Child Id must be provided!", 400);
    }

    const child = await prisma.user.findFirst({
      where: { id: childId, isActive: true, role: "CHILD" },
    });

    if (!child) {
      throw new AppError("Child not found!", 404);
    }

    if (child.parentId !== parentId) {
      throw new AppError(
        "Parent not entitled to assign task to this child!",
        403
      );
    }

    const existingTask = await prisma.task.findFirst({
      where: { parentId, childId, templateId, status: "PENDING" },
    });

    if (existingTask) {
      throw new AppError("This task has been assigned!", 409);
    }

    const task = await prisma.task.create({
      data: { parentId, childId, templateId },
      include: {
        template: {
          select: {
            iconUrl: true,
          },
        },
      },
    });

    return { ...task, message: "Task successfully assigned!" };
  };
}
