import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { createTreatment } from "../services/api"
import { TreatmentForm } from "../components/TreatmentForm"

const TreatmentCreate = () => {
    const navigate = useNavigate()
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState(null)

    const handleSubmit = async (data) => {
        setSubmitting(true)
        setError(null)

        try {
            await createTreatment(data)
            navigate("/tratamientos", {
                state: { notice: "Tratamiento añadido exitosamente." },
            })
        } catch {
            setError("No pudimos guardar el tratamiento. Intentá de nuevo.")
            setSubmitting(false)
        }
    }

    return (
        <section>
            <header className="page-header">
                <h1 className="page-header__title">Nuevo tratamiento</h1>
                <p className="page-header__subtitle">
                    Completá los datos para agregar un tratamiento al catálogo.
                </p>
            </header>

            <TreatmentForm
                onSubmit={handleSubmit}
                submitLabel="Crear tratamiento"
                submitting={submitting}
                error={error}
            />
        </section>
    )
}

export { TreatmentCreate }