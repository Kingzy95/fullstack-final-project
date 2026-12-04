/*
  Warnings:

  - You are about to drop the column `motDePasse` on the `Medecin` table. All the data in the column will be lost.
  - You are about to drop the column `motDePasse` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the `VerificationCode` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `password` to the `Medecin` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `Patient` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "VerificationCode" DROP CONSTRAINT "VerificationCode_patientId_fkey";

-- AlterTable
ALTER TABLE "Medecin" DROP COLUMN "motDePasse",
ADD COLUMN     "password" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "motDePasse",
ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "tokenExpiry" TIMESTAMP(3),
ADD COLUMN     "twoFactorCode" INTEGER,
ADD COLUMN     "verificationToken" TEXT DEFAULT '';

-- DropTable
DROP TABLE "VerificationCode";
