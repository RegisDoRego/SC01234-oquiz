import type { AxiosResponse } from "axios";
import { requester } from "../lib/utils";
import { api } from "./api";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

export const securedApi = {
  getUsers: getUsers
};

// lancer un seul refresh à la fois
// une Promise qui contient un bool ou null.
// prend la valeur null pour commencer
let refreshPromise: Promise<boolean> | null = null;

// --------------------------------
// Envois la requete refresh
// --------------------------------
// Fonction avancée qui permet de ne lancer qu'un seul appel de refresh() à la fois
// Protection contre des appels qui pourraient se chevaucher (en même temps) dans un même onglet
// Pour éviter les appels "concurents" de refresh qui pourraient être rejetés par l'API, car le serait token déjà consommé
async function refreshOnce(): Promise<boolean> {
  if (null === refreshPromise) {
    // pas de refresh en cours, on lance un refresh
    refreshPromise = api.refresh();

    try {
      // await attends le résultat refresh()
      // quand la fonction est terminée, retourne le résultat: un boolean
      return await refreshPromise;
    } finally {
      // refresh() est terminée, réinitialise refreshPromise à null
      refreshPromise = null;
    }
  }

  // retourne la Promise en cours --> en attente de la fin de refresh()
  return refreshPromise;
}


// --------------------------------
// Envois une requete vers l'API avec un refresh si besoin 
// --------------------------------
// withRefresh prend en argument request : une fonction qui envoie une requete à l'API et retourne une Promise
// withRefresh exécute "request". Si la réponse est 401, tente de se reconnecter avec un refresh avant de relancer la requete
async function withRefresh(request: () => Promise<AxiosResponse>): Promise<AxiosResponse> {

  const response = await request();

  // réponse 401 unauthorized
  if (401 == response.status) {
    // essaie de se reconnecter automatiquement avec refreshOnce
    const refreshed = await refreshOnce();
    if (refreshed) {
      // reconnecté, on relance la requete initiale
      return await request();
    }
  }

  return response;
}


// --------------------------------
// GET /users with fetch
// --------------------------------
async function getUsers(): Promise<UserDTO[]> {
  // pour garantir une seule requete refresh à la fois
  // requete GET /users avec la fonction withRefresh
  const response: AxiosResponse = await withRefresh(() => {
    // envoi la requete GET /users vers l'API
    // pas de await ici, il est fait automatiquement dans la fonction withRefresh
    // retourne la réponse de la requete --> stockée dans httpResponse
    return requester.get('/users');

    // alternative avec fetch
    // return fetch(`${apiBaseUrl}/users`, { credentials: "include" });
  });

  return response.data;
}


// --------------------------------
export interface UserDTO {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
}