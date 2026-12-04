/*
  Warnings:

  - Added the required column `etat` to the `Rendezvous` table without a default value. This is not possible if the table is not empty.
  - Made the column `patientId` on table `Rendezvous` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "StatutRendezVous" AS ENUM ('PREVU', 'CONFIRME', 'ANNULE');

-- DropForeignKey
ALTER TABLE "Rendezvous" DROP CONSTRAINT "Rendezvous_patientId_fkey";

-- AlterTable
ALTER TABLE "Adresse" ALTER COLUMN "rue" DROP NOT NULL,
ALTER COLUMN "codePostal" DROP NOT NULL,
ALTER COLUMN "latitude" DROP NOT NULL,
ALTER COLUMN "longitude" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Rendezvous" ADD COLUMN     "etat" "StatutRendezVous" NOT NULL,
ALTER COLUMN "patientId" SET NOT NULL;

-- CreateTable
CREATE TABLE "Disponibilite" (
    "id" SERIAL NOT NULL,
    "doctorId" INTEGER NOT NULL,
    "jourSemaine" TEXT NOT NULL,
    "heureDebut" TIMESTAMP(3) NOT NULL,
    "heureFin" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Disponibilite_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Disponibilite" ADD CONSTRAINT "Disponibilite_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "Doctor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
