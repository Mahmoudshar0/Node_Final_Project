import express from "express";
import * as courseController from "./controller.js";
import authenticate from "../Auth/middlewares/authenticate.js";
import authorizeTo from "../Auth/middlewares/authorizeTo.js";
import * as courseValid from "./validation/courseValid.js";
import validationResult from "./validation/result.js";

const router = express.Router();

router.get("/", courseController.getAllCourses);

router.get(
  "/:id",
  courseValid.courseIdValid,
  validationResult,
  courseController.getCourseById,
);

// Protected routes
router.use(authenticate);

router.post(
  "/",
  authorizeTo("teacher", "admin"),
  courseValid.addCourseValid,
  validationResult,
  courseController.addCourse,
);

router.patch(
  "/:id",
  authorizeTo("teacher", "admin"),
  courseValid.updateCourseValid,
  validationResult,
  courseController.updateCourse,
);

router.delete(
  "/:id",
  authorizeTo("teacher", "admin"),
  courseValid.courseIdValid,
  validationResult,
  courseController.deleteCourse,
);

export default router;
