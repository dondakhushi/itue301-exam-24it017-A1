const serviceTypes = new Set(['standard', 'express']);

export default function validateParcel(req, res, next) {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body ?? {};
  const errors = [];

  if (typeof originHubId !== 'string' || !/^[a-f\d]{24}$/i.test(originHubId)) {
    errors.push('originHubId must be a valid hub ID.');
  }

  if (typeof destinationCity !== 'string' || destinationCity.trim() === '') {
    errors.push('destinationCity must not be empty.');
  }

  if (typeof weightKg !== 'number' || !Number.isFinite(weightKg) || weightKg < 0.1 || weightKg > 30) {
    errors.push('weightKg must be a number between 0.1 and 30.');
  }

  if (serviceType !== undefined && !serviceTypes.has(serviceType)) {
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
