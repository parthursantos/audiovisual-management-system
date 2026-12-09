import mongoose from "mongoose";

const ShedulingSchema = new mongoose.Schema(
  {
    dataAgendamento: {
      type: String,
      require: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      require: true,
    },
    tipoEvento: {
      type: String,
      require: true,
      trim: true,
    },
    horario: {
      type: String,
      require: true,
    },
    orcamento: {
      type: Number,
      require: true,
    },
    statusScheduling: {
      type: String,
      enum: ["accepted", "in_progess", "completed"],
      default: "accepted",
    },
  },
  {
    collection: "schedulings",
    timestamps: true,
  },
);

export default mongoose.model("Scheduling", EventSchema);
