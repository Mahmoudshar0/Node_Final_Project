import asyncHandler from "../../../error/asyncHandler.js";
import UserModel from "../../../DB/models/user.model.js";
import HttpError from "../../../error/httpError.js";
export default function (...roles) {
  return asyncHandler(async (req, res, next) => {
    const currentUser = await UserModel.findOne(
      { _id: req.user.userId },
      { _id: 0, role: 1 },
    );
    if (!currentUser) throw new HttpError("user is not found!", 404);

    if (!roles.includes(currentUser.role))
      throw new HttpError(
        "you are not authorized to access this resource!",
        403,
      );
    next();
  });
  next();
}
