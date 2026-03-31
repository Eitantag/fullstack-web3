// src/validation/taskSchemas.ts
import { z } from "zod";

// Params - id
export const taskIdParamSchema = z.object({
  // id כפרמטר בנתיב
  id: z.string().uuid("Invalid Task ID format"),
});

// Body - יצירה
export const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required"), // כותרת לא ריקה
});

// Update: דורש לפחות אחד מהשדות
export const updateTaskSchema = z
  .object({
    // עדכון משימה
    title: z.string().trim().min(1).optional(), // כותרת לא ריקה אם מסופקת
    completed: z.boolean().optional(), // סטטוס הושלם אם מסופק
  })
  .refine((data) => data.title !== undefined || data.completed !== undefined, {
    // לפחות אחד מהשדות חייב להיות מסופק
    message: "Provide at least one field: title or completed", // הודעת שגיאה מותאמת
  });
export const listTasksQuerySchema = z.object({
  //
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(20),
  order: z.enum(["asc", "desc"]).optional().default("desc"),
  completed: z.union([z.literal("true"), z.literal("false")]).optional(),
});
