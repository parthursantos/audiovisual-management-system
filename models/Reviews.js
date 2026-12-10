import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
  {
    avaliacao: {
      type: String,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    schedulingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
    },
    nota: {
      type: Number,
    },
    ativo: {
      type: Boolean,
      default: true,
    },
  },
  {
    collection: "reviews",
    timestamps: true,
  },
);

export default mongoose.model("Review", ReviewSchema);
