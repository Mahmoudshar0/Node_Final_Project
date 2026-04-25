import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";

import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/globalHandler.js";

import AuthRouter from "./modules/Auth/router.js";
import adminRouter from "./modules/admin/router.js";
import courseRouter from "./modules/course/router.js";
import lessonRouter from "./modules/lesson/router.js";
import commentRouter from "./modules/comment/router.js";
import enrollmentRouter from "./modules/enrollment/router.js";
import rateRouter from "./modules/rate/router.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use("/api/auth", AuthRouter);
app.use("/api/admin", adminRouter);
app.use("/api/course", courseRouter);
app.use("/api/lesson", lessonRouter);
app.use("/api/comment", commentRouter);
app.use("/api/enrollment", enrollmentRouter);
app.use("/api/rate", rateRouter);

app.use(errorHandler);
app.use(notFound);
export default app;
