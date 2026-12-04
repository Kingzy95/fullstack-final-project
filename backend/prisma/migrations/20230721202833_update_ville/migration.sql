/*
  Warnings:

  - You are about to drop the column `adresseId` on the `MembreFamille` table. All the data in the column will be lost.
  - Added the required column `ville` to the `Clinic` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ville` to the `Doctor` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "MembreFamille" DROP CONSTRAINT "MembreFamille_adresseId_fkey";

-- AlterTable
ALTER TABLE "Clinic" ADD COLUMN     "ville" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Doctor" ADD COLUMN     "ville" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "MembreFamille" DROP COLUMN "adresseId";
