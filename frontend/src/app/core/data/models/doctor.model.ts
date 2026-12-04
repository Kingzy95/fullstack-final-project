export interface Doctor {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  specialite: string;
  ville: string;
  clinicId: number | null;
  User: User;
  Clinic: Clinic | null;
  rendezvous: Rendezvous[];
  consultations: Consultation[];
  disponibilite: Disponibilite[];
}

export interface User {
  id: number;
  email: string;
  phone: string;
  role: Role;
  Adresse: Adresse | null;
  // ajoutez d'autres champs si nécessaire
}

export interface Adresse {
  id: number;
  rue: string;
  ville: string;
  codePostal: string;
  latitude: number;
  longitude: number;
}

export interface Clinic {
  // définir les champs pour Clinic ici
}

export interface Rendezvous {
  // définir les champs pour Rendezvous ici
}

export interface Consultation {
  // définir les champs pour Consultation ici
}

export interface Disponibilite {
  // définir les champs pour Disponibilite ici
}

export interface DoctorResponse {
  count: number;
  doctors: Doctor[];
}


export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  CLINIC = 'CLINIC',
  LABORATORY = 'LABORATORY',
  PATIENT = 'PATIENT',
}
