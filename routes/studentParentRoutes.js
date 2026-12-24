const express = require("express");
const router = express.Router();
const studentParentController = require("../controller/studentParent.controller");

/**
 * @swagger
 * tags:
 *   name: StudentParents
 *   description: Student-Parent relationship management
 */

/**
 * @swagger
 * /api/student-parents:
 *   post:
 *     tags: [StudentParents]
 *     summary: Create a new student-parent relation
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id: { type: integer }
 *               parent_id: { type: integer }
 *               relation: { type: string }
 *     responses:
 *       201: { description: StudentParent created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/student-parents", studentParentController.createStudentParent);

/**
 * @swagger
 * /api/student-parents:
 *   get:
 *     tags: [StudentParents]
 *     summary: Get all student-parent relations
 *     responses:
 *       200: { description: A list of student-parent relations }
 *       500: { description: Internal server error }
 */
router.get("/student-parents", studentParentController.getStudentParents);

/**
 * @swagger
 * /api/student-parents/search:
 *   get:
 *     tags: [StudentParents]
 *     summary: Search student-parent relations by relation
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: StudentParents found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/student-parents/search", studentParentController.searchStudentParents);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   get:
 *     tags: [StudentParents]
 *     summary: Get a student-parent relation by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested student-parent relation }
 *       404: { description: StudentParent not found }
 *       500: { description: Internal server error }
 */
router.get("/student-parents/:id", studentParentController.getStudentParentById);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   put:
 *     tags: [StudentParents]
 *     summary: Update a student-parent relation by ID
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
 *               parent_id: { type: integer }
 *               relation: { type: string }
 *     responses:
 *       200: { description: StudentParent updated successfully }
 *       400: { description: Bad request }
 *       404: { description: StudentParent not found }
 *       500: { description: Internal server error }
 */
router.put("/student-parents/:id", studentParentController.updateStudentParent);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   delete:
 *     tags: [StudentParents]
 *     summary: Delete a student-parent relation by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: StudentParent deleted successfully }
 *       404: { description: StudentParent not found }
 *       500: { description: Internal server error }
 */
router.delete("/student-parents/:id", studentParentController.deleteStudentParent);

module.exports = router;