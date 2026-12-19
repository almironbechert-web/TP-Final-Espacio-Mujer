const Notice = ({ type = "success", children, onClose }) => {
    return (
        <div className={`notice notice--${type}`} role="status">
            <span>{children}</span>
            {onClose && (
                <button
                    type="button"
                    className="notice__close"
                    onClick={onClose}
                    aria-label="Cerrar mensaje"
                >
                    ×
                </button>
            )}
        </div>
    )
}

export { Notice }