const express = require("express");
const router = express.Router();
const coursePrerequisiteController = require("../controller/coursePrerequisiteController");

/**
 * @swagger
 * tags:
 *   name: CoursePrerequisites
 *   description: Course prerequisite management
 */

/**
 * @swagger
 * /api/course-prerequisites:
 *   post:
 *     tags: [CoursePrerequisites]
 *     summary: Create a new course prerequisite
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               course_id: { type: integer }
 *               prerequisite_id: { type: integer }
 *     responses:
 *       201: { description: Course prerequisite created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/course-prerequisites", coursePrerequisiteController.createCoursePrerequisite);

/**
 * @swagger
 * /api/course-prerequisites:
 *   get:
 *     tags: [CoursePrerequisites]
 *     summary: Get all course prerequisites
 *     responses:
 *       200: { description: A list of course prerequisites }
 *       500: { description: Internal server error }
 */
router.get("/course-prerequisites", coursePrerequisiteController.getCoursePrerequisites);

/**
 * @swagger
 * /api/course-prerequisites/search:
 *   get:
 *     tags: [CoursePrerequisites]
 *     summary: Search course prerequisites by course name, code, or ID
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Course prerequisites found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/course-prerequisites/search", coursePrerequisiteController.searchCoursePrerequisites);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   get:
 *     tags: [CoursePrerequisites]
 *     summary: Get a course prerequisite by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested course prerequisite }
 *       404: { description: CoursePrerequisite not found }
 *       500: { description: Internal server error }
 */
router.get("/course-prerequisites/:id", coursePrerequisiteController.getCoursePrerequisiteById);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   put:
 *     tags: [CoursePrerequisites]
 *     summary: Update a course prerequisite by ID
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
 *               course_id: { type: integer }
 *               prerequisite_id: { type: integer }
 *     responses:
 *       200: { description: Course prerequisite updated successfully }
 *       400: { description: Bad request }
 *       404: { description: CoursePrerequisite not found }
 *       500: { description: Internal server error }
 */
router.put("/course-prerequisites/:id", coursePrerequisiteController.updateCoursePrerequisite);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   delete:
 *     tags: [CoursePrerequisites]
 *     summary: Delete a course prerequisite by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Course prerequisite deleted successfully }
 *       404: { description: CoursePrerequisite not found }
 *       500: { description: Internal server error }
 */
router.delete("/course-prerequisites/:id", coursePrerequisiteController.deleteCoursePrerequisite);

module.exports = router;
