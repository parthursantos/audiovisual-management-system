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

const getSurnameById = async (id) => {
  const surname = await Surname.findById(id)

  if(!surname) {
     const error = new Error("Algum erro aconteceu tente mais tarde!");
    error.statusCode = 400;
    throw error;
  }

  return surname
}

export default {
  createSurname,
  getSurnames,
  getSurnameById
};
