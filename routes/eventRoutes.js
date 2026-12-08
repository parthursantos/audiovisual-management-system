import express from "express";

import eventController from "../controllers/eventController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, eventController.createRequest);

router.get("/mine", authMiddleware, eventController.mineRequest);

router.get("/", authMiddleware, eventController.getRequests);

router.get("/:id/info", authMiddleware, eventController.getById);

router.get("/type/:types", authMiddleware, eventController.getEventByType)

// router.get("/total", authMiddleware, eventController.getLucroTotal)

router.put("/:id/upd", authMiddleware, eventController.updateRequest)

// router.put("/:id/budget/update", authMiddleware, eventController.updateBudget)

router.patch("/:id/status", authMiddleware, eventController.updateEventStatus)

router.delete("/:id", authMiddleware, eventController.deleteRequest)

export default router;
