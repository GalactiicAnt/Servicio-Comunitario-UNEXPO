import { supabase } from './supabase.js';

const LECCIONES = [
  {
    modulo: 'algoritmia',
    leccion_id: 'alg-01-arreglos',
    titulo: 'Indexación en arreglos',
    descripcion: 'Cálculo de desplazamiento desde la dirección base.',
    xp: 20
  },
  {
    modulo: 'redes',
    leccion_id: 'red-01-subredes',
    titulo: 'Máscaras y subredes IPv4',
    descripcion: 'Identificación de dirección de red y broadcast.',
    xp: 20
  },
  {
    modulo: 'sistemas',
    leccion_id: 'sis-01-relacional',
    titulo: 'Claves primarias y foráneas',
    descripcion: 'Integridad referencial entre entidades.',
    xp: 20
  }
];

const { data: { session } } = await supabase.auth.getSession();
if (!session) {
  window.location.replace('../registro/');
  throw new Error('Redirigiendo a registro');
}

const nameEl = document.getElementById('user-name');
const xpEl = document.getElementById('user-xp');
const streakEl = document.getElementById('user-streak');
const gridEl = document.getElementById('lecciones-grid');
const statusEl = document.getElementById('status-msg');

document.getElementById('logout-btn').addEventListener('click', async () => {
  await supabase.auth.signOut();
  window.location.href = '../registro/';
});

async function cargarPanel() {
  const [{ data: perfil, error: errPerfil }, { data: progreso, error: errProg }] =
    await Promise.all([
      supabase.from('perfiles').select('nombre, xp_total, racha_dias').single(),
      supabase.from('progreso_lecciones').select('modulo, leccion_id, completada, puntaje')
    ]);

  if (errPerfil || errProg) {
    statusEl.textContent = (errPerfil || errProg).message;
    statusEl.className = 'msg error';
    return;
  }

  nameEl.textContent = perfil.nombre;
  xpEl.textContent = `${perfil.xp_total} XP`;
  streakEl.textContent = `Racha: ${perfil.racha_dias} días`;

  const mapaProgreso = new Map(
    progreso.map((fila) => [`${fila.modulo}:${fila.leccion_id}`, fila])
  );

  gridEl.innerHTML = '';
  for (const lec of LECCIONES) {
    const registro = mapaProgreso.get(`${lec.modulo}:${lec.leccion_id}`);
    const completada = Boolean(registro?.completada);

    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <span class="badge ${completada ? 'done' : ''}">
        ${completada ? `Completada (${registro.puntaje}%)` : lec.modulo}
      </span>
      <h3 style="margin-top: 0.6rem;">${lec.titulo}</h3>
      <p style="color: var(--muted); margin: 0.35rem 0 1rem;">${lec.descripcion}</p>
      <button type="button" class="btn ${completada ? 'btn-success' : ''}">
        ${completada ? 'Repasar' : `Completar (+${lec.xp} XP)`}
      </button>
    `;

    card.querySelector('button').addEventListener('click', async () => {
      const { data, error } = await supabase.rpc('registrar_leccion', {
        p_modulo: lec.modulo,
        p_leccion_id: lec.leccion_id,
        p_puntaje: 100,
        p_xp_recompensa: lec.xp
      });

      if (error) {
        statusEl.textContent = error.message;
        statusEl.className = 'msg error';
        return;
      }

      const resultado = data[0];
      statusEl.textContent = resultado.xp_ganada > 0
        ? `Lección guardada: +${resultado.xp_ganada} XP.`
        : 'Repaso registrado (la XP solo se suma la primera vez).';
      statusEl.className = 'msg ok';
      await cargarPanel();
    });

    gridEl.appendChild(card);
  }
}

await cargarPanel();
