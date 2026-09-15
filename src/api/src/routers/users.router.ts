import { Router } from "express";
import * as userController from "../controllers/users.controller.ts";
import { checkRole } from "../middlewares/access-control.middleware.ts";
import { Role } from "../../generated/prisma/enums.ts";

export const router = Router();

// checRole prend en argument un tableau avec la liste des role autorisés pour la route
router.get("/users", checkRole([Role.admin]), userController.getAllUsers);
