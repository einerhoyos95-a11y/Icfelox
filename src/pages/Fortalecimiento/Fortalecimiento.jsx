import { Link } from "react-router-dom";
import "./Fortalecimiento.css";

const areas = [
  {
    name: "Matemáticas",
    icon: "math",
    progress: 33,
    description:
      "Explora 3 módulos fundamentales. Refuerza tus bases teóricas y desarrolla las competencias necesarias para alcanzar el mejor puntaje.",
  },
  {
    name: "Lectura Crítica",
    icon: "reading",
    progress: 66,
    description:
      "Explora 3 módulos fundamentales. Refuerza tus bases teóricas y desarrolla las competencias necesarias para alcanzar el mejor puntaje.",
  },
  {
    name: "Ciencias Naturales",
    icon: "science",
    progress: 0,
    description:
      "Explora 3 módulos fundamentales. Refuerza tus bases teóricas y desarrolla las competencias necesarias para alcanzar el mejor puntaje.",
  },
  {
    name: "Sociales y Ciudadanas",
    icon: "social",
    progress: 33,
    description:
      "Explora 3 módulos fundamentales. Refuerza tus bases teóricas y desarrolla las competencias necesarias para alcanzar el mejor puntaje.",
  },
];

function AreaIcon({ name }) {
  const sharedProps = {
    "aria-hidden": true,
    fill: "none",
    height: 18,
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
    width: 18,
  };

  if (name === "math") {
    return (
      <svg {...sharedProps}>
        <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H20v16H7.5A2.5 2.5 0 0 0 5 21z" />
        <path d="M5 5.5v13A2.5 2.5 0 0 1 7.5 16H20M10 7h6M10 10h6" />
      </svg>
    );
  }

  if (name === "reading") {
    return (
      <svg {...sharedProps}>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M14 3v5h5M9 12h7M9 16h7" />
      </svg>
    );
  }

  if (name === "science") {
    return (
      <svg {...sharedProps}>
        <path d="M9 3h6M10 3v6l-5.5 9.2A1.9 1.9 0 0 0 6.1 21h11.8a1.9 1.9 0 0 0 1.6-2.8L14 9V3" />
        <path d="M7.5 16h9" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z" />
    </svg>
  );
}

export function Fortalecimiento() {
  return (
    <div className="fortalecimiento-page">
      <section className="fortalecimiento-intro" aria-labelledby="fortalecimiento-title">
        <h1 id="fortalecimiento-title">
          Fortalecimiento <span>ICFES</span>
        </h1>
        <p>
          Domina los conceptos clave de cada área evaluada. Repasa la teoría,
          mira videos explicativos y pon a prueba tus conocimientos con
          ejercicios cortos antes de enfrentarte a los simulacros globales.
        </p>
      </section>

      <section className="areas-grid" aria-label="Áreas de fortalecimiento">
        {areas.map((area) => (
          <article className={`area-card area-card--${area.icon}`} key={area.name}>
            <div className="area-card__top">
              <span className="area-card__icon">
                <AreaIcon name={area.icon} />
              </span>
              <div className="area-card__progress-label">
                <span>Progreso</span>
                <strong>{area.progress}%</strong>
              </div>
            </div>

            <h2>{area.name}</h2>
            <p>{area.description}</p>

            <div
              className="area-card__progress"
              role="progressbar"
              aria-label={`Progreso en ${area.name}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={area.progress}
            >
              <span style={{ width: `${area.progress}%` }} />
            </div>

            <Link className="area-card__link" to="/simulacros">
              Ver módulos <span aria-hidden="true">&gt;</span>
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}
