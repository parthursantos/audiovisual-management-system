import express from "express";

import schedulingController from "../controllers/schedulingController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware,  schedulingController.getSchedulings)

router.get("/mineScheduling", authMiddleware, schedulingController.getMineSchedulings)

router.get("/:id", authMiddleware, schedulingController.getSchedulingById)

// router.get("/month", authMiddleware, schedulingController.getByMonth)

router.get("/count/schedulings", authMiddleware, schedulingController.countSchedulings)

router.put("/:id", authMiddleware, schedulingController.updateScheduling)

export default router;
