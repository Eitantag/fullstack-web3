// apps/api/src/services/authService.ts
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "@fullstack-web3/db";
import { hexlify, randomBytes } from "ethers";

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";
const JWT_EXPIRES_IN = "7d";

// (אופציונלי – כרגע לא משתמשים בזה, אפשר גם למחוק)
export class AuthService {
  static async register(email: string, password: string) {
    return { id: "1", email };
  }

  static async login(email: string, password: string) {
    return { token: "jwt-token", user: { id: "1", email } };
  }
}

// מחפש משתמש לפי אימייל
export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

// יוצר משתמש חדש
export async function createUser(
  email: string,
  password: string,
  username: string, // הורדתי את ה-? כי ראינו שהסכימה דורשת אותו
  wallet: string, // הוספתי את ה-wallet כפרמטר
) {
  // 1. הצפנת הסיסמה
  const passwordHash = await bcrypt.hash(password, 10);

  // 2. יצירת Nonce אקראי ל-Web3
  const nonce = hexlify(randomBytes(16));

  // 3. יצירה בבסיס הנתונים (שימוש במשתנים במקום מחרוזות קבועות)
  const user = await prisma.user.create({
    data: {
      email: email, // משתמש בערך שהגיע מהפונקציה
      username: username, // משתמש בערך שהגיע מהפונקציה
      passwordHash: passwordHash,
      wallet: wallet, // משתמש בערך שהגיע מהפונקציה
      nonce: nonce,
    },
  });

  // 4. החזרת המשתמש ללא הסיסמה (מטעמי אבטחה)
  const { passwordHash: _, ...safeUser } = user;
  return safeUser;
}
// בודק אימייל+סיסמה
export async function validateUserPassword(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return null;

  const { passwordHash: _, ...safeUser } = user;
  return safeUser;
}

// יוצר JWT – שים לב: userId הוא STRING (כמו במודל User)
export function generateAccessToken(userId: string) {
  return jwt.sign({ userId }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

// מאמת JWT
export function verifyAccessToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string };
  } catch {
    return null;
  }
}

// פונקציית login "מרוכזת"
export async function login(email: string, password: string) {
  const user = await validateUserPassword(email, password);
  if (!user) return null;

  // user.id הוא String לפי ה־schema
  const token = generateAccessToken(user.id);
  return { user, token };
}
