export default function errorHandler(error, _req, res, _next) {
  const isValidationError = error.name === 'ValidationError';
  const isCastError = error.name === 'CastError';
  let status = 500;
  if (error.code === 11000) {
    status = 409;
  } else if (isValidationError || isCastError) {
    status = 400;
  } else if ([400, 401, 403, 404, 409].includes(error.status)) {
    status = error.status;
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
            : error.publicMessage ||
              (error.type === 'entity.parse.failed'
                ? 'The request body must contain valid JSON.'
                : error.message) ||
              'The request could not be completed.';

  if (status >= 500) {
    console.error(error);
  } else {
    console.warn(message);
  }

  res.status(status).json({
    success: false,
    error: { message },
  });
}
