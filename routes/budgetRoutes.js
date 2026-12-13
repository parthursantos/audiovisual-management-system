import express from "express";

import budgetController from "../controllers/budgetController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";


const router = express.Router();

router.post("/",authMiddleware, adminMiddleware, budgetController.createBudget)

router.get("/", budgetController.getAllBudgets)

router.get("/:id", budgetController.getBudgetById)

router.put("/:id", authMiddleware, adminMiddleware, budgetController.updateBudget)

router.delete("/:id", authMiddleware, adminMiddleware, budgetController.deleteBudget)


export default router;
