import { NavLink, Outlet } from "react-router-dom";
import "./DashboardLayout.css";

const MENU_ITEMS = [
  { path: "/", label: "Inicio", icon: "⌂", end: true },
  { path: "/fortalecimiento", label: "Fortalecimiento", icon: "▱" },
  { path: "/simulacros", label: "Simulacros", icon: "▣" },
  { path: "/tutor", label: "Asistente IA", icon: "✧" },
  { path: "/vocacional", label: "Orientación", icon: "◉" },
  { path: "/comunidad", label: "Ranking", icon: "⚑" },
];

function BellIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="14"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width="14"
    >
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </svg>
  );
}

export function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar" aria-label="Navegación principal">
        <NavLink className="dashboard-brand" to="/fortalecimiento">
          <span className="dashboard-brand__mark" aria-hidden="true">▮▮</span>
          <span>ICFELOX</span>
        </NavLink>

        <nav className="dashboard-navigation">
          <span className="dashboard-navigation__title">MENÚ PRINCIPAL</span>
          {MENU_ITEMS.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `dashboard-navigation__link${isActive ? " is-active" : ""}`
              }
              end={item.end}
              key={item.path}
              to={item.path}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="dashboard-sidebar__footer">
          <button className="dashboard-sidebar__action" type="button">
            <span aria-hidden="true">⚙</span>
            Configuración
          </button>
          <button
            className="dashboard-sidebar__action dashboard-sidebar__action--logout"
            type="button"
          >
            <span aria-hidden="true">⇥</span>
            Cerrar Sesión
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <label className="dashboard-search">
            <span className="visually-hidden">Buscar recursos</span>
            <input type="search" placeholder="Buscar recursos..." />
          </label>

          <div className="dashboard-user">
            <button className="dashboard-notifications" type="button" aria-label="Notificaciones">
              <BellIcon />
              <span />
            </button>
            <div className="dashboard-user__details">
              <strong>Juan Carlos</strong>
              <span>Estudiante · 11°</span>
            </div>
            <span className="dashboard-user__avatar" aria-label="Juan Carlos">JC</span>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}