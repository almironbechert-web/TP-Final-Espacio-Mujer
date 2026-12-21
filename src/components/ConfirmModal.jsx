import { useEffect } from "react"

const ConfirmModal = ({
    title,
    message,
    confirmLabel = "Eliminar",
    onConfirm,
    onCancel,
    loading = false,
}) => {
    // Close with the Escape key (unless a request is in progress)
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape" && !loading) onCancel()
        }
        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    }, [onCancel, loading])

    return (
        <div className="modal-overlay" onClick={loading ? undefined : onCancel}>
            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                onClick={(event) => event.stopPropagation()}
            >
                <h2 id="modal-title" className="modal__title">{title}</h2>
                <p className="modal__text">{message}</p>
                <div className="modal__actions">
                    <button
                        type="button"
                        className="btn btn--secondary"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        className="btn btn--danger"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {loading ? "Eliminando..." : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    )
}

export { ConfirmModal }