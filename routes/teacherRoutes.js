const express = require("express");
const router = express.Router();
const teacherController = require("../controller/teacher.controller");

/**
 * @swagger
 * tags:
 *   name: Teachers
 *   description: Teacher management
 */

/**
 * @swagger
 * /api/teachers:
 *   post:
 *     tags: [Teachers]
 *     summary: Create a new teacher
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               department_id: { type: integer }
 *               supervisor_id: { type: integer }
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               academic_degree: { type: string }
 *               email: { type: string }
 *               phone_number: { type: string }
 *               hire_date: { type: string, format: date }
 *               salary: { type: number }
 *     responses:
 *       201: { description: Teacher created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/teachers", teacherController.createTeacher);

/**
 * @swagger
 * /api/teachers:
 *   get:
 *     tags: [Teachers]
 *     summary: Get all teachers
 *     responses:
 *       200: { description: A list of teachers }
 *       500: { description: Internal server error }
 */
router.get("/teachers", teacherController.getTeachers);

/**
 * @swagger
 * /api/teachers/search:
 *   get:
 *     tags: [Teachers]
 *     summary: Search teachers by first_name, last_name or email
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Teachers found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/teachers/search", teacherController.searchTeachers);

/**
 * @swagger
 * /api/teachers/{id}:
 *   get:
 *     tags: [Teachers]
 *     summary: Get a teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested teacher }
 *       404: { description: Teacher not found }
 *       500: { description: Internal server error }
 */
router.get("/teachers/:id", teacherController.getTeacherById);

/**
 * @swagger
 * /api/teachers/{id}:
 *   put:
 *     tags: [Teachers]
 *     summary: Update a teacher by ID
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
 *               supervisor_id: { type: integer }
 *               first_name: { type: string }
 *               last_name: { type: string }
 *               academic_degree: { type: string }
 *               email: { type: string }
 *               phone_number: { type: string }
 *               hire_date: { type: string, format: date }
 *               salary: { type: number }
 *     responses:
 *       200: { description: Teacher updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Teacher not found }
 *       500: { description: Internal server error }
 */
router.put("/teachers/:id", teacherController.updateTeacher);

/**
 * @swagger
 * /api/teachers/{id}:
 *   delete:
 *     tags: [Teachers]
 *     summary: Delete a teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Teacher deleted successfully }
 *       404: { description: Teacher not found }
 *       500: { description: Internal server error }
 */
router.delete("/teachers/:id", teacherController.deleteTeacher);

module.exports = router;