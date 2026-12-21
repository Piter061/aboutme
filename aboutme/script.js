document.getElementById("rok").textContent = new Date().getFullYear();

// Automatycznie liczy staż, np. "(2 l. 6 mies.)"
document.querySelectorAll("[data-od]").forEach((el) => {
  const od = new Date(el.dataset.od);
  const dzis = new Date();
  let m = (dzis.getFullYear() - od.getFullYear()) * 12 + dzis.getMonth() - od.getMonth();
  if (dzis.getDate() < od.getDate()) m--;
  const lata = Math.floor(m / 12);
  el.textContent = `(${lata ? lata + " l. " : ""}${m % 12} mies.)`;
});
