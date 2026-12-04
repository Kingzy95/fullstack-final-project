/*
  Warnings:

  - You are about to drop the column `utilisateurId` on the `MembreFamille` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Paiement` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Paiement` table. All the data in the column will be lost.
  - You are about to drop the column `utilisateurId` on the `Paiement` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Rendezvous` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Rendezvous` table. All the data in the column will be lost.
  - You are about to drop the `LigneFacture` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Ordonnance` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Utilisateur` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[paiementId]` on the table `Facture` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `patientId` to the `MembreFamille` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `statut` on the `Paiement` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `cliniqueId` to the `Rendezvous` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `statut` on the `Rendezvous` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Made the column `membreFamilleId` on table `Rendezvous` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "LigneFacture" DROP CONSTRAINT "LigneFacture_factureId_fkey";

-- DropForeignKey
ALTER TABLE "MembreFamille" DROP CONSTRAINT "MembreFamille_utilisateurId_fkey";

-- DropForeignKey
ALTER TABLE "Ordonnance" DROP CONSTRAINT "Ordonnance_rendezvousId_fkey";

-- DropForeignKey
ALTER TABLE "Paiement" DROP CONSTRAINT "Paiement_utilisateurId_fkey";

-- DropForeignKey
ALTER TABLE "Rendezvous" DROP CONSTRAINT "Rendezvous_medecinId_fkey";

-- DropForeignKey
ALTER TABLE "Rendezvous" DROP CONSTRAINT "Rendezvous_membreFamilleId_fkey";

-- DropForeignKey
ALTER TABLE "Rendezvous" DROP CONSTRAINT "Rendezvous_patientId_fkey";

-- DropIndex
DROP INDEX "Facture_code_key";

-- AlterTable
ALTER TABLE "Facture" ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "date" DROP DEFAULT;
DROP SEQUENCE "Facture_id_seq";

-- AlterTable
ALTER TABLE "MembreFamille" DROP COLUMN "utilisateurId",
ADD COLUMN     "patientId" INTEGER NOT NULL,
ALTER COLUMN "id" DROP DEFAULT;
DROP SEQUENCE "MembreFamille_id_seq";

-- AlterTable
ALTER TABLE "Paiement" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
DROP COLUMN "utilisateurId",
ALTER COLUMN "id" DROP DEFAULT,
DROP COLUMN "statut",
ADD COLUMN     "statut" TEXT NOT NULL;
DROP SEQUENCE "Paiement_id_seq";

-- AlterTable
ALTER TABLE "Rendezvous" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "cliniqueId" INTEGER NOT NULL,
ALTER COLUMN "id" DROP DEFAULT,
DROP COLUMN "statut",
ADD COLUMN     "statut" TEXT NOT NULL,
ALTER COLUMN "membreFamilleId" SET NOT NULL;
DROP SEQUENCE "Rendezvous_id_seq";

-- DropTable
DROP TABLE "LigneFacture";

-- DropTable
DROP TABLE "Ordonnance";

-- DropTable
DROP TABLE "Utilisateur";

-- DropEnum
DROP TYPE "Role";

-- DropEnum
DROP TYPE "StatutPaiement";

-- DropEnum
DROP TYPE "StatutRendezvous";

-- CreateTable
CREATE TABLE "Medecin" (
    "id" INTEGER NOT NULL,
    "email" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "motDePasse" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "cliniqueId" INTEGER NOT NULL,

    CONSTRAINT "Medecin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Patient" (
    "id" INTEGER NOT NULL,
    "email" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "motDePasse" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,

    CONSTRAINT "Patient_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Clinique" (
    "id" INTEGER NOT NULL,
    "nom" TEXT NOT NULL,
    "adresse" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "Clinique_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Consultation" (
    "id" INTEGER NOT NULL,
    "rendezvousId" INTEGER NOT NULL,
    "symptomes" TEXT NOT NULL,
    "diagnostic" TEXT NOT NULL,
    "ordonnance" TEXT NOT NULL,
    "patientId" INTEGER NOT NULL,
    "medecinId" INTEGER NOT NULL,

    CONSTRAINT "Consultation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DossierMedical" (
    "id" INTEGER NOT NULL,
    "patientId" INTEGER NOT NULL,
    "historiqueMedical" TEXT NOT NULL,
    "allergies" TEXT NOT NULL,
    "medicaments" TEXT NOT NULL,
    "testsLabo" TEXT NOT NULL,
    "imagesMedicales" TEXT NOT NULL,
    "rapportsConsult" TEXT NOT NULL,
    "immunisations" TEXT NOT NULL,
    "lifestyle" TEXT NOT NULL,
    "infosFamiliales" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DossierMedical_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DossierMedical_patientId_key" ON "DossierMedical"("patientId");

-- CreateIndex
CREATE UNIQUE INDEX "Facture_paiementId_key" ON "Facture"("paiementId");

-- AddForeignKey
ALTER TABLE "Medecin" ADD CONSTRAINT "Medecin_cliniqueId_fkey" FOREIGN KEY ("cliniqueId") REFERENCES "Clinique"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MembreFamille" ADD CONSTRAINT "MembreFamille_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_medecinId_fkey" FOREIGN KEY ("medecinId") REFERENCES "Medecin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_membreFamilleId_fkey" FOREIGN KEY ("membreFamilleId") REFERENCES "MembreFamille"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_cliniqueId_fkey" FOREIGN KEY ("cliniqueId") REFERENCES "Clinique"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consultation" ADD CONSTRAINT "Consultation_rendezvousId_fkey" FOREIGN KEY ("rendezvousId") REFERENCES "Rendezvous"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consultation" ADD CONSTRAINT "Consultation_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consultation" ADD CONSTRAINT "Consultation_medecinId_fkey" FOREIGN KEY ("medecinId") REFERENCES "Medecin"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DossierMedical" ADD CONSTRAINT "DossierMedical_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
