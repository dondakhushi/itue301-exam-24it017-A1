import { useState } from 'react';

export default function BookParcelPage() {
  const [originHub, setOriginHub] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const [confirmation, setConfirmation] = useState('');

  const baseCharge = 50 + 20 * (Number(weightKg) || 0);
  const estimatedCharge = Math.round(
    serviceType === 'express' ? baseCharge * 1.5 : baseCharge,
  );

  function handleSubmit(event) {
    event.preventDefault();
    setConfirmation(`Your ${serviceType} shipment to ${destinationCity} is ready to book.`);
  }

  return (
    <div className="content-layout">
      <section className="page-intro">
        <span className="eyebrow">New shipment</span>
        <h1>Book a parcel</h1>
        <p>Tell us where your parcel is going. Your estimated charge updates as you fill in the details.</p>
        <div className="step-indicator" aria-label="Booking step 1 of 2">
          <span className="step-dot step-dot-active">1</span>
          <span>Shipment details</span>
          <span className="step-line" />
          <span className="step-dot">2</span>
          <span className="muted">Review</span>
        </div>
      </section>

      <div className="booking-layout">
        <section className="form-panel">
          <div className="section-heading">
            <h2>Parcel details</h2>
            <p>Fields marked with * are required.</p>
          </div>
          <form className="form-stack" onSubmit={handleSubmit}>
            <label className="field">
              <span>Origin hub <span className="required-mark">*</span></span>
              <input
                type="text"
                value={originHub}
                onChange={(event) => {
                  setOriginHub(event.target.value);
                  setConfirmation('');
                }}
                placeholder="e.g. Ahmedabad Central"
                required
              />
            </label>
            <label className="field">
              <span>Destination city <span className="required-mark">*</span></span>
              <input
                type="text"
                value={destinationCity}
                onChange={(event) => {
                  setDestinationCity(event.target.value);
                  setConfirmation('');
                }}
                placeholder="e.g. Surat"
                required
              />
            </label>
            <label className="field">
              <span>Weight in kg <span className="required-mark">*</span></span>
              <div className="input-with-suffix">
                <input
                  type="number"
                  value={weightKg}
                  onChange={(event) => {
                    setWeightKg(event.target.value);
                    setConfirmation('');
                  }}
                  placeholder="0.0"
                  min="0.1"
                  max="100"
                  step="0.1"
                  required
                />
                <span>kg</span>
              </div>
            </label>
            <fieldset className="service-options">
              <legend>Service type <span className="required-mark">*</span></legend>
              <label className={`service-option ${serviceType === 'standard' ? 'service-option-selected' : ''}`}>
                <input
                  type="radio"
                  name="serviceType"
                  value="standard"
                  checked={serviceType === 'standard'}
                  onChange={(event) => {
                    setServiceType(event.target.value);
                    setConfirmation('');
                  }}
                />
                <span className="service-option-copy">
                  <strong>Standard</strong>
                  <small>Reliable, cost-effective delivery</small>
                </span>
                <span className="service-option-price">Base rate</span>
              </label>
              <label className={`service-option ${serviceType === 'express' ? 'service-option-selected' : ''}`}>
                <input
                  type="radio"
                  name="serviceType"
                  value="express"
                  checked={serviceType === 'express'}
                  onChange={(event) => {
                    setServiceType(event.target.value);
                    setConfirmation('');
                  }}
                />
                <span className="service-option-copy">
                  <strong>Express <span className="express-tag">EXPRESS</span></strong>
                  <small>Priority handling for urgent parcels</small>
                </span>
                <span className="service-option-price">1.5× rate</span>
              </label>
            </fieldset>
            <button className="button button-primary button-wide" type="submit">
              Continue with booking <span aria-hidden="true">→</span>
            </button>
            {confirmation && <p className="success-message" role="status">{confirmation}</p>}
          </form>
        </section>

        <aside className="estimate-panel" aria-live="polite">
          <span className="estimate-icon" aria-hidden="true">₹</span>
          <p className="eyebrow">Estimated delivery charge</p>
          <p className="estimate-amount">₹{estimatedCharge}</p>
          <p className="estimate-caption">Final charges may vary after parcel verification.</p>
          <div className="estimate-breakdown">
            <span>Service</span>
            <strong>{serviceType === 'express' ? 'Express' : 'Standard'}</strong>
            <span>Parcel weight</span>
            <strong>{weightKg ? `${weightKg} kg` : 'Not set'}</strong>
          </div>
          <p className="estimate-formula">
            {serviceType === 'express' ? '(₹50 + ₹20 × kg) × 1.5' : '₹50 + ₹20 × kg'}
          </p>
        </aside>
      </div>
    </div>
  );
}
