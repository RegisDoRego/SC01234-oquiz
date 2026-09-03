import { Router } from "express";
import * as userController from "../controllers/users.controller.ts";

export const router = Router();

router.get("/users", userController.getAllUsers);
