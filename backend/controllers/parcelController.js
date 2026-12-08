import { randomUUID } from 'node:crypto';
import Customer from '../models/Customer.js';
import Hub from '../models/Hub.js';
import Parcel from '../models/Parcel.js';
import parcelEvents from '../events/parcelEvents.js';

export async function createParcel(req, res) {
  const { originHubId, destinationCity, weightKg, serviceType = 'standard' } = req.body;
  const hub = await Hub.findById(originHubId);

  if (!hub) {
    return res.status(404).json({
      success: false,
      error: { message: 'Origin hub not found.' },
    });
  }

  if (!hub.isOperational) {
    return res.status(400).json({
      success: false,
      error: { message: 'The selected origin hub is not operational.' },
    });
  }

  const customer = await Customer.findById(req.user.id).select('email');

  if (!customer) {
    return res.status(404).json({
      success: false,
      error: { message: 'Customer not found.' },
    });
  }

  const baseCharge = 50 + 20 * weightKg;
  const charge = Math.round(serviceType === 'express' ? baseCharge * 1.5 : baseCharge);

  const parcel = await Parcel.create({
    trackingId: `SP-${randomUUID().replaceAll('-', '').toUpperCase()}`,
    customerId: req.user.id,
    originHubId,
    destinationCity: destinationCity.trim(),
    weightKg,
    serviceType,
    status: 'booked',
    charge,
  });

  parcelEvents.emit('parcel-booked', {
    trackingId: parcel.trackingId,
    destinationCity: parcel.destinationCity,
    customerEmail: customer.email,
  });

  return res.status(201).json({
    success: true,
    data: { parcel },
  });
}

export async function listMyParcels(req, res) {
  const parcels = await Parcel.find({ customerId: req.user.id })
    .sort({ createdAt: -1 })
    .populate('originHubId', 'name city');

  return res.status(200).json({
    success: true,
    data: { parcels },
  });
}

export async function cancelParcel(req, res) {
  const parcel = await Parcel.findById(req.params.id);

  if (!parcel) {
    return res.status(404).json({
      success: false,
      error: { message: 'Parcel not found.' },
    });
  }

  if (String(parcel.customerId) !== String(req.user.id)) {
    return res.status(403).json({
      success: false,
      error: { message: 'You do not own this parcel.' },
    });
  }

  if (parcel.status !== 'booked') {
    return res.status(400).json({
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
  const nextStatus = {
    booked: 'in-transit',
    'in-transit': 'out-for-delivery',
    'out-for-delivery': 'delivered',
  };
  const { status } = req.body ?? {};
  const parcel = await Parcel.findById(req.params.id);

  if (!parcel) {
    return res.status(404).json({
      success: false,
      error: { message: 'Parcel not found.' },
    });
  }

  if (nextStatus[parcel.status] !== status) {
    return res.status(400).json({
      success: false,
      error: {
        message: `Parcel status must advance from ${parcel.status} to ${nextStatus[parcel.status] ?? 'no further status'}.`,
      },
    });
  }

  parcel.status = status;
  await parcel.save();

  parcelEvents.emit('parcel:status-updated', {
    trackingNumber: parcel.trackingId,
    status: parcel.status,
  });

  return res.status(200).json({
    success: true,
    data: { parcel },
  });
}
