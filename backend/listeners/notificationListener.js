import parcelEvents from '../events/parcelEvents.js';

parcelEvents.on('parcel:status-updated', ({ trackingNumber, status }) => {
  console.info(`Parcel ${trackingNumber} status updated to ${status}.`);
});
