import { useCallback, useEffect, useState } from 'react';
import { HashRouter, Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { supabase } from './lib/supabase';
import { LECCIONES, PREGUNTAS_ALGORITMIA } from './data/lecciones';
import ActividadInteractiva from './components/ActividadInteractiva';

function LandingPage() {
  return (
    <>
      <header className="topbar">
        <Link className="brand" to="/">
          Ruta Sistemas
        </Link>
        <Link className="btn btn-secondary" to="/registro">
          Entrar / Registrarse
        </Link>
      </header>

      <main className="container">
        <section className="card hero">
          <h1>Practica algoritmia, redes y sistemas en sesiones cortas</h1>
          <p>
            Resuelve retos diarios de programación, subredes y arquitectura de datos
            con rachas, puntos de experiencia y progreso guardado en tu cuenta.
          </p>
          <Link className="btn" to="/registro">
            Crear cuenta gratis
          </Link>
        </section>

        <section className="grid">
          <article className="card">
            <h3>Algoritmia</h3>
            <p className="muted">Estructuras de control, arreglos, complejidad y trazas paso a paso.</p>
          </article>
          <article className="card">
            <h3>Redes</h3>
            <p className="muted">Modelo OSI, direccionamiento IPv4, máscaras de subred y protocolos.</p>
          </article>
          <article className="card">
            <h3>Sistemas de Información</h3>
            <p className="muted">Modelado relacional, consultas SQL, integridad y flujos de procesos.</p>
          </article>
        </section>
      </main>
    </>
  );
}

function RegistroPage({ session }) {
  const navigate = useNavigate();
  const [modo, setModo] = useState('registro');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState({ texto: '', tipo: '' });

  if (session) {
    return <Navigate to="/aprender" replace />;
  }

  async function manejarEnvio(e) {
    e.preventDefault();
    setMsg({ texto: 'Procesando...', tipo: '' });

    if (modo === 'registro') {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { nombre: nombre.trim() } }
      });

      if (error) {
        setMsg({ texto: error.message, tipo: 'error' });
        return;
      }

      if (data.session) {
        navigate('/aprender', { replace: true });
      } else {
        setMsg({
          texto: 'Cuenta creada. Revisa tu correo para confirmarla antes de entrar.',
          tipo: 'ok'
        });
      }
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });

    if (error) {
      setMsg({ texto: error.message, tipo: 'error' });
      return;
    }
    navigate('/aprender', { replace: true });
  }

  return (
    <>
      <header className="topbar">
        <Link className="brand" to="/">
          Ruta Sistemas
        </Link>
        <Link className="btn btn-secondary" to="/">
          Volver al inicio
        </Link>
      </header>

      <main className="container">
        <section className="card form-box">
          <div className="tabs">
            <button
              type="button"
              className={modo === 'registro' ? 'btn' : 'btn btn-secondary'}
              onClick={() => {
                setModo('registro');
                setMsg({ texto: '', tipo: '' });
              }}
            >
              Crear cuenta
            </button>
            <button
              type="button"
              className={modo === 'login' ? 'btn' : 'btn btn-secondary'}
              onClick={() => {
                setModo('login');
                setMsg({ texto: '', tipo: '' });
              }}
            >
              Iniciar sesión
            </button>
          </div>

          <form onSubmit={manejarEnvio}>
            {modo === 'registro' && (
              <>
                <label htmlFor="nombre">Nombre</label>
                <input
                  id="nombre"
                  type="text"
                  value={nombre}
                  placeholder="Ej. Camila Rojas"
                  onChange={(e) => setNombre(e.target.value)}
                />
              </>
            )}

            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              placeholder="estudiante@universidad.edu"
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              placeholder="Mínimo 6 caracteres"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              className="btn"
              style={{ width: '100%', marginTop: '1rem' }}
            >
              {modo === 'registro' ? 'Registrarme' : 'Entrar'}
            </button>
          </form>

          <p className={`msg ${msg.tipo}`}>{msg.texto}</p>
        </section>
      </main>
    </>
  );
}

function AprenderPage({ session }) {
  const navigate = useNavigate();
  const [perfil, setPerfil] = useState({ nombre: 'Cargando...', xp_total: 0, racha_dias: 0 });
  const [progreso, setProgreso] = useState([]);
  const [status, setStatus] = useState({ texto: '', tipo: '' });
  const [leccionActiva, setLeccionActiva] = useState(null);

  const cargarPanel = useCallback(async () => {
    const [{ data: datosPerfil, error: errPerfil }, { data: datosProg, error: errProg }] =
      await Promise.all([
        supabase.from('perfiles').select('nombre, xp_total, racha_dias').single(),
        supabase.from('progreso_lecciones').select('modulo, leccion_id, completada, puntaje')
      ]);

    if (errPerfil || errProg) {
      setStatus({ texto: (errPerfil || errProg).message, tipo: 'error' });
      return;
    }

    setPerfil(datosPerfil);
    setProgreso(datosProg);
  }, []);

  useEffect(() => {
    if (session) cargarPanel();
  }, [session, cargarPanel]);

  if (!session) {
    return <Navigate to="/registro" replace />;
  }

  const mapaProgreso = new Map(
    progreso.map((fila) => [`${fila.modulo}:${fila.leccion_id}`, fila])
  );

  async function guardarLeccion(lec, puntajeFinal) {
    const { data, error } = await supabase.rpc('registrar_leccion', {
      p_modulo: lec.modulo,
      p_leccion_id: lec.leccion_id,
      p_puntaje: puntajeFinal,
      p_xp_recompensa: lec.xp
    });

    if (error) {
      setStatus({ texto: error.message, tipo: 'error' });
      return;
    }

    const resultado = data[0];
    setStatus({
      texto:
        resultado.xp_ganada > 0
          ? `Puntaje: ${puntajeFinal}%. Ganaste +${resultado.xp_ganada} XP.`
          : `Repaso completado con ${puntajeFinal}%.`,
      tipo: 'ok'
    });
    setLeccionActiva(null);
    await cargarPanel();
  }

  return (
    <>
      <header className="topbar">
        <Link className="brand" to="/">
          Ruta Sistemas
        </Link>
        <div className="stats">
          <span>{perfil.nombre}</span>
          <span className="badge">{perfil.xp_total} XP</span>
          <span className="badge">Racha: {perfil.racha_dias} días</span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={async () => {
              await supabase.auth.signOut();
              navigate('/registro', { replace: true });
            }}
          >
            Salir
          </button>
        </div>
      </header>

      <main className="container">
        <h1>Tu ruta de práctica</h1>
        <p className={`msg ${status.tipo}`}>{status.texto}</p>

        <section className="grid">
          {LECCIONES.map((lec) => {
            const registro = mapaProgreso.get(`${lec.modulo}:${lec.leccion_id}`);
            const completada = Boolean(registro?.completada);

            return (
              <article key={lec.leccion_id} className="card">
                <span className={`badge ${completada ? 'done' : ''}`}>
                  {completada ? `Completada (${registro.puntaje}%)` : lec.modulo}
                </span>
                <h3 style={{ marginTop: '0.6rem' }}>{lec.titulo}</h3>
                <p className="muted" style={{ margin: '0.35rem 0 1rem' }}>
                  {lec.descripcion}
                </p>
                <button
                  type="button"
                  className={`btn ${completada ? 'btn-success' : ''}`}
                  onClick={() => {
                    if (lec.leccion_id === 'alg-01-arreglos') {
                      setLeccionActiva(lec);
                    } else {
                      guardarLeccion(lec, 100);
                    }
                  }}
                >
                  {completada ? 'Repasar' : `Completar (+${lec.xp} XP)`}
                </button>
              </article>
            );
          })}
        </section>

        {leccionActiva && (
          <ActividadInteractiva
            preguntas={PREGUNTAS_ALGORITMIA}
            onCerrar={() => setLeccionActiva(null)}
            onTerminar={(puntaje) => guardarLeccion(leccionActiva, puntaje)}
          />
        )}
      </main>
    </>
  );
}

export default function App() {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nuevaSesion) => {
      setSession(nuevaSesion);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (session === undefined) return null;

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/registro" element={<RegistroPage session={session} />} />
        <Route path="/aprender" element={<AprenderPage session={session} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

