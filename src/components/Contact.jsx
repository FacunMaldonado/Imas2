// src/components/Contact.jsx
export default function Contact(){
  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const payload = Object.fromEntries(data.entries())
    // En tu proyecto real: enviar a tu API / servicio
    alert(`Gracias ${payload.nombre}! Te responderemos a ${payload.email}.`)
    e.currentTarget.reset()
  }

  return (
    <section id="contact" className="section wrap">
      <h2 className="section-title">Contacto</h2>
      <p className="section-desc">¿Dudas o pedidos mayoristas? Escribinos.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="row">
          <label>
            <span>Nombre</span>
            <input name="nombre" type="text" required />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required />
          </label>
        </div>
        <label>
          <span>Mensaje</span>
          <textarea name="mensaje" rows={5} required />
        </label>
        <button type="submit" className="btn-primary">Enviar</button>
      </form>
    </section>
  )
}
