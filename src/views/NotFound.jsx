import { Link } from "react-router-dom"

const NotFound = () => {
    return (
        <section>
            <header className="page-header">
                <h1 className="page-header__title">Página no encontrada</h1>
                <p className="page-header__subtitle">
                    La dirección que buscás no existe o fue movida.
                </p>
            </header>
            <div className="page-actions">
                <Link to="/" className="btn">Volver al inicio</Link>
            </div>
        </section>
    )
}

export { NotFound }