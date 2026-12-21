import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import logoImg from "../assets/logo-espacio-mujer.jpeg";

const NavBar = () => {
    const { user, logout } = useAuth();
    const mapsUrl =
        "https://www.google.com/maps/search/?api=1&query=-38.9785556,-67.8285852";

    return (
        <header className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__brand">
                    <img
                        src={logoImg}
                        alt="Logo - Espacio Mujer"
                        className="navbar__logo"
                    />
                </Link>

                <nav className="navbar__nav" aria-label="Main navigation">
                    <ul className="navbar__list">
                        <li>
                            <NavLink
                                to="/"
                                end
                                className={({ isActive }) =>
                                    isActive ? "navbar__link active" : "navbar__link"
                                }
                            >
                                Inicio
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/tratamientos"
                                className={({ isActive }) =>
                                    isActive ? "navbar__link active" : "navbar__link"
                                }
                            >
                                Tratamientos
                            </NavLink>
                        </li>
                        <li>
                            <NavLink
                                to="/contacto"
                                className={({ isActive }) =>
                                    isActive ? "navbar__link active" : "navbar__link"
                                }
                            >
                                Contacto
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                <div className="navbar__actions">
                    <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="navbar__location"
                        title="Ver ubicación en Google Maps"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                        </svg>
                        <span>Juan B. Justo 179, Allen, Rio Negro</span>
                    </a>

                    {user && (
                        <button type="button" className="navbar__logout" onClick={logout}>
                            Cerrar sesión
                        </button>
                    )}

                    <Link to="/contacto" className="navbar__cta">
                        Solicitar consulta
                    </Link>
                </div>
            </div>
        </header>
    );
};

export { NavBar };