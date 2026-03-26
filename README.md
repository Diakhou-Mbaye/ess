# 💊 SEN PHARMACIE

Site web de pharmacie en ligne : catalogue, commandes, horaires des docteurs, contact et espace admin.

## 🚀 Lancer le site

Ouvrir `index.html` dans un navigateur (double-clic ou via un serveur local).  
Pour éviter les restrictions CORS si vous ajoutez du JavaScript avancé plus tard, vous pouvez utiliser un serveur local :

- **VS Code** : extension "Live Server", puis "Go Live"
- **Node.js** : `npx serve .` à la racine du projet
- **PHP** : `php -S localhost:8000` à la racine

## 📄 Pages

| Page | Fichier | Description |
|------|---------|-------------|
| Accueil | `index.html` | Présentation, recherche rapide, médicaments en vedette |
| Catalogue | `catalogue.html` | Liste des médicaments, recherche, filtre par catégorie, ajout au panier |
| Panier & Commande | `commande.html` | Panier, modification des quantités, formulaire de commande |
| Docteurs | `docteurs.html` | Horaires des médecins (jour, heure, spécialité) |
| Contact | `contact.html` | Formulaire de message, téléphone, WhatsApp, adresse |
| Connexion | `login.html` | Connexion utilisateur (simulée) |
| Inscription | `signup.html` | Création de compte (simulée) |
| Admin | `admin.html` | Gestion des médicaments (CRUD), liste des commandes, statistiques |

## 🧩 Fonctionnalités

- **Catalogue** : prix, stock, recherche, filtre par catégorie, ajout au panier
- **Panier** : quantités, total, envoi de commande (données en localStorage)
- **Contact** : formulaire, boutons Appel / WhatsApp
- **Docteurs** : planning des consultations
- **Compte client** : inscription / connexion (données en localStorage)
- **Admin** : ajouter / modifier / supprimer des médicaments, voir les commandes, stats (stock faible, rupture)

## 📁 Structure

```
sen pharmacie/
├── index.html
├── catalogue.html
├── commande.html
├── docteurs.html
├── contact.html
├── login.html
├── signup.html
├── admin.html
├── css/
│   └── style.css
├── js/
│   ├── data.js      # Données (médicaments, docteurs, catégories) + localStorage
│   └── app.js       # Panier, auth, commandes, recherche
├── README.md
└── database.sql     # Schéma SQL pour future base MySQL
```

## 🗄️ Base de données (plus tard)

Les données sont pour l’instant en **localStorage** et dans `js/data.js`.  
Quand tu passeras à **MySQL** (ou Firebase), utilise le fichier `database.sql` pour créer les tables.  
Tu pourras ensuite remplacer les appels dans `data.js` et `app.js` par des requêtes vers ton backend (PHP, Node.js, etc.).

## 🛠 Technologies

- **Front-end** : HTML5, CSS3, JavaScript
- **Données actuelles** : localStorage + données en dur dans `data.js`
- **Backend / BDD** : à ajouter (PHP + MySQL ou Firebase recommandé)

## 📞 Contact du site (à personnaliser)

Dans `contact.html`, modifie l’adresse, le numéro de téléphone et le lien WhatsApp selon ta pharmacie.

---

Projet idéal pour portfolio, BTS ou stage.
