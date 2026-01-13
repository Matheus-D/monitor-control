// ===============================
// CONTROLE DAS ABAS
// ===============================

const dashboardArea = document.getElementById("dashboard");
const chamadoArea = document.getElementById("chamadoid");
const impressoraArea = document.getElementById("impressora");

document.getElementById("btn_dash").addEventListener("click", () => {
  dashboardArea.classList.remove("is-hidden");
  chamadoArea.classList.add("is-hidden");
  impressoraArea.classList.add("is-hidden");
});

document.getElementById("btn_chamado").addEventListener("click", () => {
  dashboardArea.classList.add("is-hidden");
  chamadoArea.classList.remove("is-hidden");
  impressoraArea.classList.add("is-hidden");
});

document.getElementById("btn_impressoras").addEventListener("click", () => {
  dashboardArea.classList.add("is-hidden");
  chamadoArea.classList.add("is-hidden");
  impressoraArea.classList.remove("is-hidden");
});

document.getElementById("btn_tonners").addEventListener("click", () => {
  alert("Tela de Tonners ainda não implementada.");
});

// ===============================
// ELEMENTOS GERAIS
// ===============================

const modal = document.getElementById("modalAddImpressora");
const modalContadores = document.getElementById("modalContadores");
const form = document.getElementById("formAddImpressora");
const callFields = document.getElementById("callFields");
const hasChamado = document.getElementById("hasChamado");
const btnAdd = document.getElementById("btnAddImpressora");
const btnCancel = document.getElementById("cancelAdd");
const btnEncerrar = document.getElementById("btnEncerrarChamado");
const btnEditarImpressoras = document.getElementById("btnEditarImpressoras");
const btnContadores = document.getElementById("btnContadores");
const btnCancelContadores = document.getElementById("cancelContadores");
const btnExportContadores = document.getElementById("exportContadores");
const printersTable = document.querySelector("#printersTable tbody");
const chamadosTable = document.querySelector("#chamadosTable tbody");
const contadoresTableBody = document.querySelector("#contadoresTable tbody");

let editingIndex = null; // se null = add, se number = editar
let modoEdicao = false; // controla se está no modo de edição
let printers = [];
let chamados = [];

// ===============================
// INICIALIZAÇÃO
// ===============================

window.addEventListener("DOMContentLoaded", () => {
  dashboardArea.classList.remove("is-hidden");
  renderPrintersTable();
  syncChamados();
});

// ===============================
// MOSTRAR CAMPO DE CHAMADO
// ===============================

hasChamado.addEventListener("change", () => {
  if (hasChamado.value === "sim") {
    callFields.classList.remove("hidden");
  } else {
    callFields.classList.add("hidden");
    const inputs = callFields.querySelectorAll("input");
    inputs.forEach(input => input.value = "");
  }
});

// ===============================
// BOTÃO ADICIONAR IMPRESSORA
// ===============================

btnAdd.addEventListener("click", () => {
  form.reset();
  editingIndex = null;
  btnEncerrar.classList.add("hidden");
  callFields.classList.add("hidden");
  hasChamado.value = "nao";
  modal.classList.remove("hidden");
});

// ===============================
// BOTÃO CANCELAR MODAL
// ===============================

btnCancel.addEventListener("click", () => {
  modal.classList.add("hidden");
});

// ===============================
// BOTÃO EDITAR IMPRESSORAS
// ===============================

btnEditarImpressoras.addEventListener("click", () => {
  modoEdicao = !modoEdicao;

  if (modoEdicao) {
    btnEditarImpressoras.textContent = "Cancelar Edição";
    btnEditarImpressoras.style.backgroundColor = "#e74c3c";
    alert("Modo de edição ativado. Clique em uma linha para editar.");
  } else {
    btnEditarImpressoras.textContent = "Editar";
    btnEditarImpressoras.style.backgroundColor = "";
  }

  renderPrintersTable(); // Re-renderiza a tabela com os listeners corretos
});

// ===============================
// BOTÃO CONTADORES
// ===============================

btnContadores.addEventListener("click", () => {
  if (printers.length === 0) {
    alert("Não há impressoras cadastradas.");
    return;
  }
  renderContadoresTable();
  modalContadores.classList.remove("hidden");
});

btnCancelContadores.addEventListener("click", () => {
  modalContadores.classList.add("hidden");
});

// ===============================
// RENDER TABELA CONTADORES
// ===============================

function renderContadoresTable() {
  contadoresTableBody.innerHTML = "";
  printers.forEach((p) => {
    const contAnt = parseFloat(p.contAnt) || 0;
    const contAtual = parseFloat(p.contAtual) || 0;
    const diferenca = contAtual - contAnt;

    let mediaPorDia = "-";
    if (p.diaAbertura && p.diaAbertura !== "-") {
      const dataInicio = new Date(p.diaAbertura);
      const dataFim = new Date();
      const diasDecorridos = Math.ceil((dataFim - dataInicio) / (1000 * 60 * 60 * 24));

      if (diasDecorridos > 0 && diferenca > 0) {
        mediaPorDia = (diferenca / diasDecorridos).toFixed(2);
      }
    }

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.cd}</td>
      <td>${p.modelo}</td>
      <td>${p.nome}</td>
      <td>${contAnt}</td>
      <td>${contAtual}</td>
      <td>${diferenca}</td>
      <td>${mediaPorDia}</td>
    `;
    contadoresTableBody.appendChild(tr);
  });
}

// ===============================
// EXPORTAR CONTADORES CSV
// ===============================

btnExportContadores.addEventListener("click", () => {
  if (printers.length === 0) {
    alert("Não há dados para exportar.");
    return;
  }

  const headers = ["CD", "Modelo", "Nome", "Contador Anterior", "Contador Atual", "Diferença", "Média por Dia"];
  let csv = headers.join(",") + "\n";

  printers.forEach(p => {
    const contAnt = parseFloat(p.contAnt) || 0;
    const contAtual = parseFloat(p.contAtual) || 0;
    const diferenca = contAtual - contAnt;

    let mediaPorDia = "-";
    if (p.diaAbertura && p.diaAbertura !== "-") {
      const dataInicio = new Date(p.diaAbertura);
      const dataFim = new Date();
      const diasDecorridos = Math.ceil((dataFim - dataInicio) / (1000 * 60 * 60 * 24));
      if (diasDecorridos > 0 && diferenca > 0) mediaPorDia = (diferenca / diasDecorridos).toFixed(2);
    }

    const row = [p.cd, p.modelo, p.nome, contAnt, contAtual, diferenca, mediaPorDia].map(val => `"${val}"`);
    csv += row.join(",") + "\n";
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `contadores_${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
});

// ===============================
// CALCULAR DIAS ABERTOS
// ===============================

function calcDias(diaAbertura, diaEncerramento) {
  if (!diaAbertura) return "-";
  const ini = new Date(diaAbertura);
  const fim = diaEncerramento ? new Date(diaEncerramento) : new Date();
  const diff = Math.ceil((fim - ini) / (1000 * 60 * 60 * 24));
  return diff;
}

// ===============================
// SALVAR IMPRESSORA
// ===============================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  const registro = {
    cd: data.cd || "-",
    modelo: data.modelo,
    numSerie: data.numSerie || "-",
    nome: data.nome || "-",
    ip: data.ip,
    status: data.status,
    localizacao: data.localizacao || "-",
    responsavel: data.responsavel || "-",
    emailResp: data.emailResp || "-",
    contAnt: data.contAnt || "-",
    contAtual: data.contAtual || "-",
    chamado: data.chamado,
    numChamado: data.numChamado || "-",
    itsm: data.itsm || "-",
    diaAbertura: data.diaAbertura || "-",
    horaAbertura: data.horaAbertura || "-",
    diaEncerramento: data.diaEncerramento || "-",
    horaEncerramento: data.horaEncerramento || "-",
    diaAtendimento: data.diaAtendimento || "-",
    diasAberto: data.diaAbertura ? calcDias(data.diaAbertura, data.diaEncerramento) : "-",
    motivo: data.motivo || "-"
  };

  if (editingIndex === null) {
    printers.push(registro);
  } else {
    printers[editingIndex] = registro;
  }

  renderPrintersTable();
  syncChamados();
  modal.classList.add("hidden");

  // Desativa modo de edição após salvar
  if (modoEdicao) {
    modoEdicao = false;
    btnEditarImpressoras.textContent = "Editar";
    btnEditarImpressoras.style.backgroundColor = "";
  }
});

// ===============================
// RENDER TABELA IMPRESSORAS
// ===============================

function renderPrintersTable() {
  printersTable.innerHTML = "";

  printers.forEach((p, index) => {
    const chamadoInfo = p.chamado === "sim" ? `
      <td>${p.numChamado}</td>
      <td>${p.itsm}</td>
      <td>${p.diaAbertura}</td>
      <td>${p.horaAbertura}</td>
      <td>${p.diaEncerramento}</td>
      <td>${p.horaEncerramento}</td>
      <td>${p.diaAtendimento}</td>
      <td>${p.diasAberto}</td>
      <td>${p.motivo}</td>
    ` : `<td colspan="9">Não</td>`;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.cd}</td>
      <td>${p.modelo}</td>
      <td>${p.numSerie}</td>
      <td>${p.nome}</td>
      <td>${p.ip}</td>
      <td>${p.status}</td>
      <td>${p.localizacao}</td>
      <td>${p.responsavel}</td>
      <td>${p.emailResp}</td>
      <td>${p.contAnt}</td>
      <td>${p.contAtual}</td>
      ${chamadoInfo}
    `;

    // Listener sempre presente, só abre se modoEdicao
    tr.style.cursor = "pointer";
    tr.addEventListener("click", () => {
      if (modoEdicao) abrirEdicao(index);
    });

    printersTable.appendChild(tr);
  });
}

// ===============================
// SINCRONIZAR CHAMADOS
// ===============================

function syncChamados() {
  chamados = printers.filter(p => p.chamado === "sim");
  renderChamadosTable();
}

function renderChamadosTable() {
  chamadosTable.innerHTML = "";
  chamados.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.cd}</td>
      <td>${p.numChamado}</td>
      <td>${p.itsm}</td>
      <td>${p.modelo}</td>
      <td>${p.motivo}</td>
      <td>${p.diaAbertura}</td>
      <td>${p.diaEncerramento}</td>
      <td>${p.diaAtendimento}</td>
      <td>${p.diasAberto}</td>
    `;
    chamadosTable.appendChild(tr);
  });
}

// ===============================
// ABRIR PARA EDITAR
// ===============================

function abrirEdicao(index) {
  if (!modoEdicao) return;

  const p = printers[index];
  editingIndex = index;

  for (let key in p) {
    if (form[key]) form[key].value = p[key] === "-" ? "" : p[key];
  }

  if (p.chamado === "sim") {
    hasChamado.value = "sim";
    callFields.classList.remove("hidden");
    btnEncerrar.classList.remove("hidden");
  } else {
    hasChamado.value = "nao";
    callFields.classList.add("hidden");
    btnEncerrar.classList.add("hidden");
  }

  modal.classList.remove("hidden");
}

// ===============================
// ENCERRAR CHAMADO
// ===============================

btnEncerrar.addEventListener("click", () => {
  if (editingIndex === null) return;

  const hoje = new Date();
  const dia = hoje.toISOString().split("T")[0];

  form.diaEncerramento.value = dia;
  form.horaEncerramento.value = hoje.toTimeString().slice(0, 5);

  const diasAbertos = calcDias(printers[editingIndex].diaAbertura, dia);
  form.diasAberto.value = diasAbertos;
});
