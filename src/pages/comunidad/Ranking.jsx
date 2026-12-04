import './Ranking.css';

export const Ranking = () => {
  const medallas = [
    { id: 1, titulo: 'Primeros Pasos', desc: 'Completaste tu primera sesión de estudio.', desbloqueada: true },
    { id: 2, titulo: 'Bautizo de Fuego', desc: 'Completaste tu primer examen global.', desbloqueada: true },
    { id: 3, titulo: 'Maratón de Estudio', desc: 'Más de 2 horas de estudio acumulado.', desbloqueada: true },
    { id: 4, titulo: 'Mente Maestra', desc: 'Consigue más de 400 puntos en un examen global.', desbloqueada: false },
  ];

  const usuarios = [
    { pos: '#1', iniciales: 'VR', nombre: 'Valentina R.', xp: '15,400 XP', esTu: false },
    { pos: '#2', iniciales: 'AM', nombre: 'Andrés M.', xp: '14,200 XP', esTu: false },
    { pos: '#3', iniciales: 'SR', nombre: 'Sofía R.', xp: '12,850 XP', esTu: false },
    { pos: '#4', iniciales: 'I', nombre: 'Invitado (Tú)', xp: '1450 XP', esTu: true },
  ];

  return (
    <div className="ranking-container">
      {/* Banner de Nivel */}
      <section className="nivel-card">
        <div className="nivel-circulo">
          <span className="nivel-numero">2</span>
          <span className="nivel-texto">NIVEL</span>
        </div>
        <div className="nivel-info">
          <h2>¡Sigue así, Invitado!</h2>
          <p>Estás demostrando un gran compromiso con tu futuro.</p>
          <div className="xp-detalles">
            <span className="xp-actual">⚡ 1450 XP Totales</span>
            <span className="xp-faltante">550 XP para nivel 3</span>
          </div>
          <div className="barra-progreso">
            <div className="barra-relleno" style={{ width: '72%' }}></div>
          </div>
        </div>
      </section>

      {/* Sección de Medallas */}
      <section className="medallas-section">
        <div className="section-header">
          <h3>🏆 Tus Medallas</h3>
          <span className="badge-contador">3 / 4 Desbloqueadas</span>
        </div>
        <div className="medallas-grid">
          {medallas.map((m) => (
            <div key={m.id} className={`medalla-card ${m.desbloqueada ? 'activa' : 'bloqueada'}`}>
              <h4>{m.titulo}</h4>
              <p>{m.desc}</p>
              {m.desbloqueada && <span className="tag-desbloqueado">DESBLOQUEADO</span>}
            </div>
          ))}
        </div>
      </section>

      {/* Ranking Regional */}
      <section className="tabla-ranking-section">
        <h3>📊 Ranking Regional</h3>
        <div className="lista-usuarios">
          {usuarios.map((u) => (
            <div key={u.pos} className={`usuario-fila ${u.esTu ? 'usuario-actual' : ''}`}>
              <div className="usuario-izq">
                <span className="posicion">{u.pos}</span>
                <div className="avatar">{u.iniciales}</div>
                <div className="datos">
                  <strong>{u.nombre}</strong>
                  <span>{u.xp}</span>
                </div>
              </div>
              <div className="usuario-der">○</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Ranking;
