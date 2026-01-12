// ========================================
//   CONTROLE DAS ABAS
// ========================================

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
  // Função futura
  alert("Tela de Tonners ainda não implementada.");
});

// ========================================
//   CONTROLE DO MODAL DE IMPRESSORAS
// ========================================

const modalAdd = document.getElementById("modalAddImpressora");
const btnAddImpressora = document.getElementById("btnAddImpressora");
const btnCancelAdd = document.getElementById("cancelAdd");

btnAddImpressora.addEventListener("click", () => {

  // Ativar aba impressoras antes de abrir modal
  dashboardArea.classList.add("is-hidden");
  chamadoArea.classList.add("is-hidden");
  impressoraArea.classList.remove("is-hidden");

  modalAdd.classList.remove("hidden");
});

btnCancelAdd.addEventListener("click", () => {
  modalAdd.classList.add("hidden");
});

// ========================================
//   CAMPOS EXTRAS DO CHAMADO
// ========================================

const hasChamado = document.getElementById("hasChamado");
const callFields = document.getElementById("callFields");

hasChamado.addEventListener("change", () => {
  if (hasChamado.value === "sim") {
    callFields.classList.remove("hidden");
  } else {
    callFields.classList.add("hidden");
  }
});

// ========================================
//   SALVAR IMPRESSORA NA TABELA CORRETA
// ========================================

const formAddImpressora = document.getElementById("formAddImpressora");

formAddImpressora.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(formAddImpressora);
  const dados = Object.fromEntries(formData.entries());

  const tbody = document.querySelector("#impressora tbody");

  const tr = document.createElement("tr");

  tr.innerHTML = `
    <td>${dados.cd ?? "-"}</td>
    <td>${dados.modelo}</td>
    <td>${dados.serial ?? "-"}</td>
    <td>${dados.nome ?? "-"}</td>
    <td>${dados.ip}</td>
    <td>${dados.status}</td>
    <td>${dados.endereco}</td>
    <td>${dados.responsavel ?? "-"}</td>
    <td>${dados.emailResp ?? "-"}</td>
    <td>${dados.contAnt ?? "-"}</td>
    <td>${dados.contAtual ?? "-"}</td>
    <td>${dados.chamado === "sim" ? dados.numChamado : "Não"}</td>
    <td>${dados.itsm ?? "-"}</td>
    <td>${dados.chamado === "sim" ? dados.dataAbertura : "-"}</td>
    <td>-</td>
    <td>-</td>
    <td>-</td>
    <td>-</td>
    <td>${dados.chamado === "sim" ? dados.motivo : "-"}</td>
  `;

  tbody.appendChild(tr);

  // Fecha modal e limpa o form
  modalAdd.classList.add("hidden");
  formAddImpressora.reset();
  callFields.classList.add("hidden");
});
document.getElementById("hasChamado").addEventListener("change", e => {
  const callFields = document.getElementById("callFields");
  callFields.classList.toggle("hidden", e.target.value === "nao");
});

document.getElementById("formAddImpressora").addEventListener("submit", e => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(e.target).entries());

  const tbody = document.querySelector("#impressora tbody");

  const tr = document.createElement("tr");
  tr.classList.add(`status-${data.status}`); // para aplicar cor fosca depois

  tr.innerHTML = `
    <td>${data.cd || "-"}</td>
    <td>${data.modelo}</td>
    <td>${data.numSerie || "-"}</td>
    <td>${data.nome || "-"}</td>
    <td>${data.ip}</td>
    <td>${data.status}</td>
    <td>${data.localizacao || "-"}</td>
    <td>${data.responsavel || "-"}</td>
    <td>${data.emailResp || "-"}</td>
    <td>${data.contAnt || "-"}</td>
    <td>${data.contAtual || "-"}</td>
    <td>${data.chamado === "sim" ? data.numChamado : "Não"}</td>
    <td>${data.itsm || "-"}</td>
    <td>${data.diaAbertura || "-"}</td>
    <td>${data.horaAbertura || "-"}</td>
    <td>${data.diaEncerramento || "-"}</td>
    <td>${data.horaEncerramento || "-"}</td>
    <td>${data.diaAtendimento || "-"}</td>
    <td>${data.diasAberto || "-"}</td>
    <td>${data.motivo || "-"}</td>
  `;

  tbody.appendChild(tr);

  // fechar modal e resetar
  document.getElementById("modalAddImpressora").classList.add("hidden");
  document.getElementById("callFields").classList.add("hidden");
  e.target.reset();
});
