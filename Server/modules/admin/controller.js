import asyncHandler from "../../error/asyncHandler.js";
import HttpError from "../../error/HttpError.js";
import UserModel from "../../DB/models/user.model.js";

export const createAdmin = asyncHandler(async (req, res, next) => {
  const admin = await UserModel.create(req.body);
  res.status(201).json({message:"Admin Created Seccussfuly", admin})
})