import asyncHandler from "../../error/asyncHandler.js";
import httpError from "../../error/HttpError.js";
import UserModel from "../../DB/models/user.model.js";
import jwt from "jsonwebtoken";

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email });
  if (!user) throw new httpError("invalid user email or password", 404);

  const isPasswordValid = await user.isPassMatch(password);
  if (!isPasswordValid)
    throw new httpError("invalid user email or password", 401);

  const token = jwt.sign(
    { userId: user._id },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "1h" },
  );

  res.status(200).json({ 
    message: "login success!", 
    token: `Bearer ${token}`,
    user: {
      _id: user._id,
      userName: user.userName,
      email: user.email,
      role: user.role
    }
  });
});

export const register = asyncHandler(async (req, res, next) => {
  const { userName, email, password, role } = req.body;

  if (role == "admin") {
    throw new httpError("admin role is not allowed to register!", 400);
  }

  const isFound = await UserModel.findOne({ email });
  if (isFound) throw new httpError("email is already used", 400);

  const user = await UserModel.create({ userName, email, password, role });
  user.password = undefined;
  res.status(201).json({ message: "register success!", user });
});
