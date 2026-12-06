// Tahun footer dibuat otomatis mengikuti tahun saat website dibuka.
document.getElementById("year").textContent = new Date().getFullYear();

// Tutup menu navigasi Bootstrap setelah salah satu tautan diklik pada layar mobile.
document.querySelectorAll("#navMenu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
