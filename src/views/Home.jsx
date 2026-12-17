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
                </div>

                <div className="hero__media">
                    <img
                        src="https://placehold.co/560x380/f3ece8/7a4950?text=Espacio+Mujer+560x380"
                        alt="Consultorio Espacio Mujer"
                        className="hero__image"
                    />
                </div>
            </section>

            {/* Professional Profile Section */}
            <section className="home-section profile-card">
                <img
                    src="https://placehold.co/180x180/f3ece8/7a4950?text=Dra.+180x180"
                    alt="Profesional a cargo de Espacio Mujer"
                    className="profile-card__avatar"
                />
                <div className="profile-card__content">
                    <h2 className="profile-card__title">Acompañamiento médico especializado</h2>
                    <p className="profile-card__text">
                        La consulta está a cargo de especialista en ginecología con
                        formación orientada a la salud íntima femenina y la aplicación
                        clínica de láser CO₂ fraccionado, priorizando la evaluación
                        previa, la claridad en las opciones y el cuidado respetuoso.
                    </p>
                </div>
            </section>

            {/* Core Pillars Section */}
            <section className="home-section">
                <div className="home-section__header">
                    <h2 className="home-section__title">Áreas de trabajo</h2>
                    <p className="home-section__subtitle">
                        Un abordaje medido y basado en criterio médico, sin prometer
                        resultados universales ni tiempos idénticos para todas las personas.
                    </p>
                </div>

                <div className="pillars-grid">
                    <article className="pillar-card">
                        <h3 className="pillar-card__title">Salud íntima y regenerativa</h3>
                        <p className="pillar-card__text">
                            Evaluación y acompañamiento en cuadros como sequedad
                            vaginal, molestias asociadas a la menopausia (GSM),
                            rehabilitación postparto o incontinencia urinaria de esfuerzo,
                            siempre según indicación médica.
                        </p>
                    </article>

                    <article className="pillar-card">
                        <h3 className="pillar-card__title">Láser CO₂ fraccionado</h3>
                        <p className="pillar-card__text">
                            Trabajo fraccionado sobre tejido para estimular la
                            remodelación de colágeno y mejorar textura, cicatrices,
                            estrías o zonas puntuales, definiendo parámetros y sesiones
                            según cada caso.
                        </p>
                    </article>

                    <article className="pillar-card">
                        <h3 className="pillar-card__title">Criterio y seguimiento</h3>
                        <p className="pillar-card__text">
                            Cada tratamiento comienza con una valoración clínica para
                            determinar si es adecuado, explicar alcances reales y cuidar
                            la recuperación posterior.
                        </p>
                    </article>
                </div>
            </section>
        </div>
    );
};

export { Home };