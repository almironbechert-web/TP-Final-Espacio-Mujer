import { useState } from "react"
import { sendContactMessage } from "../services/contactService"
import { Notice } from "../components/Notice"

const EMPTY_FORM = { name: "", email: "", message: "" }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = (values) => {
    const errors = {}
    if (values.name.trim().length < 2) {
        errors.name = "Ingresá tu nombre."
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
        errors.email = "Ingresá un correo electrónico válido."
    }
    if (values.message.trim().length < 10) {
        errors.message = "El mensaje debe tener al menos 10 caracteres."
    }
    return errors
}

const Contact = () => {
    const [values, setValues] = useState(EMPTY_FORM)
    const [errors, setErrors] = useState({})
    const [status, setStatus] = useState("idle") // idle | sending | success | error

    const sending = status === "sending"

    const handleChange = (event) => {
        const { name, value } = event.target
        setValues((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        const newErrors = validate(values)
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        setStatus("sending")

        try {
            await sendContactMessage({
                name: values.name.trim(),
                email: values.email.trim(),
                message: values.message.trim(),
            })
            setValues(EMPTY_FORM)
            setStatus("success")
        } catch {
            setStatus("error")
        }
    }

    const inputClass = (field) =>
        `form-field__input${errors[field] ? " form-field__input--invalid" : ""}`

    return (
        <section>
            <header className="page-header">
                <h1 className="page-header__title">Contacto</h1>
                <p className="page-header__subtitle">
                    Dejanos tu consulta y te respondemos a la brevedad. La atención es
                    con turno previo.
                </p>
            </header>

            {status === "success" && (
                <Notice onClose={() => setStatus("idle")}>
                    ¡Mensaje enviado! Te vamos a responder a la brevedad.
                </Notice>
            )}

            {status === "error" && (
                <Notice type="error" onClose={() => setStatus("idle")}>
                    No pudimos enviar tu mensaje. Revisá tu conexión e intentá de nuevo.
                </Notice>
            )}

            <form className="form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                    <label className="form-field__label" htmlFor="contact-name">Nombre</label>
                    <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        className={inputClass("name")}
                        value={values.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-field__error">{errors.name}</span>}
                </div>

                <div className="form-field">
                    <label className="form-field__label" htmlFor="contact-email">
                        Correo electrónico
                    </label>
                    <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        className={inputClass("email")}
                        value={values.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="form-field__error">{errors.email}</span>}
                </div>

                <div className="form-field">
                    <label className="form-field__label" htmlFor="contact-message">Mensaje</label>
                    <textarea
                        id="contact-message"
                        name="message"
                        className={inputClass("message")}
                        value={values.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                        <span className="form-field__error">{errors.message}</span>
                    )}
                </div>

                <div className="form__actions">
                    <button type="submit" className="btn" disabled={sending}>
                        {sending ? "Enviando..." : "Enviar mensaje"}
                    </button>
                </div>
            </form>
        </section>
    )
}

export { Contact }