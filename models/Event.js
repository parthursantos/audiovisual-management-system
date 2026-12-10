import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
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
    statusRequest: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
    statusScheduling: {
      type: String,
      enum: ["pending", "approved", "in_progess", "completed"],
      default: "pending",
    },
  },
  {
    collection: "events",
    timestamps: true,
  },
);

export default mongoose.model("Event", EventSchema);
