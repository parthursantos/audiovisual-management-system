import Event from "../models/Event.js";

import Scheduling from "../models/Scheduling.js";

import User from "../models/User.js";

const createScheduling = async (data, userId) => {
  const { dataAgendamento, tipoEvento, horario, orcamento, statusScheduling } =
    data;

  const event = await Event.find({ dataAgendamento, statusRequest });

  if ((event.statusRequest = "accepted" && dataAgendamento)) {
    const error = new Error("Essa data já está ocupada");
    error.statusCode = 400;
    throw error;
  }

  const dataExist = await Scheduling.findOne({ dataAgendamento });

  if (dataExist) {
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

export default {
  createRequest,
};
