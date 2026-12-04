/*
  Warnings:

  - You are about to drop the column `adresseId` on the `Clinic` table. All the data in the column will be lost.
  - You are about to drop the column `adresseId` on the `Doctor` table. All the data in the column will be lost.
  - You are about to drop the column `adresseId` on the `Patient` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Clinic" DROP CONSTRAINT "Clinic_adresseId_fkey";

-- DropForeignKey
ALTER TABLE "Doctor" DROP CONSTRAINT "Doctor_adresseId_fkey";

-- DropForeignKey
ALTER TABLE "Patient" DROP CONSTRAINT "Patient_adresseId_fkey";

-- AlterTable
ALTER TABLE "Clinic" DROP COLUMN "adresseId";

-- AlterTable
ALTER TABLE "Doctor" DROP COLUMN "adresseId";

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "adresseId";
