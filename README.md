# Académie de Vel-Naur

Plateforme de mini-jeux de physique-chimie (Première et Terminale), dans l'univers du roman *Les Architectes du Réel*. Le récit est activé par défaut ; le bouton « Récit » en bas à droite le coupe (préférence gardée dans le navigateur).

Jeux disponibles : Terminale (mécanique, titrage acide-base) et Première (énergie mécanique, tableau d'avancement, titrage colorimétrique).

## Historique : Labo de sciences

Plateforme de mini-jeux pour comprendre la physique-chimie du lycée (spécialité, Première et Terminale).

## Contenu

- `index.html` : accueil, catalogue par niveau et par thème du programme, étoiles gagnées.
- `terminale/mecanique/` : projectiles (volley), particule dans un condensateur, bilan des forces, chrono.
- `terminale/titrage/` : titrage acide-base (burette, pH-mètre, indicateurs, équivalence, pKa).
- `entrainement/` : entraînement du jour, 5 questions mélangées avec révision espacée (boîtes de Leitner).
- `test/` : tests avant, après et une semaine après chaque jeu, avec un bilan à copier pour l'enseignant.
- `assets/questions.js` : banque de questions (explication pour chaque mauvaise réponse) ; `assets/labo.js` : outils communs (missions corrigées étape par étape, QCM, stockage).

Chaque jeu tient dans un seul fichier HTML, sans dépendance à installer. La progression est enregistrée dans le navigateur de l'élève (aucun compte, aucune donnée personnelle).

## Mise en ligne

Publié avec Netlify, relié à ce dépôt : chaque envoi sur la branche `main` met le site à jour.
