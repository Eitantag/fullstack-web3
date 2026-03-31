import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../../services/authService";

// פונקציה 1: רק מזהה את המשתמש (לא חוסמת)
// מתאים לדפים ציבוריים שרוצים להראות "שלום איתן" אם הוא מחובר
export function identifyUser(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) return next();

  const token = authHeader.split(" ")[1];
  const payload = verifyAccessToken(token);

  if (payload) {
    req.user = { id: payload.userId };
  }
  next();
}

// פונקציה 2: חוסמת גישה (מחייבת טוקן)
// מתאים ליצירת משימות, מחיקה או עדכון פרופיל
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized: Access denied" });
  }

  const token = authHeader.split(" ")[1];
  const payload = verifyAccessToken(token);

  if (!payload) {
    return res
      .status(401)
      .json({ error: "Unauthorized: Invalid or expired token" });
  }

  req.user = { id: payload.userId };
  next();
}
