import express from "express";

import surnameController from "../controllers/surnameController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";


const router = express.Router();

router.post("/", authMiddleware, adminMiddleware, surnameController.createSurname)

router.get("/", authMiddleware,surnameController.getSurnames)

router.get("/:id", authMiddleware, surnameController.getSurnameById)

export default router;
