const serviceTypes = new Set(['standard', 'express']);

export default function validateParcel(req, res, next) {
  const { destinationCity, weightKg, serviceType } = req.body ?? {};
  const errors = [];

  if (typeof destinationCity !== 'string' || destinationCity.trim() === '') {
    errors.push('destinationCity must not be empty.');
  }

  if (typeof weightKg !== 'number' || !Number.isFinite(weightKg) || weightKg <= 0) {
    errors.push('weightKg must be a positive number.');
  }

  if (!serviceTypes.has(serviceType)) {
    errors.push('serviceType must be standard or express.');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: { message: 'Parcel details are invalid.', details: errors },
    });
  }

  return next();
}
