const express = require("express");
const router = express.Router();
const enrollmentController = require("../controller/enrollment.controller");

/**
 * @swagger
 * tags:
 *   name: Enrollments
 *   description: Enrollment management
 */

/**
 * @swagger
 * /api/enrollments:
 *   post:
 *     tags: [Enrollments]
 *     summary: Create a new enrollment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id: { type: integer }
 *               offering_id: { type: integer }
 *               enrolled_at: { type: string, format: date }
 *               final_grade: { type: integer }
 *     responses:
 *       201: { description: Enrollment created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/enrollments", enrollmentController.createEnrollment);

/**
 * @swagger
 * /api/enrollments:
 *   get:
 *     tags: [Enrollments]
 *     summary: Get all enrollments
 *     responses:
 *       200: { description: A list of enrollments }
 *       500: { description: Internal server error }
 */
router.get("/enrollments", enrollmentController.getEnrollments);

/**
 * @swagger
 * /api/enrollments/search:
 *   get:
 *     tags: [Enrollments]
 *     summary: Search enrollments by student first_name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Enrollments found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/enrollments/search", enrollmentController.searchEnrollments);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   get:
 *     tags: [Enrollments]
 *     summary: Get an enrollment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested enrollment }
 *       404: { description: Enrollment not found }
 *       500: { description: Internal server error }
 */
router.get("/enrollments/:id", enrollmentController.getEnrollmentById);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   put:
 *     tags: [Enrollments]
 *     summary: Update an enrollment by ID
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
 *               student_id: { type: integer }
 *               offering_id: { type: integer }
 *               enrolled_at: { type: string, format: date }
 *               final_grade: { type: integer }
 *     responses:
 *       200: { description: Enrollment updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Enrollment not found }
 *       500: { description: Internal server error }
 */
router.put("/enrollments/:id", enrollmentController.updateEnrollment);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   delete:
 *     tags: [Enrollments]
 *     summary: Delete an enrollment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Enrollment deleted successfully }
 *       404: { description: Enrollment not found }
 *       500: { description: Internal server error }
 */
router.delete("/enrollments/:id", enrollmentController.deleteEnrollment);

module.exports = router;