const express = require("express");
const router = express.Router();
const submissionController = require("../controller/submission.controller");

/**
 * @swagger
 * tags:
 *   name: Submissions
 *   description: Submission management
 */

/**
 * @swagger
 * /api/submissions:
 *   post:
 *     tags: [Submissions]
 *     summary: Create a new submission
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               assignment_id: { type: integer }
 *               student_id: { type: integer }
 *               submitted_at: { type: string, format: date }
 *               file_url: { type: string }
 *               score: { type: integer }
 *     responses:
 *       201: { description: Submission created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/submissions", submissionController.createSubmission);

/**
 * @swagger
 * /api/submissions:
 *   get:
 *     tags: [Submissions]
 *     summary: Get all submissions
 *     responses:
 *       200: { description: A list of submissions }
 *       500: { description: Internal server error }
 */
router.get("/submissions", submissionController.getSubmissions);

/**
 * @swagger
 * /api/submissions/search:
 *   get:
 *     tags: [Submissions]
 *     summary: Search submissions by file_url
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Submissions found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/submissions/search", submissionController.searchSubmissions);

/**
 * @swagger
 * /api/submissions/{id}:
 *   get:
 *     tags: [Submissions]
 *     summary: Get a submission by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested submission }
 *       404: { description: Submission not found }
 *       500: { description: Internal server error }
 */
router.get("/submissions/:id", submissionController.getSubmissionById);

/**
 * @swagger
 * /api/submissions/{id}:
 *   put:
 *     tags: [Submissions]
 *     summary: Update a submission by ID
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
 *               assignment_id: { type: integer }
 *               student_id: { type: integer }
 *               submitted_at: { type: string, format: date }
 *               file_url: { type: string }
 *               score: { type: integer }
 *     responses:
 *       200: { description: Submission updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Submission not found }
 *       500: { description: Internal server error }
 */
router.put("/submissions/:id", submissionController.updateSubmission);

/**
 * @swagger
 * /api/submissions/{id}:
 *   delete:
 *     tags: [Submissions]
 *     summary: Delete a submission by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Submission deleted successfully }
 *       404: { description: Submission not found }
 *       500: { description: Internal server error }
 */
router.delete("/submissions/:id", submissionController.deleteSubmission);

module.exports = router;