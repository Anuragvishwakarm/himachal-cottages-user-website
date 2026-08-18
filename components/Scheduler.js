'use client'

import { useEffect, useState } from 'react'
import { api } from '../lib/api'

const initial = {
  villa_id:'', name:'', phone:'', email:'', city:'', visit_date:'', visit_time:'11:00',
  number_of_visitors:2, transport_required:false, pickup_location:'', message:'',
}

export default function Scheduler({ isOpen, onClose, villas = [], selectedVilla }) {
  const [form, setForm] = useState(initial)
  const [state, setState] = useState({ loading:false, success:'', error:'' })

  useEffect(() => {
    if (selectedVilla) setForm(current => ({ ...current, villa_id:String(selectedVilla.id) }))
  }, [selectedVilla])

  useEffect(() => {
    if (!isOpen) return
    const escape = event => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [isOpen, onClose])

  const update = (key, value) => setForm(current => ({ ...current, [key]:value }))

  const submit = async event => {
    event.preventDefault()
    setState({ loading:true, success:'', error:'' })
    try {
      await api.createSiteVisit({
        villa_id: form.villa_id ? Number(form.villa_id) : null,
        name: form.name,
        phone: form.phone,
        email: form.email || null,
        city: form.city || null,
        visit_date: form.visit_date,
        visit_time: `${form.visit_time}:00`,
        number_of_visitors: Number(form.number_of_visitors),
        transport_required: form.transport_required,
        pickup_location: form.transport_required ? form.pickup_location : null,
        message: form.message || null,
      })
      setState({ loading:false, success:'Your private site visit request is confirmed. Our team will call you shortly.', error:'' })
      setForm(initial)
    } catch (error) {
      setState({ loading:false, success:'', error:error.message })
    }
  }

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="scheduler-head">
          <div>
            <div className="eyebrow mb-2" style={{ color:'var(--gold)' }}>By Appointment Only</div>
            <h2 className="font-display text-3xl" style={{ color:'var(--cream)' }}>Schedule a Private Site Visit</h2>
          </div>
          <button onClick={onClose} className="scheduler-close">×</button>
        </div>

        <form onSubmit={submit} className="p-7 md:p-9">
          {state.success ? (
            <div className="booking-success">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="font-display text-2xl mb-3">Visit request received</h3>
              <p className="font-body text-sm mb-6">{state.success}</p>
              <button type="button" onClick={onClose} className="px-8 py-3" style={{ background:'var(--pine)', color:'var(--gold)' }}>Close</button>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-4">
                <Field label="Villa / Residence">
                  <select value={form.villa_id} onChange={e => update('villa_id',e.target.value)}>
                    <option value="">General project visit</option>
                    {villas.filter(v => v.is_active !== false).map(v => <option value={v.id} key={v.id}>{v.title}</option>)}
                  </select>
                </Field>
                <Field label="Full Name *"><input required value={form.name} onChange={e => update('name',e.target.value)} /></Field>
                <Field label="Phone *"><input required minLength="8" value={form.phone} onChange={e => update('phone',e.target.value)} /></Field>
                <Field label="Email"><input type="email" value={form.email} onChange={e => update('email',e.target.value)} /></Field>
                <Field label="Travelling From"><input value={form.city} onChange={e => update('city',e.target.value)} /></Field>
                <Field label="Visit Date *"><input required type="date" min={new Date().toISOString().slice(0,10)} value={form.visit_date} onChange={e => update('visit_date',e.target.value)} /></Field>
                <Field label="Preferred Time *"><input required type="time" min="09:00" max="17:00" value={form.visit_time} onChange={e => update('visit_time',e.target.value)} /></Field>
                <Field label="Visitors"><input type="number" min="1" max="20" value={form.number_of_visitors} onChange={e => update('number_of_visitors',e.target.value)} /></Field>
                <div className="md:col-span-2 transport-row">
                  <label><input type="checkbox" checked={form.transport_required} onChange={e => update('transport_required',e.target.checked)} /> Need pickup assistance</label>
                </div>
                {form.transport_required && <div className="md:col-span-2"><Field label="Pickup Location *"><input required value={form.pickup_location} onChange={e => update('pickup_location',e.target.value)} placeholder="Railway station, hotel or landmark" /></Field></div>}
                <div className="md:col-span-2"><Field label="Message"><textarea rows="4" value={form.message} onChange={e => update('message',e.target.value)} placeholder="Any specific request or villa preference…" /></Field></div>
              </div>
              {state.error && <div className="form-error">{state.error}</div>}
              <div className="flex justify-end gap-3 mt-6 pt-5" style={{ borderTop:'1px solid rgba(139,99,68,.14)' }}>
                <button type="button" onClick={onClose} className="px-6 py-3 font-body text-xs uppercase tracking-widest" style={{ border:'1px solid rgba(139,99,68,.3)', color:'var(--cedar)' }}>Cancel</button>
                <button disabled={state.loading} className="px-8 py-3 font-display text-xs uppercase tracking-widest" style={{ background:'var(--gold)', color:'#0d1f0d', border:'none', opacity:state.loading?.65:1 }}>
                  {state.loading ? 'Submitting…' : 'Confirm Site Visit'}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return <label className="form-field"><span>{label}</span>{children}</label>
}
