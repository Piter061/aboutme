// Wklej linki do wybranych postów, np. "https://www.instagram.com/p/KOD/"
// Pusta lista = próba pokazania całego profilu.
const POSTY = [];
const PROFIL = "https://www.instagram.com/piter061cosplay/";

document.getElementById("pokaz").addEventListener("click", (e) => {
  const galeria = document.getElementById("galeria");
  (POSTY.length ? POSTY : [PROFIL]).forEach((url) => {
    const ramka = document.createElement("iframe");
    ramka.src = url.split("?")[0].replace(/\/?$/, "/") + "embed";
    ramka.title = "Instagram piter061cosplay";
    galeria.append(ramka);
  });
  e.target.remove();
});
