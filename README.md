# Site officiel CCLV — Communauté Chrétienne Lumière Pour Vivre

Site construit avec **Next.js 15**, **TypeScript**, **Tailwind CSS** et **Decap CMS**.

---

## 1. Installation en local

```bash
npm install
npm run dev
```

Le site est accessible sur `http://localhost:3000`.

> ⚠️ La police Google Fonts (Playfair Display / Inter) nécessite un accès internet au
> moment du build. C'est automatique sur Netlify/Vercel.

## 2. Déploiement

### Option A — Netlify (recommandé, pour utiliser le CMS)

1. Poussez ce projet sur un dépôt GitHub.
2. Sur [netlify.com](https://netlify.com) : **Add new site → Import an existing project**.
3. Netlify détecte automatiquement Next.js (fichier `netlify.toml` déjà configuré).
4. Activez **Netlify Identity** (Site settings → Identity → Enable) pour l'authentification admin.
5. Activez **Git Gateway** (Identity → Services → Git Gateway) pour connecter le CMS au dépôt.
6. Invitez-vous en tant qu'utilisateur Identity — c'est votre compte administrateur.
7. Activez **Forms** (Site settings → Forms) pour recevoir les demandes de prière et messages de contact.

### Option B — Vercel

Déploiement direct possible, mais le CMS Decap nécessite une configuration
d'authentification supplémentaire (OAuth GitHub) car Vercel n'inclut pas Git Gateway.
Netlify est donc recommandé pour la simplicité d'administration.

## 3. Remplacer les contenus provisoires

Tous les emplacements à compléter sont marqués **[À REMPLACER]** dans le code et le contenu.
Deux façons de les remplacer :

- **Textes et médias des collections** (actualités, prédications, événements, galerie,
  témoignages, ministères, équipe...) → via `/admin` (voir section 4).
- **Informations générales** (adresse, téléphone, réseaux sociaux, couleurs, logo) →
  fichier `src/lib/site-config.ts`.
- **Images statiques** (photos du hero, photos "10 ans", pasteur...) → déposez les fichiers
  dans `public/images/` en respectant les noms de fichiers indiqués en commentaire dans le
  code (ex. `hero-1.jpg`, `pasteur.jpg`).

## 4. Utiliser l'espace d'administration (/admin)

1. Rendez-vous sur `https://votre-site.netlify.app/admin`.
2. Connectez-vous avec le compte Identity créé à l'étape 6 du déploiement.
3. Vous verrez les collections : Actualités, Prédications, Enseignements, Événements,
   Galerie, Témoignages, Documents, Méditations, Versets de la semaine, Annonces,
   Ministères, Équipe pastorale, Paramètres du site.
4. Cliquez sur **New [collection]**, remplissez les champs, ajoutez vos images, puis
   **Publish**. Le site se reconstruit automatiquement en 1 à 2 minutes.

Aucune connaissance en code n'est nécessaire pour publier du contenu.

## 5. Structure du projet

```
src/app/                 → Pages du site (App Router Next.js)
src/components/          → Composants réutilisables (Header, Footer, sections)
src/lib/site-config.ts   → Données générales (horaires, navigation, contact...)
src/lib/content.ts        → Lecture des collections Markdown (CMS)
content/                  → Contenu publié via le CMS (Markdown)
public/admin/              → Interface Decap CMS (config.yml)
public/images/              → Toutes les images du site
```

## 6. Prochaines étapes suggérées

- Compléter le contenu réel (photos, biographies, albums) pour l'équipe pastorale et la galerie.
- Fournir logo haute résolution (déjà intégré : logo officiel CCLV), photos, vidéos et textes définitifs.
- Système de connexion membre, espace membre, cours vidéo — prévus dans l'architecture,
  à construire en phase 2 une fois le contenu de base validé.
- Configurer un vrai domaine et mettre à jour `siteConfig.url`.

### Pages complètes à ce jour (24 pages)

Accueil · Notre Église · Mot du Pasteur · Confession de foi · Équipe pastorale (liste + fiche
individuelle) · Ministères (liste + 8 fiches) · Horaires · Médiathèque (recherche/filtres +
lecteur) · Galerie (albums + visionneuse plein écran) · Événements · Accueil des visiteurs ·
Offrandes et Dîmes · Demande de prière · Actualités · Contact · 404
