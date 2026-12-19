import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"

const Login = () => {
    const { login } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null)

    const handleSubmit = (event) => {
        event.preventDefault()

        if (login(username.trim(), password)) {
            navigate(location.state?.from ?? "/tratamientos", { replace: true })
        } else {
            setError("Usuario o contraseña incorrectos.")
        }
    }

    return (
        <section>
            <header className="page-header">
                <h1 className="page-header__title">Acceso administración</h1>
                <p className="page-header__subtitle">
                    Ingresá para gestionar los tratamientos del consultorio.
                </p>
            </header>

            <form className="form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label className="form-field__label" htmlFor="username">Usuario</label>
                    <input
                        id="username"
                        className="form-field__input"
                        type="text"
                        autoComplete="username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />
                </div>

                <div className="form-field">
                    <label className="form-field__label" htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        className="form-field__input"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </div>

                {error && <p className="form-message form-message--error">{error}</p>}

                <div className="form__actions">
                    <button type="submit" className="btn">Ingresar</button>
                </div>

                {/* Demo only: remove before a real deployment */}
                <p className="form-hint">
                    Demo: usuario <strong>{import.meta.env.VITE_ADMIN_USER}</strong>,
                    contraseña <strong>{import.meta.env.VITE_ADMIN_PASSWORD}</strong>
                </p>
            </form>
        </section>
    )
}

export { Login }