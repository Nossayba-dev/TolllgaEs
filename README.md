# TOLLLGA — Prototype de site web (démonstration)

Maquette de site vitrine pour présentation client : React + TypeScript + Vite, sans dépendance supplémentaire.
Tout le contenu et toutes les photos sont des **placeholders illustratifs** (aucun fait, chiffre, client ou
coordonnée réels).

## Lancer le prototype

```powershell
npm install      # une seule fois
npm run dev      # http://localhost:5173
```

Autres commandes :

```powershell
npm run build    # vérification TypeScript + build de production (dossier dist/)
npm run preview  # prévisualiser le build de production
npm run lint     # oxlint
```

## Où modifier le contenu

**Tout se trouve dans un seul fichier : [`src/config/site.ts`](src/config/site.ts).**

| Bloc            | Contenu                                                              |
| --------------- | -------------------------------------------------------------------- |
| `brand`         | Nom de la marque (`name`), logos, slogan, texte d'introduction       |
| `nav`           | Liens du menu et bouton d'appel à l'action                           |
| `hero`          | Titre, texte, boutons, image d'accueil                               |
| `intro`         | Section « À propos »                                                 |
| `solutions`     | Les 4 cartes solutions                                               |
| `sectors`       | Les 4 secteurs (panneaux interactifs)                                |
| `advantages`    | Les 3 points forts numérotés                                         |
| `showcase`      | Projet à la une                                                      |
| `news`          | Les 3 articles d'exemple (titres, dates, images)                     |
| `contact`       | Coordonnées (actuellement `[… à renseigner]`) et champs du formulaire |
| `footer`        | Texte de pied de page et liens légaux                                |

Changer `brand.name` met à jour l'en-tête, le pied de page et le texte alternatif du logo. Le titre de l'onglet
et la meta description se modifient dans [`index.html`](index.html).

## Ce qu'il faudra remplacer à l'arrivée des éléments du client

- **Logo** — remplacer [`src/assets/logo.png`](src/assets/logo.png) (version pour fonds clairs) et
  [`src/assets/logo-light.png`](src/assets/logo-light.png) (version crème/blanche pour fonds sombres : hero,
  menu mobile, pied de page). Le favicon est [`public/favicon.png`](public/favicon.png).
- **Photographies** — les photos actuelles viennent d'Unsplash (via `unsplash(...)` dans `site.ts`).
  Déposer les photos du client dans `public/images/` puis remplacer chaque appel par
  `local('/images/ma-photo.jpg', 'Description de l’image', '50% 50%')` (le 3ᵉ argument règle le cadrage).
  Une image qui ne charge pas est remplacée automatiquement par un fond vert avec le logo.
- **Textes** — tous les libellés, descriptions, articles et dates (les dates d'actualités sont fictives).
- **Coordonnées** — e-mail, téléphone et adresse (`contact.details`) ; ils apparaissent aussi dans le pied de page.
- **Formulaire de contact** — il est *uniquement front-end* : il affiche un message de démonstration et
  n'envoie rien. Le brancher à un service d'envoi (ou un backend) le moment venu.
- **Pages légales** — « Mentions légales » et « Politique de confidentialité » sont des mentions « à venir ».
- **Réseaux sociaux** — volontairement omis ; à ajouter dans `Footer.tsx` quand les liens réels existent.
- **Mention de démonstration** — retirer `brand.demoNotice`, `hero.eyebrow` et les notes « Texte
  d'illustration » / « Date de démonstration » à la mise en production.

## Design

- Palette verte (forêt, sauge, crème, accents blé) définie par des variables CSS dans
  [`src/styles/base.css`](src/styles/base.css).
- Typographies : Montserrat (titres) et Inter (texte), chargées depuis Google Fonts.
- Animations discrètes, désactivées automatiquement avec `prefers-reduced-motion`.
- Responsive (bureau, tablette, mobile), navigation clavier et focus visibles, lien d'évitement « Aller au contenu ».

## Structure

```
src/
  config/site.ts      ← contenu et marque (fichier à éditer)
  components/         ← Header, Hero, Intro, Solutions, Sectors, Advantages,
                        Showcase, News, Contact, Footer, BackToTop, SmartImage, Icon
  hooks/              ← useReveal (apparition au scroll), useActiveSection (lien actif)
  styles/             ← base, header, hero, sections, contact-footer
  assets/             ← logos
```
"# TolllgaEs" 
