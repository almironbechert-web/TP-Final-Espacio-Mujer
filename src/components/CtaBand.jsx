import { Link } from "react-router-dom"

const CtaBand = () => {
    return (
        <section className="cta-band">
            <h2 className="cta-band__title">¿Querés consultar o agendar un turno?</h2>
            <p className="cta-band__text">
                La atención es con turno previo. Escribinos y coordinamos.
            </p>
            <Link to="/contacto" className="btn">Solicitar consulta</Link>
        </section>
    )
}

export { CtaBand }