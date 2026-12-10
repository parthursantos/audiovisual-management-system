import mongoose from "mongoose";

const SurnameSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      require: true
    },
    idade: {
      type: Number,
      require: true,
    },
    Descricao: {
      type: String,
      require: true,
    },
  },
  {
    collection: "surnames",
    timestamps: true,
  },
);

export default mongoose.model("Surname", SurnameSchema);
