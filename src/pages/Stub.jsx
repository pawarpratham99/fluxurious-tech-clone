import { Link } from 'react-router-dom'

export default function Stub({ title }) {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-5 py-24">
      <h1 className="text-4xl font-bold">{title}</h1>
      <Link to="/" className="btn-ghost mt-6">Back to Home</Link>
    </div>
  )
}