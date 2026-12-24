const express = require("express");
const router = express.Router();
const courseOfferingController = require("../controller/courseOffering.controller");

/**
 * @swagger
 * tags:
 *   name: CourseOfferings
 *   description: Course offering management
 */

/**
 * @swagger
 * /api/course-offerings:
 *   post:
 *     tags: [CourseOfferings]
 *     summary: Create a new course offering
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               course_id: { type: integer }
 *               semester_id: { type: integer }
 *               teacher_id: { type: integer }
 *               max_students: { type: integer }
 *     responses:
 *       201: { description: CourseOffering created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/course-offerings", courseOfferingController.createCourseOffering);

/**
 * @swagger
 * /api/course-offerings:
 *   get:
 *     tags: [CourseOfferings]
 *     summary: Get all course offerings
 *     responses:
 *       200: { description: A list of course offerings }
 *       500: { description: Internal server error }
 */
router.get("/course-offerings", courseOfferingController.getCourseOfferings);

/**
 * @swagger
 * /api/course-offerings/search:
 *   get:
 *     tags: [CourseOfferings]
 *     summary: Search course offerings by course name
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: CourseOfferings found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/course-offerings/search", courseOfferingController.searchCourseOfferings);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   get:
 *     tags: [CourseOfferings]
 *     summary: Get a course offering by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested course offering }
 *       404: { description: CourseOffering not found }
 *       500: { description: Internal server error }
 */
router.get("/course-offerings/:id", courseOfferingController.getCourseOfferingById);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   put:
 *     tags: [CourseOfferings]
 *     summary: Update a course offering by ID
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
 *               semester_id: { type: integer }
 *               teacher_id: { type: integer }
 *               max_students: { type: integer }
 *     responses:
 *       200: { description: CourseOffering updated successfully }
 *       400: { description: Bad request }
 *       404: { description: CourseOffering not found }
 *       500: { description: Internal server error }
 */
router.put("/course-offerings/:id", courseOfferingController.updateCourseOffering);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   delete:
 *     tags: [CourseOfferings]
 *     summary: Delete a course offering by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: CourseOffering deleted successfully }
 *       404: { description: CourseOffering not found }
 *       500: { description: Internal server error }
 */
router.delete("/course-offerings/:id", courseOfferingController.deleteCourseOffering);

module.exports = router;    