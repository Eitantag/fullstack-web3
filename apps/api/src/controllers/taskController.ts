// apps/api/src/modules/tasks/taskController.ts
import { Request, Response } from "express";
import {
  createTask,
  listTasks,
  toggleTask, // וודא שב-Service קראת לזה ככה
  deleteTask,
  updateTask, // וודא שב-Service קראת לזה ככה
} from "../services/taskService";
import {
  createTaskSchema,
  updateTaskSchema,
  taskIdParamSchema,
} from "../validation/taskSchemas";

// עזר קטן כדי שלא נחזור על הבדיקה הזו בכל פונקציה
function getUserId(req: Request) {
  return req.user?.id;
}

export async function getMyTasksHandler(req: Request, res: Response) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const tasks = await listTasks(userId);
    return res.json({ tasks });
  } catch (err: any) {
    console.error("GET TASKS ERROR:", err);
    return res.status(500).json({ error: "Failed to fetch tasks" });
  }
}

export async function createTaskHandler(req: Request, res: Response) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const parsed = createTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Validation error",
        details: parsed.error.flatten(),
      });
    }

    const { title } = parsed.data;
    const task = await createTask(userId, title);
    return res.status(201).json({ task });
  } catch (err: any) {
    console.error("CREATE TASK ERROR:", err);
    return res.status(500).json({ error: "Failed to create task" });
  }
}

export async function updateTaskHandler(req: Request, res: Response) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const idParsed = taskIdParamSchema.safeParse(req.params);
    if (!idParsed.success) {
      return res
        .status(400)
        .json({ error: "Invalid ID", details: idParsed.error.flatten() });
    }

    const bodyParsed = updateTaskSchema.safeParse(req.body);
    if (!bodyParsed.success) {
      return res
        .status(400)
        .json({
          error: "Validation error",
          details: bodyParsed.error.flatten(),
        });
    }

    // שים לב: שיניתי ל-updateTask (כמו בייבוא למעלה)
    const updated = await updateTask(idParsed.data.id, userId, bodyParsed.data);

    if (!updated) return res.status(404).json({ error: "Task not found" });
    return res.json({ task: updated });
  } catch (err: any) {
    console.error("UPDATE TASK ERROR:", err);
    return res.status(500).json({ error: "Failed to update task" });
  }
}

export async function deleteTaskHandler(req: Request, res: Response) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const idParsed = taskIdParamSchema.safeParse(req.params);
    if (!idParsed.success) return res.status(400).json({ error: "Invalid ID" });

    const ok = await deleteTask(idParsed.data.id, userId);
    if (!ok) return res.status(404).json({ error: "Task not found" });

    return res.status(204).send();
  } catch (err: any) {
    console.error("DELETE TASK ERROR:", err);
    return res.status(500).json({ error: "Failed to delete task" });
  }
}

export async function toggleTaskH(req: Request, res: Response) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const idParsed = taskIdParamSchema.safeParse(req.params);
    if (!idParsed.success) return res.status(400).json({ error: "Invalid ID" });

    // שים לב: שיניתי ל-toggleTask (כמו בייבוא למעלה)
    const updated = await toggleTask(idParsed.data.id, userId);

    return res.json({ task: updated });
  } catch (err: any) {
    console.error("TOGGLE TASK ERROR:", err);
    return res.status(500).json({ error: "Failed to toggle task" });
  }
}
