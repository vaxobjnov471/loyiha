const express = require("express");
const router = express.Router();
const libraryBookController = require("../controller/libraryBook.controller");

/**
 * @swagger
 * tags:
 *   name: LibraryBooks
 *   description: Library book management
 */

/**
 * @swagger
 * /api/library-books:
 *   post:
 *     tags: [LibraryBooks]
 *     summary: Create a new library book
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               author: { type: string }
 *               isbn: { type: string }
 *               published_year: { type: integer }
 *               copies_total: { type: integer }
 *     responses:
 *       201: { description: LibraryBook created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/library-books", libraryBookController.createLibraryBook);

/**
 * @swagger
 * /api/library-books:
 *   get:
 *     tags: [LibraryBooks]
 *     summary: Get all library books
 *     responses:
 *       200: { description: A list of library books }
 *       500: { description: Internal server error }
 */
router.get("/library-books", libraryBookController.getLibraryBooks);

/**
 * @swagger
 * /api/library-books/search:
 *   get:
 *     tags: [LibraryBooks]
 *     summary: Search library books by title, author or isbn
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: LibraryBooks found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/library-books/search", libraryBookController.searchLibraryBooks);

/**
 * @swagger
 * /api/library-books/{id}:
 *   get:
 *     tags: [LibraryBooks]
 *     summary: Get a library book by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested library book }
 *       404: { description: LibraryBook not found }
 *       500: { description: Internal server error }
 */
router.get("/library-books/:id", libraryBookController.getLibraryBookById);

/**
 * @swagger
 * /api/library-books/{id}:
 *   put:
 *     tags: [LibraryBooks]
 *     summary: Update a library book by ID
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
 *               title: { type: string }
 *               author: { type: string }
 *               isbn: { type: string }
 *               published_year: { type: integer }
 *               copies_total: { type: integer }
 *     responses:
 *       200: { description: LibraryBook updated successfully }
 *       400: { description: Bad request }
 *       404: { description: LibraryBook not found }
 *       500: { description: Internal server error }
 */
router.put("/library-books/:id", libraryBookController.updateLibraryBook);

/**
 * @swagger
 * /api/library-books/{id}:
 *   delete:
 *     tags: [LibraryBooks]
 *     summary: Delete a library book by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: LibraryBook deleted successfully }
 *       404: { description: LibraryBook not found }
 *       500: { description: Internal server error }
 */
router.delete("/library-books/:id", libraryBookController.deleteLibraryBook);

module.exports = router;