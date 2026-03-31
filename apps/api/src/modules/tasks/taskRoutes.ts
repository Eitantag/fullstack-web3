import { Router } from "express";
import { requireAuth } from "../auth/auth.middleware"; // וודא שהנתיב למידלוור נכון
import {
  createTaskHandler,
  getMyTasksHandler,
  toggleTaskH,
  deleteTaskHandler,
} from "../../controllers/taskController"; // וודא שהנתיב לקונטרולר נכון

export const taskRouter = Router();

// כל הנתיבים מוגנים עכשיו על ידי requireAuth!
taskRouter.get("/", requireAuth, getMyTasksHandler);
taskRouter.post("/", requireAuth, createTaskHandler);
taskRouter.patch("/:id", requireAuth, toggleTaskH);
taskRouter.delete("/:id", requireAuth, deleteTaskHandler);
