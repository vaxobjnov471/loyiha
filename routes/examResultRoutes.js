const express = require("express");
const router = express.Router();
const examResultController = require("../controller/examResult.controller");

/**
 * @swagger
 * tags:
 *   name: ExamResults
 *   description: Exam result management
 */

/**
 * @swagger
 * /api/exam-results:
 *   post:
 *     tags: [ExamResults]
 *     summary: Create a new exam result
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               exam_id: { type: integer }
 *               student_id: { type: integer }
 *               score: { type: integer }
 *               is_retake: { type: boolean }
 *     responses:
 *       201: { description: ExamResult created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/exam-results", examResultController.createExamResult);

/**
 * @swagger
 * /api/exam-results:
 *   get:
 *     tags: [ExamResults]
 *     summary: Get all exam results
 *     responses:
 *       200: { description: A list of exam results }
 *       500: { description: Internal server error }
 */
router.get("/exam-results", examResultController.getExamResults);

/**
 * @swagger
 * /api/exam-results/search:
 *   get:
 *     tags: [ExamResults]
 *     summary: Search exam results by score
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: ExamResults found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/exam-results/search", examResultController.searchExamResults);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   get:
 *     tags: [ExamResults]
 *     summary: Get an exam result by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested exam result }
 *       404: { description: ExamResult not found }
 *       500: { description: Internal server error }
 */
router.get("/exam-results/:id", examResultController.getExamResultById);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   put:
 *     tags: [ExamResults]
 *     summary: Update an exam result by ID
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
 *               exam_id: { type: integer }
 *               student_id: { type: integer }
 *               score: { type: integer }
 *               is_retake: { type: boolean }
 *     responses:
 *       200: { description: ExamResult updated successfully }
 *       400: { description: Bad request }
 *       404: { description: ExamResult not found }
 *       500: { description: Internal server error }
 */
router.put("/exam-results/:id", examResultController.updateExamResult);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   delete:
 *     tags: [ExamResults]
 *     summary: Delete an exam result by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: ExamResult deleted successfully }
 *       404: { description: ExamResult not found }
 *       500: { description: Internal server error }
 */
router.delete("/exam-results/:id", examResultController.deleteExamResult);

module.exports = router;