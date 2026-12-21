import { useState } from "react"
import { sendContactMessage } from "../services/contactService"
import { Notice } from "../components/Notice"
import {
    CLINIC_PHONE_DISPLAY,
    CLINIC_PHONE_TEL,
    CLINIC_WHATSAPP_URL,
} from "../config/clinic"

const EMPTY_FORM = { name: "", email: "", phone: "", message: "" }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validate = (values) => {
    const errors = {}
    if (values.name.trim().length < 2) {
        errors.name = "Ingresá tu nombre."
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
        errors.email = "Ingresá un correo electrónico válido."
    }
    // Ignore spaces, dashes and parentheses: only count the digits
    const phoneDigits = values.phone.replace(/\D/g, "")
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
        errors.phone = "Ingresá un teléfono válido, con código de área (por ejemplo 298 1234567)."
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
                phone: values.phone.trim(),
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
                    ¡Mensaje enviado! Te vamos a responder a la brevedad al correo y
                    teléfono que ingresaste.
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
                    <label className="form-field__label" htmlFor="contact-phone">
                        Teléfono (con código de área)
                    </label>
                    <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="298 1234567"
                        className={inputClass("phone")}
                        value={values.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <span className="form-field__error">{errors.phone}</span>}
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

                <p className="form-hint">
                    Usamos tus datos únicamente para responder tu consulta.
                </p>

                <div className="form__actions">
                    <button type="submit" className="btn" disabled={sending}>
                        {sending ? "Enviando..." : "Enviar mensaje"}
                    </button>
                </div>
            </form>

            <aside className="contact-info">
                <h2 className="contact-info__title">
                    También podés comunicarte directamente
                </h2>
                <p className="contact-info__text">
                    Teléfono:{" "}
                    <a href={`tel:${CLINIC_PHONE_TEL}`} className="contact-info__link">
                        {CLINIC_PHONE_DISPLAY}
                    </a>
                </p>
                <a
                    href={CLINIC_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp"
                >
                    Escribinos por WhatsApp
                </a>
            </aside>
        </section>
    )
}

export { Contact }