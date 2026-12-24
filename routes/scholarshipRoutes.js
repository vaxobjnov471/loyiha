const express = require("express");
const router = express.Router();
const scholarshipController = require("../controller/scholarship.controller");

/**
 * @swagger
 * tags:
 *   name: Scholarships
 *   description: Scholarship management
 */

/**
 * @swagger
 * /api/scholarships:
 *   post:
 *     tags: [Scholarships]
 *     summary: Create a new scholarship
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               monthly_amount: { type: number }
 *               min_gpa: { type: number }
 *     responses:
 *       201: { description: Scholarship created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/scholarships", scholarshipController.createScholarship);

/**
 * @swagger
 * /api/scholarships:
 *   get:
 *     tags: [Scholarships]
 *     summary: Get all scholarships
 *     responses:
 *       200: { description: A list of scholarships }
 *       500: { description: Internal server error }
 */
router.get("/scholarships", scholarshipController.getScholarships);

/**
 * @swagger
 * /api/scholarships/search:
 *   get:
 *     tags: [Scholarships]
 *     summary: Search scholarships by name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Scholarships found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/scholarships/search", scholarshipController.searchScholarships);

/**
 * @swagger
 * /api/scholarships/{id}:
 *   get:
 *     tags: [Scholarships]
 *     summary: Get a scholarship by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested scholarship }
 *       404: { description: Scholarship not found }
 *       500: { description: Internal server error }
 */
router.get("/scholarships/:id", scholarshipController.getScholarshipById);

/**
 * @swagger
 * /api/scholarships/{id}:
 *   put:
 *     tags: [Scholarships]
 *     summary: Update a scholarship by ID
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
 *               monthly_amount: { type: number }
 *               min_gpa: { type: number }
 *     responses:
 *       200: { description: Scholarship updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Scholarship not found }
 *       500: { description: Internal server error }
 */
router.put("/scholarships/:id", scholarshipController.updateScholarship);

/**
 * @swagger
 * /api/scholarships/{id}:
 *   delete:
 *     tags: [Scholarships]
 *     summary: Delete a scholarship by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Scholarship deleted successfully }
 *       404: { description: Scholarship not found }
 *       500: { description: Internal server error }
 */
router.delete("/scholarships/:id", scholarshipController.deleteScholarship);

module.exports = router;