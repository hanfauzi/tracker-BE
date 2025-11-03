import { Router } from "express";
import { TasksController } from "./tasks.controller";
import { Limiter } from "../../middlewares/limiter.middleware";
import { JwtVerify } from "../../middlewares/jwt-verify.middleware";
import { validateBody } from "../../middlewares/validate.middleware";
import { CreateTaskDTO } from "./dto/create-task.dto";

export class TasksRouter {
  private router: Router;
  private tasksController: TasksController;
  private limiter: Limiter;
  constructor() {
    this.router = Router();
    this.limiter = new Limiter();
    this.tasksController = new TasksController();
    this.initializedRoutes();
  }
  private initializedRoutes = () => {
    this.router.post(
      "/create-task",
      this.limiter.limiter,
      JwtVerify.verifyToken,
      JwtVerify.verifyRole(["PARENT"]),
      validateBody(CreateTaskDTO),
      this.tasksController.createTask
    );
  };

  getRouter = () => {
    return this.router;
  };
}
