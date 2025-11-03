import { Request, Response } from "express";
import { TasksService } from "./tasks.service";
import { AppError } from "../../utils/app.error";

export class TasksController {
  private tasksService: TasksService;
  constructor() {
    this.tasksService = new TasksService();
  }

  createTask = async (req: Request, res: Response) => {
    try {
      const parentId = res.locals.payload.id;
      const { childId, templateId } = req.body;
      const result = await this.tasksService.createTask({
        parentId,
        childId,
        templateId,
      });
      

      res.status(200).json(result);
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({
          success: false,
          message: error.message,
        });
      }
    }
  };
}
