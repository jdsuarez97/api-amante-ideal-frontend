import { useState } from "react";
import AmanteForm from "../components/AmanteForm.jsx";
import FiltroInteres from "../components/FiltroInteres.jsx";
import ListaAmantes from "../components/ListaAmantes.jsx";
import {
  buscarAmantesPorInteres,
  crearAmante
} from "../services/amanteApi.js";

export default function Home() {
  const [amantes, setAmantes] = useState([]);
  const [searchedInterest, setSearchedInterest] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleCreate(payload) {
    setIsCreating(true);
    setError("");
    setMessage("");

    try {
      await crearAmante(payload);
      setMessage("Perfil registrado correctamente.");
      return true;
    } catch (apiError) {
      setError(apiError.message || "No fue posible registrar el perfil.");
      return false;
    } finally {
      setIsCreating(false);
    }
  }

  async function handleSearch(interes) {
    setIsSearching(true);
    setError("");
    setMessage("");

    try {
      const response = await buscarAmantesPorInteres(interes);
      setAmantes(response.data || []);
      setSearchedInterest(interes);
    } catch (apiError) {
      setError(apiError.message || "No fue posible realizar la búsqueda.");
      setAmantes([]);
      setSearchedInterest(interes);
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <h1>API tradicional para encontrar mi amante ideal</h1>
        <p>
          Frontend React con renderizado del lado del cliente para registrar
          perfiles y consultar coincidencias por interés.
        </p>
      </header>

      {message ? <div className="feedback success">{message}</div> : null}
      {error ? <div className="feedback error">{error}</div> : null}

      <div className="grid">
        <AmanteForm onCreate={handleCreate} isLoading={isCreating} />
        <FiltroInteres onSearch={handleSearch} isLoading={isSearching} />
      </div>

      <ListaAmantes
        amantes={amantes}
        searchedInterest={searchedInterest}
      />
    </main>
  );
}
