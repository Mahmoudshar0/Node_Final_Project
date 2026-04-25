import express from "express";
import * as commentController from "./controller.js";
import authenticate from "../Auth/middlewares/authenticate.js";
import * as commentValid from "./validation/commentValid.js";
import validationResult from "./validation/result.js";

const router = express.Router();

// Public routes
router.get("/lesson/:lessonId", commentValid.lessonIdParamValid, validationResult, commentController.getLessonComments);

// Protected routes
router.use(authenticate);

router.post(
  "/",
  commentValid.addCommentValid,
  validationResult,
  commentController.addComment
);

router.patch(
  "/:id",
  commentValid.updateCommentValid,
  validationResult,
  commentController.updateComment
);

router.delete(
  "/:id",
  commentValid.commentIdValid,
  validationResult,
  commentController.deleteComment
);

export default router;
