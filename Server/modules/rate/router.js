import express from "express";
import * as rateController from "./controller.js";
import authenticate from "../Auth/middlewares/authenticate.js";
import * as rateValid from "./validation/rateValid.js";
import validationResult from "./validation/result.js";

const router = express.Router();

// Public routes
router.get("/course/:courseId", rateValid.courseIdParamValid, validationResult, rateController.getCourseRates);

// Protected routes
router.use(authenticate);

router.post(
  "/",
  rateValid.addRateValid,
  validationResult,
  rateController.addRate
);

router.patch(
  "/:id",
  rateValid.updateRateValid,
  validationResult,
  rateController.updateRate
);

router.delete(
  "/:id",
  rateValid.rateIdValid,
  validationResult,
  rateController.deleteRate
);

router.get("/admin-stats", authenticate, rateController.getAdminStats);

export default router;
