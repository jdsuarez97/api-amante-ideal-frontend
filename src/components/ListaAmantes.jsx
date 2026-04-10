export default function ListaAmantes({ amantes, searchedInterest }) {
  return (
    <section className="card">
      <h2>Resultados</h2>

      {searchedInterest ? (
        <p className="subtitle">
          Búsqueda realizada para el interés: <strong>{searchedInterest}</strong>
        </p>
      ) : (
        <p className="subtitle">
          Realice una búsqueda para visualizar coincidencias.
        </p>
      )}

      {searchedInterest && amantes.length === 0 ? (
        <p className="empty-state">No se encontraron coincidencias.</p>
      ) : null}

      <div className="list">
        {amantes.map((amante) => (
          <article className="list-item" key={amante._id || amante.nombre}>
            <h3>{amante.nombre}</h3>
            <p>
              <strong>Edad:</strong> {amante.edad}
            </p>
            <p>
              <strong>Intereses:</strong> {amante.intereses.join(", ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
