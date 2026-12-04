/*
  Warnings:

  - You are about to drop the column `twoFactorCode` on the `Patient` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Medecin" ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'COMPANY';

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "twoFactorCode",
ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'USER';
