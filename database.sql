-- SEN PHARMACIE - Schéma SQL (MySQL)
-- À utiliser quand tu connecteras le site à une base de données.

CREATE DATABASE IF NOT EXISTS sen_pharmacie CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sen_pharmacie;

-- Table des médicaments
CREATE TABLE medicaments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  description TEXT,
  prix INT NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  categorie VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des utilisateurs (clients)
CREATE TABLE utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  mot_de_passe VARCHAR(255) NOT NULL,
  telephone VARCHAR(50),
  adresse TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des commandes
CREATE TABLE commandes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  utilisateur_id INT NULL,
  total INT NOT NULL DEFAULT 0,
  statut ENUM('En attente', 'En préparation', 'Livré', 'Annulé') DEFAULT 'En attente',
  nom_client VARCHAR(255),
  email_client VARCHAR(255),
  telephone_client VARCHAR(50),
  adresse_livraison TEXT,
  remarque TEXT,
  date_commande TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE SET NULL
);

-- Détail des lignes de commande (médicaments commandés)
CREATE TABLE commande_lignes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  commande_id INT NOT NULL,
  medicament_id INT NOT NULL,
  quantite INT NOT NULL DEFAULT 1,
  prix_unitaire INT NOT NULL,
  FOREIGN KEY (commande_id) REFERENCES commandes(id) ON DELETE CASCADE,
  FOREIGN KEY (medicament_id) REFERENCES medicaments(id) ON DELETE RESTRICT
);

-- Table des docteurs / horaires
CREATE TABLE docteurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255) NOT NULL,
  specialite VARCHAR(255),
  jour VARCHAR(50),
  heure VARCHAR(100)
);

-- Table des messages de contact (optionnel)
CREATE TABLE contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(255),
  email VARCHAR(255),
  sujet VARCHAR(255),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Exemples d'insertion (optionnel)
INSERT INTO medicaments (nom, description, prix, stock, categorie) VALUES
('Paracétamol 500mg', 'Antidouleur, antifièvre', 1500, 20, 'Antalgiques'),
('Amoxicilline 500mg', 'Antibiotique', 3500, 10, 'Antibiotiques'),
('Doliprane 1000mg', 'Douleur et fièvre', 2000, 35, 'Antalgiques');

INSERT INTO docteurs (nom, specialite, jour, heure) VALUES
('Dr Ndiaye', 'Généraliste', 'Lundi', '9h - 13h'),
('Dr Sow', 'Pédiatre', 'Mardi', '10h - 16h'),
('Dr Diallo', 'Dermatologue', 'Mercredi', '14h - 18h');
