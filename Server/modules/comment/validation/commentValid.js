import { body, param } from "express-validator";

export const addCommentValid = [
  body("commentContent")
    .trim()
    .notEmpty()
    .withMessage("Comment content is required")
    .isLength({ min: 3 })
    .withMessage("Comment content must be at least 3 characters long"),
  body("lessonId").isMongoId().withMessage("Invalid lesson ID"),
];

export const updateCommentValid = [
  param("id").isMongoId().withMessage("Invalid comment ID"),
  body("commentContent")
    .trim()
    .notEmpty()
    .withMessage("Comment content is required")
    .isLength({ min: 3 })
    .withMessage("Comment content must be at least 3 characters long"),
];

export const commentIdValid = [
  param("id").isMongoId().withMessage("Invalid comment ID"),
];

export const lessonIdParamValid = [
  param("lessonId").isMongoId().withMessage("Invalid lesson ID"),
];
