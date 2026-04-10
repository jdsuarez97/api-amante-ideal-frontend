import { useState } from "react";

export default function FiltroInteres({ onSearch, isLoading }) {
  const [interes, setInteres] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!interes.trim()) {
      return;
    }

    await onSearch(interes.trim());
  }

  return (
    <section className="card">
      <h2>Buscar por interés</h2>

      <form className="form inline-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={interes}
          onChange={(event) => setInteres(event.target.value)}
          placeholder="Ejemplo: lectura"
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Buscando..." : "Buscar"}
        </button>
      </form>
    </section>
  );
}
