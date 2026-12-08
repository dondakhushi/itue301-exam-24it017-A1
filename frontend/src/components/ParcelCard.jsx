export default function ParcelCard({ parcel }) {
  return (
    <article className="page">
      <h2>{parcel?.trackingNumber ?? 'Parcel details'}</h2>
      <p className="muted">Parcel information will be displayed here.</p>
    </article>
  );
}
