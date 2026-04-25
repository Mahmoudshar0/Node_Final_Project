import { Router } from "express"
import authorizeTo from "../Auth/middlewares/authorizeTo.js";
import authMiddl from "../Auth/middlewares/authenticate.js";
import {createAdmin} from "./controller.js"

const router = Router();

router.post("/create", authMiddl, authorizeTo("admin"), createAdmin);

export default router;