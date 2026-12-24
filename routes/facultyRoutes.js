const express = require("express");
const router = express.Router();
const facultyController = require("../controller/faculty.controller");

/**
 * @swagger
 * tags:
 *   name: Faculties
 *   description: Faculty management
 */

/**
 * @swagger
 * /api/faculties:
 *   post:
 *     tags: [Faculties]
 *     summary: Create a new faculty
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               dean_name: { type: string }
 *               phone_number: { type: string }
 *               founded_year: { type: integer }
 *     responses:
 *       201: { description: Faculty created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/faculties", facultyController.createFaculty);

/**
 * @swagger
 * /api/faculties:
 *   get:
 *     tags: [Faculties]
 *     summary: Get all faculties
 *     responses:
 *       200: { description: A list of faculties }
 *       500: { description: Internal server error }
 */
router.get("/faculties", facultyController.getFaculties);

/**
 * @swagger
 * /api/faculties/search:
 *   get:
 *     tags: [Faculties]
 *     summary: Search faculties by name or dean_name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Faculties found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/faculties/search", facultyController.searchFaculties);

/**
 * @swagger
 * /api/faculties/{id}:
 *   get:
 *     tags: [Faculties]
 *     summary: Get a faculty by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested faculty }
 *       404: { description: Faculty not found }
 *       500: { description: Internal server error }
 */
router.get("/faculties/:id", facultyController.getFacultyById);

/**
 * @swagger
 * /api/faculties/{id}:
 *   put:
 *     tags: [Faculties]
 *     summary: Update a faculty by ID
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
 *               name: { type: string }
 *               dean_name: { type: string }
 *               phone_number: { type: string }
 *               founded_year: { type: integer }
 *     responses:
 *       200: { description: Faculty updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Faculty not found }
 *       500: { description: Internal server error }
 */
router.put("/faculties/:id", facultyController.updateFaculty);

/**
 * @swagger
 * /api/faculties/{id}:
 *   delete:
 *     tags: [Faculties]
 *     summary: Delete a faculty by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Faculty deleted successfully }
 *       404: { description: Faculty not found }
 *       500: { description: Internal server error }
 */
router.delete("/faculties/:id", facultyController.deleteFaculty);

module.exports = router;