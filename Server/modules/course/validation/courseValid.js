import { body, param } from "express-validator";

export const addCourseValid = [
  body("courseName")
    .trim()
    .notEmpty()
    .withMessage("Course name is required")
    .isLength({ min: 3 })
    .withMessage("Course name must be at least 3 characters long"),
  body("courseDescription")
    .trim()
    .notEmpty()
    .withMessage("Course description is required")
    .isLength({ min: 10 })
    .withMessage("Course description must be at least 10 characters long"),
];

export const updateCourseValid = [
  param("id").isMongoId().withMessage("Invalid course ID"),
  body("courseName")
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage("Course name must be at least 3 characters long"),
  body("courseDescription")
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage("Course description must be at least 10 characters long"),
];

export const courseIdValid = [
  param("id").isMongoId().withMessage("Invalid course ID"),
];
