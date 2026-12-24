const express = require("express");
const router = express.Router();
const buildingController = require("../controller/building.controller");

/**
 * @swagger
 * tags:
 *   name: Buildings
 *   description: Building management
 */

/**
 * @swagger
 * /api/buildings:
 *   post:
 *     tags: [Buildings]
 *     summary: Create a new building
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               address: { type: string }
 *               floors: { type: integer }
 *     responses:
 *       201: { description: Building created successfully }
 *       400: { description: Bad request }
 *       500: { description: Internal server error }
 */
router.post("/buildings", buildingController.createBuilding);

/**
 * @swagger
 * /api/buildings:
 *   get:
 *     tags: [Buildings]
 *     summary: Get all buildings
 *     responses:
 *       200: { description: A list of buildings }
 *       500: { description: Internal server error }
 */
router.get("/buildings", buildingController.getBuildings);

/**
 * @swagger
 * /api/buildings/search:
 *   get:
 *     tags: [Buildings]
 *     summary: Search buildings by name or address
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Buildings found }
 *       400: { description: Search query is required }
 *       500: { description: Server error }
 */
router.get("/buildings/search", buildingController.searchBuildings);

/**
 * @swagger
 * /api/buildings/{id}:
 *   get:
 *     tags: [Buildings]
 *     summary: Get a building by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: The requested building }
 *       404: { description: Building not found }
 *       500: { description: Internal server error }
 */
router.get("/buildings/:id", buildingController.getBuildingById);

/**
 * @swagger
 * /api/buildings/{id}:
 *   put:
 *     tags: [Buildings]
 *     summary: Update a building by ID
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
 *               name: { type: string }
 *               address: { type: string }
 *               floors: { type: integer }
 *     responses:
 *       200: { description: Building updated successfully }
 *       400: { description: Bad request }
 *       404: { description: Building not found }
 *       500: { description: Internal server error }
 */
router.put("/buildings/:id", buildingController.updateBuilding);

/**
 * @swagger
 * /api/buildings/{id}:
 *   delete:
 *     tags: [Buildings]
 *     summary: Delete a building by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Building deleted successfully }
 *       404: { description: Building not found }
 *       500: { description: Internal server error }
 */
router.delete("/buildings/:id", buildingController.deleteBuilding);

module.exports = router;