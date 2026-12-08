export default function AgentPanel() {
  return (
    <div className="content-layout">
      <section className="page-intro">
        <span className="eyebrow">Operations</span>
        <h1>Agent panel</h1>
        <p>Your workspace for parcel hand-offs and delivery updates.</p>
      </section>
      <section className="agent-welcome">
        <span className="agent-icon" aria-hidden="true">✦</span>
        <div>
          <h2>Good day, delivery agent</h2>
          <p>Agent tools and parcel status updates will be available in a later project task.</p>
        </div>
        <span className="status-badge status-booked">Workspace ready</span>
      </section>
    </div>
  );
}
