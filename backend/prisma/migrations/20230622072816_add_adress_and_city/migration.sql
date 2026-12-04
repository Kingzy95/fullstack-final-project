/*
  Warnings:

  - Added the required column `ville` to the `Clinique` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ville` to the `Medecin` table without a default value. This is not possible if the table is not empty.
  - Added the required column `adresse` to the `MembreFamille` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telephone` to the `MembreFamille` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ville` to the `MembreFamille` table without a default value. This is not possible if the table is not empty.
  - Added the required column `adresse` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ville` to the `Patient` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Clinique" ADD COLUMN     "ville" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Medecin" ADD COLUMN     "ville" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "MembreFamille" ADD COLUMN     "adresse" TEXT NOT NULL,
ADD COLUMN     "telephone" INTEGER NOT NULL,
ADD COLUMN     "ville" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Patient" ADD COLUMN     "adresse" TEXT NOT NULL,
ADD COLUMN     "ville" TEXT NOT NULL;
