import parcelEvents from '../events/parcelEvents.js';

const delay = (durationMs) =>
  new Promise((resolve) => {
    setTimeout(resolve, durationMs);
  });

async function sendBookingNotification(notification) {
  try {
    const { trackingId, destinationCity, customerEmail } = notification ?? {};

    if (!trackingId || !destinationCity || !customerEmail) {
      throw new Error('Booking notification is missing required parcel or customer details.');
    }

    console.info(`[NOTIFY] start ${new Date().toISOString()} trackingId=${trackingId}`);
    await delay(2000);
    console.info(`[NOTIFY] done ${new Date().toISOString()} trackingId=${trackingId}`);
  } catch (error) {
    console.error(`[NOTIFY] error ${new Date().toISOString()} ${error.message}`);
  }
}

parcelEvents.on('parcel-booked', (notification) => {
  void sendBookingNotification(notification).catch((error) => {
    console.error(`[NOTIFY] error ${new Date().toISOString()} ${error.message}`);
  });
});
