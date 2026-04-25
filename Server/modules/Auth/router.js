import { Router } from "express";
import loginValid from "./validation/loginValid.js";
import result from "./validation/result.js";
import registerValid from "./validation/registerValid.js";
import { login, register } from "./controller.js";

const router = Router();

router.post("/login", loginValid, result, login);
router.post("/regist", registerValid, result, register);

export default router;
