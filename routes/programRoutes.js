const express = require("express");
const router = express.Router();
const programController = require("../controller/program.controller");

/**
 * @swagger
 * tags:
 *   name: Programs
 *   description: Program management
 */

/**
 * @swagger
 * /api/programs:
 *   post:
 *     tags: [Programs]
 *     summary: Create a new program
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               department_id: { type: integer }
 *               name: { type: string }
 *               degree_level: { type: string }
 *               duration_years: { type: integer }
 *               yearly_fee: { type: number }
 *     responses:
 *       201: { description: Program created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/programs", programController.createProgram);

/**
 * @swagger
 * /api/programs:
 *   get:
 *     tags: [Programs]
 *     summary: Get all programs
 *     responses:
 *       200: { description: A list of programs }
 *       500: { description: Internal server error }
 */
router.get("/programs", programController.getPrograms);

/**
 * @swagger
 * /api/programs/search:
 *   get:
 *     tags: [Programs]
 *     summary: Search programs by name or degree_level
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Programs found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/programs/search", programController.searchPrograms);

/**
 * @swagger
 * /api/programs/{id}:
 *   get:
 *     tags: [Programs]
 *     summary: Get a program by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested program }
 *       404: { description: Program not found }
 *       500: { description: Internal server error }
 */
router.get("/programs/:id", programController.getProgramById);

/**
 * @swagger
 * /api/programs/{id}:
 *   put:
 *     tags: [Programs]
 *     summary: Update a program by ID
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
 *               department_id: { type: integer }
 *               name: { type: string }
 *               degree_level: { type: string }
 *               duration_years: { type: integer }
 *               yearly_fee: { type: number }
 *     responses:
 *       200: { description: Program updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Program not found }
 *       500: { description: Internal server error }
 */
router.put("/programs/:id", programController.updateProgram);

/**
 * @swagger
 * /api/programs/{id}:
 *   delete:
 *     tags: [Programs]
 *     summary: Delete a program by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Program deleted successfully }
 *       404: { description: Program not found }
 *       500: { description: Internal server error }
 */
router.delete("/programs/:id", programController.deleteProgram);

module.exports = router;