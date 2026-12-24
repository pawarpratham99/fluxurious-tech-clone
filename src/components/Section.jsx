export default function Section({ id, badge, title, sub, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <header className="mb-10 max-w-2xl">
        <span className="pill">{badge}</span>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{title}</h2>
        <p className="mt-3 text-muted">{sub}</p>
      </header>
      {children}
    </section>
  )
}