import { Link } from "react-router-dom"
import { TreatmentCard } from "../components/TreatmentCard"

// Temporary data: later it will come from the API (treatments with featured: true)
const FEATURED_TREATMENTS = [
    {
        id: "1",
        name: "Láser CO₂ fraccionado",
        category: "dermatology",
        description:
            "Tratamiento con láser orientado a mejorar la textura de la piel y la apariencia de cicatrices y estrías, según evaluación previa.",
        duration: 45,
        image: "https://placehold.co/600x400/f7eaf2/6a1b9a?text=Laser+CO2",
        featured: true,
    },
    {
        id: "2",
        name: "Salud íntima y regenerativa",
        category: "gynecology",
        description:
            "Evaluación y acompañamiento en molestias como sequedad vaginal o síntomas asociados a la menopausia, siempre según indicación médica.",
        duration: 30,
        image: "https://placehold.co/600x400/f7eaf2/6a1b9a?text=Salud+intima",
        featured: true,
    },
    {
        id: "3",
        name: "Remoción de lesiones benignas",
        category: "aesthetic-surgery",
        description:
            "Eliminación de verrugas, lunares y otras lesiones cutáneas benignas, previa valoración médica.",
        duration: 30,
        image: "https://placehold.co/600x400/f7eaf2/6a1b9a?text=Lesiones+benignas",
        featured: true,
    },
]

const CARE_STEPS = [
    {
        id: 1,
        title: "Consulta y evaluación",
        text: "Conversamos sobre tu historia clínica y evaluamos si el tratamiento es adecuado para vos.",
    },
    {
        id: 2,
        title: "Plan personalizado",
        text: "Te explicamos los alcances reales, las opciones disponibles y la cantidad de sesiones según cada caso.",
    },
    {
        id: 3,
        title: "Seguimiento",
        text: "Te acompañamos durante la recuperación, con indicaciones claras de cuidado posterior.",
    },
]

const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero__content">
                    <span className="hero__tag">Ginecología y Medicina Regenerativa</span>
                    <h1 className="hero__title">
                        Atención ginecológica cercana y tratamientos con láser CO₂
                    </h1>
                    <p className="hero__description">
                        En Espacio Mujer brindamos seguimiento ginecológico integral,
                        medicina regenerativa y terapias con láser CO₂ fraccionado,
                        adaptando cada indicación a la historia clínica y necesidades de
                        cada paciente.
                    </p>
                    <div className="hero__actions">
                        <Link to="/tratamientos" className="btn btn--secondary">Ver tratamientos</Link>
                    </div>
                </div>

                <div className="hero__media">
                    <img
                        src="https://placehold.co/560x380/f7eaf2/6a1b9a?text=Espacio+Mujer+560x380"
                        alt="Consultorio Espacio Mujer"
                        className="hero__image"
                    />
                </div>
            </section>

            {/* Professional Profile Section */}
            <section className="home-section profile-card">
                <img
                    src="https://placehold.co/180x180/f7eaf2/6a1b9a?text=Veronica+180x180"
                    alt="Dra. Verónica Bechert - Espacio Mujer"
                    className="profile-card__avatar"
                />
                <div className="profile-card__content">
                    <h2 className="profile-card__title">Dra. Verónica Bechert</h2>
                    <p className="profile-card__subtitle">Médica egresada de la UNNE</p>
                    <p className="profile-card__text">
                        Mi trabajo es acompañarte en el cuidado de tu salud íntima. Antes de
                        indicar cualquier tratamiento, incluido el láser CO₂ fraccionado, me tomo
                        el tiempo de escucharte, evaluar tu caso y explicarte con claridad las
                        opciones que tenés.
                    </p>
                </div>
            </section>

            {/* Featured Treatments Section */}
            <section className="home-section">
                <div className="home-section__header">
                    <h2 className="home-section__title">Tratamientos destacados</h2>
                    <p className="home-section__subtitle">
                        Algunos de los servicios que más consultan nuestras pacientes.
                    </p>
                </div>

                <div className="treatments-grid">
                    {FEATURED_TREATMENTS.map((treatment) => (
                        <TreatmentCard key={treatment.id} treatment={treatment} />
                    ))}
                </div>

                <div className="home-section__footer">
                    <Link to="/tratamientos" className="btn btn--secondary">
                        Ver todos los tratamientos
                    </Link>
                </div>
            </section>

            {/* Care Steps Section */}
            <section className="home-section">
                <div className="home-section__header">
                    <h2 className="home-section__title">Cómo es la atención</h2>
                    <p className="home-section__subtitle">
                        Cada tratamiento empieza con una valoración clínica, para
                        determinar si es adecuado y cuidar la recuperación posterior.
                    </p>
                </div>

                <div className="steps">
                    {CARE_STEPS.map((step) => (
                        <article key={step.id} className="step">
                            <span className="step__number">{step.id}</span>
                            <h3 className="step__title">{step.title}</h3>
                            <p className="step__text">{step.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Final CTA */}
            <section className="cta-band">
                <h2 className="cta-band__title">¿Querés consultar o agendar un turno?</h2>
                <p className="cta-band__text">
                    La atención es con turno previo. Escribinos y coordinamos.
                </p>
                <Link to="/contacto" className="btn">Solicitar consulta</Link>
            </section>
        </div>
    );
};

export { Home };