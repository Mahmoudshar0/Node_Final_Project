import { body } from "express-validator"

const Validator = [
  body("email").trim().escape().notEmpty().withMessage("email is required").isEmail().withMessage("email is not valid"),
  body("password").trim().escape().notEmpty().withMessage("password is required").isLength({ min: 6 }).withMessage("password must be at least 6 characters long"),
  body("userName").trim().escape().notEmpty().withMessage("username is required"),
  body("role").trim().escape().exists().withMessage("role is required"),
]

export default Validator;