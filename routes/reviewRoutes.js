import express from "express";

import reviewController from "../controllers/reviewController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, reviewController.createReview);

router.get("/", authMiddleware, reviewController.getReviews)

router.get("/:id", authMiddleware, reviewController.getReviewById)

router.put("/:id", authMiddleware, adminMiddleware, reviewController.updateReview)

router.delete("/:id", authMiddleware, adminMiddleware, reviewController.deleteReview)

export default router;
