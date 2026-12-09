import express from "express";

import schedulingController from "../controllers/schedulingController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware,  schedulingController.getSchedulings)

export default router;
