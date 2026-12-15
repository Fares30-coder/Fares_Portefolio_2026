import { useLang } from '../i18n.js';
import { useState } from 'react';
import { apiUrl } from '../api.js';

const EMPTY = { name: '', email: '', message: '', website: '' };

export default function Contact({ email, phone, links }) {
  const { lang, t } = useLang();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setErrors({});
    try {
      const res = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, lang }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(data.errors ?? { form: data.error ?? t.contact.error });
        setStatus('error');
        return;
      }
      setForm(EMPTY);
      setStatus('sent');
    } catch {
      setErrors({ form: t.contact.unreachable });
      setStatus('error');
    }
  }

  const tel = phone && `+33${phone.replace(/\D/g, '').replace(/^(33|0)/, '')}`;

  return (
    <section id="contact" className="section wrap">
      <span className="kicker">{t.contact.kicker}</span>
      <h2 className="display contact-title">{t.contact.title}</h2>
      <div className="contact-grid">
        <div className="contact-direct">
          <a href={`mailto:${email}`}>{email}</a>
          {phone && <a href={`tel:${tel}`}>{phone}</a>}
          <div className="contact-links">
            <a href={links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={links.cv} download>CV ↗</a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label>
            {t.contact.name}
            <input name="name" value={form.name} onChange={update} required />
            {errors.name && <span className="error">{errors.name}</span>}
          </label>
          <label>
            {t.contact.email}
            <input name="email" type="email" value={form.email} onChange={update} required />
            {errors.email && <span className="error">{errors.email}</span>}
          </label>
          <label>
            {t.contact.message}
            <textarea name="message" rows="5" value={form.message} onChange={update} required />
            {errors.message && <span className="error">{errors.message}</span>}
          </label>
          <input
            className="honeypot" name="website" value={form.website} onChange={update}
            tabIndex="-1" autoComplete="off" aria-hidden="true"
          />
          {errors.form && <p className="error">{errors.form}</p>}
          {status === 'sent' && <p className="success">{t.contact.sent}</p>}
          <button className="btn primary shadow" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? t.contact.sending : t.contact.send}
          </button>
        </form>
      </div>
    </section>
  );
}
