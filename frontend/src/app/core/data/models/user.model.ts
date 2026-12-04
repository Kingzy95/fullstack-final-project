export interface User {
  id: number;
  email: string;
  // password: string; // Note: ce champ doit être géré avec prudence en raison des considérations de sécurité
  // verificationToken?: string; // Ces champs sont optionnels, donc ils sont marqués avec ?
  // tokenExpiry?: Date;
}


export interface LoginResult {
  id: number;
  token: string;
}
