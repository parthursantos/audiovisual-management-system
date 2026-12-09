import schedulingService from "../services/schedulingService.js";

const createScheduling = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.createScheduling(
      req.body,
      req.user,
    );

    res.status(201).json({
      message: "Agendamento já foi confirmado no Painel do Admin",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
};

const getSchedulings = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.getSchedulings();

    res.status(200).json({
      message: "Todos os agendamentos confirmados: ",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createScheduling,
  getSchedulings
};
