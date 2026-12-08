const statusLabels = {
  booked: 'Booked',
  'in-transit': 'In transit',
  'out-for-delivery': 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const formattedService = serviceType === 'express' ? 'Express' : 'Standard';

  return (
    <article className="parcel-card">
      <div className="parcel-card-heading">
        <div>
          <p className="eyebrow">Tracking ID</p>
          <h2>{trackingId}</h2>
        </div>
        <span className={`status-badge status-${status}`}>{statusLabels[status] || status}</span>
      </div>

      <dl className="parcel-details">
        <div>
          <dt>Destination</dt>
          <dd>{destinationCity}</dd>
        </div>
        <div>
          <dt>Weight</dt>
          <dd>{weightKg} kg</dd>
        </div>
        <div>
          <dt>Service</dt>
          <dd>
            {formattedService}
            {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          </dd>
        </div>
        <div>
          <dt>Charge</dt>
          <dd>₹{charge}</dd>
        </div>
      </dl>

      {status === 'booked' && (
        <button
          className="button button-danger button-small"
          type="button"
          onClick={() => onCancel(trackingId)}
        >
          Cancel parcel
        </button>
      )}
    </article>
  );
}
