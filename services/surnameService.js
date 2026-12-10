import Surname from "../models/Surname.js";

const createSurname = async (data) => {
  const { nome, idade, descricao } = data;

  const surname = await Surname.create({
    nome,
    idade,
    descricao,
  });

  return {
    _id: surname._id,
    nome: surname.nome,
    idade: surname.idade,
    descricao: surname.descricao,
    createdAt: surname.createdAt,
    updatedAt: surname.updatedAt,
  };
};

const getSurnames = async () => {
    return Surname.find()
}

export default {
  createSurname,
  getSurnames,
};
