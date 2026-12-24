import { useState } from 'react'
import { Headset, Mail, Settings } from 'lucide-react'

const empty = { name: '', email: '', phone: '', company: '', type: '', details: '' }
const inputs = [
  ['name', 'Full Name *', 'text', 'Enter your full name'],
  ['email', 'Email Address *', 'email', 'Enter your email address'],
  ['phone', 'Phone Number', 'tel', 'Enter your phone number'],
  ['company', 'Company Name', 'text', 'Enter your company name'],
]

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState('')
  const change = e => setForm({ ...form, [e.target.name]: e.target.value })
  const error = k => errors[k] && <span className="mt-1 block text-red-400">{errors[k]}</span>

  const submit = e => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.details.trim()) next.details = 'Describe your project.'
    setErrors(next)
    if (Object.keys(next).length) return
    // Connect your form service or API here
    setToast('Form checked. Sending is not connected yet.')
    setTimeout(() => setToast(''), 4000)
  }

  return (
    <section id="contact" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-20">
      <div className="grid items-center gap-10 rounded-3xl border border-line bg-panel p-6 md:grid-cols-[3fr_2fr] md:p-10">
        <form onSubmit={submit} noValidate className="grid gap-4 text-xs font-semibold sm:grid-cols-2">
          {inputs.map(([k, label, type, hint]) => (
            <label key={k}>{label}
              <input name={k} type={type} value={form[k]} onChange={change} placeholder={hint} className="field mt-2" />
              {error(k)}
            </label>
          ))}
          <label className="sm:col-span-2">Select project type
            <select name="type" value={form.type} onChange={change} className="field mt-2">
              <option value="">Select project type</option>
              {['Websites', 'Mobile Apps', 'Backend Systems'].map(o => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="sm:col-span-2">Project Details *
            <textarea name="details" rows="4" value={form.details} onChange={change} placeholder="Tell us about your project requirements, timeline, and any specific features you need..." className="field mt-2" />
            {error('details')}
          </label>
          <button type="submit" className="btn-primary justify-self-center sm:col-span-2">Send Message</button>
        </form>
        <div className="grid min-h-72 place-items-center rounded-2xl border border-line bg-bg" aria-label="24/7 contact support">
  <div className="flex flex-col items-center gap-4">
    <span className="grid h-32 w-32 place-items-center rounded-full border border-cyan/30 bg-cyan/10">
      <Headset size={64} strokeWidth={1} className="text-cyan" />
    </span>
    <div className="flex gap-3 text-blue"><Mail /><Settings /></div>
    <span className="pill">24/7</span>
    <span className="text-xs font-bold">CONTACT US</span>
  </div>
</div>
      </div>
      {toast && <div role="status" className="fixed left-1/2 top-20 z-50 w-max max-w-[90vw] -translate-x-1/2 rounded-lg border border-cyan bg-panel px-4 py-3 text-sm">{toast}</div>}
    </section>
  )
}