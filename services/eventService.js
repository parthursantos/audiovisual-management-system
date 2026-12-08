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
  const event = await Event.find({ userId: userId });

  if (!event) {
    const error = new Error("Usuário sem nenhuma solicitação. ");
    error.statusCode = 400;
    throw error;
  }

  return event;
};

const getRequests = async () => {
  return Event.find().populate("userId");
};

const getById = async (id) => {
  const event = await Event.findById(id);

  if (!event) {
    const error = new Error("Evento não encontrado. ");
    error.statusCode = 400;
    throw error;
  }

  return event;
};

const getEventByType = async (tipoEvento) => {
  const event = await Event.find({ tipoEvento });

  if (!event) {
    const error = new Error("Nenhum evento desse tipo encontrado. ");
    error.statusCode = 400;
    throw error;
  }

  return event;
};

const updateRequest = async (id, data) => {
  const { dataAgendamento, userId, tipoEvento, horario, orcamento } = data;

  const event = await Event.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!event) {
    const error = new Error("Id do evento não foi encontrado ");
    error.statusCode = 400;
    throw error;
  }

  return event;
};

// const updateBudget = async (id, data) => {
//   const event = await Event.findByIdAndUpdate(id, data, {
//     new: true,
//     runValidators: true,
//   });

//   if (!event) {
//     const error = new Error("Id do orçamento não encontrado ");
//     error.statusCode = 400;
//     throw error;
//   }

//   return event;
// };

const updateEventStatus = async (id, data) => {
  const { statusRequest } = data;

  const event = await Event.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!event) {
    const error = new Error("Id do evento não foi encontrado ");
    error.statusCode = 400;
    throw error;
  }

  return event;
};

const deleteRequest = async (id) => {
  const event = await Event.findByIdAndDelete(id);

  if (!event) {
    const error = new Error("Id do evento não foi encontrado ");
    error.statusCode = 400;
    throw error;
  }

  return event;
};

export default {
  createRequest,
  mineRequest,
  getRequests,
  getById,
  getEventByType,
  updateRequest,
  // updateBudget,
  updateEventStatus,
  deleteRequest,
};
