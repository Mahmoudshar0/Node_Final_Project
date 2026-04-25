import express from "express";
import * as enrollmentController from "./controller.js";
import authenticate from "../Auth/middlewares/authenticate.js";
import authorizeTo from "../Auth/middlewares/authorizeTo.js";
import * as enrollmentValid from "./validation/enrollmentValid.js";
import validationResult from "./validation/result.js";

const router = express.Router();

router.use(authenticate);

// Student/User routes
router.post(
  "/",
  enrollmentValid.enrollValid,
  validationResult,
  enrollmentController.enrollInCourse,
);

router.get("/my", enrollmentController.getMyEnrollments);

router.get("/teacher-stats", enrollmentController.getTeacherStats);

router.get(
  "/admin-stats",
  authorizeTo("admin"),
  enrollmentController.getAdminStats,
);

router.delete(
  "/:courseId",
  enrollmentValid.courseIdParamValid,
  validationResult,
  enrollmentController.unenrollFromCourse,
);

// Teacher/Admin routes
router.get(
  "/course/:courseId",
  authorizeTo("teacher", "admin"),
  enrollmentValid.courseIdParamValid,
  validationResult,
  enrollmentController.getCourseEnrollments,
);

export default router;
