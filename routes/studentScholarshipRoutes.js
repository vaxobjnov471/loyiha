const express = require("express");
const router = express.Router();
const studentScholarshipController = require("../controller/studentScholarship.controller");

/**
 * @swagger
 * tags:
 *   name: StudentScholarships
 *   description: Student scholarship management
 */

/**
 * @swagger
 * /api/student-scholarships:
 *   post:
 *     tags: [StudentScholarships]
 *     summary: Create a new student scholarship
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id: { type: integer }
 *               scholarship_id: { type: integer }
 *               semester_id: { type: integer }
 *               awarded_at: { type: string, format: date }
 *     responses:
 *       201: { description: StudentScholarship created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/student-scholarships", studentScholarshipController.createStudentScholarship);

/**
 * @swagger
 * /api/student-scholarships:
 *   get:
 *     tags: [StudentScholarships]
 *     summary: Get all student scholarships
 *     responses:
 *       200: { description: A list of student scholarships }
 *       500: { description: Internal server error }
 */
router.get("/student-scholarships", studentScholarshipController.getStudentScholarships);

/**
 * @swagger
 * /api/student-scholarships/search:
 *   get:
 *     tags: [StudentScholarships]
 *     summary: Search student scholarships by scholarship name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: StudentScholarships found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/student-scholarships/search", studentScholarshipController.searchStudentScholarships);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   get:
 *     tags: [StudentScholarships]
 *     summary: Get a student scholarship by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested student scholarship }
 *       404: { description: StudentScholarship not found }
 *       500: { description: Internal server error }
 */
router.get("/student-scholarships/:id", studentScholarshipController.getStudentScholarshipById);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   put:
 *     tags: [StudentScholarships]
 *     summary: Update a student scholarship by ID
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
 *               scholarship_id: { type: integer }
 *               semester_id: { type: integer }
 *               awarded_at: { type: string, format: date }
 *     responses:
 *       200: { description: StudentScholarship updated successfully }
 *       400: { description: Bad request }
 *       404: { description: StudentScholarship not found }
 *       500: { description: Internal server error }
 */
router.put("/student-scholarships/:id", studentScholarshipController.updateStudentScholarship);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   delete:
 *     tags: [StudentScholarships]
 *     summary: Delete a student scholarship by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: StudentScholarship deleted successfully }
 *       404: { description: StudentScholarship not found }
 *       500: { description: Internal server error }
 */
router.delete("/student-scholarships/:id", studentScholarshipController.deleteStudentScholarship);

module.exports = router;