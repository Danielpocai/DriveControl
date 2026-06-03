import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import api from "../services/api";
import Footer from "../components/Footer";

function NovaCorrida() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    data: "",
    plataforma: "Uber",
    valor: "",
    distancia: ""
  });

  function alterar(e) {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  }

  async function salvar(e) {

    e.preventDefault();

    try {

      await api.post("/corridas", form);

      alert("Corrida cadastrada com sucesso!");

      navigate("/corridas");

    } catch(error) {

      console.error(error);

      alert("Erro ao cadastrar.");

    }

  }

  return (
    <>
      <Navbar />

      <div className="container">

        <h1>Nova Corrida</h1>

        <form
          className="formulario"
          onSubmit={salvar}
        >

          <label>Data</label>

          <input
            type="date"
            name="data"
            onChange={alterar}
            required
          />

          <label>Plataforma</label>

          <select
            name="plataforma"
            onChange={alterar}
          >
            <option>Uber</option>
            <option>99</option>
            <option>InDrive</option>
          </select>

          <label>Valor</label>

          <input
            type="number"
            step="0.01"
            name="valor"
            onChange={alterar}
            required
          />

          <label>Distância (km)</label>

          <input
            type="number"
            step="0.1"
            name="distancia"
            onChange={alterar}
            required
          />

          <button type="submit">
            Salvar Corrida
          </button>

        </form>
      </div>
      <div><Footer /></div>
    </>
    
  );
  
}

export default NovaCorrida;
