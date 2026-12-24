const express = require("express");
const router = express.Router();
const lessonController = require("../controller/lesson.controller");

/**
 * @swagger
 * tags:
 *   name: Lessons
 *   description: Lesson management
 */

/**
 * @swagger
 * /api/lessons:
 *   post:
 *     tags: [Lessons]
 *     summary: Create a new lesson
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               offering_id: { type: integer }
 *               room_id: { type: integer }
 *               lesson_date: { type: string, format: date }
 *               topic: { type: string }
 *               lesson_type: { type: string }
 *     responses:
 *       201: { description: Lesson created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/lessons", lessonController.createLesson);

/**
 * @swagger
 * /api/lessons:
 *   get:
 *     tags: [Lessons]
 *     summary: Get all lessons
 *     responses:
 *       200: { description: A list of lessons }
 *       500: { description: Internal server error }
 */
router.get("/lessons", lessonController.getLessons);

/**
 * @swagger
 * /api/lessons/search:
 *   get:
 *     tags: [Lessons]
 *     summary: Search lessons by topic or lesson_type
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Lessons found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/lessons/search", lessonController.searchLessons);

/**
 * @swagger
 * /api/lessons/{id}:
 *   get:
 *     tags: [Lessons]
 *     summary: Get a lesson by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested lesson }
 *       404: { description: Lesson not found }
 *       500: { description: Internal server error }
 */
router.get("/lessons/:id", lessonController.getLessonById);

/**
 * @swagger
 * /api/lessons/{id}:
 *   put:
 *     tags: [Lessons]
 *     summary: Update a lesson by ID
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
 *               offering_id: { type: integer }
 *               room_id: { type: integer }
 *               lesson_date: { type: string, format: date }
 *               topic: { type: string }
 *               lesson_type: { type: string }
 *     responses:
 *       200: { description: Lesson updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Lesson not found }
 *       500: { description: Internal server error }
 */
router.put("/lessons/:id", lessonController.updateLesson);

/**
 * @swagger
 * /api/lessons/{id}:
 *   delete:
 *     tags: [Lessons]
 *     summary: Delete a lesson by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Lesson deleted successfully }
 *       404: { description: Lesson not found }
 *       500: { description: Internal server error }
 */
router.delete("/lessons/:id", lessonController.deleteLesson);

module.exports = router;