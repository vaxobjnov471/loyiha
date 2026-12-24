const express = require("express");
const router = express.Router();
const parentController = require("../controller/parent.controller");

/**
 * @swagger
 * tags:
 *   name: Parents
 *   description: Parent management
 */

/**
 * @swagger
 * /api/parents:
 *   post:
 *     tags: [Parents]
 *     summary: Create a new parent
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               phone_number: { type: string }
 *               workplace: { type: string }
 *     responses:
 *       201: { description: Parent created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/parents", parentController.createParent);

/**
 * @swagger
 * /api/parents:
 *   get:
 *     tags: [Parents]
 *     summary: Get all parents
 *     responses:
 *       200: { description: A list of parents }
 *       500: { description: Internal server error }
 */
router.get("/parents", parentController.getParents);

/**
 * @swagger
 * /api/parents/search:
 *   get:
 *     tags: [Parents]
 *     summary: Search parents by first_name, last_name or phone_number
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Parents found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/parents/search", parentController.searchParents);

/**
 * @swagger
 * /api/parents/{id}:
 *   get:
 *     tags: [Parents]
 *     summary: Get a parent by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested parent }
 *       404: { description: Parent not found }
 *       500: { description: Internal server error }
 */
router.get("/parents/:id", parentController.getParentById);

/**
 * @swagger
 * /api/parents/{id}:
 *   put:
 *     tags: [Parents]
 *     summary: Update a parent by ID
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
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               phone_number: { type: string }
 *               workplace: { type: string }
 *     responses:
 *       200: { description: Parent updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Parent not found }
 *       500: { description: Internal server error }
 */
router.put("/parents/:id", parentController.updateParent);

/**
 * @swagger
 * /api/parents/{id}:
 *   delete:
 *     tags: [Parents]
 *     summary: Delete a parent by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Parent deleted successfully }
 *       404: { description: Parent not found }
 *       500: { description: Internal server error }
 */
router.delete("/parents/:id", parentController.deleteParent);

module.exports = router;