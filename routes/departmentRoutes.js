const express = require("express");
const router = express.Router();
const departmentController = require("../controller/department.controller");

/**
 * @swagger
 * tags:
 *   name: Departments
 *   description: Department management
 */

/**
 * @swagger
 * /api/departments:
 *   post:
 *     tags: [Departments]
 *     summary: Create a new department
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               faculty_id: { type: integer }
 *               name: { type: string }
 *               phone_number: { type: string }
 *     responses:
 *       201: { description: Department created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/departments", departmentController.createDepartment);

/**
 * @swagger
 * /api/departments:
 *   get:
 *     tags: [Departments]
 *     summary: Get all departments
 *     responses:
 *       200: { description: A list of departments }
 *       500: { description: Internal server error }
 */
router.get("/departments", departmentController.getDepartments);

/**
 * @swagger
 * /api/departments/search:
 *   get:
 *     tags: [Departments]
 *     summary: Search departments by name or phone_number
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Departments found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/departments/search", departmentController.searchDepartments);

/**
 * @swagger
 * /api/departments/{id}:
 *   get:
 *     tags: [Departments]
 *     summary: Get a department by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested department }
 *       404: { description: Department not found }
 *       500: { description: Internal server error }
 */
router.get("/departments/:id", departmentController.getDepartmentById);

/**
 * @swagger
 * /api/departments/{id}:
 *   put:
 *     tags: [Departments]
 *     summary: Update a department by ID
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
 *               faculty_id: { type: integer }
 *               name: { type: string }
 *               phone_number: { type: string }
 *     responses:
 *       200: { description: Department updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Department not found }
 *       500: { description: Internal server error }
 */
router.put("/departments/:id", departmentController.updateDepartment);

/**
 * @swagger
 * /api/departments/{id}:
 *   delete:
 *     tags: [Departments]
 *     summary: Delete a department by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Department deleted successfully }
 *       404: { description: Department not found }
 *       500: { description: Internal server error }
 */
router.delete("/departments/:id", departmentController.deleteDepartment);

module.exports = router;