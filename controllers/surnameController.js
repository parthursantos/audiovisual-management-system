import surnameService from "../services/surnameService.js";

const createSurname = async (req, res, next) => {
  try {
    const surname = await surnameService.createSurname(req.body);

    res.status(201).json({
      message: "Suas informações já foram encaminhada para a aba sobre nós!",
      data: surname,
    });
  } catch (error) {
    next(error);
  }
};

const getSurnames = async (req,res, next) => {
    try {
        const surname = await surnameService.getSurnames()

        res.status(200).json({
      message: "A descrição do pessoal da Vero: ",
      data: surname,
    });
    } catch (error) {
        next(error)
    }
}

const getSurnameById = async ( req, res, next) => {
  try {
    const surname = await surnameService.getSurnameById(req.params.id)

    res.status(200).json({
      message: "Minha Descrição: ",
      data: surname,
    });
  } catch (error) {
    next(error)
  }
}

const updateSurname = async (req,res,next) => {
  try {
    const surname = await surnameService.updateSurname(req.params.id, req.body)

    res.status(200).json({
      message: "Suas informações foram atualizadas com sucesso! ",
      data: surname,
    });
  } catch (error) {
    next(error)
  }
}

const deleteSurname = async (req,res,next) => {
  try {
    const surname = await surnameService.deleteSurname(req.params.id, req.body)

    res.status(200).json({
      message: "Essa descrição foi deletada com sucesso. ",
      data: surname,
    });
  } catch (error) {
    next(error)
  }
}

export default {
    createSurname,
    getSurnames,
    getSurnameById,
    updateSurname,
    deleteSurname
};
