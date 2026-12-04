'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    pharmacy: '',
    phone: '',
    city: '',
    software: 'Legacy Desktop POS',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!form.pharmacy.trim()) next.pharmacy = 'Enter your pharmacy name.'
    if (!form.phone.trim()) next.phone = 'Enter a phone or WhatsApp number.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="card-light" style={{ padding: 36 }}>
        <div
          style={{
            fontSize: '12px',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--color-ok)',
            marginBottom: 10,
          }}
        >
          Request received
        </div>
        <h3 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 10 }}>
          We will reach out to schedule your live demo.
        </h3>
        <p style={{ fontSize: '15px', color: 'var(--color-muted)', lineHeight: 1.65 }}>
          Thank you, {form.name}. Our onboarding team will contact you regarding{' '}
          <strong>{form.pharmacy}</strong> to walk through live billing, FEFO batches, and
          assisted migration from {form.software}.
        </p>
        <button
          type="button"
          className="btn btn-ghost"
          style={{ marginTop: 24 }}
          onClick={() => {
            setSubmitted(false)
            setForm({ name: '', pharmacy: '', phone: '', city: '', software: 'Legacy Desktop POS', notes: '' })
          }}
        >
          Send another request
        </button>
      </div>
    )
  }

  const inputStyle = {
    width: '100%',
    minHeight: 44,
    padding: '10px 14px',
    borderRadius: 12,
    border: '1px solid var(--color-line)',
    background: '#fff',
    fontSize: '15px',
    color: 'var(--color-aub)',
  }

  const labelStyle = {
    display: 'block',
    fontSize: '13.5px',
    fontWeight: 700,
    color: 'var(--color-aub)',
    marginBottom: 6,
  }

  return (
    <form onSubmit={handleSubmit} className="card-light" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="contact-name" style={labelStyle}>
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Hamid Raza"
            style={inputStyle}
          />
          {errors.name && (
            <div style={{ fontSize: '12.5px', color: 'var(--color-ox)', marginTop: 6 }}>
              {errors.name}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="contact-pharmacy" style={labelStyle}>
            Pharmacy name
          </label>
          <input
            id="contact-pharmacy"
            type="text"
            value={form.pharmacy}
            onChange={(e) => setForm({ ...form, pharmacy: e.target.value })}
            placeholder="Al-Shifa Pharmacy"
            style={inputStyle}
          />
          {errors.pharmacy && (
            <div style={{ fontSize: '12.5px', color: 'var(--color-ox)', marginTop: 6 }}>
              {errors.pharmacy}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" style={labelStyle}>
            WhatsApp / phone
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="0300 0000000"
            style={inputStyle}
          />
          {errors.phone && (
            <div style={{ fontSize: '12.5px', color: 'var(--color-ox)', marginTop: 6 }}>
              {errors.phone}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="contact-city" style={labelStyle}>
            City
          </label>
          <input
            id="contact-city"
            type="text"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="Islamabad"
            style={inputStyle}
          />
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <label htmlFor="contact-software" style={labelStyle}>
          Current software
        </label>
        <select
          id="contact-software"
          value={form.software}
          onChange={(e) => setForm({ ...form, software: e.target.value })}
          style={inputStyle}
        >
          <option value="Legacy Desktop POS">Legacy Desktop POS</option>
          <option value="Custom / In-house Software">Custom / In-house Software</option>
          <option value="Excel / Paper">Excel / Paper</option>
          <option value="New pharmacy">New pharmacy setup</option>
        </select>
      </div>

      <div style={{ marginTop: 20 }}>
        <label htmlFor="contact-notes" style={labelStyle}>
          What would you like to see in the demo?
        </label>
        <textarea
          id="contact-notes"
          rows={4}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Number of counters, branches, FBR Tier-1 setup, or migration questions..."
          style={{ ...inputStyle, minHeight: 110, resize: 'vertical' }}
        />
      </div>

      <button type="submit" className="btn btn-primary" style={{ marginTop: 24, width: '100%' }}>
        Request a live demo
      </button>
    </form>
  )
}
