import { useEffect, useState } from "react";
import { Card } from "primereact/card";
import ClientesService from "../service/ClienteService";

const Home = () => {
  const [clientes, setClientes] = useState([]);
  const clientesService = new ClientesService();

  useEffect(() => {
    loadClientes();
  }, []);

  const loadClientes = async () => {
    try {
      const data = await clientesService.list();
      setClientes(data);
    } catch (error) {
      console.error("Erro ao buscar clientes", error);
    }
  };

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
          <h3>{clientes.length}</h3>
        </Card>
      </div>
    </div>
  );
};

export default Home;
