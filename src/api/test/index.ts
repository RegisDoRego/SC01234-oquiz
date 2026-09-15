import axios from 'axios';

// import du .env pour le numéro de port
import "dotenv/config";
import { config } from "../config.ts";

export const apiBaseUrl = `http://localhost:${config.port}/api/`;

// Axios requester -> objet axios pour envoyer mes requetes de test
export const requester = axios.create({
  baseURL: apiBaseUrl,
  validateStatus: () => true // résoult les Promise de réponse des requetes
});