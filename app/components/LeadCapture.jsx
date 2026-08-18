'use client';

import { useEffect, useRef, useState } from 'react';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LeadCapture() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ message: '', state: '' });
  const [isRouteRevealed, setIsRouteRevealed] = useState(false);
  const emailInput = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const frame = window.requestAnimationFrame(() => setIsRouteRevealed(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function onSubmit(event) {
    event.preventDefault();

    if (!emailPattern.test(email.trim())) {
      setStatus({
        message: 'Please enter a valid email address so we know where to send your update.',
        state: 'error',
      });
      emailInput.current?.focus();
      return;
    }

    setStatus({
      message: 'You’re on the list. Your first market update will be on its way soon.',
      state: 'success',
    });
    setEmail('');
  }

  return (
    <>
      <div className={`city-rail${isRouteRevealed ? ' is-revealed' : ''}`}>
        <svg className="route-map" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M -20 222 C 100 222 128 102 274 102 S 402 278 558 278 S 702 76 878 76 S 1040 300 1220 300" /><circle cx="274" cy="102" r="10" /><circle cx="558" cy="278" r="10" /><circle cx="878" cy="76" r="10" /><circle cx="1118" cy="300" r="10" /></svg>
        <a className="city-tile city-tile--toronto" href="#access"><span>Toronto</span><small>Urban energy</small><b aria-hidden="true">↗</b></a>
        <a className="city-tile city-tile--mississauga" href="#access"><span>Mississauga</span><small>Connected living</small><b aria-hidden="true">↗</b></a>
        <a className="city-tile city-tile--oakville" href="#access"><span>Oakville</span><small>Established charm</small><b aria-hidden="true">↗</b></a>
        <a className="city-tile city-tile--northyork" href="#access"><span>North York</span><small>Full of potential</small><b aria-hidden="true">↗</b></a>
      </div>

      <div className="access-panel" id="access">
        <div>
          <h2>Get the week in view.</h2>
          <p>Join the list for neighbourhood updates. Sold prices and full-market search arrive when you create an account.</p>
          <address className="access-contact"><span>Pedram Nasiri · Sales Representative</span><a href="tel:+16478399647">647-839-9647</a></address>
        </div>
        <form id="market-form" noValidate onSubmit={onSubmit}>
          <label htmlFor="email">Email address</label>
          <div className="form-row">
            <input ref={emailInput} id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required value={email} onChange={(event) => setEmail(event.target.value)} />
            <button className="button button--primary" type="submit">Keep me in view <span aria-hidden="true">→</span></button>
          </div>
          <p id="form-status" className={`form-status${status.state ? ` is-${status.state}` : ''}`} role="status" aria-live="polite">{status.message}</p>
          <small>No market data is shared until you choose to create an account.</small>
        </form>
      </div>
    </>
  );
}
