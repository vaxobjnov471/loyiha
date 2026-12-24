const express = require("express");
const router = express.Router();
const groupController = require("../controller/group.controller");

/**
 * @swagger
 * tags:
 *   name: Groups
 *   description: Group management
 */

/**
 * @swagger
 * /api/groups:
 *   post:
 *     tags: [Groups]
 *     summary: Create a new group
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               program_id: { type: integer }
 *               curator_id: { type: integer }
 *               name: { type: string }
 *               start_year: { type: integer }
 *               language: { type: string }
 *     responses:
 *       201: { description: Group created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/groups", groupController.createGroup);

/**
 * @swagger
 * /api/groups:
 *   get:
 *     tags: [Groups]
 *     summary: Get all groups
 *     responses:
 *       200: { description: A list of groups }
 *       500: { description: Internal server error }
 */
router.get("/groups", groupController.getGroups);

/**
 * @swagger
 * /api/groups/search:
 *   get:
 *     tags: [Groups]
 *     summary: Search groups by name or language
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Groups found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/groups/search", groupController.searchGroups);

/**
 * @swagger
 * /api/groups/{id}:
 *   get:
 *     tags: [Groups]
 *     summary: Get a group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested group }
 *       404: { description: Group not found }
 *       500: { description: Internal server error }
 */
router.get("/groups/:id", groupController.getGroupById);

/**
 * @swagger
 * /api/groups/{id}:
 *   put:
 *     tags: [Groups]
 *     summary: Update a group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               program_id: { type: integer }
 *               curator_id: { type: integer }
 *               name: { type: string }
 *               start_year: { type: integer }
 *               language: { type: string }
 *     responses:
 *       200: { description: Group updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Group not found }
 *       500: { description: Internal server error }
 */
router.put("/groups/:id", groupController.updateGroup);

/**
 * @swagger
 * /api/groups/{id}:
 *   delete:
 *     tags: [Groups]
 *     summary: Delete a group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Group deleted successfully }
 *       404: { description: Group not found }
 *       500: { description: Internal server error }
 */
router.delete("/groups/:id", groupController.deleteGroup);

module.exports = router;