// Toutes les données des locaux sont ici : les cartes, filtres et prix les lisent.
const categories = {
  meeting: "Salles de réunion",
  conference: "Salles de conférence",
  wedding: "Salles de fêtes",
  outdoor: "Jardins et terrasses",
  studio: "Studios"
};

const locaux = [
  { id: 1, nom: "Salon Médina",   categorie: "meeting",    capacite: 12,  prixHeure: 35,  ville: "Béja",  equipements: ["wifi", "écran"] },
  { id: 2, nom: "Salle Zitouna",  categorie: "meeting",    capacite: 20,  prixHeure: 45,  ville: "Tunis", equipements: ["projecteur", "wifi"] },
  { id: 3, nom: "Salle Byrsa",    categorie: "conference", capacite: 150, prixHeure: 120, ville: "Tunis", equipements: ["projecteur", "sono", "wifi"] },
  { id: 4, nom: "Amphi Dougga",   categorie: "conference", capacite: 300, prixHeure: 200, ville: "Béja",  equipements: ["projecteur", "sono", "climatisation"] },
  { id: 5, nom: "Palais Sidi",    categorie: "wedding",    capacite: 300, prixHeure: 250, ville: "Tunis", equipements: ["sono", "éclairage", "traiteur"] },
  { id: 6, nom: "Jardin Jasmin",  categorie: "outdoor",    capacite: 120, prixHeure: 90,  ville: "Béja",  equipements: ["sono", "éclairage"] },
  { id: 7, nom: "Studio Lumière", categorie: "studio",     capacite: 8,   prixHeure: 60,  ville: "Tunis", equipements: ["éclairage", "wifi"] }
];
// À faire : ajouter de vrais locaux et des photos (img/).
