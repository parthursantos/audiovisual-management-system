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
  try {
    const event = await eventService.getRequests();

    res.status(200).json({
      message: "Todas as solicitações registradas: ",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const event = await eventService.getById(req.params.id);

    res.status(200).json({
      message: "Informações desse evento: ",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

const getEventByType = async (req, res, next) => {
  try {
    const event = await eventService.getEventByType(req.params.types);

    res.status(200).json({
      message: "Todos os eventos desse tipo: ",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

// const getLucroTotal = async (req, res, next) => {
//   try {

//   } catch (error) {
//     next(error)
//   }
// };

const updateRequest = async (req, res, next) => {
  try {
    const event = await eventService.updateRequest(req.params.id, req.body);

    res.status(200).json({
      message: "Informações da solicitação atualizada com sucesso: ",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

// const updateBudget = async (req, res, next) => {
//   try {
//     const event = await eventService.updateBudget(req.params.id, req.body)

//     res.status(200).json({
//       message: "Orçamento foi atualizado com sucesso: ",
//       data: event,
//     });
//   } catch (error) {
//     next(error)
//   }
// }

const updateEventStatus = async (req, res, next) => {
  try {
    const event = await eventService.updateEventStatus(req.params.id, req.body);

    res.status(200).json({
      message: "Status da solicitação atualizado com sucesso! ",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

const deleteRequest = async (req, res, next) => {
  try {
    const event = await eventService.deleteRequest(req.params.id, req.body);

    res.status(200).json({
      message: "Solicitação deletada com sucesso ",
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
  getById,
  getEventByType,
  updateRequest,
  // updateBudget,
  updateEventStatus,
  deleteRequest,
};
