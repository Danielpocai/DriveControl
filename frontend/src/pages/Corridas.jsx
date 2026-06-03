import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import TabelaCorridas from "../components/TabelaCorridas";
import api from "../services/api";
import Footer from "../components/Footer";

function Corridas() {

  const [corridas, setCorridas] = useState([]);

  const carregar = async () => {

    const response =
      await api.get("/corridas");

    setCorridas(response.data);

  };

  async function excluir(id) {

    if (
      !window.confirm(
        "Deseja remover esta corrida?"
      )
    ) return;

    await api.delete(`/corridas/${id}`);

    carregar();

  }

  useEffect(() => {

    carregar();

  }, []);

  return (
    <>
      <Navbar />

      <div className="container">

        <h1>Corridas Cadastradas</h1>

        <TabelaCorridas
          corridas={corridas}
          excluir={excluir}
        />
        <Footer />
      </div>
      
    </>
    
  );

}

export default Corridas;
