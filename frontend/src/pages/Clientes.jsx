import { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { InputMask } from "primereact/inputmask";
import { Dropdown } from "primereact/dropdown";
import { Toast } from "primereact/toast";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import ClientesService from "../service/ClienteService";
import { formatTelefone } from "../utils/funcoes";

const Clientes = () => {
  const [clientes, setClientes] = useState([]);
  const [cliente, setCliente] = useState({
    nome: "",
    email: "",
    telefone: "",
    empresa: "",
    status: "",
  });
  const [statusFilter, setStatusFilter] = useState(null);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(true);
  const statusLabels = {
    ATIVO: "Ativo",
    INATIVO: "Inativo",
  };
  const toast = useRef(null);

  const clientesService = new ClientesService("/clientes");

  useEffect(() => {
    loadClientes();
  }, []);

  const loadClientes = async () => {
    setLoading(true);
    try {
      const data = await clientesService.list();
      setClientes(data);
    } catch (error) {
      toast.current.show({
        severity: "error",
        summary: "Erro",
        detail: "Erro ao buscar os clientes!",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredClientes = clientes.filter((cliente) => {
    const matchesStatus = statusFilter ? cliente.status === statusFilter : true;
    return matchesStatus;
  });
  const openNew = () => {
    setCliente({
      nome: "",
      email: "",
      telefone: "",
      empresa: "",
      status: "",
    });
    setDialogVisible(true);
    setIsEdit(false);
  };

  const hideDialog = () => {
    setDialogVisible(false);
  };

  const saveReserva = async () => {
    try {
      if (isEdit) {
        await clientesService.update(cliente.id, cliente);
        toast.current.show({
          severity: "success",
          summary: "Atualizado",
          detail: "Cliente atualizado com sucesso!",
        });
      } else {
        await clientesService.create(cliente);
        toast.current.show({
          severity: "success",
          summary: "Criado",
          detail: "Cliente criado com sucesso!",
        });
      }
      loadClientes();
    } catch (error) {
      toast.current.show({
        severity: "error",
        summary: "Erro",
        detail: "Erro ao salvar o cliente",
      });
    } finally {
      hideDialog();
    }
  };

  const editCliente = (cliente) => {
    setCliente({
      ...cliente,
      criadoEm: cliente.criadoEm ? new Date(cliente.criadoEm) : null,
    });
    setDialogVisible(true);
    setIsEdit(true);
  };

  const confirmDeleteCliente = (cliente) => {
    confirmDialog({
      message: `Remover o cliente "${cliente.nome}"?`,
      header: "Confirmação",
      icon: "pi pi-exclamation-triangle",
      accept: () => deleteCliente(cliente),
    });
  };

  const deleteCliente = async (cliente) => {
    try {
      await clientesService.delete(cliente.id);
      toast.current.show({
        severity: "warn",
        summary: "Removido",
        detail: "Cliente removido com sucesso",
      });
      loadClientes();
    } catch (error) {
      toast.current.show({
        severity: "error",
        summary: "Erro",
        detail: "Erro ao remover o cliente",
      });
    }
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <>
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-success mr-2"
          onClick={() => editCliente(rowData)}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-danger mr-2"
          onClick={() => confirmDeleteCliente(rowData)}
        />
      </>
    );
  };

  const dialogFooter = (
    <div>
      <Button
        label="Cancelar"
        icon="pi pi-times"
        className="p-button-text"
        onClick={hideDialog}
      />
      <Button
        label="Salvar"
        icon="pi pi-check"
        className="p-button-text"
        onClick={saveReserva}
      />
    </div>
  );

  return (
    <div className="p-grid p-justify-center">
      <Toast ref={toast} />
      <ConfirmDialog acceptLabel="Sim" rejectLabel="Não" />

      <div style={{ display: "flex", gap: "1rem", margin: "1rem", marginTop:"1rem" }}>
        <Button
          label="Novo Cliente"
          icon="pi pi-plus"
          className="p-button-success"
          onClick={openNew}
        />

        <Dropdown
          value={statusFilter}
          options={[
            { label: "Ativo", value: "ATIVO" },
            { label: "Inativo", value: "INATIVO" },
          ]}
          onChange={(e) => setStatusFilter(e.value)}
          placeholder="Selecione um status"
        />
      </div>

      <DataTable value={filteredClientes} paginator rows={10}>
        <Column field="nome" header="Nome"></Column>
        <Column field="email" header="Email"></Column>
        <Column
          field="telefone"
          header="Telefone"
          body={(rowData) => formatTelefone(rowData.telefone)}
        />
        <Column
          field="status"
          header="Status"
          body={(rowData) => statusLabels[rowData.status] || rowData.status}
        ></Column>
        <Column field="empresa" header="Empresa"></Column>
        <Column body={actionBodyTemplate} header="Ações"></Column>
      </DataTable>

      <Dialog
        visible={dialogVisible}
        style={{ width: "50vw" }}
        header={isEdit ? "Editar Cliente" : "Novo Cliente"}
        modal
        footer={dialogFooter}
        onHide={hideDialog}
      >
        <div className="p-fluid">
          <div className="p-grid">
            <div className="p-col-12 p-md-6">
              <label htmlFor="nome">Nome</label>
              <InputText
                id="nome"
                value={cliente.nome}
                onChange={(e) =>
                  setCliente({ ...cliente, nome: e.target.value })
                }
              />
            </div>
            <div className="p-col-12 p-md-6">
              <label htmlFor="email">Email</label>
              <InputText
                id="email"
                value={cliente.email}
                onChange={(e) =>
                  setCliente({ ...cliente, email: e.target.value })
                }
              />
            </div>
            <div className="p-col-12 p-md-6">
              <label htmlFor="telefone">Telefone</label>
              <InputMask
                id="telefone"
                mask="(99) 99999-9999"
                value={cliente.telefone}
                onChange={(e) => setCliente({ ...cliente, telefone: e.value })}
                placeholder="(45) 99999-8888"
              />
            </div>
            <div className="p-col-12 p-md-6">
              <label htmlFor="empresa">Empresa</label>
              <InputText
                id="empresa"
                value={cliente.empresa}
                onChange={(e) =>
                  setCliente({ ...cliente, empresa: e.target.value })
                }
              />
            </div>
            <div className="p-col-12 p-md-6">
              <label htmlFor="status">Status</label>
              <Dropdown
                id="status"
                value={cliente.status}
                options={[
                  { label: "Ativo", value: "ATIVO" },
                  { label: "Inativo", value: "INATIVO" },
                ]}
                onChange={(e) => setCliente({ ...cliente, status: e.value })}
                placeholder="Selecione o Status"
              />
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Clientes;
