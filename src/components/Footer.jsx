import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import logoImg from "../assets/logo-espacio-mujer.jpeg";

const Footer = () => {
    const { user } = useAuth();
    const mapsUrl =
        "https://www.google.com/maps/search/?api=1&query=-38.9785556,-67.8285852";

    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__col">
                    <div className="footer__brand">
                        <img
                            src={logoImg}
                            alt="Logo - Espacio Mujer"
                            className="footer__logo"
                        />
                    </div>
                    <p className="footer__text">
                        Consultorio de ginecología regenerativa y funcional, salud integral
                        femenina y tratamientos con láser CO₂ fraccionado.
                    </p>
                </div>

                <div className="footer__col">
                    <h4 className="footer__subtitle">Navegación</h4>
                    <ul className="footer__list">
                        <li>
                            <Link to="/" className="footer__link">
                                Inicio
                            </Link>
                        </li>
                        <li>
                            <Link to="/tratamientos" className="footer__link">
                                Tratamientos
                            </Link>
                        </li>
                        <li>
                            <Link to="/contacto" className="footer__link">
                                Contacto
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="footer__col">
                    <h4 className="footer__subtitle">Consultorio</h4>
                    <p className="footer__text">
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
                    </p>
                    <p className="footer__text">Atención con turno previo</p>
                </div>
            </div>

            <div className="footer__bottom">
                <p>© 2026 Espacio Mujer. Todos los derechos reservados.</p>
                <p>Desarrollado por Gabriel Almirón</p>
                {!user && (
                    <Link to="/login" className="footer__link">
                        Acceso administración
                    </Link>
                )}
            </div>
        </footer>
    );
};

export { Footer };