import { get } from "mongoose";
import reviewService from "../services/reviewService.js";

const createReview = async (req, res, next) => {
  try {
    const review = await reviewService.createReview(req.body, req.user.id);

    res.status(201).json({
      message: "Sua avaliação ja foi criada",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

const getReviews = async (req, res, next) => {
  try {
    const review = await reviewService.getReviews();

    res.status(200).json({
      message: "Todas as avaliações: ",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

const getReviewById = async (req, res, next) => {
  try {
    const review = await reviewService.getReviewById(req.params.id);

    res.status(200).json({
      message: "Informações dessa avaliação: ",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

const updateReview = async (req, res, next) => {
  try {
    const review = await reviewService.updateReview(req.params.id, req.body);

    res.status(200).json({
      message: "Avaliação atualizada com sucesso! ",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await reviewService.deleteReview(req.params.id, req.body);

    res.status(200).json({
      message: "Essa avaliação foi deletada com êxito! ",
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
};
