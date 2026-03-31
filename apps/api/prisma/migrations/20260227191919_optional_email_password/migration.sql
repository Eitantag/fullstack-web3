/*
  Warnings:

  - Made the column `nonce` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "User" ALTER COLUMN "email" DROP NOT NULL,
ALTER COLUMN "nonce" SET NOT NULL,
ALTER COLUMN "passwordHash" DROP NOT NULL;
