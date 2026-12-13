import express from "express";

import surnameController from "../controllers/surnameController.js";

import authMiddleware from "../middlewares/authMiddleware.js";

import adminMiddleware from "../middlewares/adminMiddleware.js";


const router = express.Router();

router.post("/", authMiddleware, adminMiddleware, surnameController.createSurname)

router.get("/", surnameController.getSurnames)

router.get("/:id",  surnameController.getSurnameById)

router.put("/:id", authMiddleware, adminMiddleware, surnameController.updateSurname)

router.delete("/:id", authMiddleware, adminMiddleware, surnameController.deleteSurname)

export default router;
