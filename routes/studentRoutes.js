const express = require("express");
const router = express.Router();
const studentController = require("../controller/student.controller");

/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Student management
 */

/**
 * @swagger
 * /api/students:
 *   post:
 *     tags: [Students]
 *     summary: Create a new student
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               group_id: { type: integer }
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               birth_date: { type: string, format: date }
 *               gender: { type: string }
 *               email: { type: string }
 *               phone_number: { type: string }
 *               enrolled_at: { type: string, format: date }
 *               status: { type: string }
 *     responses:
 *       201: { description: Student created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/students", studentController.createStudent);

/**
 * @swagger
 * /api/students:
 *   get:
 *     tags: [Students]
 *     summary: Get all students
 *     responses:
 *       200: { description: A list of students }
 *       500: { description: Internal server error }
 */
router.get("/students", studentController.getStudents);

/**
 * @swagger
 * /api/students/search:
 *   get:
 *     tags: [Students]
 *     summary: Search students by first_name, last_name or email
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Students found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/students/search", studentController.searchStudents);

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     tags: [Students]
 *     summary: Get a student by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested student }
 *       404: { description: Student not found }
 *       500: { description: Internal server error }
 */
router.get("/students/:id", studentController.getStudentById);

/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     tags: [Students]
 *     summary: Update a student by ID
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
 *               group_id: { type: integer }
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               birth_date: { type: string, format: date }
 *               gender: { type: string }
 *               email: { type: string }
 *               phone_number: { type: string }
 *               enrolled_at: { type: string, format: date }
 *               status: { type: string }
 *     responses:
 *       200: { description: Student updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Student not found }
 *       500: { description: Internal server error }
 */
router.put("/students/:id", studentController.updateStudent);

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     tags: [Students]
 *     summary: Delete a student by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Student deleted successfully }
 *       404: { description: Student not found }
 *       500: { description: Internal server error }
 */
router.delete("/students/:id", studentController.deleteStudent);

module.exports = router;