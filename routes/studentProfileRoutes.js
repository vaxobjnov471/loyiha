const express = require("express");
const router = express.Router();
const studentProfileController = require("../controller/studentProfile.controller");

/**
 * @swagger
 * tags:
 *   name: StudentProfiles
 *   description: Student profile management
 */

/**
 * @swagger
 * /api/student-profiles:
 *   post:
 *     tags: [StudentProfiles]
 *     summary: Create a new student profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id: { type: integer }
 *               passport_series: { type: string }
 *               home_address: { type: string }
 *               city: { type: string }
 *               has_dormitory: { type: boolean }
 *               photo_url: { type: string }
 *     responses:
 *       201: { description: StudentProfile created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/student-profiles", studentProfileController.createStudentProfile);

/**
 * @swagger
 * /api/student-profiles:
 *   get:
 *     tags: [StudentProfiles]
 *     summary: Get all student profiles
 *     responses:
 *       200: { description: A list of student profiles }
 *       500: { description: Internal server error }
 */
router.get("/student-profiles", studentProfileController.getStudentProfiles);

/**
 * @swagger
 * /api/student-profiles/search:
 *   get:
 *     tags: [StudentProfiles]
 *     summary: Search student profiles by city or home_address
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: StudentProfiles found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/student-profiles/search", studentProfileController.searchStudentProfiles);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   get:
 *     tags: [StudentProfiles]
 *     summary: Get a student profile by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested student profile }
 *       404: { description: StudentProfile not found }
 *       500: { description: Internal server error }
 */
router.get("/student-profiles/:id", studentProfileController.getStudentProfileById);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   put:
 *     tags: [StudentProfiles]
 *     summary: Update a student profile by ID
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
 *               passport_series: { type: string }
 *               home_address: { type: string }
 *               city: { type: string }
 *               has_dormitory: { type: boolean }
 *               photo_url: { type: string }
 *     responses:
 *       200: { description: StudentProfile updated successfully }
 *       400: { description: Bad request }
 *       404: { description: StudentProfile not found }
 *       500: { description: Internal server error }
 */
router.put("/student-profiles/:id", studentProfileController.updateStudentProfile);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   delete:
 *     tags: [StudentProfiles]
 *     summary: Delete a student profile by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: StudentProfile deleted successfully }
 *       404: { description: StudentProfile not found }
 *       500: { description: Internal server error }
 */
router.delete("/student-profiles/:id", studentProfileController.deleteStudentProfile);

module.exports = router;