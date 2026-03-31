import { Request, Response } from "express";
import { registerSchema, loginSchema } from "../validation/authSchemas";
import {
  findUserByEmail,
  createUser,
  validateUserPassword,
  generateAccessToken,
} from "../services/authService";

// --- לוגיקת הרשמה ---
export async function registerHandler(req: Request, res: Response) {
  try {
    // 1. אימות הנתונים שמגיעים מפוסטמן (כולל ה-wallet)
    const parsed = registerSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Validation error",
        details: parsed.error.flatten(),
      });
    }

    const { email, password, username, wallet } = parsed.data;

    // 2. בדיקה האם המשתמש כבר קיים (כדי למנוע כפילויות)
    const existing = await findUserByEmail(email);
    if (existing) {
      return res
        .status(409)
        .json({ error: "User with this email already exists" });
    }

    // 3. יצירת המשתמש בבסיס הנתונים דרך ה-Service
    const user = await createUser(email, password, username, wallet);

    // 4. הנפקת טוקן (JWT) כדי שהמשתמש יהיה מחובר מיד
    const token = generateAccessToken(user.id);

    // 5. החזרת תשובה מוצלחת
    return res.status(201).json({
      message: "Registration successful",
      user,
      token,
    });
  } catch (err: any) {
    console.error("REGISTER ERROR:", err);
    return res.status(500).json({
      error: "Failed to register user",
      details: err?.message || "Internal server error",
    });
  }
}

// --- לוגיקת התחברות ---
export async function loginHandler(req: Request, res: Response) {
  try {
    const parsed = loginSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: "Validation error",
        details: parsed.error.flatten(),
      });
    }

    const { email, password } = parsed.data;

    // אימות הסיסמה והמשתמש
    const user = await validateUserPassword(email, password);
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = generateAccessToken(user.id);

    return res.json({
      message: "Login successful",
      user,
      token,
    });
  } catch (err: any) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({
      error: "Failed to login",
    });
  }
}
