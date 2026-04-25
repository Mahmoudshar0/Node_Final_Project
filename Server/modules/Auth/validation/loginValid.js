import { body } from "express-validator";

const loginValidator = [
  body("email").trim().escape().isEmail().withMessage("email is not valid!"),
  body("password").trim().escape().isLength({ min: 6 }).withMessage("password must be at least 6 characters long!"),
]

export default loginValidator