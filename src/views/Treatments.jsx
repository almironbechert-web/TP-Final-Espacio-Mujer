import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { getTreatments } from "../services/api"
import { useFetch } from "../hooks/useFetch"
import { useAuth } from "../hooks/useAuth"
import { TreatmentCard } from "../components/TreatmentCard"
import { Notice } from "../components/Notice"
import { CtaBand } from "../components/CtaBand"

const Treatments = () => {
    const { data: treatments, loading, error } = useFetch(getTreatments)
    const location = useLocation()
    const navigate = useNavigate()
    const [notice, setNotice] = useState(location.state?.notice ?? null)
    const { user } = useAuth()

    // Clear the navigation state so the message doesn't come back when reloading
    useEffect(() => {
        if (location.state?.notice) {
            navigate(location.pathname, { replace: true, state: null })
        }
    }, [location, navigate])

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
            {notice && <Notice onClose={() => setNotice(null)}>{notice}</Notice>}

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
                                <Link
                                    to={`/admin/tratamientos/${treatment.id}/editar`}
                                    className="btn btn--secondary btn--small"
                                >
                                    Editar
                                </Link>
                            )}
                        </TreatmentCard>
                    ))}
                </div>
            )}

            <div className="page-cta">
                <CtaBand />
            </div>
        </section>
    )
}

export { Treatments }