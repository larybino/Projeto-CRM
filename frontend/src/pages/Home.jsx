import { useEffect, useState } from "react";
import { Card } from "primereact/card";
import ClientesService from "../service/ClienteService";
import OportunidadeService from "../service/OportunidadeService";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { estagioLabels, formatData, formatMoeda } from "../utils/funcoes";

const Home = () => {
  const [clientes, setClientes] = useState([]);
  const [oportunidades, setOportunidades] = useState([]);
  const clientesService = new ClientesService();
  const oportunidadeService = new OportunidadeService();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const clientesData = await clientesService.list();
      setClientes(clientesData);

      const oportunidadesData = await oportunidadeService.list();
      setOportunidades(oportunidadesData);
    } catch (error) {
      console.error("Erro ao carregar dados do dashboard", error);
    }
  };

  const totalClientes = clientes.length;
  const totalOportunidades = oportunidades.length;
  const oportunidadesNovas = oportunidades.filter(
    (o) => o.estagio === "NOVO",
  ).length;
  const oportunidadesEmAndamento = oportunidades.filter(
    (o) => o.estagio === "EM_ANDAMENTO",
  ).length;
  const oportunidadesFechadas = oportunidades.filter(
    (o) => o.estagio === "FECHADO",
  ).length;
  const valorTotal = oportunidades.reduce(
    (total, o) => total + (o.valor || 0),
    0,
  );
  const ultimasOportunidades = [...oportunidades]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);


  return (
    <div style={{ padding: "2rem" }}>
      <h2>Dashboard</h2>
      <p>Visão geral do CRM</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
          marginTop: "1.5rem",
        }}
      >
        <Card title="Clientes">
          <h3>{totalClientes}</h3>
        </Card>

        <Card title="Oportunidades">
          <h3>{totalOportunidades}</h3>
        </Card>

        <Card title="Novas">
          <h3>{oportunidadesNovas}</h3>
        </Card>

        <Card title="Em andamento">
          <h3>{oportunidadesEmAndamento}</h3>
        </Card>

        <Card title="Fechadas">
          <h3>{oportunidadesFechadas}</h3>
        </Card>

        <Card title="Valor Total (R$)">
          <h3>
            {formatMoeda(valorTotal)}
          </h3>
        </Card>
      </div>

      <div style={{ marginTop: "2rem" }}>
        <Card title="Últimas oportunidades cadastradas">
          <DataTable value={ultimasOportunidades} responsiveLayout="scroll">
            <Column field="titulo" header="Título" />
            <Column
              field="valor"
              header="Valor"
              body={(rowData) => formatMoeda(rowData.valor)}
            ></Column>{" "}
            <Column
              field="estagio"
              header="Estágio"
              body={(rowData) =>
                estagioLabels[rowData.estagio] || rowData.estagio
              }
            ></Column>{" "}
            <Column
              field="dataPrevistaFechamento"
              header="Data Prevista Fechamento"
              body={(rowData) => formatData(rowData.dataPrevistaFechamento)}
            ></Column>
          </DataTable>
        </Card>
      </div>
    </div>
  );
};

export default Home;
