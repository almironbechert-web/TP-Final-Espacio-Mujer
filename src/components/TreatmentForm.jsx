import { useState } from "react"
import { Link } from "react-router-dom"

const CATEGORY_OPTIONS = [
    { value: "dermatology", label: "Dermatología" },
    { value: "gynecology", label: "Ginecología" },
    { value: "aesthetic-surgery", label: "Cirugía estética" },
    { value: "consultation", label: "Consulta" },
]

const EMPTY_TREATMENT = {
    name: "",
    category: "",
    description: "",
    duration: "",
    image: "",
    featured: false,
}

const isValidUrl = (value) => {
    try {
        new URL(value)
        return true
    } catch {
        return false
    }
}

const validate = (values) => {
    const errors = {}
    if (values.name.trim().length < 3) {
        errors.name = "Ingresá un nombre de al menos 3 caracteres."
    }
    if (!values.category) {
        errors.category = "Elegí una categoría."
    }
    if (values.description.trim().length < 10) {
        errors.description = "La descripción debe tener al menos 10 caracteres."
    }
    const duration = Number(values.duration)
    if (!Number.isInteger(duration) || duration <= 0) {
        errors.duration = "Ingresá la duración en minutos (un número entero mayor a 0)."
    }
    if (values.image.trim() && !isValidUrl(values.image.trim())) {
        errors.image = "Ingresá una URL válida, que empiece con https://"
    }
    return errors
}

const TreatmentForm = ({
    initialValues = EMPTY_TREATMENT,
    onSubmit,
    submitLabel = "Guardar",
    submitting = false,
    error = null,
}) => {
    const [values, setValues] = useState(initialValues)
    const [errors, setErrors] = useState({})

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target
        setValues((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        const newErrors = validate(values)
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        onSubmit({
            name: values.name.trim(),
            category: values.category,
            description: values.description.trim(),
            duration: Number(values.duration),
            image: values.image.trim(),
            featured: values.featured,
        })
    }

    const inputClass = (field) =>
        `form-field__input${errors[field] ? " form-field__input--invalid" : ""}`

    return (
        <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
                <label className="form-field__label" htmlFor="name">Nombre</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    className={inputClass("name")}
                    value={values.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="form-field__error">{errors.name}</span>}
            </div>

            <div className="form-field">
                <label className="form-field__label" htmlFor="category">Categoría</label>
                <select
                    id="category"
                    name="category"
                    className={inputClass("category")}
                    value={values.category}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.category)}
                >
                    <option value="">Elegí una categoría</option>
                    {CATEGORY_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                {errors.category && <span className="form-field__error">{errors.category}</span>}
            </div>

            <div className="form-field">
                <label className="form-field__label" htmlFor="description">Descripción</label>
                <textarea
                    id="description"
                    name="description"
                    className={inputClass("description")}
                    value={values.description}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.description)}
                />
                {errors.description && (
                    <span className="form-field__error">{errors.description}</span>
                )}
            </div>

            <div className="form-field">
                <label className="form-field__label" htmlFor="duration">
                    Duración (minutos)
                </label>
                <input
                    id="duration"
                    name="duration"
                    type="number"
                    min="1"
                    className={inputClass("duration")}
                    value={values.duration}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.duration)}
                />
                {errors.duration && <span className="form-field__error">{errors.duration}</span>}
            </div>

            <div className="form-field">
                <label className="form-field__label" htmlFor="image">
                    Imagen (URL, opcional)
                </label>
                <input
                    id="image"
                    name="image"
                    type="url"
                    placeholder="https://..."
                    className={inputClass("image")}
                    value={values.image}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.image)}
                />
                {errors.image && <span className="form-field__error">{errors.image}</span>}
            </div>

            <label className="form-field form-field--checkbox">
                <input
                    name="featured"
                    type="checkbox"
                    checked={values.featured}
                    onChange={handleChange}
                />
                <span>Mostrar en la página de inicio</span>
            </label>

            {error && <p className="form-message form-message--error">{error}</p>}

            <div className="form__actions">
                <button type="submit" className="btn" disabled={submitting}>
                    {submitting ? "Guardando..." : submitLabel}
                </button>
                <Link to="/tratamientos" className="btn btn--secondary">Cancelar</Link>
            </div>
        </form>
    )
}

export { TreatmentForm }