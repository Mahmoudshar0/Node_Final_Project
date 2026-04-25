import { body, param } from "express-validator";

export const enrollValid = [
  body("courseId").isMongoId().withMessage("Invalid course ID"),
];

export const courseIdParamValid = [
  param("courseId").isMongoId().withMessage("Invalid course ID"),
];
