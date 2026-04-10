import { useState } from "react";

export default function AmanteForm({ onCreate, isLoading }) {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [intereses, setIntereses] = useState("");
  const [localError, setLocalError] = useState("");

  function resetForm() {
    setNombre("");
    setEdad("");
    setIntereses("");
    setLocalError("");
  }

  function parseInterests(value) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLocalError("");

    const parsedEdad = Number(edad);
    const parsedIntereses = parseInterests(intereses);

    if (!nombre.trim()) {
      setLocalError("El nombre es obligatorio.");
      return;
    }

    if (!Number.isInteger(parsedEdad) || parsedEdad < 18) {
      setLocalError("La edad debe ser un número entero mayor o igual a 18.");
      return;
    }

    if (parsedIntereses.length === 0) {
      setLocalError("Debe ingresar al menos un interés.");
      return;
    }

    const payload = {
      nombre: nombre.trim(),
      edad: parsedEdad,
      intereses: parsedIntereses
    };

    const success = await onCreate(payload);

    if (success) {
      resetForm();
    }
  }

  return (
    <section className="card">
      <h2>Registrar perfil</h2>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Nombre
          <input
            type="text"
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            placeholder="Ejemplo: Valeria"
          />
        </label>

        <label>
          Edad
          <input
            type="number"
            value={edad}
            onChange={(event) => setEdad(event.target.value)}
            placeholder="Ejemplo: 24"
          />
        </label>

        <label>
          Intereses
          <input
            type="text"
            value={intereses}
            onChange={(event) => setIntereses(event.target.value)}
            placeholder="Ejemplo: lectura, senderismo, cine"
          />
        </label>

        <p className="hint">
          Ingrese los intereses separados por comas.
        </p>

        {localError ? <p className="error">{localError}</p> : null}

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Registrando..." : "Registrar amante"}
        </button>
      </form>
    </section>
  );
}
