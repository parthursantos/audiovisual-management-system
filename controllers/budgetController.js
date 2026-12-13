import budgetService from "../services/budgetService.js";

const createBudget = async (req,res,next) => {
    try {
        const budget = await budgetService.createBudget(req.body)

        res.status(201).json ({
            message: "Nova opção de orçamento criada com sucesso",
            data: budget
        })
    } catch (error) {
        next(error)
    }
}

const getAllBudgets = async (req,res,next) => {
    try {
        const budget = await budgetService.getAllBudgets()
        res.status(200).json({
            message: "Todos nossos orçamentos",
            data: budget,
        })
    } catch (error) {
        next(error)
    }
}

const getBudgetById = async (req,res,next) => {
    try {
        const budget = await budgetService.getBudgetById(req.params.id)

        res.status(200).json({
            message: "Detalhes desse orçamento",
            data: budget
        })
    } catch (error) {
        next(error)
    }
}

const updateBudget = async (req,res,next) => {
    try {
        const budget = await budgetService.updateBudget(req.params.id, req.body)

        res.status(200).json({
            message: "Orçamento atualizado com sucesso",
            data: budget
        })
    } catch (error) {
        next(error)
    }
}

const deleteBudget = async (req,res,next) => {
    try {
        const budget = await budgetService.deleteBudget(req.params.id, req.body)

        res.status(200).json({
            message: "Orçamento foi deletado com êxito! ",
            data: budget
        })
    } catch (error) {
        next(error)
    }
}

export default {
    createBudget,
    getAllBudgets,
    getBudgetById,
    updateBudget,
    deleteBudget
};
