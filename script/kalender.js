document.addEventListener('DOMContentLoaded', function () {
  const calendarEl = document.getElementById('calendar');
  const detailBox = document.getElementById('event-detail');
  const formContainer = document.getElementById('form-container');
  const form = document.getElementById('event-form');
  const formTitle = document.getElementById('form-title');
  const cancelBtn = document.getElementById('cancel-btn');
  const eventTitleInput = document.getElementById('event-title');
  const eventDateInput = document.getElementById('event-date');
  const submitBtn = form.querySelector('.btn');

  let events = [
    { id: '1', title: 'Pembinaan Orangtua Baptis Bayi', start: '2025-10-12' },
    { id: '2', title: 'Katekumen Dewasa - Sesi 1', start: '2025-10-15' },
    { id: '3', title: 'Katekumen Anak - Rekoleksi', start: '2025-10-20' }
  ];

  let selectedEvent = null; // event aktif (null berarti mode tambah)

  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: 'dayGridMonth',
    locale: 'id',
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek'
    },
    events: events,

    // Klik tanggal kosong
    dateClick: function (info) {
      selectedEvent = null;
      formContainer.style.display = 'block';
      formTitle.textContent = "Tambah Kegiatan Baru";
      submitBtn.textContent = "Simpan";
      eventTitleInput.value = "";
      eventDateInput.value = info.dateStr;
    },

    // Klik tanggal yang memiliki kegiatan
    eventClick: function (info) {
      selectedEvent = info.event;
      formContainer.style.display = 'block';
      formTitle.textContent = "Edit / Hapus Kegiatan";
      submitBtn.textContent = "Edit";
      eventTitleInput.value = info.event.title;
      eventDateInput.value = info.event.startStr;
    }
  });

  // Submit form (Tambah / Edit)
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const title = eventTitleInput.value.trim();
    const date = eventDateInput.value;
    if (!title || !date) return alert("Lengkapi semua field!");

    if (selectedEvent) {
      // Mode edit
      selectedEvent.setProp('title', title);
      selectedEvent.setStart(date);
      alert("Kegiatan berhasil diperbarui!");
    } else {
      // Mode tambah
      const newEvent = {
        id: String(Date.now()),
        title: title,
        start: date
      };
      calendar.addEvent(newEvent);
      alert("Kegiatan berhasil ditambahkan!");
    }

    formContainer.style.display = 'none';
    form.reset();
    selectedEvent = null;
  });

  // Tombol batal
  cancelBtn.addEventListener('click', function () {
    formContainer.style.display = 'none';
    selectedEvent = null;
  });

  // Tambahkan tombol hapus dinamis hanya saat edit
  form.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'delete-btn') {
      if (selectedEvent && confirm(`Hapus kegiatan "${selectedEvent.title}"?`)) {
        selectedEvent.remove();
        alert("Kegiatan berhasil dihapus!");
        formContainer.style.display = 'none';
        selectedEvent = null;
      }
    }
  });

  // Tambahkan tombol hapus otomatis di form saat mode edit
  const observer = new MutationObserver(() => {
    const deleteBtn = document.getElementById('delete-btn');
    if (!deleteBtn && selectedEvent) {
      const btn = document.createElement('button');
      btn.type = "button";
      btn.id = "delete-btn";
      btn.className = "btn danger";
      btn.textContent = "Hapus";
      cancelBtn.insertAdjacentElement('beforebegin', btn);
    } else if (deleteBtn && !selectedEvent) {
      deleteBtn.remove();
    }
  });
  observer.observe(formContainer, { attributes: true, childList: true, subtree: true });

  calendar.render();
});
