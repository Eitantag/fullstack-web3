// packages/db/src/index.ts או packages/db/index.ts

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export * from "@prisma/client"; // אופציונלי – כדי לייצא גם את הטייפים/מודלים
export default { prisma };
