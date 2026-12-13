import express from "express";

import schedulingController from "../controllers/schedulingController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  schedulingController.getSchedulings,
);

router.get(
  "/mineScheduling",
  authMiddleware,
  schedulingController.getMineSchedulings,
);

router.get(
  "/:id",
  authMiddleware,
  adminMiddleware,
  schedulingController.getSchedulingById,
);

// router.get("/month", authMiddleware, schedulingController.getByMonth)

router.get(
  "/count/Approved",
  authMiddleware,
  adminMiddleware,
  schedulingController.countSchedulingsApproved,
);

router.get(
  "/count/InProgess",
  authMiddleware,
  adminMiddleware,
  schedulingController.countSchedulingsInProgess,
);

router.get(
  "/count/Completed",
  authMiddleware,
  adminMiddleware,
  schedulingController.countSchedulingsCompleted,
);

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  schedulingController.updateScheduling,
);

router.patch(
  "/:id/statusScheduling",
  authMiddleware,
  adminMiddleware,
  schedulingController.updateStatusScheduling,
);

export default router;
