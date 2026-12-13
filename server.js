import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import eventRoutes from "./routes/eventRoutes.js";

import authRoutes from "./routes/authRoutes.js";

import userRoutes from "./routes/userRoutes.js";

import schedulingRoutes from "./routes/schedulingRoutes.js";

import reviewRoutes from "./routes/reviewRoutes.js";

import surnameRoutes from "./routes/surnameRoutes.js"

import budgetRoutes from "./routes/budgetRoutes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 9640;

app.use(cors());

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Servidor rodando",
  });
});

app.use("/users", userRoutes);

app.use("/auth", authRoutes);

app.use("/events", eventRoutes);

app.use("/scheduling", schedulingRoutes);

app.use("/reviews", reviewRoutes);

app.use("/surnames", surnameRoutes)

app.use("/budget", budgetRoutes)

app.use((error, req, res, next) => {
  console.log(error.message);

  res.status(error.statusCode || 500).json({
    error: error.message,
  });
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log("O servidor está rodando na porta: ", PORT);
    });
  } catch (error) {
    console.log("Erro ao iniciar o servidor:", error.message);
  }
};

startServer();
