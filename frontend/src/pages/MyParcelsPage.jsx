import { useState } from 'react';
import ParcelCard from '../components/ParcelCard.jsx';

const starterParcels = [
  {
    trackingId: 'SP-240817-001',
    destinationCity: 'Surat',
    weightKg: 2.5,
    serviceType: 'express',
    status: 'booked',
    charge: 150,
  },
  {
    trackingId: 'SP-240817-002',
    destinationCity: 'Vadodara',
    weightKg: 1.2,
    serviceType: 'standard',
    status: 'in-transit',
    charge: 74,
  },
];

export default function MyParcelsPage() {
  const [parcels, setParcels] = useState(starterParcels);

  function cancelParcel(trackingId) {
    setParcels((currentParcels) =>
      currentParcels.map((parcel) =>
        parcel.trackingId === trackingId ? { ...parcel, status: 'cancelled' } : parcel,
      ),
    );
  }

  return (
    <div className="content-layout">
      <section className="page-intro page-intro-row">
        <div>
          <span className="eyebrow">Shipment overview</span>
          <h1>My parcels</h1>
          <p>Keep an eye on your recent SwiftParcel deliveries.</p>
        </div>
        <span className="count-pill">{parcels.length} parcels</span>
      </section>

      <div className="parcel-list">
        {parcels.map((parcel) => (
          <ParcelCard key={parcel.trackingId} {...parcel} onCancel={cancelParcel} />
        ))}
      </div>
      <p className="demo-caption">Sample parcel data for the starter project. Live tracking will be connected later.</p>
    </div>
  );
}
