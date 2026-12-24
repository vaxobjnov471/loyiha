const express = require("express");
const router = express.Router();
const roomController = require("../controller/room.controller");

/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: Room management
 */

/**
 * @swagger
 * /api/rooms:
 *   post:
 *     tags: [Rooms]
 *     summary: Create a new room
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               building_id: { type: integer }
 *               room_number: { type: string }
 *               capacity: { type: integer }
 *               room_type: { type: string }
 *               has_projector: { type: boolean }
 *     responses:
 *       201: { description: Room created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/rooms", roomController.createRoom);

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     tags: [Rooms]
 *     summary: Get all rooms
 *     responses:
 *       200: { description: A list of rooms }
 *       500: { description: Internal server error }
 */
router.get("/rooms", roomController.getRooms);

/**
 * @swagger
 * /api/rooms/search:
 *   get:
 *     tags: [Rooms]
 *     summary: Search rooms by room_number or room_type
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Rooms found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/rooms/search", roomController.searchRooms);

/**
 * @swagger
 * /api/rooms/{id}:
 *   get:
 *     tags: [Rooms]
 *     summary: Get a room by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested room }
 *       404: { description: Room not found }
 *       500: { description: Internal server error }
 */
router.get("/rooms/:id", roomController.getRoomById);

/**
 * @swagger
 * /api/rooms/{id}:
 *   put:
 *     tags: [Rooms]
 *     summary: Update a room by ID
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
 *               building_id: { type: integer }
 *               room_number: { type: string }
 *               capacity: { type: integer }
 *               room_type: { type: string }
 *               has_projector: { type: boolean }
 *     responses:
 *       200: { description: Room updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Room not found }
 *       500: { description: Internal server error }
 */
router.put("/rooms/:id", roomController.updateRoom);

/**
 * @swagger
 * /api/rooms/{id}:
 *   delete:
 *     tags: [Rooms]
 *     summary: Delete a room by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Room deleted successfully }
 *       404: { description: Room not found }
 *       500: { description: Internal server error }
 */
router.delete("/rooms/:id", roomController.deleteRoom);

module.exports = router;