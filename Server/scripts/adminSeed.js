import UserModel from "../DB/models/user.model.js";
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

mongoose.connect(process.env.MONGO_URL).then(() => console.log("db connected"));

await UserModel.create({
  userName: "admin",
  email: "admin@example.com",
  password: "123456",
  role: "admin",
})