# FrontApp - Gestion d'Événements

## À propos du projet

Nous avons développé cette application web pour gérer des événements (culturels, sportifs, professionnels, etc.). C'est notre projet academique réalisé avec Angular 21.

**Réalisé par :**
- Nourhen
- Kawthar Ghorbel

L'application permet de :
- Créer et gérer des événements
- S'inscrire aux événements disponibles
- Recevoir des notifications
- Gérer différents types d'utilisateurs (participants et organisateurs)

## Ce que nous avons implémenté

### Authentification
- Système de connexion avec JWT
- Deux types de comptes : Participant et Organisateur
- Protection des pages selon le rôle de l'utilisateur

### Gestion des événements
- Création, modification et suppression d'événements (pour les organisateurs)
- Recherche et filtrage des événements
- Système d'inscription avec limite de places
- Désinscription possible

### Notifications
- Système de notifications en temps réel (polling HTTP toutes les 30 secondes)
- Compteur de notifications non lues
- Marquage des notifications comme lues

### Interface utilisateur
- Design responsive avec Tailwind CSS
- Navigation simple et intuitive
- Formulaires avec validation

## Technologies utilisées

- **Angular 21** - Framework principal
- **TypeScript** - Langage de programmation
- **Tailwind CSS** - Styling et design
- **Angular Material** - Composants UI (notifications)
- **RxJS** - Programmation réactive pour les notifications
- **Vitest** - Tests unitaires

## Installation

### Prérequis
- Node.js (version 18 minimum)
- npm

### Étapes d'installation

1. Cloner le projet :
```bash
git clone https://github.com/VOTRE_USERNAME/FrontApp.git
cd FrontApp
```

2. Installer les dépendances :
```bash
npm install
```

3. Configurer l'URL du backend :
   
   Modifier le fichier `src/environments/environment.ts` :
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:8080' // URL de votre API
   };
   ```

4. Lancer l'application :
```bash
npm start
```

L'application sera disponible sur `http://localhost:4200`

## Structure du projet

```
src/app/
├── components/          # Tous les composants de l'application
│   ├── home/           # Page d'accueil avec liste des événements
│   ├── login/          # Page de connexion
│   ├── register-*/     # Pages d'inscription
│   ├── event-*/        # Composants de gestion des événements
│   ├── participant-*/  # Gestion des participants (CRUD)
│   └── notification-*/ # Système de notifications
├── services/           # Services pour communiquer avec l'API
├── guards/             # Protection des routes (auth + rôles)
├── models/             # Interfaces TypeScript
└── interceptors/       # Ajout automatique du token JWT
```

## Fonctionnalités principales

### Pour tous les visiteurs
- Voir la liste des événements
- Rechercher des événements
- Voir les détails d'un événement
- S'inscrire comme participant ou organisateur

### Pour les participants
- S'inscrire à un événement
- Voir ses inscriptions
- Se désinscrire d'un événement
- Recevoir des notifications

### Pour les organisateurs
- Tout ce que peut faire un participant +
- Créer un événement
- Modifier/supprimer ses propres événements
- Voir la liste des participants à ses événements
- Retirer un participant d'un événement
