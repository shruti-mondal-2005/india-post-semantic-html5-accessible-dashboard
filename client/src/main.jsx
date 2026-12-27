import React, { useId, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const deliveries = [
  { id: 'PP123456789IN', service: 'Registered Post', destination: 'Kolkata', status: 'In transit', date: '14 Sep 2026' },
  { id: 'EM987654321IN', service: 'Speed Post', destination: 'Delhi', status: 'Delivered', date: '13 Sep 2026' },
  { id: 'RL456789123IN', service: 'Registered Letter', destination: 'Mumbai', status: 'Processing', date: '12 Sep 2026' },
];

function Modal({ onClose }) {
  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <header className="modal-header">
          <h2 id="modal-title">Service information</h2>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close service information">×</button>
        </header>
        <div className="modal-body">
          <p>Use the dashboard to review recent consignments, create a tracking request, and contact support.</p>
          <ul>
            <li>Keep your consignment number ready.</li>
            <li>Use the accessible form below to search.</li>
            <li>Contact support if a delivery status needs attention.</li>
          </ul>
        </div>
        <footer className="modal-footer">
          <button type="button" onClick={onClose}>Close</button>
        </footer>
      </section>
    </div>
  );
}

function App() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const formId = useId();

  function handleTracking(event) {
    event.preventDefault();
    const value = query.trim();
    if (!value) {
      setStatus('Enter a consignment number before searching.');
      return;
    }
    setStatus(`Tracking request submitted for ${value}.`);
  }

  function handleSubscribe(event) {
    event.preventDefault();
    setFeedback(`Updates will be sent to ${email}.`);
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Postal Services dashboard home">
            <span className="brand-mark" aria-hidden="true">✉</span>
            <span><strong>Postal Services</strong><small>Accessible service dashboard</small></span>
          </a>
          <button className="help-button" type="button" onClick={() => setShowModal(true)}>Service help</button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar" aria-label="Dashboard sidebar">
          <nav aria-label="Primary navigation">
            <h2 className="nav-heading">Dashboard</h2>
            <ul className="nav-list">
              <li><a href="#home" aria-current="page">Overview</a></li>
              <li><a href="#tracking">Track item</a></li>
              <li><a href="#history">Delivery history</a></li>
              <li><a href="#support">Support</a></li>
            </ul>
          </nav>
          <section className="sidebar-note" aria-labelledby="access-title">
            <h2 id="access-title">Accessibility</h2>
            <p>Keyboard focus is visible and all form controls have associated labels.</p>
          </section>
        </aside>

        <main id="main-content" className="main-content">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol><li><a href="#home">Home</a></li><li aria-current="page">Overview</li></ol>
          </nav>

          <section id="home" className="hero" aria-labelledby="page-title">
            <div>
              <p className="eyebrow">Postal service workspace</p>
              <h1 id="page-title">Delivery dashboard</h1>
              <p>Review consignments, track a postal item, and manage support requests from one clear workspace.</p>
            </div>
            <button type="button" onClick={() => setShowModal(true)}>View service information</button>
          </section>

          <section className="stats-grid" aria-label="Delivery summary">
            <article className="stat-card"><h2>12</h2><p>Active consignments</p></article>
            <article className="stat-card"><h2>8</h2><p>Delivered this month</p></article>
            <article className="stat-card"><h2>2</h2><p>Needs attention</p></article>
          </section>

          <section id="tracking" className="content-card" aria-labelledby="tracking-title">
            <header className="section-header">
              <div><p className="eyebrow">Quick action</p><h2 id="tracking-title">Track a consignment</h2></div>
            </header>
            <p id={`${formId}-help`}>Enter the consignment number printed on your receipt.</p>
            <form onSubmit={handleTracking} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor={`${formId}-number`}>Consignment number <span aria-hidden="true">*</span></label>
                  <input id={`${formId}-number`} name="consignmentNumber" value={query} onChange={(e) => setQuery(e.target.value)} aria-describedby={`${formId}-help`} required minLength="5" autoComplete="off" />
                </div>
                <div className="field action-field"><button type="submit">Search tracking status</button></div>
              </div>
            </form>
            <p className="status" role="status" aria-live="polite">{status}</p>
          </section>

          <section id="history" className="content-card" aria-labelledby="history-title">
            <header className="section-header"><div><p className="eyebrow">Recent activity</p><h2 id="history-title">Delivery history</h2></div></header>
            <div className="table-wrap">
              <table>
                <caption>Recent delivery consignments and their current status</caption>
                <thead><tr><th scope="col">Consignment</th><th scope="col">Service</th><th scope="col">Destination</th><th scope="col">Status</th><th scope="col">Last update</th></tr></thead>
                <tbody>{deliveries.map((item) => <tr key={item.id}><th scope="row">{item.id}</th><td>{item.service}</td><td>{item.destination}</td><td><span className={`badge ${item.status.toLowerCase().replace(' ', '-')}`}>{item.status}</span></td><td>{item.date}</td></tr>)}</tbody>
              </table>
            </div>
          </section>

          <section id="support" className="content-card" aria-labelledby="support-title">
            <header className="section-header"><div><p className="eyebrow">Stay informed</p><h2 id="support-title">Support updates</h2></div></header>
            <form onSubmit={handleSubscribe}>
              <fieldset>
                <legend>Receive delivery updates</legend>
                <div className="form-grid">
                  <div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby="email-help" required /><small id="email-help">We'll only use this address for service updates.</small></div>
                  <div className="field action-field"><button type="submit">Subscribe</button></div>
                </div>
              </fieldset>
            </form>
            <p className="status" role="status" aria-live="polite">{feedback}</p>
          </section>
        </main>
      </div>

      <footer className="site-footer"><div className="footer-inner"><p>Postal Services accessible dashboard prototype.</p><nav aria-label="Footer navigation"><a href="#home">Overview</a><a href="#support">Support</a><a href="#tracking">Track item</a></nav></div></footer>
      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
