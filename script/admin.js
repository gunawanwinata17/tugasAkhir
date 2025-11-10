document.addEventListener("DOMContentLoaded", function () {

  // grafik pengguna
  const ctxUsers = document.getElementById('userChart').getContext('2d');
  new Chart(ctxUsers, {
    type: 'pie',
    data: {
      labels: ['Peserta Katekumen', 'Orangtua Bayi'],
      datasets: [{
        data: [12, 8], // contoh data
        backgroundColor: ['#003366', '#ff9900'],
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' },
        title: { display: false }
      }
    }
  });

 //grafik pendaftaran
  const ctxRegister = document.getElementById('registerChart').getContext('2d');
  new Chart(ctxRegister, {
    type: 'bar',
    data: {
      labels: ['Menunggu', 'Disetujui', 'Ditolak'],
      datasets: [{
        label: 'Jumlah Pendaftar',
        data: [5, 10, 2],
        backgroundColor: ['#ffcc00', '#009933', '#cc0000'],
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
});