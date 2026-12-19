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

    if (loading) return <p>Cargando tratamientos...</p>
    if (error) return <p>{error}</p>

    return (
        <section>
            <h1>Tratamientos</h1>
            {treatments.length === 0 ? (
                <p>Todavía no hay tratamientos cargados.</p>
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