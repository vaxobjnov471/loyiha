const express = require("express");
const router = express.Router();
const assignmentController = require("../controller/assignment.controller");

/**
 * @swagger
 * tags:
 *   name: Assignments
 *   description: Assignment management
 */

/**
 * @swagger
 * /api/assignments:
 *   post:
 *     tags: [Assignments]
 *     summary: Create a new assignment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               offering_id: { type: integer }
 *               title: { type: string }
 *               description: { type: string }
 *               deadline: { type: string, format: date }
 *               max_score: { type: integer }
 *     responses:
 *       201: { description: Assignment created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/assignments", assignmentController.createAssignment);

/**
 * @swagger
 * /api/assignments:
 *   get:
 *     tags: [Assignments]
 *     summary: Get all assignments
 *     responses:
 *       200: { description: A list of assignments }
 *       500: { description: Internal server error }
 */
router.get("/assignments", assignmentController.getAssignments);

/**
 * @swagger
 * /api/assignments/search:
 *   get:
 *     tags: [Assignments]
 *     summary: Search assignments by title
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Assignments found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/assignments/search", assignmentController.searchAssignments);

/**
 * @swagger
 * /api/assignments/{id}:
 *   get:
 *     tags: [Assignments]
 *     summary: Get an assignment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested assignment }
 *       404: { description: Assignment not found }
 *       500: { description: Internal server error }
 */
router.get("/assignments/:id", assignmentController.getAssignmentById);

/**
 * @swagger
 * /api/assignments/{id}:
 *   put:
 *     tags: [Assignments]
 *     summary: Update an assignment by ID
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
 *               title: { type: string }
 *               description: { type: string }
 *               deadline: { type: string, format: date }
 *               max_score: { type: integer }
 *     responses:
 *       200: { description: Assignment updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Assignment not found }
 *       500: { description: Internal server error }
 */
router.put("/assignments/:id", assignmentController.updateAssignment);

/**
 * @swagger
 * /api/assignments/{id}:
 *   delete:
 *     tags: [Assignments]
 *     summary: Delete an assignment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Assignment deleted successfully }
 *       404: { description: Assignment not found }
 *       500: { description: Internal server error }
 */
router.delete("/assignments/:id", assignmentController.deleteAssignment);

module.exports = router;