import { Router } from "express";
import { prisma } from "@fullstack-web3/db";
import crypto from "crypto";
import {
  registerHandler,
  loginHandler,
} from "../../controllers/authController";

import { Wallet } from "ethers";

export const authRouter = Router(); // יצירת ראוטר חדש לאימות

authRouter.post("/register", registerHandler);
authRouter.post("/login", loginHandler);
authRouter.post("/nonce", async (req, res) => {
  try {
    // מקבלים את כתובת הארנק מהבקשה
    const { wallet } = req.body;

    if (!wallet) {
      return res.status(400).json({ error: "Wallet address is required" });
    }

    // מייצרים את המחרוזת האקראית
    const nonce = crypto.randomBytes(16).toString("hex");

    let user = await prisma.user.findUnique({
      where: { wallet: wallet },
    });

    if (user) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: { nonce },
      });
    } else {
      user = await prisma.user.create({
        data: { wallet, nonce },
      });
    }

    res.json({ nonce: user.nonce });
  } catch (error) {
    console.error("Error generating nonce:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// השלב הבא: חיפוש המשתמש ב-Database
// const user = await prisma...
