const AppError = require('../utils/AppError');

const notFound = (req, res, next) => next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  let { statusCode = 500, message, details } = err;

  // Prisma known errors
  if (err.code === 'P2002') {
    statusCode = 409;
    message = `Duplicate value for unique field: ${(err.meta && err.meta.target) || 'field'}`;
  } else if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Record not found';
  }
  // Malformed JSON body
  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Malformed JSON in request body';
  }
  if (statusCode >= 500) {
    console.error(err);
    message = 'Internal server error';
  }
  res.status(statusCode).json({ success: false, message, ...(details && { errors: details }) });
};

module.exports = { notFound, errorHandler };
