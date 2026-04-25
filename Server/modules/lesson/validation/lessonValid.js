import { body, param } from "express-validator";

export const addLessonValid = [
  body("lessonName")
    .trim()
    .notEmpty()
    .withMessage("Lesson name is required")
    .isLength({ min: 3 })
    .withMessage("Lesson name must be at least 3 characters long"),
  body("lessonContent")
    .trim()
    .notEmpty()
    .withMessage("Lesson content is required")
    .isLength({ min: 10 })
    .withMessage("Lesson content must be at least 10 characters long"),
  body("order").optional().isNumeric().withMessage("Order must be a number"),
  body("courseId").notEmpty().withMessage("Course ID is required").isMongoId().withMessage("Invalid course ID"),
];

export const updateLessonValid = [
  param("id").isMongoId().withMessage("Invalid lesson ID"),
  body("lessonName")
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage("Lesson name must be at least 3 characters long"),
  body("lessonContent")
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage("Lesson content must be at least 10 characters long"),
  body("order").optional().isNumeric().withMessage("Order must be a number"),
];

export const lessonIdValid = [
  param("id").isMongoId().withMessage("Invalid lesson ID"),
];
export const courseIdParamValid = [
  param("courseId").isMongoId().withMessage("Invalid course ID"),
];
