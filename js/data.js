/**
 * SEN PHARMACIE - Données (à remplacer par MySQL/Firebase plus tard)
 */

// Médicaments (structure compatible future BDD)
const MEDICAMENTS = [
  { id: 1, nom: 'Paracétamol 500mg', description: 'Antidouleur, antifièvre', prix: 1500, stock: 20, categorie: 'Antalgiques' },
  { id: 2, nom: 'Amoxicilline 500mg', description: 'Antibiotique', prix: 3500, stock: 10, categorie: 'Antibiotiques' },
  { id: 3, nom: 'Doliprane 1000mg', description: 'Douleur et fièvre', prix: 2000, stock: 35, categorie: 'Antalgiques' },
  { id: 4, nom: 'Smecta', description: 'Troubles digestifs', prix: 2500, stock: 15, categorie: 'Digestif' },
  { id: 5, nom: 'Efferalgan', description: 'Paracétamol vitamine C', prix: 1800, stock: 25, categorie: 'Antalgiques' },
  { id: 6, nom: 'Ibuprofène 400mg', description: 'Anti-inflammatoire', prix: 2200, stock: 12, categorie: 'Antalgiques' },
  { id: 7, nom: 'Clamoxyl', description: 'Antibiotique amoxicilline', prix: 4000, stock: 8, categorie: 'Antibiotiques' },
  { id: 8, nom: 'Gaviscon', description: 'Brûlures d\'estomac', prix: 3000, stock: 18, categorie: 'Digestif' },
  { id: 9, nom: 'Vitamine C 1000mg', description: 'Complément vitaminé', prix: 1500, stock: 40, categorie: 'Vitamines' },
  { id: 10, nom: 'Doliprane nourrisson', description: 'Sirop paracétamol', prix: 2800, stock: 5, categorie: 'Pédiatrie' },
];

// Docteurs et horaires
const DOCTEURS = [
  { id: 1, nom: 'Dr Ndiaye', specialite: 'Généraliste', jour: 'Lundi', heure: '9h - 13h' },
  { id: 2, nom: 'Dr Sow', specialite: 'Pédiatre', jour: 'Mardi', heure: '10h - 16h' },
  { id: 3, nom: 'Dr Diallo', specialite: 'Dermatologue', jour: 'Mercredi', heure: '14h - 18h' },
  { id: 4, nom: 'Dr Ba', specialite: 'Gynécologue', jour: 'Jeudi', heure: '9h - 12h' },
  { id: 5, nom: 'Dr Fall', specialite: 'Généraliste', jour: 'Vendredi', heure: '8h - 14h' },
  { id: 6, nom: 'Dr Gueye', specialite: 'ORL', jour: 'Samedi', heure: '9h - 13h' },
];

// Catégories pour filtre
const CATEGORIES = ['Tous', ...new Set(MEDICAMENTS.map(m => m.categorie))];

// Clés localStorage
const STORAGE_KEYS = {
  CART: 'sen_pharmacie_panier',
  USER: 'sen_pharmacie_user',
  ORDERS: 'sen_pharmacie_commandes',
  MEDICAMENTS: 'sen_pharmacie_medicaments',
};

// Initialiser médicaments en localStorage (admin pourra les modifier)
function initMedicamentsStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.MEDICAMENTS)) {
    localStorage.setItem(STORAGE_KEYS.MEDICAMENTS, JSON.stringify(MEDICAMENTS));
  }
}

function getMedicaments() {
  initMedicamentsStorage();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.MEDICAMENTS) || '[]');
}

function setMedicaments(arr) {
  localStorage.setItem(STORAGE_KEYS.MEDICAMENTS, JSON.stringify(arr));
}

function getDocteurs() {
  return DOCTEURS;
}

function getCategories() {
  const meds = getMedicaments();
  return ['Tous', ...new Set(meds.map(m => m.categorie).filter(Boolean))];
}
