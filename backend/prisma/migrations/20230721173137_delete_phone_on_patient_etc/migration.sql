/*
  Warnings:

  - You are about to drop the column `phone` on the `Clinic` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Doctor` table. All the data in the column will be lost.
  - You are about to drop the column `phone` on the `Patient` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Clinic" DROP COLUMN "phone";

-- AlterTable
ALTER TABLE "Doctor" DROP COLUMN "phone";

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "phone";
