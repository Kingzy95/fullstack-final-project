-- AlterTable
CREATE SEQUENCE clinique_id_seq;
ALTER TABLE "Clinique" ALTER COLUMN "id" SET DEFAULT nextval('clinique_id_seq');
ALTER SEQUENCE clinique_id_seq OWNED BY "Clinique"."id";

-- AlterTable
CREATE SEQUENCE consultation_id_seq;
ALTER TABLE "Consultation" ALTER COLUMN "id" SET DEFAULT nextval('consultation_id_seq');
ALTER SEQUENCE consultation_id_seq OWNED BY "Consultation"."id";

-- AlterTable
CREATE SEQUENCE dossiermedical_id_seq;
ALTER TABLE "DossierMedical" ALTER COLUMN "id" SET DEFAULT nextval('dossiermedical_id_seq');
ALTER SEQUENCE dossiermedical_id_seq OWNED BY "DossierMedical"."id";

-- AlterTable
CREATE SEQUENCE facture_id_seq;
ALTER TABLE "Facture" ALTER COLUMN "id" SET DEFAULT nextval('facture_id_seq');
ALTER SEQUENCE facture_id_seq OWNED BY "Facture"."id";

-- AlterTable
CREATE SEQUENCE medecin_id_seq;
ALTER TABLE "Medecin" ALTER COLUMN "id" SET DEFAULT nextval('medecin_id_seq');
ALTER SEQUENCE medecin_id_seq OWNED BY "Medecin"."id";

-- AlterTable
CREATE SEQUENCE membrefamille_id_seq;
ALTER TABLE "MembreFamille" ALTER COLUMN "id" SET DEFAULT nextval('membrefamille_id_seq');
ALTER SEQUENCE membrefamille_id_seq OWNED BY "MembreFamille"."id";

-- AlterTable
CREATE SEQUENCE paiement_id_seq;
ALTER TABLE "Paiement" ALTER COLUMN "id" SET DEFAULT nextval('paiement_id_seq');
ALTER SEQUENCE paiement_id_seq OWNED BY "Paiement"."id";

-- AlterTable
CREATE SEQUENCE patient_id_seq;
ALTER TABLE "Patient" ALTER COLUMN "id" SET DEFAULT nextval('patient_id_seq');
ALTER SEQUENCE patient_id_seq OWNED BY "Patient"."id";

-- AlterTable
CREATE SEQUENCE rendezvous_id_seq;
ALTER TABLE "Rendezvous" ALTER COLUMN "id" SET DEFAULT nextval('rendezvous_id_seq');
ALTER SEQUENCE rendezvous_id_seq OWNED BY "Rendezvous"."id";
