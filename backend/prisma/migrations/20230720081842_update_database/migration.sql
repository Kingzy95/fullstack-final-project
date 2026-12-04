/*
  Warnings:

  - You are about to drop the column `role` on the `Medecin` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `Patient` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Medecin" DROP COLUMN "role";

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "role";

-- DropEnum
DROP TYPE "Role";
