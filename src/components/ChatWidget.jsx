import { useState } from 'react'
import { Bot } from 'lucide-react'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {open && <div className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">FluxBot chat is not connected yet.</div>}
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn rounded-full border border-cyan/40 bg-panel shadow-lg shadow-cyan/10">
        <Bot size={18} className="text-cyan" /> Ask FluxBot
        <span className="h-2 w-2 rounded-full bg-green-400" aria-label="Online" />
      </button>
    </div>
  )
}