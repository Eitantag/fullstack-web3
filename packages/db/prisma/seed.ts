// C:\Users\eitan\fullstack-web3\packages\db\prisma\seed.ts

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // סיסמת ברירת מחדל לשני המשתמשים
  const plainPassword = "password123";
  const passwordHash = await bcrypt.hash(plainPassword, 10);

  const alice = await prisma.user.upsert({
    where: { wallet: "0xAlice" }, // wallet הוא @unique אז מותר להשתמש בו ב-where
    update: {},
    create: {
      wallet: "0xAlice",
      username: "alice",
      email: "alice@example.com",
      passwordHash,
      nonce: "0",
    },
  });

  const bob = await prisma.user.upsert({
    where: { wallet: "0xBob" },
    update: {},
    create: {
      wallet: "0xBob",
      username: "bob",
      email: "bob@example.com",
      passwordHash,
      nonce: "0",
    },
  });

  console.log({ alice, bob });
  console.log("✅ Seed finished. Default password:", plainPassword);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
