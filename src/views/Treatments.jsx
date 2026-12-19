import { useEffect, useState } from "react"
import { getTreatments } from "../services/api"
import { TreatmentCard } from "../components/TreatmentCard"

const Treatments = () => {
    const [treatments, setTreatments] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        getTreatments()
            .then(setTreatments)
            .catch(() => setError("No pudimos cargar los tratamientos. Intentá de nuevo más tarde."))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <p className="page-message">Cargando tratamientos...</p>
    if (error) return <p className="page-message">{error}</p>

    return (
        <section>
            <header className="page-header">
                <h1 className="page-header__title">Tratamientos</h1>
                <p className="page-header__subtitle">
                    Conocé los tratamientos que ofrecemos en Espacio Mujer. Cada uno se
                    indica después de una evaluación médica.
                </p>
            </header>

            {treatments.length === 0 ? (
                <p className="page-message">Todavía no hay tratamientos cargados.</p>
            ) : (
                <div className="treatments-grid">
                    {treatments.map((treatment) => (
                        <TreatmentCard key={treatment.id} treatment={treatment} />
                    ))}
                </div>
            )}
        </section>
    )
}

export { Treatments }