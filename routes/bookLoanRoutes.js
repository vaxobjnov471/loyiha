const express = require("express");
const router = express.Router();
const bookLoanController = require("../controller/bookLoan.controller");

/**
 * @swagger
 * tags:
 *   name: BookLoans
 *   description: Book loan management
 */

/**
 * @swagger
 * /api/book-loans:
 *   post:
 *     tags: [BookLoans]
 *     summary: Create a new book loan
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               book_id: { type: integer }
 *               student_id: { type: integer }
 *               borrowed_at: { type: string, format: date }
 *               due_date: { type: string, format: date }
 *               returned_at: { type: string, format: date }
 *     responses:
 *       201: { description: BookLoan created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/book-loans", bookLoanController.createBookLoan);

/**
 * @swagger
 * /api/book-loans:
 *   get:
 *     tags: [BookLoans]
 *     summary: Get all book loans
 *     responses:
 *       200: { description: A list of book loans }
 *       500: { description: Internal server error }
 */
router.get("/book-loans", bookLoanController.getBookLoans);

/**
 * @swagger
 * /api/book-loans/search:
 *   get:
 *     tags: [BookLoans]
 *     summary: Search book loans by book title
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: BookLoans found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/book-loans/search", bookLoanController.searchBookLoans);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   get:
 *     tags: [BookLoans]
 *     summary: Get a book loan by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested book loan }
 *       404: { description: BookLoan not found }
 *       500: { description: Internal server error }
 */
router.get("/book-loans/:id", bookLoanController.getBookLoanById);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   put:
 *     tags: [BookLoans]
 *     summary: Update a book loan by ID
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
 *               book_id: { type: integer }
 *               student_id: { type: integer }
 *               borrowed_at: { type: string, format: date }
 *               due_date: { type: string, format: date }
 *               returned_at: { type: string, format: date }
 *     responses:
 *       200: { description: BookLoan updated successfully }
 *       400: { description: Bad request }
 *       404: { description: BookLoan not found }
 *       500: { description: Internal server error }
 */
router.put("/book-loans/:id", bookLoanController.updateBookLoan);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   delete:
 *     tags: [BookLoans]
 *     summary: Delete a book loan by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: BookLoan deleted successfully }
 *       404: { description: BookLoan not found }
 *       500: { description: Internal server error }
 */
router.delete("/book-loans/:id", bookLoanController.deleteBookLoan);

module.exports = router;