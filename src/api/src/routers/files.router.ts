import { Router } from "express";
import { config } from '../../config.ts';
import { createProxyMiddleware } from 'http-proxy-middleware';

export const router = Router();

const proxyMiddleware = createProxyMiddleware({
  target: `http://${config.fileServiceHost}:${config.fileServicePort}/api/files`, // URL du file service
});

router.use( // use pour couvrir toutes les requêtes (GET, POST, PATCH, PUT, DELETE)
  '/files',
  proxyMiddleware
);