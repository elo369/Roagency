'use client';
import { useEffect, useState } from 'react';
import { SERVICES } from '@/data/site';

const WA = process.env.NEXT_PUBLIC_WHATSAPP;

export default function Contact() {
  const [service, setService] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    const h = (e: Event) => setService((e as CustomEvent<string>).detail);
    window.addEventListener('select-service', h);
    return () => window.removeEventListener('select-service', h);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setBusy(true); setStatus(null);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, service }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setStatus({ ok: true, msg: `Thanks, ${String(data.name).split(' ')[0]}! We’ll get back to you soon.` });
      form.reset(); setService('');
    } catch (err) {
      setStatus({ ok: false, msg: err instanceof Error ? err.message : 'Something went wrong.' });
    } finally { setBusy(false); }
  }

  return (
    <section id="contact" className="why"><div className="wrap cg">
      <div>
        <h2>Let’s Turn Your Ideas Into a Powerful Digital Presence!</h2>
        <p className="mu" style={{ marginTop: 16 }}>Tell us about your business and let’s build something amazing together.</p>
        {WA && <a className="btn" style={{ marginTop: 24 }} href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a>}
      </div>
      <form className="glass" onSubmit={submit}>
        <div className="r2">
          <label>Full Name<input name="name" required autoComplete="name" /></label>
          <label>Business Name<input name="business" autoComplete="organization" /></label>
        </div>
        <div className="r2">
          <label>Email Address<input type="email" name="email" required autoComplete="email" /></label>
          <label>WhatsApp Number<input type="tel" name="whatsapp" autoComplete="tel" /></label>
        </div>
        <label>Select Service
          <select value={service} onChange={(e) => setService(e.target.value)} required>
            <option value="">Choose a service</option>
            {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
          </select>
        </label>
        <label>Message<textarea name="message" rows={3} /></label>
        <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn p" type="submit" disabled={busy} style={{ justifyContent: 'center' }}>{busy ? 'Sending…' : 'Send Message'}</button>
        {status && <div id="ok" className={status.ok ? '' : 'err'} role="status" style={{ display: 'block' }}>{status.msg}</div>}
      </form>
    </div></section>
  );
}
