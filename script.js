// UBAH DI SINI: Tanggal & jam jadian kalian (format: YYYY-MM-DDTHH:MM:SS)
const startDate = new Date("2026-12-16T00:35:00");

function updateAll() {
  const now = new Date();
  const diff = now - startDate;
  if (diff < 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  // Update timer di index.html jika elemennya ada
  const elDays = document.getElementById("days");
  if (elDays) {
    elDays.textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

    const status = document.getElementById("statusText");
    if (days < 7) {
      status.textContent = "Hari-hari pertama yang selalu bikin senyum sendiri.";
    } else if (days < 30) {
      status.textContent = "Sudah lewat seminggu, dan aku makin sayang setiap harinya.";
    } else if (days < 100) {
      status.textContent = "Setiap detik terus menambah alasan buat tetap sama kamu.";
    } else {
      status.textContent = "Perjalanan kita masih panjang, terima kasih selalu di sini.";
    }
  }

  // Hitung bulan berjalan & cek apakah hari ini Mensiversary
  const monthsDiff =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    (now.getMonth() - startDate.getMonth());

  const annivBanner = document.getElementById("annivBanner");
  if (annivBanner && now.getDate() === startDate.getDate() && monthsDiff > 0) {
    annivBanner.style.display = "block";
    annivBanner.textContent = `🎉 Happy ${monthsDiff} Month Anniversary, Sayang! Terima kasih sudah sejauh ini 💙`;
  }

  // Hitung mundur ke Mensiversary berikutnya (untuk anniv.html)
  const nextAnnivEl = document.getElementById("nextAnnivDays");
  if (nextAnnivEl) {
    let nextAnniv = new Date(now.getFullYear(), now.getMonth(), startDate.getDate());
    if (now.getDate() > startDate.getDate()) {
      nextAnniv.setMonth(nextAnniv.getMonth() + 1);
    }
    const diffNext = nextAnniv - now;
    const daysLeft = Math.ceil(diffNext / (1000 * 60 * 60 * 24));
    const nextMonthNum =
      (nextAnniv.getFullYear() - startDate.getFullYear()) * 12 +
      (nextAnniv.getMonth() - startDate.getMonth());

    document.getElementById("nextMonthLabel").textContent = `Menuju ${nextMonthNum} Bulan`;
    nextAnnivEl.textContent = daysLeft === 0 ? "Hari Ini! 🎉" : `${daysLeft} Hari Lagi`;
  }
}

updateAll();
setInterval(updateAll, 1000);
