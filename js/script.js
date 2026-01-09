
// Atualiza data e hora
function updateDateTime() {
  const now = new Date();
  document.getElementById('date').textContent = now.toLocaleDateString('pt-BR');
  document.getElementById('time').textContent = now.toLocaleTimeString('pt-BR');
}
setInterval(updateDateTime, 1000);
updateDateTime();

// Gráfico Chart.js
const ctx = document.getElementById('chart').getContext('2d');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Jan/2025', 'Fev/2025', 'Mar/2025', 'Abr/2025', 'Mai/2025'],
    datasets: [{
      label: 'Chamados',
      data: [95, 100, 60, 90, 0],
      backgroundColor: '#007bff'
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: true }
    }
  }
});
