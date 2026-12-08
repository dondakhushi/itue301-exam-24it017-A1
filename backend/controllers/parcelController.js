import { randomUUID } from 'node:crypto';
import Parcel from '../models/Parcel.js';
import parcelEvents from '../events/parcelEvents.js';

export async function createParcel(req, res) {
  const { originHub = '', destinationCity, weightKg, serviceType } = req.body;
  const baseCharge = 50 + 20 * weightKg;
  const charge = Math.round(serviceType === 'express' ? baseCharge * 1.5 : baseCharge);

  if (typeof originHub !== 'string') {
    return res.status(400).json({
      success: false,
      error: { message: 'originHub must be a string.' },
    });
  }

  const parcel = await Parcel.create({
    trackingId: `SP-${randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase()}`,
    customer: req.user.id,
    originHub: originHub.trim(),
    destinationCity: destinationCity.trim(),
    weightKg,
    serviceType,
    status: 'booked',
    charge,
  });

  return res.status(201).json({
    success: true,
    data: { parcel },
  });
}

export async function listMyParcels(req, res) {
  const parcels = await Parcel.find({ customer: req.user.id }).sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    data: { parcels },
  });
}

export async function cancelParcel(req, res) {
  const parcel = await Parcel.findOne({
    _id: req.params.id,
    customer: req.user.id,
  });

  if (!parcel) {
    return res.status(404).json({
      success: false,
      error: { message: 'Parcel not found.' },
    });
  }

  if (parcel.status !== 'booked') {
    return res.status(409).json({
      success: false,
      error: { message: 'Only booked parcels can be cancelled.' },
    });
  }

  parcel.status = 'cancelled';
  await parcel.save();

  return res.status(200).json({
    success: true,
    data: { parcel },
  });
}

export async function updateParcelStatus(req, res) {
  const allowedStatuses = new Set(['in-transit', 'out-for-delivery', 'delivered']);
  const { status } = req.body ?? {};

  if (!allowedStatuses.has(status)) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'status must be in-transit, out-for-delivery, or delivered.',
      },
    });
  }

  const parcel = await Parcel.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true },
  );

  if (!parcel) {
    return res.status(404).json({
      success: false,
      error: { message: 'Parcel not found.' },
    });
  }

  parcelEvents.emit('parcel:status-updated', {
    trackingNumber: parcel.trackingId,
    status: parcel.status,
  });

  return res.status(200).json({
    success: true,
    data: { parcel },
  });
}
