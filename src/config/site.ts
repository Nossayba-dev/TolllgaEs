/**
 * ──────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single place to edit brand details, copy and images.
 *
 *  Everything below is DEMONSTRATION content. Nothing here is a factual claim
 *  about the client. Replace the values once the client supplies:
 *   - brand name, tagline, contact details
 *   - final copy for every section
 *   - real photography (swap `unsplash(...)` for `local('/images/xxx.jpg', 'alt')`)
 * ──────────────────────────────────────────────────────────────────────────
 */
import logoDark from '../assets/logo.png'
import logoLight from '../assets/logo-light.png'

/* ─────────────────────────── Image helpers ─────────────────────────── */

export interface Photo {
  src: string
  srcSet?: string
  alt: string
  /** CSS object-position, to control the crop */
  position?: string
}

const UNSPLASH = 'https://images.unsplash.com'

/** Placeholder photo hosted by Unsplash (responsive srcset built automatically). */
const unsplash = (id: string, alt: string, position = 'center'): Photo => {
  const url = (w: number) => `${UNSPLASH}/photo-${id}?auto=format&fit=crop&w=${w}&q=75`
  return {
    src: url(1200),
    srcSet: [640, 1080, 1600, 2200].map((w) => `${url(w)} ${w}w`).join(', '),
    alt,
    position,
  }
}

/** Use for client-supplied photos placed in /public/images. */
export const local = (path: string, alt: string, position = 'center'): Photo => ({
  src: path,
  alt,
  position,
})

/* ───────────────────────────── Brand ───────────────────────────────── */

export const brand = {
  /** Placeholder brand name — change it here and it updates everywhere. */
  name: 'TOLLLGA',
  /** Logo for light backgrounds (original colours). */
  logo: logoDark,
  /** Cream logo for dark / photographic backgrounds. */
  logoLight,
  tagline: 'Des solutions pensées pour votre performance.',
  intro:
    'Nous accompagnons les professionnels avec des solutions fiables, conçues pour répondre aux exigences de chaque projet.',
  demoNotice: 'Maquette de démonstration — contenu et images illustratifs.',
}

/* ─────────────────────────── Navigation ────────────────────────────── */

export const nav = {
  items: [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Nos solutions', href: '#solutions' },
    { label: 'Secteurs', href: '#secteurs' },
    { label: 'À propos', href: '#a-propos' },
    { label: 'Actualités', href: '#actualites' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: { label: 'Parlons de votre projet', href: '#contact' },
}

/* ───────────────────────────── Sections ────────────────────────────── */

export const hero = {
  eyebrow: 'Maquette de démonstration',
  titleLead: 'Des solutions pensées pour votre',
  titleAccent: 'performance.',
  text: brand.intro,
  primary: { label: 'Découvrir nos solutions', href: '#solutions' },
  secondary: { label: 'Parlons de votre projet', href: '#contact' },
  image: unsplash(
    '1500382017468-9049fed747ef',
    'Champ de blé au coucher du soleil (image d’illustration)',
    '50% 62%',
  ),
  pillars: ['Étude de vos besoins', 'Accompagnement', 'Solutions adaptées'],
}

export const intro = {
  eyebrow: 'À propos',
  title: 'Une approche ancrée dans le terrain, tournée vers vos résultats.',
  lead: brand.intro,
  text: 'De l’écoute initiale au suivi dans la durée, chaque étape est pensée pour simplifier votre quotidien et sécuriser vos décisions.',
  values: ['Fiabilité', 'Écoute', 'Exigence'],
  link: { label: 'En savoir plus', href: '#contact' },
  note: 'Texte d’illustration — à remplacer par la présentation de l’entreprise.',
  imageMain: unsplash(
    '1499529112087-3cb3b73cec95',
    'Épis de blé en gros plan sous un ciel bleu (image d’illustration)',
    '40% 50%',
  ),
  imageInset: unsplash(
    '1574323347407-f5e1ad6d020b',
    'Grains de blé en gros plan (image d’illustration)',
  ),
  imageLabel: 'Image d’illustration',
}

export const solutions = {
  id: 'solutions',
  eyebrow: 'Nos solutions',
  title: 'Des réponses concrètes à chaque étape de votre projet.',
  text: 'Quatre domaines d’intervention à titre d’exemple. Chaque carte pourra être remplacée par l’offre réelle de l’entreprise.',
  link: { label: 'Voir toutes les solutions', href: '#contact' },
  items: [
    {
      title: 'Culture & production',
      text: 'Un ensemble de solutions modulables pour accompagner chaque étape de votre production, du terrain à la récolte.',
      image: unsplash(
        '1625246333195-78d9c38ad449',
        'Jeunes plants de maïs en rangs (image d’illustration)',
      ),
    },
    {
      title: 'Transformation',
      text: 'Des procédés fiables et adaptables, conçus pour s’intégrer à vos lignes et à vos habitudes de travail.',
      image: unsplash(
        '1513828583688-c52646db42da',
        'Installation industrielle en inox avec tuyauteries (image d’illustration)',
        '30% 50%',
      ),
    },
    {
      title: 'Stockage & logistique',
      text: 'Des solutions de conservation et de circulation des produits pensées pour la fluidité de votre chaîne.',
      image: unsplash(
        '1586528116311-ad8dd3c8310d',
        'Grand entrepôt avec rayonnages et palettes (image d’illustration)',
        '60% 50%',
      ),
    },
    {
      title: 'Conseil & ingénierie',
      text: 'Une équipe à l’écoute pour étudier votre besoin, concevoir la bonne réponse et suivre sa mise en œuvre.',
      image: unsplash(
        '1581091226825-a6a2a5aee158',
        'Ingénieure travaillant sur un équipement industriel (image d’illustration)',
        '62% 40%',
      ),
    },
  ],
}

export const sectors = {
  id: 'secteurs',
  eyebrow: 'Secteurs',
  title: 'Des applications pour chaque univers professionnel.',
  text: 'Exemples de secteurs d’activité, à ajuster selon le positionnement réel de l’entreprise.',
  items: [
    {
      title: 'Agriculture',
      text: 'Accompagner les exploitations avec des solutions adaptées aux réalités du terrain et des saisons.',
      image: unsplash(
        '1523741543316-beb7fc7023d8',
        'Rangs de cultures sur des collines verdoyantes (image d’illustration)',
        '50% 60%',
      ),
    },
    {
      title: 'Agroalimentaire',
      text: 'Répondre aux exigences de transformation, de régularité et de qualité des produits.',
      image: unsplash(
        '1509440159596-0249088772ff',
        'Pains de campagne et épis de blé sur une table sombre (image d’illustration)',
        '35% 50%',
      ),
    },
    {
      title: 'Distribution & logistique',
      text: 'Fluidifier le stockage, le transport et la livraison sur l’ensemble de la chaîne.',
      image: unsplash(
        '1565793298595-6a879b1d9492',
        'Vue aérienne d’un parking de camions de transport (image d’illustration)',
        '50% 50%',
      ),
    },
    {
      title: 'Export & international',
      text: 'Faciliter les échanges avec des solutions pensées pour les flux à longue distance.',
      image: unsplash(
        '1578575437130-527eed3abbec',
        'Porte-conteneurs et grues dans un port (image d’illustration)',
        '45% 50%',
      ),
    },
  ],
}

export const advantages = {
  id: 'expertise',
  eyebrow: 'Notre expertise',
  title: 'Une méthode simple, pensée pour vous accompagner.',
  text: 'Trois engagements de principe, rédigés à titre d’exemple et sans chiffres ni promesses chiffrées.',
  items: [
    {
      title: 'Étude de vos besoins',
      text: 'Nous prenons le temps d’analyser votre contexte, vos contraintes et vos objectifs avant de proposer quoi que ce soit.',
      icon: 'study',
    },
    {
      title: 'Accompagnement',
      text: 'Un interlocuteur dédié vous suit de la première discussion à la mise en service, puis dans la durée.',
      icon: 'support',
    },
    {
      title: 'Solutions adaptées',
      text: 'Chaque projet est différent : nos propositions sont ajustées à vos besoins, et non l’inverse.',
      icon: 'tailored',
    },
  ] as { title: string; text: string; icon: 'study' | 'support' | 'tailored' }[],
}

export const showcase = {
  id: 'projet',
  label: 'Projet à la une · Exemple',
  title: 'Votre réalisation de référence, mise en scène ici.',
  text: 'Cet espace accueillera un projet, un produit ou une étude de cas fournis par l’entreprise : le contexte, la solution déployée et les enseignements.',
  link: { label: 'Voir l’étude de cas', href: '#contact' },
  facets: [
    { label: 'Contexte', text: 'À renseigner avec le contenu client' },
    { label: 'Solution', text: 'À renseigner avec le contenu client' },
    { label: 'Résultat', text: 'À renseigner avec le contenu client' },
  ],
  image: unsplash(
    '1590496793929-36417d3117de',
    'Vue aérienne d’un grand terminal de conteneurs de nuit (image d’illustration)',
    '50% 50%',
  ),
}

export const news = {
  id: 'actualites',
  eyebrow: 'Actualités',
  title: 'Regards, nouveautés et temps forts.',
  text: 'Articles et dates fictifs, présentés pour illustrer la mise en page éditoriale.',
  demoLabel: 'Date de démonstration',
  link: { label: 'Toutes les actualités', href: '#contact' },
  items: [
    {
      tag: 'Actualité',
      title: 'Titre d’article d’exemple : présenter une nouveauté ou un temps fort de l’entreprise',
      excerpt:
        'Un court extrait viendra résumer l’article et donner envie de poursuivre la lecture. Ce texte est purement illustratif.',
      date: '2026-11-12',
      dateLabel: '12 novembre 2026',
      image: unsplash(
        '1500937386664-56d1dfef3854',
        'Deux personnes se serrant la main dans un champ de blé (image d’illustration)',
        '50% 55%',
      ),
    },
    {
      tag: 'Expertise',
      title: 'Exemple d’article : partager un conseil ou un retour d’expérience',
      excerpt: 'Un second extrait de démonstration pour illustrer la rubrique.',
      date: '2026-10-28',
      dateLabel: '28 octobre 2026',
      image: unsplash(
        '1530836369250-ef72a3f5cda8',
        'Mains plantant de jeunes pousses dans un plateau (image d’illustration)',
      ),
    },
    {
      tag: 'Secteur',
      title: 'Exemple d’article : décrypter une tendance de votre secteur',
      excerpt: 'Un troisième extrait de démonstration pour illustrer la rubrique.',
      date: '2026-10-09',
      dateLabel: '9 octobre 2026',
      image: unsplash(
        '1472141521881-95d0e87e2e39',
        'Sacs de grains et de céréales sur un étal (image d’illustration)',
        '50% 45%',
      ),
    },
  ],
}

export const contact = {
  id: 'contact',
  eyebrow: 'Contact',
  title: 'Parlons de votre projet.',
  text: 'Décrivez-nous votre besoin : nous reviendrons vers vous pour en discuter. Le formulaire ci-contre est une démonstration et n’envoie aucun message.',
  details: [
    { label: 'E-mail', value: '[Adresse e-mail à renseigner]' },
    { label: 'Téléphone', value: '[Numéro à renseigner]' },
    { label: 'Adresse', value: '[Adresse de l’entreprise à renseigner]' },
  ],
  form: {
    name: 'Nom et prénom',
    email: 'Adresse e-mail',
    topic: 'Votre besoin',
    topicOptions: ['Culture & production', 'Transformation', 'Stockage & logistique', 'Conseil & ingénierie', 'Autre'],
    message: 'Votre message',
    submit: 'Envoyer la demande',
    demoMessage:
      'Mode démonstration : le formulaire fonctionne, mais aucun message n’a été envoyé.',
  },
}

export const footer = {
  blurb:
    'Espace de présentation de l’entreprise. Cette description est un texte de démonstration, à remplacer par la présentation officielle.',
  navTitle: 'Navigation',
  solutionsTitle: 'Nos solutions',
  contactTitle: 'Contact',
  legal: ['Mentions légales', 'Politique de confidentialité'],
  legalNote: 'Pages à venir',
}
