import { body, param } from "express-validator";

export const addRateValid = [
  body("courseId").isMongoId().withMessage("Invalid course ID"),
  body("rate")
    .isFloat({ min: 0, max: 5 })
    .withMessage("Rate must be a number between 0 and 5"),
];

export const updateRateValid = [
  param("id").isMongoId().withMessage("Invalid rate ID"),
  body("rate")
    .isFloat({ min: 0, max: 5 })
    .withMessage("Rate must be a number between 0 and 5"),
];

export const rateIdValid = [
  param("id").isMongoId().withMessage("Invalid rate ID"),
];

export const courseIdParamValid = [
  param("courseId").isMongoId().withMessage("Invalid course ID"),
];
