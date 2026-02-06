import { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Toast } from "primereact/toast";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import OportunidadeService from "../service/OportunidadeService";
import ClientesService from "../service/ClienteService";
import { InputNumber } from "primereact/inputnumber";
import { Calendar } from "primereact/calendar";

const Oportunidade = () => {
  const [oportunidades, setOportunidades] = useState([]);
  const [oportunidade, setOportunidade] = useState({
    titulo: "",
    valor: "",
    estagio: "",
    dataPrevistaFechamento: "",
    cliente: null,
  });
  const [listaClientes, setListaClientes] = useState([]);
  const clienteService = new ClientesService("/clientes");
  const [estagioFilter, setEstagioFilter] = useState(null);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(true);
  const estagioLabels = {
    NOVO: "Novo",
    EM_ANDAMENTO: "Em Andamento",
    FECHADO: "Fechado",
  };
  const toast = useRef(null);

  const oportunidadeService = new OportunidadeService("/oportunidades");

  useEffect(() => {
    loadOportunidades();
    fetchClientes();
  }, []);

  const loadOportunidades = async () => {
    setLoading(true);
    try {
      const data = await oportunidadeService.list();
      setOportunidades(data);
    } catch (error) {
      toast.current.show({
        severity: "error",
        summary: "Erro",
        detail: "Erro ao buscar as oportunidades!",
      });
    } finally {
      setLoading(false);
    }
  };
  const fetchClientes = async () => {
    const data = await clienteService.list();
    setListaClientes(data);
  };

  const filteredOportunidades = oportunidades.filter((oportunidade) => {
    const matchesEstagio = estagioFilter
      ? oportunidade.estagio === estagioFilter
      : true;
    return matchesEstagio;
  });
  const openNew = () => {
    setOportunidade({
      titulo: "",
      valor: "",
      estagio: "",
      dataPrevistaFechamento: "",
      cliente: null,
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
        await oportunidadeService.update(oportunidade.id, oportunidade);
        toast.current.show({
          severity: "success",
          summary: "Atualizado",
          detail: "Oportunidade atualizada com sucesso!",
        });
      } else {
        await oportunidadeService.create(oportunidade);
        toast.current.show({
          severity: "success",
          summary: "Criado",
          detail: "Oportunidade criada com sucesso!",
        });
      }
      loadOportunidades();
    } catch (error) {
      toast.current.show({
        severity: "error",
        summary: "Erro",
        detail: "Erro ao salvar a oportunidade",
      });
    } finally {
      hideDialog();
    }
  };

  const editOportunidade = (oportunidade) => {
    setOportunidade({
      ...oportunidade,
      criadoEm: oportunidade.criadoEm ? new Date(oportunidade.criadoEm) : null,
    });
    setDialogVisible(true);
    setIsEdit(true);
  };

  const confirmDeleteOportunidade = (oportunidade) => {
    confirmDialog({
      message: `Remover a oportunidade "${oportunidade.titulo}"?`,
      header: "Confirmação",
      icon: "pi pi-exclamation-triangle",
      accept: () => deleteOportunidade(oportunidade),
    });
  };

  const deleteOportunidade = async (oportunidade) => {
    try {
      await oportunidadeService.delete(oportunidade.id);
      toast.current.show({
        severity: "warn",
        summary: "Removido",
        detail: "Oportunidade removida com sucesso",
      });
      loadOportunidades();
    } catch (error) {
      toast.current.show({
        severity: "error",
        summary: "Erro",
        detail: "Erro ao remover a oportunidade",
      });
    }
  };

  const actionBodyTemplate = (rowData) => {
    return (
      <>
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-success mr-2"
          onClick={() => editOportunidade(rowData)}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-rounded p-button-danger mr-2"
          onClick={() => confirmDeleteOportunidade(rowData)}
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

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value);
    return new Intl.DateTimeFormat("pt-BR").format(date);
  };

  const formatCurrency = (value) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  return (
    <div className="p-grid p-justify-center">
      <Toast ref={toast} />
      <ConfirmDialog acceptLabel="Sim" rejectLabel="Não" />

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <Button
          label="Nova Oportunidade"
          icon="pi pi-plus"
          className="p-button-success"
          onClick={openNew}
        />

        <Dropdown
          value={estagioFilter}
          options={[
            { label: "Novo", value: "NOVO" },
            { label: "Em andamento", value: "EM_ANDAMENTO" },
            { label: "Fechado", value: "FECHADO" },
          ]}
          onChange={(e) => setEstagioFilter(e.value)}
          placeholder="Selecione um status"
        />
      </div>

      <DataTable value={filteredOportunidades} paginator rows={10}>
        <Column field="titulo" header="Titulo"></Column>
        <Column
          field="valor"
          header="Valor"
          body={(rowData) => formatCurrency(rowData.valor)}
        ></Column>{" "}
        <Column
          field="estagio"
          header="Estágio"
          body={(rowData) => estagioLabels[rowData.estagio] || rowData.estagio}
        ></Column>{" "}
        <Column
          field="dataPrevistaFechamento"
          header="Data Prevista Fechamento"
          body={(rowData) => formatDate(rowData.dataPrevistaFechamento)}
        ></Column>
        <Column
          field="cliente.nome"
          header="Cliente"
          body={(rowData) => rowData.cliente?.nome}
        ></Column>{" "}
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
              <label htmlFor="titulo">Titulo</label>
              <InputText
                id="titulo"
                value={oportunidade.titulo}
                onChange={(e) =>
                  setOportunidade({ ...oportunidade, titulo: e.target.value })
                }
              />
            </div>
            <div className="p-col-12 p-md-6">
              <label htmlFor="valor">Valor</label>
              <InputNumber
                id="valor"
                value={oportunidade.valor}
                onValueChange={(e) =>
                  setOportunidade({ ...oportunidade, valor: e.value })
                }
                mode="currency"
                currency="BRL"
                locale="pt-BR"
                placeholder="R$ 0,00"
              />
            </div>
            <div className="p-col-12 p-md-6">
              <label htmlFor="dataPrevistaFechamento">
                Data Prevista Fechamento
              </label>
              <Calendar
                id="dataPrevistaFechamento"
                value={
                  oportunidade.dataPrevistaFechamento
                    ? new Date(oportunidade.dataPrevistaFechamento)
                    : null
                }
                onChange={(e) =>
                  setOportunidade({
                    ...oportunidade,
                    dataPrevistaFechamento: e.value,
                  })
                }
                dateFormat="dd/mm/yy"
                showIcon
                placeholder="Selecione a data"
              />
            </div>
            <div className="p-col-12 p-md-6">
              <label htmlFor="cliente">Cliente</label>
              <Dropdown
                id="cliente"
                value={oportunidade.cliente}
                options={listaClientes}
                optionLabel="nome"
                placeholder="Selecione um Cliente"
                onChange={(e) =>
                  setOportunidade({ ...oportunidade, cliente: e.value })
                }
              />
            </div>
            <div className="p-col-12 p-md-6">
              <label htmlFor="status">Status</label>
              <Dropdown
                id="status"
                value={oportunidade.estagio}
                options={[
                  { label: "Novo", value: "NOVO" },
                  { label: "Em Andamento", value: "EM_ANDAMENTO" },
                  { label: "Fechado", value: "FECHADO" },
                ]}
                onChange={(e) =>
                  setOportunidade({ ...oportunidade, estagio: e.value })
                }
                placeholder="Selecione o Status"
              />
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default Oportunidade;
