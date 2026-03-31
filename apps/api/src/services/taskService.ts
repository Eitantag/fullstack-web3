import { prisma } from "@fullstack-web3/db";

export async function createTask(userId: string, title: string) {
  return prisma.task.create({
    data: { title, userId },
  });
}

export async function listTasks(userId: string) {
  return prisma.task.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

// עדכנו את סדר הארגומנטים, שינינו ל-String, ומחליפים את הסטטוס אוטומטית (Toggle)
export async function toggleTask(taskId: string, userId: string) {
  const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
  if (!task) return null;

  return prisma.task.update({
    where: { id: taskId },
    // הופך את המצב הקיים: אם זה היה נכון, הופך ללא-נכון, ולהפך
    data: { completed: !task.completed },
  });
}

// הוספנו את הפונקציה שהייתה חסרה לקונטרולר!
export async function updateTask(taskId: string, userId: string, data: any) {
  const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
  if (!task) return null;

  return prisma.task.update({
    where: { id: taskId },
    data: data, // הנתונים החדשים שהגיעו מהבקשה
  });
}

// עדכנו את סדר הארגומנטים ושינינו ל-String
export async function deleteTask(taskId: string, userId: string) {
  const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
  if (!task) return null;

  await prisma.task.delete({ where: { id: taskId } });
  return true;
}
