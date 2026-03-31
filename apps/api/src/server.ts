import express from "express";
import { identifyUser } from "./modules/auth/auth.middleware";
import { authRouter } from "./modules/auth/auth.routes";
import { taskRouter } from "./modules/tasks/taskRoutes";

const app = express();
app.use(express.json());

// ממלא req.user אם יש Bearer token (לא חוסם אם אין)
app.use(identifyUser);

// Auth routes
app.use("/api/auth", authRouter);

// Tasks routes (נחסום בתוך taskRouter עם requireAuth, לא פה)
app.use("/api/tasks", taskRouter);

// בדיקה: מי מחובר?
app.get("/me", (req, res) => {
  res.json({ user: req.user });
});

export default app;
