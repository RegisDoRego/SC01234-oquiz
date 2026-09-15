import type { LoginData } from "../lib/login-data";

import { apiBaseUrl, requester } from "../lib/utils";

export const api = {
  getUsers, login
};

// envoi une requete POST /login et retourne une Promise<boolean> : vrai connecté; faux sinon
async function login(loginData: LoginData): Promise<boolean> {

  const response = await requester.post("/auth/login", loginData);

  // est-ce que le code de réponse est 200 ?
  // si oui on est connecté, return true
  if (200 == response.status) {
    return true;
  }

  return false;

  // plus condensé
  // return 200 == response.status;
}

async function getUsers(): Promise<UserDTO[]> {
  // GET auprès de l'API sur le endpoint /users
  // credentials: "include" --> ajoute les cookies dans l'entête de la requête
  const httpResponse = await fetch(`${apiBaseUrl}/users`, { credentials: "include" }); 

  if (!httpResponse.ok) {
    throw new Error(`Failed request : ${httpResponse}`);
  }

  return await httpResponse.json();
}

export interface UserDTO {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
}
