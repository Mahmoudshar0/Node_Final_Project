import express from "express";
import * as lessonController from "./controller.js";
import authenticate from "../Auth/middlewares/authenticate.js";
import authorizeTo from "../Auth/middlewares/authorizeTo.js";
import * as lessonValid from "./validation/lessonValid.js";
import validationResult from "./validation/result.js";

const router = express.Router();

router.get("/course/:courseId", lessonValid.courseIdParamValid, validationResult, lessonController.getCourseLessons);
router.get("/:id", lessonValid.lessonIdValid, validationResult, lessonController.getLessonById);

router.use(authenticate);

router.post(
  "/",
  authorizeTo("teacher", "admin"),
  lessonValid.addLessonValid,
  validationResult,
  lessonController.addLesson
);

router.patch(
  "/:id",
  authorizeTo("teacher", "admin"),
  lessonValid.updateLessonValid,
  validationResult,
  lessonController.updateLesson
);

router.delete(
  "/:id",
  authorizeTo("teacher", "admin"),
  lessonValid.lessonIdValid,
  validationResult,
  lessonController.deleteLesson
);

export default router;
