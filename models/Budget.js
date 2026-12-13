
import mongoose from "mongoose";

const BudgetSchema = new mongoose.Schema(
  {
    opcao: {
      type: Number,
      require: true,
    },
    nome: {
      type: String,
    },
    descricao: {
      type: String,
    },
    valor: {
      type: Number,
    },
  },
  {
    collection: "budget",
    timestamps: true,
  },
);

export default mongoose.model("Budget", BudgetSchema);
