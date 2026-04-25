export default function errorHandling(error, req, res, next) {
  let statusCode = error.statusCode || 500;
  let message = error.message || "Internal Server Error";
  let errors = error.errors || [];

  if (error.name == "ValidationError") {
    message = "Schema Validation Failed";
    statusCode = 400;
    errors = Object.values(error.errors).map((err) => {
      return { field: err.path, message: err.message };
    });
    return res.status(statusCode).json({ message, errors });
  }

  if (errors.length) {
    errors = errors.map((err) => ({
      path: err.path,
      message: err.msg,
    }));
    message = "Validation Failed";
    return res.status(400).json({ message, errors });
  }


  res.status(statusCode).json({ message: error.message });
}
