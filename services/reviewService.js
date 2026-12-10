import Review from "../models/Reviews.js";

import Event from "../models/Event.js";

import User from "../models/User.js";
import eventService from "./eventService.js";

const createReview = async (data, userId) => {
  const { avaliacao, nota, ativo } = data;

  const event = await Event.findOne({ userId: userId });

  if (!event) {
    const error = new Error("Nenhum evento encontrado");
    error.statusCode = 400;
    throw error;
  }

  if (event.statusScheduling === "completed") {
    const review = await Review.create({
      userId: userId,
      avaliacao,
      nota,
    });

    return {
      _id: review._id,
      avaliacao: review.dataAgendamento,
      userId: review.userId,
      nota: review.nota,
      ativo: review.ativo,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt,
    };
  } else {
    const error = new Error(
      "Você ainda não tem permissão de fazer a avaliação, faça uma solicitão para agendamenti, ou espere o seu agendamento ser finalizado para fazer uma avaliação",
    );
    error.statusCode = 400;
    throw error;
  }
};

const getReviews = async () => {
  return Review.find().populate("userId");
};

const getReviewById = async (id) => {
  const review = await Review.findById(id).populate("userId");

  if (!review) {
    const error = new Error("Avaliação não encontrada. ");
    error.statusCode = 400;
    throw error;
  }

  return review;
};

const updateReview = async (id, data) => {
  const review = await Review.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!review) {
    const error = new Error("Avaliação não encontrada. ");
    error.statusCode = 400;
    throw error;
  }

  return review;
};

const deleteReview = async (id) => {
  const review = await Review.findByIdAndDelete(id, {
    new: true,
    runValidators: true,
  });

  if (!review) {
    const error = new Error("Avaliação não encontrada. ");
    error.statusCode = 400;
    throw error;
  }

  return review;
};

export default {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
};
