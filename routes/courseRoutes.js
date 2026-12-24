const express = require("express");
const router = express.Router();
const courseController = require("../controller/course.controller");

/**
 * @swagger
 * tags:
 *   name: Courses
 *   description: Course management
 */

/**
 * @swagger
 * /api/courses:
 *   post:
 *     tags: [Courses]
 *     summary: Create a new course
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               department_id: { type: integer }
 *               code: { type: string }
 *               name: { type: string }
 *               credits: { type: integer }
 *               description: { type: string }
 *     responses:
 *       201: { description: Course created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/courses", courseController.createCourse);

/**
 * @swagger
 * /api/courses:
 *   get:
 *     tags: [Courses]
 *     summary: Get all courses
 *     responses:
 *       200: { description: A list of courses }
 *       500: { description: Internal server error }
 */
router.get("/courses", courseController.getCourses);

/**
 * @swagger
 * /api/courses/search:
 *   get:
 *     tags: [Courses]
 *     summary: Search courses by name or code
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Courses found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/courses/search", courseController.searchCourses);

/**
 * @swagger
 * /api/courses/{id}:
 *   get:
 *     tags: [Courses]
 *     summary: Get a course by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested course }
 *       404: { description: Course not found }
 *       500: { description: Internal server error }
 */
router.get("/courses/:id", courseController.getCourseById);

/**
 * @swagger
 * /api/courses/{id}:
 *   put:
 *     tags: [Courses]
 *     summary: Update a course by ID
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
 *               code: { type: string }
 *               name: { type: string }
 *               credits: { type: integer }
 *               description: { type: string }
 *     responses:
 *       200: { description: Course updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Course not found }
 *       500: { description: Internal server error }
 */
router.put("/courses/:id", courseController.updateCourse);

/**
 * @swagger
 * /api/courses/{id}:
 *   delete:
 *     tags: [Courses]
 *     summary: Delete a course by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Course deleted successfully }
 *       404: { description: Course not found }
 *       500: { description: Internal server error }
 */
router.delete("/courses/:id", courseController.deleteCourse);

module.exports = router;