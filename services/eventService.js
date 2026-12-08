import Event from "../models/Event.js";

import User from "../models/User.js";

const createRequest = async (data, userId) => {
  const { dataAgendamento, tipoEvento, horario, orcamento, statusRequest } =
    data;

  if (!dataAgendamento || !userId || !tipoEvento || !horario || !orcamento) {
    const error = new Error("Todos os campos são obrigatórios");
    error.statuscode = 400;
    throw error;
  }

  const dataExist = await Event.findOne({ dataAgendamento });

  if (dataExist) {
    const error = new Error("Essa data já está ocupada");
    error.statusCode = 400;
    throw error;
  }

  const event = await Event.create({
    dataAgendamento,
    userId,
    tipoEvento,
    horario,
    orcamento,
  });

  return {
    _id: event._id,
    dataAgendamento: event.dataAgendamento,
    userId: event.userId,
    tipoEvento: event.tipoEvento,
    horario: event.horario,
    orcamento: event.orcamento,
    statusRequest: event.statusRequest,
    createdAt: event.createdAt,
    updatedAt: event.updatedAt,
  };
};

const mineRequest = async (userId) => {
  const event = await Event.find({ userId });

  if (!event) {
    const error = new Error("Usuário sem nenhuma solicitação. ");
    error.statusCode = 400;
    throw error;
  }

  return event;
};

const getRequests = async () => {
  console.log("chegou")
  return Event.find()
  .populate("userId")
}

export default {
  createRequest,
  mineRequest,
  getRequests
};
