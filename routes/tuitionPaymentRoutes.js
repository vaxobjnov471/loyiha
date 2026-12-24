const express = require("express");
const router = express.Router();
const tuitionPaymentController = require("../controller/tuitionPayment.controller");

/**
 * @swagger
 * tags:
 *   name: TuitionPayments
 *   description: Tuition payment management
 */

/**
 * @swagger
 * /api/tuition-payments:
 *   post:
 *     tags: [TuitionPayments]
 *     summary: Create a new tuition payment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               student_id: { type: integer }
 *               semester_id: { type: integer }
 *               amount: { type: number }
 *               method: { type: string }
 *               paid_at: { type: string, format: date }
 *     responses:
 *       201: { description: TuitionPayment created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/tuition-payments", tuitionPaymentController.createTuitionPayment);

/**
 * @swagger
 * /api/tuition-payments:
 *   get:
 *     tags: [TuitionPayments]
 *     summary: Get all tuition payments
 *     responses:
 *       200: { description: A list of tuition payments }
 *       500: { description: Internal server error }
 */
router.get("/tuition-payments", tuitionPaymentController.getTuitionPayments);

/**
 * @swagger
 * /api/tuition-payments/search:
 *   get:
 *     tags: [TuitionPayments]
 *     summary: Search tuition payments by method
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: TuitionPayments found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/tuition-payments/search", tuitionPaymentController.searchTuitionPayments);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   get:
 *     tags: [TuitionPayments]
 *     summary: Get a tuition payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested tuition payment }
 *       404: { description: TuitionPayment not found }
 *       500: { description: Internal server error }
 */
router.get("/tuition-payments/:id", tuitionPaymentController.getTuitionPaymentById);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   put:
 *     tags: [TuitionPayments]
 *     summary: Update a tuition payment by ID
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
 *               semester_id: { type: integer }
 *               amount: { type: number }
 *               method: { type: string }
 *               paid_at: { type: string, format: date }
 *     responses:
 *       200: { description: TuitionPayment updated successfully }
 *       400: { description: Bad request }
 *       404: { description: TuitionPayment not found }
 *       500: { description: Internal server error }
 */
router.put("/tuition-payments/:id", tuitionPaymentController.updateTuitionPayment);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   delete:
 *     tags: [TuitionPayments]
 *     summary: Delete a tuition payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: TuitionPayment deleted successfully }
 *       404: { description: TuitionPayment not found }
 *       500: { description: Internal server error }
 */
router.delete("/tuition-payments/:id", tuitionPaymentController.deleteTuitionPayment);

module.exports = router;