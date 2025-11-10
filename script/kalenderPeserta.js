document.addEventListener('DOMContentLoaded', function() {
  const calendarEl = document.getElementById('calendar');
  const detailBox = document.getElementById('event-detail');

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'id',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek'
    },
    events: [
      { title: 'Pembinaan Orangtua Baptis Bayi', start: '2025-10-12' },
      { title: 'Katekumen Dewasa - Sesi 1', start: '2025-10-15' },
      { title: 'Katekumen Anak - Rekoleksi', start: '2025-10-20' }
    ],

    // Klik kegiatan yang sudah ada
    eventClick: function(info) {
      detailBox.style.display = "block";
      detailBox.innerHTML = `
        <h4>Informasi Kegiatan</h4>
        <p><b>Judul:</b> ${info.event.title}</p>
        <p><b>Tanggal:</b> ${info.event.start.toLocaleDateString()}</p>
      `;
    },

    // Klik tanggal kosong
    dateClick: function(info) {
      detailBox.style.display = "block";
      detailBox.innerHTML = `
        <h4>Tanggal Dipilih</h4>
        <p><b>Tanggal:</b> ${new Date(info.date).toLocaleDateString()}</p>
        <p><b>Isi Pertemuan:</b> (Belum ada kegiatan, silakan hubungi pengurus)</p>
      `;
    }
  });

  calendar.render();
});
