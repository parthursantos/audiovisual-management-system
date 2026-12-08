import express from "express";

import eventController from "../controllers/eventController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, eventController.createRequest)

router.get("/mine", authMiddleware, eventController.mineRequest)

router.get("/", authMiddleware, adminMiddleware,  eventController.getRequests)

export default router;
