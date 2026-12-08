export default function errorHandler(error, _req, res, _next) {
  const isValidationError = error.name === 'ValidationError';
  const isCastError = error.name === 'CastError';
  const status =
    error.code === 11000
      ? 409
      : isValidationError || isCastError
        ? 400
        : error.status === 400 ||
    error.status === 401 ||
    error.status === 403 ||
    error.status === 404 ||
    error.status === 409
          ? error.status
          : 500;

  if (status >= 500) {
    console.error(error);
  } else {
    console.warn(error.message);
  }

  const message =
    status === 500
      ? 'Internal server error.'
      : error.code === 11000
        ? 'A record with the provided value already exists.'
        : isValidationError
          ? 'The submitted data is invalid.'
          : isCastError
            ? 'A supplied identifier or value is invalid.'
            : error.publicMessage || error.message || 'The request could not be completed.';

  res.status(status).json({
    success: false,
    error: { message },
  });
}
