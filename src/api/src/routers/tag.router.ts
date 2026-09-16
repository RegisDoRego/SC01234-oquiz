import { Router } from "express";
import { Role } from "../../generated/prisma/enums.ts";
import * as tagsController from "../controllers/tags.controller.ts";
import { checkRoles } from "../middlewares/access-control.middleware.ts";

export const router = Router();



/**
 * @openapi
 * /tags:
 *   get:
 *     tags:
 *       - Tags
 *     summary: Lister les tags
 *     description: Accessible aux rôles member, author et admin.
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Numéro de page.
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 20
 *         description: Nombre maximal de tags par page.
 *       - name: author_id
 *         in: query
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Filtrer par auteur.
 *       - name: order
 *         in: query
 *         schema:
 *           type: string
 *           enum:
 *             - name:asc
 *             - name:desc
 *           default: name:asc
 *         description: Ordre de tri par nom.
 *     responses:
 *       "200":
 *         description: Tableau de tags, sans métadonnées de pagination.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Tag"
 *       "400":
 *         description: Corps ou paramètres de requête invalides.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "401":
 *         description: Cookie accessToken absent ou expiré, identité invalide, ou rôle non
 *           autorisé (comportement actuel).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "500":
 *         description: Erreur interne, erreur Prisma non traitée ou JWT malformé.
 */
router.get("/tags", checkRoles([Role.member, Role.author, Role.admin]), tagsController.getAllTags);


/**
 * @openapi
 * "/tags/{id}":
 *   parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       description: Identifiant de la ressource.
 *       schema:
 *         type: integer
 *         minimum: 1
 *   get:
 *     tags:
 *       - Tags
 *     summary: Consulter un tag et ses relations
 *     description: Accessible aux rôles member, author et admin.
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       "200":
 *         description: Tag avec auteur, parent et enfants directs.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/TagDetails"
 *       "401":
 *         description: Cookie accessToken absent ou expiré, identité invalide, ou rôle non
 *           autorisé (comportement actuel).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "404":
 *         description: Tag inexistant.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "500":
 *         description: Erreur interne, erreur Prisma non traitée ou JWT malformé.
 */
router.get("/tags/:id", checkRoles([Role.member, Role.author, Role.admin]), tagsController.getOneTag);


/**
 * @openapi
 * /tags:
 *   post:
 *     tags:
 *       - Tags
 *     summary: Créer un tag
 *     description: Accessible aux rôles author et admin. L’auteur est déduit du JWT.
 *       Les valeurs null ne sont pas acceptées à la création.
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/TagCreate"
 *     responses:
 *       "201":
 *         description: Tag créé.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Tag"
 *       "400":
 *         description: Corps ou paramètres de requête invalides.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "401":
 *         description: Cookie accessToken absent ou expiré, identité invalide, ou rôle non
 *           autorisé (comportement actuel).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "404":
 *         description: Tag parent inexistant.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "409":
 *         description: Nom déjà utilisé ou utilisateur indéfini.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "500":
 *         description: Erreur interne, erreur Prisma non traitée ou JWT malformé.
 */
router.post("/tags", checkRoles([Role.author, Role.admin]), tagsController.createTag);


/**
 * @openapi
 * "/tags/{id}":
 *   parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       description: Identifiant de la ressource.
 *       schema:
 *         type: integer
 *         minimum: 1
 *   patch:
 *     tags:
 *       - Tags
 *     summary: Modifier un tag
 *     description: Accessible aux rôles author et admin. Un author ne peut modifier ou
 *       supprimer que ses propres tags ; un admin peut gérer tous les tags. Un nom
 *       fourni doit être unique ; le code actuel rejette aussi le nom déjà porté
 *       par ce tag.
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/TagUpdate"
 *     responses:
 *       "200":
 *         description: Tag modifié.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Tag"
 *       "400":
 *         description: Corps ou paramètres de requête invalides.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "401":
 *         description: Cookie accessToken absent ou expiré, identité invalide, ou rôle non
 *           autorisé (comportement actuel).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "403":
 *         description: Ce tag appartient à un autre auteur.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "404":
 *         description: Tag ou parent demandé inexistant.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "409":
 *         description: Nom déjà utilisé.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "500":
 *         description: Erreur interne, erreur Prisma non traitée ou JWT malformé.
 */
router.patch("/tags/:id", checkRoles([Role.author, Role.admin]), tagsController.updateTag);


/**
 * @openapi
 * "/tags/{id}":
 *   parameters:
 *     - name: id
 *       in: path
 *       required: true
 *       description: Identifiant de la ressource.
 *       schema:
 *         type: integer
 *         minimum: 1
 *   delete:
 *     tags:
 *       - Tags
 *     summary: Supprimer un tag
 *     description: Accessible aux rôles author et admin. Un author ne peut modifier ou
 *       supprimer que ses propres tags ; un admin peut gérer tous les tags.
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       "204":
 *         description: Tag supprimé, sans corps de réponse.
 *       "401":
 *         description: Cookie accessToken absent ou expiré, identité invalide, ou rôle non
 *           autorisé (comportement actuel).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "403":
 *         description: Ce tag appartient à un autre auteur.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "404":
 *         description: Tag inexistant.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ApiError"
 *       "500":
 *         description: Erreur interne, erreur Prisma non traitée ou JWT malformé.
 */
router.delete("/tags/:id", checkRoles([Role.author, Role.admin]), tagsController.deleteTag);




/**
 * @openapi
 * components:
 *   schemas:
 *     Tag:
 *       type: object
 *       required:
 *         - id
 *         - name
 *         - color
 *         - author_id
 *         - parent_tag_id
 *         - created_at
 *         - updated_at
 *       properties:
 *         id:
 *           type: integer
 *           minimum: 1
 *         name:
 *           type: string
 *           example: JavaScript
 *         color:
 *           type: string
 *           nullable: true
 *           example: "#ffffff"
 *         author_id:
 *           type: integer
 *           minimum: 1
 *         parent_tag_id:
 *           type: integer
 *           minimum: 1
 *           nullable: true
 *         created_at:
 *           type: string
 *           format: date-time
 *         updated_at:
 *           type: string
 *           format: date-time
 *     TagDetails:
 *       allOf:
 *         - $ref: "#/components/schemas/Tag"
 *         - type: object
 *           required:
 *             - author
 *             - parent_tag
 *             - children_tags
 *           properties:
 *             author:
 *               type: object
 *               required:
 *                 - id
 *                 - firstname
 *                 - lastname
 *               properties:
 *                 id:
 *                   type: integer
 *                   minimum: 1
 *                 firstname:
 *                   type: string
 *                 lastname:
 *                   type: string
 *             parent_tag:
 *               type: object
 *               nullable: true
 *               allOf:
 *                 - $ref: "#/components/schemas/Tag"
 *             children_tags:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Tag"
 *     TagCreate:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *           example: JavaScript
 *         color:
 *           type: string
 *           pattern: ^#(?:[0-9a-fA-F]{3}){1,2}$
 *           default: "#ffffff"
 *         parent_tag_id:
 *           type: integer
 *           minimum: 1
 *     TagUpdate:
 *       type: object
 *       description: Les champs absents sont conservés. null efface la couleur ou le
 *         lien au parent. Un objet vide est accepté.
 *       properties:
 *         name:
 *           type: string
 *           minLength: 1
 *         color:
 *           type: string
 *           pattern: ^#(?:[0-9a-fA-F]{3}){1,2}$
 *           nullable: true
 *         parent_tag_id:
 *           type: integer
 *           minimum: 1
 *           nullable: true
 */
