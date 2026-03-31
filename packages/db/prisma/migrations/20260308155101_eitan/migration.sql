/*
  Warnings:

  - The primary key for the `Task` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[nonce]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `nonce` to the `User` table without a default value. This is not possible if the table is not empty.
  - Made the column `wallet` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Task" DROP CONSTRAINT "Task_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Task_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Task_id_seq";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "nonce" TEXT NOT NULL,
ALTER COLUMN "email" DROP NOT NULL,
ALTER COLUMN "passwordHash" DROP NOT NULL,
ALTER COLUMN "wallet" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "User_nonce_key" ON "User"("nonce");
