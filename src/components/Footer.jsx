export function Footer() {
  return (
    <footer className="icfelox-footer">
      <div className="footer-fila-principal">
        <div className="footer-marca">
          <strong>ICFE<span>LOX</span></strong>
          <span> · Simulacros y preparación Saber 11°</span>
        </div>

        <nav className="footer-links">
          <a href="/simulacros">Simulacros</a>
          <a href="/resultados">Resultados</a>
          <a href="/tutor">Tutor IA</a>
          <a href="/vocacional">Vocacional</a>
          <a href="mailto:soporte@icfelox.com">Contacto</a>
        </nav>
      </div>

      <div className="footer-fila-inferior">
        <span>© 2026 ICFELOX · Colombia</span>
        <small>Plataforma independiente, sin afiliación oficial al ICFES.</small>
      </div>
    </footer>
  );
}