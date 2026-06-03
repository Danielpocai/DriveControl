function TabelaCorridas({ corridas, excluir}) {
  return (
    <table className="tabela">

      <thead>
        <tr>
          <th>Data</th>
          <th>Plataforma</th>
          <th>Valor</th>
          <th>Distância</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>

        {corridas.map((corrida) => (

          <tr key={corrida.id}>

            <td>
              {new Date(corrida.data).toLocaleDateString("pt-BR")}
            </td>

            <td>{corrida.plataforma}</td>

            <td>
              {Number(corrida.valor).toLocaleString(
                "pt-BR",
                {
                 style: "currency",
                 currency: "BRL"
                }
              )}
            </td>

            <td>
              {corrida.distancia} km
            </td>

            <td>
              <button
                className="btn-excluir"
                onClick={() => excluir(corrida.id)}
              >
                Excluir
              </button>
            </td>

          </tr>

        ))}

      </tbody>

    </table>
  );
}

export default TabelaCorridas;