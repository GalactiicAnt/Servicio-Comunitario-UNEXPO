import { useMemo, useState } from 'react';

export default function ActividadInteractiva({ preguntas, onCerrar, onTerminar }) {
  const [indice, setIndice] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const [respuesta, setRespuesta] = useState(null);
  const [ordenElegido, setOrdenElegido] = useState([]);
  const [verificado, setVerificado] = useState(false);
  const [feedback, setFeedback] = useState({ texto: '', tipo: '' });

  const pregunta = preguntas[indice];

  const bloquesDisponibles = useMemo(() => {
    if (pregunta.tipo !== 'ordenar') return [];
    const mezclados = [...pregunta.bloques].sort(() => Math.random() - 0.5);
    return mezclados.map((texto, i) => ({ id: `${indice}-${i}-${texto}`, texto }));
  }, [indice, pregunta]);

  const idsElegidos = new Set(ordenElegido.map((b) => b.id));
  const bancoRestante = bloquesDisponibles.filter((b) => !idsElegidos.has(b.id));

  function comprobar() {
    const valorActual =
      pregunta.tipo === 'ordenar'
        ? ordenElegido.length === pregunta.correcta.length
          ? ordenElegido.map((b) => b.texto)
          : null
        : respuesta;

    if (valorActual === null) {
      setFeedback({
        texto: 'Selecciona o completa tu respuesta antes de comprobar.',
        tipo: 'error'
      });
      return;
    }

    const esCorrecta =
      pregunta.tipo === 'ordenar'
        ? pregunta.correcta.every((val, i) => val === valorActual[i])
        : valorActual === pregunta.correcta;

    if (esCorrecta) {
      setAciertos((prev) => prev + 1);
      setFeedback({ texto: `Correcto. ${pregunta.explicacion}`, tipo: 'ok' });
    } else {
      setFeedback({ texto: `No exactamente. ${pregunta.explicacion}`, tipo: 'error' });
    }
    setVerificado(true);
  }

  async function siguiente() {
    if (indice + 1 < preguntas.length) {
      setIndice((prev) => prev + 1);
      setRespuesta(null);
      setOrdenElegido([]);
      setVerificado(false);
      setFeedback({ texto: '', tipo: '' });
      return;
    }

    const puntajeFinal = Math.round((aciertos / preguntas.length) * 100);
    await onTerminar(puntajeFinal);
  }

  const porcentaje = (indice / preguntas.length) * 100;

  return (
    <section className="card" style={{ marginTop: '1.5rem' }}>
      <div className="row-between">
        <span className="badge">
          Pregunta {indice + 1} de {preguntas.length}
        </span>
        <button type="button" className="btn btn-secondary" onClick={onCerrar}>
          Cerrar
        </button>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${porcentaje}%` }} />
      </div>

      <h2 style={{ marginTop: '1rem' }}>{pregunta.titulo}</h2>
      <p className="muted" style={{ margin: '0.35rem 0 1rem' }}>
        {pregunta.detalle}
      </p>

      {pregunta.tipo === 'opcion' && (
        <div className="opciones-lista">
          {pregunta.opciones.map((op) => (
            <button
              key={op}
              type="button"
              disabled={verificado}
              className={`opcion-btn ${respuesta === op ? 'selected' : ''}`}
              onClick={() => setRespuesta(op)}
            >
              {op}
            </button>
          ))}
        </div>
      )}

      {pregunta.tipo === 'numero' && (
        <input
          type="number"
          disabled={verificado}
          value={respuesta ?? ''}
          placeholder="Escribe el valor numérico"
          onChange={(e) =>
            setRespuesta(e.target.value.trim() === '' ? null : Number(e.target.value))
          }
        />
      )}

      {pregunta.tipo === 'ordenar' && (
        <>
          <div className="bloques-zona">
            {ordenElegido.map((bloque) => (
              <button
                key={bloque.id}
                type="button"
                disabled={verificado}
                className="chip"
                onClick={() =>
                  setOrdenElegido((prev) => prev.filter((item) => item.id !== bloque.id))
                }
              >
                {bloque.texto}
              </button>
            ))}
          </div>
          <div className="bloques-zona">
            {bancoRestante.map((bloque) => (
              <button
                key={bloque.id}
                type="button"
                disabled={verificado}
                className="chip"
                onClick={() => setOrdenElegido((prev) => [...prev, bloque])}
              >
                {bloque.texto}
              </button>
            ))}
          </div>
        </>
      )}

      <p className={`msg ${feedback.tipo}`}>{feedback.texto}</p>

      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
        {!verificado ? (
          <button type="button" className="btn" onClick={comprobar}>
            Comprobar
          </button>
        ) : (
          <button type="button" className="btn btn-success" onClick={siguiente}>
            {indice + 1 === preguntas.length ? 'Finalizar y guardar' : 'Siguiente'}
          </button>
        )}
      </div>
    </section>
  );
}
