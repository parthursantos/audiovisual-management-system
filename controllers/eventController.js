import eventService from "../services/eventService.js";

const createRequest = async (req, res, next) => {
  try {
    const event = await eventService.createRequest(req.body, req.user);

    res.status(201).json({
      message:
        "Solicitação criada com sucesso, espero o Admin revisar sua Solicitação",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

const mineRequest = async (req, res, next) => {
  try {
    const event = await eventService.mineRequest(req.user._id);

    res.status(200).json({
      message: "As informações de sua solicitação: ",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

const getRequests = async (req, res, next) => {
  console.log("foi")
  try {
    console.log("foi")
    const event = await eventService.getRequests();

    res.status(200).json({
      message: "Todas as solicitações registradas: ",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createRequest,
  mineRequest,
  getRequests,
};
