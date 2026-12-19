import { useCallback, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getTreatmentById, updateTreatment } from "../services/api"
import { useFetch } from "../hooks/useFetch"
import { TreatmentForm } from "../components/TreatmentForm"

const TreatmentEdit = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    // useFetch re-runs when the function changes, so it must be memoized
    const fetchTreatment = useCallback(() => getTreatmentById(id), [id])
    const { data: treatment, loading, error } = useFetch(fetchTreatment)

    const [submitting, setSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState(null)

    const handleSubmit = async (data) => {
        setSubmitting(true)
        setSubmitError(null)

        try {
            await updateTreatment(id, data)
            navigate("/tratamientos", {
                state: { notice: "Tratamiento actualizado exitosamente." },
            })
        } catch {
            setSubmitError("No pudimos guardar los cambios. Intentá de nuevo.")
            setSubmitting(false)
        }
    }

    if (loading) return <p className="page-message">Cargando tratamiento...</p>

    if (error || !treatment) {
        return (
            <p className="page-message">
                No encontramos el tratamiento que querés editar.
            </p>
        )
    }

    const initialValues = {
        name: treatment.name ?? "",
        category: treatment.category ?? "",
        description: treatment.description ?? "",
        duration: treatment.duration ?? "",
        image: treatment.image ?? "",
        featured: treatment.featured === true,
    }

    return (
        <section>
            <header className="page-header">
                <h1 className="page-header__title">Editar tratamiento</h1>
                <p className="page-header__subtitle">
                    Modificá los datos y guardá los cambios.
                </p>
            </header>

            <TreatmentForm
                initialValues={initialValues}
                onSubmit={handleSubmit}
                submitLabel="Guardar cambios"
                submitting={submitting}
                error={submitError}
            />
        </section>
    )
}

export { TreatmentEdit }