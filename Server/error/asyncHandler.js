import HttpError from "./HTTPError.js"
export default function asyncHandler(fn) {
  return (req, res, next) => {
    fn(req, res, next).catch(error => {
      let customError = new HttpError(error.message, error.statusCode || 500)
      customError.name = error.name
      customError.errors = error.errors
      return next(customError)
    })
  }
}