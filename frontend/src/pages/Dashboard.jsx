import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import api from "../services/api";
import Footer from "../components/Footer";
import GraficoCorridas from "../components/GraficoCorridas";

function Dashboard() {
  const [dados, setDados] = useState(null);
  const [corridas, setCorridas] = useState([]);

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get("/corridas/dashboard");
        setDados(response.data);
        const lista = await api.get("/corridas");
        setCorridas(lista.data);
      } catch (error) {
        console.error(error);
      }
    }


    carregarDados();
  }, []);

  if (!dados) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="hero">

            <h1>
              🚗 DriveControl
            </h1>

            <p>
              Sistema de gestão financeira
              para motoristas de aplicativo
            </p>

          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Dashboard Financeiro</h1>

        <p>
          Controle completo das corridas e faturamento do motorista.
        </p>

        <div className="cards">

  <Card
    titulo="Total de Corridas"
    valor={dados.totalCorridas}
  />

  <Card
    titulo="Faturamento"
    valor={`R$ ${Number(
      dados.faturamentoTotal || 0
    ).toFixed(2)}`}
  />

  <Card
    titulo="Quilometragem"
    valor={`${Number(
      dados.quilometragemTotal || 0
    ).toFixed(1)} km`}
  />

  <Card
    titulo="Ticket Médio"
    valor={`R$ ${Number(
      dados.ticketMedio || 0
    ).toFixed(2)}`}
  />

</div>

<GraficoCorridas
  dados={corridas}
/>

<Footer />
      </div>
    </>
  );
  
}

export default Dashboard;
