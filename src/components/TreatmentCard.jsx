const CATEGORY_LABELS = {
    dermatology: "Dermatología",
    gynecology: "Ginecología",
    "aesthetic-surgery": "Cirugía estética",
    consultation: "Consulta",
}

const TreatmentCard = ({ treatment }) => {
    const { name, category, description, duration, image } = treatment

    return (
        <article className="treatment-card">
            <img
                src={image}
                alt={name}
                className="treatment-card__image"
                loading="lazy"
            />
            <div className="treatment-card__body">
                <span className="treatment-card__category">
                    {CATEGORY_LABELS[category] ?? category}
                </span>
                <h3 className="treatment-card__title">{name}</h3>
                <p className="treatment-card__text">{description}</p>
                <p className="treatment-card__duration">
                    Duración aproximada: {duration} min
                </p>
                {/* Uncomment when the TreatmentDetail route exists:
                <Link to={`/tratamientos/${treatment.id}`} className="btn btn--secondary">
                    Ver más
                </Link> */}
            </div>
        </article>
    )
}

export { TreatmentCard }