export default function errorHandler(error, _req, res, _next) {
  const status =
    error.status === 400 ||
    error.status === 401 ||
    error.status === 403 ||
    error.status === 404 ||
    error.status === 409
      ? error.status
      : error.name === 'ValidationError' || error.name === 'CastError'
        ? 400
        : error.code === 11000
          ? 409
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
      : error.publicMessage || error.message || 'The request could not be completed.';

  res.status(status).json({
    success: false,
    error: { message },
  });
}
