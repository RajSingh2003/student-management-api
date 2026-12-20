const AppError = require('../utils/AppError');

// validate(schema, 'body' | 'params' | 'query')
module.exports = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source]);
  if (!result.success) {
    const details = result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
    return next(new AppError('Validation failed', 400, details));
  }
  req[source] = result.data;
  next();
};
