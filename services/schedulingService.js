import Event from "../models/Event.js";

import User from "../models/User.js";

const createScheduling = async (data, userId) => {
  const {
    dataAgendamento,
    tipoEvento,
    horario,
    orcamento,
    statusScheduling,
    statusRequest,
  } = data;

  const event = await Event.find({ dataAgendamento: dataAgendamento });

  if ((event.statusRequest = "accepted")) {
    const error = new Error("Essa data já está ocupada");
    error.statusCode = 400;
    throw error;
  }

  const scheduling = await Event.create({
    dataAgendamento,
    userId,
    tipoEvento,
    horario,
    orcamento,
  });

  return {
    _id: scheduling._id,
    dataAgendamento: scheduling.dataAgendamento,
    userId: scheduling.userId,
    tipoEvento: scheduling.tipoEvento,
    horario: scheduling.horario,
    orcamento: scheduling.orcamento,
    statusScheduling: scheduling.statusScheduling,
    createdAt: scheduling.createdAt,
    updatedAt: scheduling.updatedAt,
  };
};

const getSchedulings = async () => {
  return Event.find({ statusRequest: "accepted" }).populate("userId");
};

const getMineSchedulings = async (userId) => {
  const scheduling = await Event.find({ userId: userId });

  if (!scheduling) {
    const error = new Error("Seu agendamento ainda está em revisão ");
    error.statusCode = 400;
    throw error;
  }

  return scheduling;
};

const getSchedulingById = async (id) => {
  const scheduling = await Event.findById(id);

  if (!scheduling) {
    const error = new Error("Id inválido");
    error.statusCode = 400;
    throw error;
  }

  return scheduling;
};

const countSchedulingsApproved = async () => {
  return Event.countDocuments({ statusScheduling: "approved" });
};

const countSchedulingsInProgess = async () => {
  return Event.countDocuments({ statusScheduling: "in_progess" });
};

const countSchedulingsCompleted = async () => {
  return Event.countDocuments({ statusScheduling: "completed" });
};

const updateScheduling = async (id, data) => {
  const { dataAgendamento, userId, tipoEvento, horario, orçamento } = data;

  const scheduling = await Event.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!scheduling) {
    const error = new Error("Id inválido");
    error.statusCode = 400;
    throw error;
  }

  return scheduling;
};

const updateStatusScheduling = async (id, data) => {
  const { statusScheduling } = data;

  const scheduling = await Event.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!scheduling) {
    const error = new Error("Id inválido");
    error.statusCode = 400;
    throw error;
  }

  return scheduling;
};

export default {
  createScheduling,
  getSchedulings,
  getMineSchedulings,
  getSchedulingById,
  countSchedulingsApproved,
  countSchedulingsInProgess,
  countSchedulingsCompleted,
  updateScheduling,
  updateStatusScheduling,
};
