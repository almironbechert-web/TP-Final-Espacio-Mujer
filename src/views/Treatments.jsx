import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { getTreatments, deleteTreatment } from "../services/api"
import { useFetch } from "../hooks/useFetch"
import { useAuth } from "../hooks/useAuth"
import { TreatmentCard } from "../components/TreatmentCard"
import { Notice } from "../components/Notice"
import { CtaBand } from "../components/CtaBand"
import { ConfirmModal } from "../components/ConfirmModal"

const Treatments = () => {
    const { data: treatments, setData: setTreatments, loading, error } = useFetch(getTreatments)
    const location = useLocation()
    const navigate = useNavigate()
    const { user } = useAuth()

    const [notice, setNotice] = useState(
        location.state?.notice
            ? { type: "success", text: location.state.notice }
            : null
    )
    const [treatmentToDelete, setTreatmentToDelete] = useState(null)
    const [deleting, setDeleting] = useState(false)

    // Clear the navigation state so the message doesn't come back when reloading
    useEffect(() => {
        if (location.state?.notice) {
            navigate(location.pathname, { replace: true, state: null })
        }
    }, [location, navigate])

    const handleConfirmDelete = async () => {
        setDeleting(true)

        try {
            await deleteTreatment(treatmentToDelete.id)
            setTreatments((current) =>
                current.filter((treatment) => treatment.id !== treatmentToDelete.id)
            )
            setNotice({ type: "success", text: "Tratamiento eliminado exitosamente." })
        } catch {
            setNotice({
                type: "error",
                text: "No pudimos eliminar el tratamiento. Intentá de nuevo.",
            })
        } finally {
            setDeleting(false)
            setTreatmentToDelete(null)
            window.scrollTo({ top: 0, behavior: "smooth" })
        }
    }

    if (loading) return <p className="page-message">Cargando tratamientos...</p>
    if (error) {
        return (
            <p className="page-message">
                No pudimos cargar los tratamientos. Intentá de nuevo más tarde.
            </p>
        )
    }

    return (
        <section>
            {notice && (
                <Notice type={notice.type} onClose={() => setNotice(null)}>
                    {notice.text}
                </Notice>
            )}

            <header className="page-header">
                <h1 className="page-header__title">Tratamientos</h1>
                <p className="page-header__subtitle">
                    Conocé los tratamientos que ofrecemos en Espacio Mujer. Cada uno se
                    indica después de una evaluación médica.
                </p>
            </header>

            {user && (
                <div className="page-actions">
                    <Link to="/admin/tratamientos/nuevo" className="btn">
                        + Nuevo tratamiento
                    </Link>
                </div>
            )}

            {treatments.length === 0 ? (
                <p className="page-message">Todavía no hay tratamientos cargados.</p>
            ) : (
                <div className="treatments-grid">
                    {treatments.map((treatment) => (
                        <TreatmentCard key={treatment.id} treatment={treatment}>
                            {user && (
                                <>
                                    <Link
                                        to={`/admin/tratamientos/${treatment.id}/editar`}
                                        className="btn btn--secondary btn--small"
                                    >
                                        Editar
                                    </Link>
                                    <button
                                        type="button"
                                        className="btn btn--outline-danger btn--small"
                                        onClick={() => setTreatmentToDelete(treatment)}
                                    >
                                        Eliminar
                                    </button>
                                </>
                            )}
                        </TreatmentCard>
                    ))}
                </div>
            )}

            <div className="page-cta">
                <CtaBand />
            </div>

            {treatmentToDelete && (
                <ConfirmModal
                    title="Eliminar tratamiento"
                    message={`¿Seguro que querés eliminar "${treatmentToDelete.name}"? Esta acción no se puede deshacer.`}
                    onConfirm={handleConfirmDelete}
                    onCancel={() => setTreatmentToDelete(null)}
                    loading={deleting}
                />
            )}

        </section>
    )
}

export { Treatments }