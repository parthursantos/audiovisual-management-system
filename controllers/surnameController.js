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

        res.status(201).json({
      message: "A descrição do pessoal da Vero: ",
      data: surname,
    });
    } catch (error) {
        next(error)
    }
}

export default {
    createSurname,
    getSurnames,
};
