import { validationResult } from "express-validator";
import HttpError from "../../../error/HTTPError.js";
export default function (req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    let error = new HttpError("Validation Error", 400)
    error.errors = errors.array()
    return next(error)
  }
  next()
}

new HttpError()