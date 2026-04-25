import HttpError from "../../../error/HttpError.js";
import jwt from "jsonwebtoken";
import asyncHandler from "../../../error/asyncHandler.js";

export default asyncHandler(async function authenticate(req, res, next) {
  const token = req.headers.authorization;
  if (!token) throw new HttpError("authorization header is not found!", 401);
  
  const bearer = token.split(" ");
  if (bearer.length !== 2) throw new HttpError("authorization header is not valid!", 401);
  
  const accessToken = bearer[1];
  if (!accessToken) throw new HttpError("access token is not found!", 401);
  
  const decoded = await jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
  req.user = decoded;
  
  next();
})