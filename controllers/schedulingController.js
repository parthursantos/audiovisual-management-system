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

const getMineSchedulings = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.getMineSchedulings(req.user.id);

    res.status(200).json({
      message: "Informações do seu agendamento: ",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
};

const getSchedulingById = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.getSchedulingById(req.params.id);

    res.status(200).json({
      message: "Descrição desse agendamento: ",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
};

// const getByMonth = async (req, res, next) => {
//     try {
//         const scheduling = await schedulingService.getByMonth(req.params.)
//     } catch (error) {
//         next(error)
//     }
// }

const countSchedulingsApproved = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.countSchedulingsApproved();

    res.status(200).json({
      message: "Quantidade de agendamentos já confirmados: ",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
};

const countSchedulingsInProgess = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.countSchedulingsInProgess();

    res.status(200).json({
      message: "Quantidade de agendamentos que estão em progesso: ",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
};

const countSchedulingsCompleted = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.countSchedulingsCompleted();

    res.status(200).json({
      message: "Quantidade de agendamentos já completos: ",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
};

const updateScheduling = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.updateScheduling(
      req.params.id,
      req.body,
    );

    res.status(200).json({
      message: "Agendamento foi atualizado com êxito! ",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
};

const updateStatusScheduling = async (req, res, next) => {
  try {
    const scheduling = await schedulingService.updateStatusScheduling(
      req.params.id,
      req.body,
    );

    res.status(200).json({
      message: "Status foi atualizado com sucesso! ",
      data: scheduling,
    });
  } catch (error) {
    next(error);
  }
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
