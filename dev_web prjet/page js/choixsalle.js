const liste = document.getElementById("liste");
const fCat = document.getElementById("fCat");
const fCap = document.getElementById("fCap");
const fPrix = document.getElementById("fPrix");
const compte = document.getElementById("compte");

// Remplir le menu des catégories
for (const id in categories) fCat.insertAdjacentHTML("beforeend", `<option value="${id}">${categories[id]}</option>`);

function afficher() {
  const cat = fCat.value;
  const cap = Number(fCap.value) || 0;
  const prixMax = Number(fPrix.value) || Infinity;

  let resultat = locaux.filter(l =>
    (cat === "" || l.categorie === cat) && l.capacite >= cap && l.prixHeure <= prixMax);


  compte.textContent = resultat.length + " local(aux) trouvé(s)";
  liste.innerHTML = resultat.length ? "" : '<p>Aucun local ne correspond. Essayez d\'élargir les filtres.</p>';

  resultat.forEach(l => {
    liste.insertAdjacentHTML("beforeend", `
      <article class="card">
        <div class="thumb t-${l.categorie}">${categories[l.categorie]}</div>
        <h3>${l.nom}</h3>
        <p>${l.ville} · jusqu'à ${l.capacite} personnes</p>
        <p>${l.equipements.map(e => `<span class="tag">${e}</span>`).join("")}</p>
        <p><strong>${l.prixHeure} DT</strong> / heure</p>
        <div class="estimate">
          Durée : <input type="number" min="1" max="24" value="2" data-prix="${l.prixHeure}"> h
          → total <strong>${l.prixHeure * 2} DT</strong>
        </div>
      </article>`);
  });
}

// Estimation du prix en direct (délégation d'événement)
liste.addEventListener("input", e => {
  if (!e.target.matches("input[data-prix]")) return;
  const h = Math.min(24, Math.max(1, Number(e.target.value) || 1));
  e.target.parentElement.querySelector("strong").textContent = h * e.target.dataset.prix + " DT";
});

[fCat, fCap, fPrix].forEach(el => el.addEventListener("input", afficher));
document.getElementById("reset").addEventListener("click", () => {
  fCat.value = ""; fCap.value = ""; fPrix.value = ""; afficher();
});

// Filtre venant d'un lien ?categorie=...
const p = new URLSearchParams(location.search).get("categorie");
if (p && categories[p]) fCat.value = p;
afficher();
