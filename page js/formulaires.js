// Validation commune : chaque champ a une règle et un message.
const regles = {
  nom:    { ok: v => /^[A-Za-zÀ-ÿ' -]{2,}$/.test(v.trim()), msg: "Entrez au moins 2 lettres." },
  prenom: { ok: v => /^[A-Za-zÀ-ÿ' -]{2,}$/.test(v.trim()), msg: "Entrez au moins 2 lettres." },
  mail:   { ok: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), msg: "Entrez un email valide (ex : nom@mail.com)." },
  tel:    { ok: v => /^[2459]\d{7}$/.test(v), msg: "8 chiffres, commençant par 2, 4, 5 ou 9." },
  cin:    { ok: v => /^\d{8}$/.test(v), msg: "Le CIN contient exactement 8 chiffres." },
  type:   { ok: v => v !== "", msg: "Choisissez un type." },
  sujet:  { ok: v => v.trim().length >= 3, msg: "Entrez un sujet (3 caractères minimum)." },
  message:{ ok: v => v.trim().length >= 10, msg: "Le message doit contenir au moins 10 caractères." }
};

function verifier(champ) {
  const r = regles[champ.id];
  if (!r) return true;
  const bon = r.ok(champ.value);
  champ.classList.toggle("invalid", !bon);
  document.getElementById("err-" + champ.id).textContent = bon ? "" : r.msg;
  return bon;
}

document.querySelectorAll("form[data-stockage]").forEach(form => {
  const champs = [...form.querySelectorAll("input, select, textarea")].filter(c => regles[c.id]);
  champs.forEach(c => c.addEventListener("blur", () => verifier(c)));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const tous = champs.map(verifier).every(Boolean);   // vérifie tous les champs
    if (!tous) return;
    const donnees = Object.fromEntries(champs.map(c => [c.id, c.value]));
    try {
      const cle = form.dataset.stockage;
      const ancien = JSON.parse(localStorage.getItem(cle) || "[]");
      ancien.push({ ...donnees, date: new Date().toISOString() });
      localStorage.setItem(cle, JSON.stringify(ancien));
    } catch (err) { /* stockage indisponible : on continue */ }
    form.reset();
    document.getElementById("succes").hidden = false;
  });
});
