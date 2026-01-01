# LobApp Frontend

Interface utilisateur moderne pour le projet **LobApp**, construite avec Next.js. Cette application permet d'explorer les données législatives et parlementaires françaises, avec une interface publique pour les citoyens et un espace de gestion pour les professionnels du lobbying.

## Stack Technique

- **Framework** : Next.js 16.1 (App Router)
- **Langage** : TypeScript
- **UI Library** : React 19
- **Styling** : Tailwind CSS 4
- **Gestionnaire de paquets** : npm
- **API Backend** : LobApp Backend (FastAPI) sur `http://127.0.0.1:8001`

## Architecture du Projet

```
lobapp-front/
├── app/                      # Pages et layouts (Next.js App Router)
│   ├── (public)/             # Section publique
│   │   ├── page.tsx          # Dashboard / Page d'accueil
│   │   ├── acteurs/          # Annuaire des acteurs politiques
│   │   ├── dossiers/         # Détails des dossiers législatifs
│   │   └── search/           # Recherche avancée
│   ├── manager/              # Interface de gestion HATVP
│   │   ├── page.tsx          # Dashboard manager
│   │   ├── clients/          # Gestion des dossiers clients
│   │   ├── reports/          # Générateur de livrables
│   │   └── texts/            # Suivi des textes législatifs
│   ├── recherche/            # Recherche avancée (page dédiée)
│   ├── layout.tsx            # Layout racine
│   └── globals.css           # Styles globaux
├── components/               # Composants React réutilisables
│   ├── Navbar.tsx            # Barre de navigation publique
│   ├── TopNavbar.tsx         # Barre de navigation manager
│   ├── Sidebar.tsx           # Menu latéral manager
│   ├── SearchBar.tsx         # Barre de recherche
│   ├── acteurs/              # Composants liés aux acteurs
│   ├── advanced-search/      # Composants de recherche avancée
│   ├── dashboard/            # Composants du dashboard
│   ├── elu/                  # Composants profil élu
│   └── manager/              # Composants interface manager
├── lib/                      # Utilitaires et configuration
├── public/                   # Assets statiques
└── package.json              # Dépendances et scripts
```

## Fonctionnalités Principales

### Section Publique (`(public)`)

#### Dashboard
Page d'accueil avec statistiques clés et tendances législatives.

#### Annuaire des Acteurs (`/acteurs`)
- Liste paginée de tous les députés et sénateurs
- Recherche par nom
- Cartes interactives avec photos et informations clés
- Navigation vers les profils détaillés

#### Profil d'Élu (`/acteurs/[id]`)
- En-tête avec photo, nom, fonction, circonscription
- Statistiques d'activité (amendements, questions, présence)
- Biographie et réseau politique
- Timeline d'activité parlementaire

#### Détails Dossier Législatif (`/dossiers/[id]`)
- Informations détaillées sur le dossier
- Historique des étapes législatives
- Amendements associés
- Documents officiels

#### Recherche Avancée (`/search` et `/recherche`)
- Filtres multi-critères (date, type, acteur, statut)
- Résultats avec pagination
- Prévisualisation des résultats
- Export des résultats

### Section Manager (`/manager`)

Interface professionnelle pour les représentants d'intérêts et lobbyists.

#### Dashboard Manager
- Vue d'ensemble des dossiers clients
- Alertes législatives
- Statistiques de suivi

#### Gestion des Dossiers Clients (`/manager/clients`)
- Tableau de bord des dossiers actifs
- Suivi des échéances
- Historique des actions
- Flux législatif en temps réel

#### Générateur de Livrables (`/manager/reports`)
- Création de rapports de veille
- Templates personnalisables
- Export PDF/Word
- Traçabilité des livrables

#### Suivi des Textes (`/manager/texts`)
- Monitoring des textes en cours
- Alertes sur amendements critiques
- Analyse d'impact

## Composants Réutilisables

### Navigation
- **Navbar** : Navigation publique avec liens vers sections principales
- **TopNavbar** : Barre de navigation manager avec profil utilisateur
- **Sidebar** : Menu latéral avec icônes et navigation hiérarchique

### Cartes et Affichage
- **ActorCard** : Carte de présentation d'un acteur politique
- **StatsCard** : Affichage de statistiques avec icônes
- **ResultCard** : Carte de résultat de recherche
- **ActivityTimeline** : Timeline chronologique d'activité

### Recherche
- **SearchBar** : Barre de recherche avec autocomplétion
- **FilterPanel** : Panneau de filtres avancés

## Configuration de l'API

L'application consomme l'API backend LobApp. Par défaut, elle se connecte à :

```
http://127.0.0.1:8001
```

Pour modifier l'URL de l'API, créez un fichier `.env.local` :

```bash
NEXT_PUBLIC_API_URL=http://votre-api.com
```

## Installation et Démarrage

### Prérequis
- Node.js 18 ou supérieur
- npm ou yarn

### Installation

```bash
# Cloner le dépôt
git clone <url-du-depot>
cd lobapp-front

# Installer les dépendances
npm install
```

### Démarrage en développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000).

### Build de production

```bash
# Créer le build optimisé
npm run build

# Lancer le serveur de production
npm start
```

## Tailwind CSS Configuration

Le projet utilise Tailwind CSS 4 avec une configuration personnalisée :

**Palette de couleurs** :
- **Bleu institutionnel** : `#0A2463`, `#3E5C76`
- **Accents** : `#D4AF37` (or), `#FF6B6B` (rouge)
- **Neutres** : Niveaux de gris pour l'UI

**Typographie** :
- Police principale : Inter (Google Fonts)
- Police secondaire : Outfit

## Développement

### Structure des Routes

Next.js App Router utilise le système de fichiers pour définir les routes :
- `app/(public)/page.tsx` → `/`
- `app/(public)/acteurs/page.tsx` → `/acteurs`
- `app/manager/page.tsx` → `/manager`

Les parenthèses `(public)` créent un groupe de routes sans affecter l'URL.

### Layouts

Chaque section a son propre layout :
- `app/layout.tsx` : Layout racine (global)
- `app/(public)/layout.tsx` : Layout avec Navbar publique
- `app/manager/layout.tsx` : Layout avec TopNavbar et Sidebar

## Intégration Backend

Exemple d'appel API pour récupérer les acteurs :

```typescript
const response = await fetch('http://127.0.0.1:8001/acteurs?page=1&per_page=20');
const data = await response.json();
```

## Déploiement

L'application peut être déployée sur :
- **Vercel** (recommandé pour Next.js)
- **Netlify**
- **AWS Amplify**
- Tout serveur Node.js

## Liens Utiles

- **Documentation LobApp** : [lobapp-documentation](https://github.com/phlefort/lobapp-documentation)
- **Backend API** : [lobapp-back](https://github.com/phlefort/lobapp-back)
- **Next.js Documentation** : [nextjs.org/docs](https://nextjs.org/docs)
