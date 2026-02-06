export const estagioLabels = {
  NOVO: "Novo",
  EM_ANDAMENTO: "Em Andamento",
  FECHADO: "Fechado",
};

export const formatData = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return new Intl.DateTimeFormat("pt-BR").format(date);
};

export const formatMoeda = (value) => {
  if (value === null || value === undefined) return "";

  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
};

export const formatTelefone = (value) => {
  if (!value) return "";
  const tel = value.replace(/\D/g, "");
  if (tel.length === 11) {
    return tel.replace(/^(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  }
  return value;
};
