import Budget from "../models/Budget.js";

const createBudget = async(data) => {
    const {opcao, nome, descricao, valor} = data
    if (!opcao || !nome || !descricao || !valor ) {
    const error = new Error("Todos os campos são obrigatórios");
    error.statuscode = 400;
    throw error;
  }
    
  const budget = await Budget.create({
    opcao,
    nome,
    descricao,
    valor
  })

  return {
    _id: budget.id,
    opcao: budget.opcao,
    nome: budget.nome,
    descricao: budget.descricao,
    valor: budget.valor,
    createdAt: budget.createdAt,
    updatedAt: budget.updatedAt
  }
}

const getAllBudgets = async () => {
    return Budget.find()
}

const getBudgetById = async (id) => {
    const budget = await Budget.findById(id)

    if(!budget) {
    const error = new Error("Ocorreu um erro tente mais tarde! ");
    error.statusCode = 400;
    throw error
    }

    return budget
}

const updateBudget = async (id, data) => {
    const {opcao, nome, descricao, valor} = data

    const budget = await Budget.findByIdAndUpdate(id, data, {
        new: true,
        runValidator: true
    })

    if(!budget) {
        const error = new Error("Id inválido")
        error.statusCode = 400
        throw error
    }

    return budget
}

const deleteBudget = async (id) => {
    const budget = await Budget.findByIdAndDelete(id)

    if(!budget) {
        const error = new Error("Id inválido")
        error.statusCode = 400
        throw error
    }

    return budget
}

export default {
    createBudget,
    getAllBudgets,
    getBudgetById,
    updateBudget,
    deleteBudget
}
