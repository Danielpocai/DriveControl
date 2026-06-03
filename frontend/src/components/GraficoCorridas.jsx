import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function GraficoCorridas({ dados }) {

  return (

    <div className="grafico-card">

      <h2>
        Faturamento por Corrida
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >

        <BarChart data={dados}>

          <XAxis dataKey="plataforma" />

          <YAxis />

          <Tooltip
           formatter={(value) =>
           `R$ ${Number(value).toFixed(2)}`
            }
          />

          <Bar dataKey="valor" fill="#2563eb" />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}

export default GraficoCorridas;