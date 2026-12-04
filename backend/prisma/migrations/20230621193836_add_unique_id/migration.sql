/*
  Warnings:

  - A unique constraint covering the columns `[id]` on the table `Clinique` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Consultation` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `DossierMedical` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Facture` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Medecin` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `MembreFamille` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Paiement` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Patient` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Rendezvous` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `Reset` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `TokenDoctor` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `TokenPatient` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Clinique_id_key" ON "Clinique"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Consultation_id_key" ON "Consultation"("id");

-- CreateIndex
CREATE UNIQUE INDEX "DossierMedical_id_key" ON "DossierMedical"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Facture_id_key" ON "Facture"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Medecin_id_key" ON "Medecin"("id");

-- CreateIndex
CREATE UNIQUE INDEX "MembreFamille_id_key" ON "MembreFamille"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Paiement_id_key" ON "Paiement"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_id_key" ON "Patient"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Rendezvous_id_key" ON "Rendezvous"("id");

-- CreateIndex
CREATE UNIQUE INDEX "Reset_id_key" ON "Reset"("id");

-- CreateIndex
CREATE UNIQUE INDEX "TokenDoctor_id_key" ON "TokenDoctor"("id");

-- CreateIndex
CREATE UNIQUE INDEX "TokenPatient_id_key" ON "TokenPatient"("id");
