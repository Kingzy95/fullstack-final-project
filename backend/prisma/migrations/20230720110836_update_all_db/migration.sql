/*
  Warnings:

  - You are about to drop the column `medecinId` on the `Consultation` table. All the data in the column will be lost.
  - You are about to drop the column `patientId` on the `DossierMedical` table. All the data in the column will be lost.
  - You are about to drop the column `adresse` on the `MembreFamille` table. All the data in the column will be lost.
  - You are about to drop the column `nom` on the `MembreFamille` table. All the data in the column will be lost.
  - You are about to drop the column `prenom` on the `MembreFamille` table. All the data in the column will be lost.
  - You are about to drop the column `telephone` on the `MembreFamille` table. All the data in the column will be lost.
  - You are about to drop the column `ville` on the `MembreFamille` table. All the data in the column will be lost.
  - You are about to drop the column `adresse` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `email` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `nom` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `prenom` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `telephone` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `tokenExpiry` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `verificationToken` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `ville` on the `Patient` table. All the data in the column will be lost.
  - You are about to drop the column `cliniqueId` on the `Rendezvous` table. All the data in the column will be lost.
  - You are about to drop the column `medecinId` on the `Rendezvous` table. All the data in the column will be lost.
  - You are about to drop the column `medecinId` on the `TokenDoctor` table. All the data in the column will be lost.
  - You are about to drop the `Clinique` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Medecin` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[dossierMedicalId]` on the table `Patient` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `doctorId` to the `Consultation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Consultation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `MembreFamille` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `MembreFamille` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `MembreFamille` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `MembreFamille` table without a default value. This is not possible if the table is not empty.
  - Added the required column `method` to the `Paiement` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `statut` on the `Paiement` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `dossierMedicalId` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Patient` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clinicId` to the `Rendezvous` table without a default value. This is not possible if the table is not empty.
  - Added the required column `doctorId` to the `Rendezvous` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Rendezvous` table without a default value. This is not possible if the table is not empty.
  - Added the required column `doctorId` to the `TokenDoctor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `TokenPatient` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "StatutPaiement" AS ENUM ('EN_ATTENTE', 'PAYE', 'ECHOUE', 'REMBOURSE');

-- CreateEnum
CREATE TYPE "MethodePaiement" AS ENUM ('CARTE_CREDIT', 'PAYPAL', 'VIREMENT', 'MOBILE_MONEY');

-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'PATIENT';

-- DropForeignKey
ALTER TABLE "Consultation" DROP CONSTRAINT "Consultation_medecinId_fkey";

-- DropForeignKey
ALTER TABLE "Consultation" DROP CONSTRAINT "Consultation_patientId_fkey";

-- DropForeignKey
ALTER TABLE "DossierMedical" DROP CONSTRAINT "DossierMedical_patientId_fkey";

-- DropForeignKey
ALTER TABLE "Medecin" DROP CONSTRAINT "Medecin_cliniqueId_fkey";

-- DropForeignKey
ALTER TABLE "MembreFamille" DROP CONSTRAINT "MembreFamille_patientId_fkey";

-- DropForeignKey
ALTER TABLE "Rendezvous" DROP CONSTRAINT "Rendezvous_cliniqueId_fkey";

-- DropForeignKey
ALTER TABLE "Rendezvous" DROP CONSTRAINT "Rendezvous_medecinId_fkey";

-- DropForeignKey
ALTER TABLE "Rendezvous" DROP CONSTRAINT "Rendezvous_patientId_fkey";

-- DropForeignKey
ALTER TABLE "TokenDoctor" DROP CONSTRAINT "TokenDoctor_medecinId_fkey";

-- DropForeignKey
ALTER TABLE "TokenPatient" DROP CONSTRAINT "TokenPatient_patientId_fkey";

-- DropIndex
DROP INDEX "DossierMedical_patientId_key";

-- DropIndex
DROP INDEX "Patient_email_key";

-- AlterTable
ALTER TABLE "Consultation" DROP COLUMN "medecinId",
ADD COLUMN     "doctorId" INTEGER NOT NULL,
ADD COLUMN     "userId" INTEGER NOT NULL,
ALTER COLUMN "patientId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "DossierMedical" DROP COLUMN "patientId";

-- AlterTable
ALTER TABLE "MembreFamille" DROP COLUMN "adresse",
DROP COLUMN "nom",
DROP COLUMN "prenom",
DROP COLUMN "telephone",
DROP COLUMN "ville",
ADD COLUMN     "adresseId" INTEGER,
ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "userId" INTEGER NOT NULL,
ALTER COLUMN "patientId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Paiement" ADD COLUMN     "method" "MethodePaiement" NOT NULL,
ADD COLUMN     "transactionId" TEXT,
DROP COLUMN "statut",
ADD COLUMN     "statut" "StatutPaiement" NOT NULL;

-- AlterTable
ALTER TABLE "Patient" DROP COLUMN "adresse",
DROP COLUMN "email",
DROP COLUMN "nom",
DROP COLUMN "password",
DROP COLUMN "prenom",
DROP COLUMN "telephone",
DROP COLUMN "tokenExpiry",
DROP COLUMN "verificationToken",
DROP COLUMN "ville",
ADD COLUMN     "adresseId" INTEGER,
ADD COLUMN     "dossierMedicalId" INTEGER NOT NULL,
ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "userId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Rendezvous" DROP COLUMN "cliniqueId",
DROP COLUMN "medecinId",
ADD COLUMN     "clinicId" INTEGER NOT NULL,
ADD COLUMN     "doctorId" INTEGER NOT NULL,
ADD COLUMN     "userId" INTEGER NOT NULL,
ALTER COLUMN "patientId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "TokenDoctor" DROP COLUMN "medecinId",
ADD COLUMN     "doctorId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "TokenPatient" ADD COLUMN     "userId" INTEGER NOT NULL,
ALTER COLUMN "patientId" DROP NOT NULL;

-- DropTable
DROP TABLE "Clinique";

-- DropTable
DROP TABLE "Medecin";

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "verificationToken" TEXT DEFAULT '',
    "tokenExpiry" TIMESTAMP(3),
    "role" "Role" NOT NULL DEFAULT 'USER',
    "adresseId" INTEGER,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Clinic" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "clinicName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "adresseId" INTEGER,

    CONSTRAINT "Clinic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Inventaire" (
    "id" SERIAL NOT NULL,
    "item" TEXT NOT NULL,
    "quantite" INTEGER NOT NULL,
    "clinicId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Inventaire_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Doctor" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "clinicId" INTEGER NOT NULL,
    "adresseId" INTEGER,

    CONSTRAINT "Doctor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SuiviPatient" (
    "id" SERIAL NOT NULL,
    "patientId" INTEGER NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "symptomes" TEXT NOT NULL,
    "progres" TEXT NOT NULL,
    "commentaire" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SuiviPatient_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Adresse" (
    "id" SERIAL NOT NULL,
    "rue" TEXT NOT NULL,
    "ville" TEXT NOT NULL,
    "codePostal" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Adresse_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ordonnance" (
    "id" SERIAL NOT NULL,
    "medicament" TEXT NOT NULL,
    "dosage" TEXT NOT NULL,
    "instructions" TEXT NOT NULL,
    "consultationId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Ordonnance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ressource" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "link" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Ressource_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_id_key" ON "User"("id");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Clinic_id_key" ON "Clinic"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Inventaire_id_key" ON "Inventaire"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Doctor_id_key" ON "Doctor"("id");

-- CreateIndex
CREATE UNIQUE INDEX "SuiviPatient_id_key" ON "SuiviPatient"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Ordonnance_id_key" ON "Ordonnance"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Ressource_id_key" ON "Ressource"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_dossierMedicalId_key" ON "Patient"("dossierMedicalId");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_adresseId_fkey" FOREIGN KEY ("adresseId") REFERENCES "Adresse"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Clinic" ADD CONSTRAINT "Clinic_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Clinic" ADD CONSTRAINT "Clinic_adresseId_fkey" FOREIGN KEY ("adresseId") REFERENCES "Adresse"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Inventaire" ADD CONSTRAINT "Inventaire_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Doctor" ADD CONSTRAINT "Doctor_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Doctor" ADD CONSTRAINT "Doctor_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Doctor" ADD CONSTRAINT "Doctor_adresseId_fkey" FOREIGN KEY ("adresseId") REFERENCES "Adresse"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient" ADD CONSTRAINT "Patient_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient" ADD CONSTRAINT "Patient_dossierMedicalId_fkey" FOREIGN KEY ("dossierMedicalId") REFERENCES "DossierMedical"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Patient" ADD CONSTRAINT "Patient_adresseId_fkey" FOREIGN KEY ("adresseId") REFERENCES "Adresse"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SuiviPatient" ADD CONSTRAINT "SuiviPatient_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TokenPatient" ADD CONSTRAINT "TokenPatient_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TokenPatient" ADD CONSTRAINT "TokenPatient_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TokenDoctor" ADD CONSTRAINT "TokenDoctor_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "Doctor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MembreFamille" ADD CONSTRAINT "MembreFamille_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MembreFamille" ADD CONSTRAINT "MembreFamille_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MembreFamille" ADD CONSTRAINT "MembreFamille_adresseId_fkey" FOREIGN KEY ("adresseId") REFERENCES "Adresse"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "Doctor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Rendezvous" ADD CONSTRAINT "Rendezvous_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consultation" ADD CONSTRAINT "Consultation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consultation" ADD CONSTRAINT "Consultation_doctorId_fkey" FOREIGN KEY ("doctorId") REFERENCES "Doctor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Consultation" ADD CONSTRAINT "Consultation_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ordonnance" ADD CONSTRAINT "Ordonnance_consultationId_fkey" FOREIGN KEY ("consultationId") REFERENCES "Consultation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
