const GH = 'https://github.com/Equinoxya'

// Les champs { fr, en } sont traduits ; les autres valent pour les deux langues.
export const projetsRecents = [
  {
    nom: 'Equipouet Devlogs',
    contexte: { fr: 'Application web, en production', en: 'Web app, live' },
    description: {
      fr: "Site de devlogs bilingue avec espace admin protégé (rôles vérifiés côté serveur), publication programmée, newsletter en double opt-in, partage automatique sur Bluesky et commentaires modérés.",
      en: 'A bilingual devlog site with a protected admin area (roles checked on the server), scheduled publishing, a double opt-in newsletter, automatic Bluesky sharing and moderated comments.',
    },
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Resend'],
    site: 'https://equipouet-devlogs.vercel.app',
  },
  {
    nom: { fr: 'Mod romance Baldur’s Gate 3', en: 'Baldur’s Gate 3 romance mod' },
    contexte: { fr: 'Modding narratif, projet de fan', en: 'Narrative modding, fan project' },
    description: {
      fr: "Romance complète avec Enver Gortash : scènes, quêtes, réactions des compagnons et une fin alternative insérée dans une scène du jeu d'origine sans casser la suite, avec le Toolkit officiel de Larian.",
      en: "A full romance with Enver Gortash: scenes, quests, companion reactions and an alternative ending inserted into an original game scene without breaking the story, built with Larian's official Toolkit.",
    },
    tags: [{ fr: 'Toolkit Larian', en: 'Larian Toolkit' }, 'Scripting', 'Blender', { fr: 'Narration', en: 'Narrative design' }],
    devlog: 'https://equipouet-devlogs.vercel.app/devlog',
  },
  {
    nom: 'Agent IA Vidéo',
    contexte: { fr: 'IA agentique, 100 % local', en: 'Agentic AI, fully local' },
    description: {
      fr: "Agent qui fabrique mes vidéos dev pour TikTok : un LLM local écrit et relit le script en scènes, puis l'agent enchaîne voix clonée, timing mot par mot, personnage 2D animé, sous-titres et montage final.",
      en: 'An agent that produces my dev videos for TikTok: a local LLM writes and reviews the script scene by scene, then the agent chains a cloned voice, word-level timing, an animated 2D character, subtitles and the final edit.',
    },
    tags: ['Python', 'Ollama', 'faster-whisper', 'FFmpeg'],
    repo: `${GH}/agent-video`,
  },
  {
    nom: 'HelpMeDraft',
    contexte: { fr: 'Projet fil rouge, 2026', en: 'Main school project, 2026' },
    description: {
      fr: 'Application de rédaction assistée par IA pour les documents professionnels : éditeur Markdown, reformulation, correction et complétion du texte, gestion des comptes et des rôles.',
      en: 'AI-assisted writing app for professional documents: Markdown editor, rewording, proofreading and text completion, with accounts and roles.',
    },
    tags: ['Vue.js', 'REST API', { fr: 'IA générative', en: 'Generative AI' }, { fr: 'RGPD', en: 'GDPR' }],
    repo: `${GH}/HelpMeDraft---projet-fil-rouge`,
  },
  {
    nom: 'Hyrule Quest Board',
    contexte: { fr: 'Django, IA locale', en: 'Django, local AI' },
    description: {
      fr: "Tableau de quêtes avec statistiques calculées par l'ORM et un chatbot 100 % local (Ollama), cadré pour ne répondre que sur l'univers de Zelda.",
      en: 'A quest board with statistics computed by the ORM and a fully local chatbot (Ollama), constrained to answer only about the Zelda universe.',
    },
    tags: ['Python', 'Django', 'Ollama', 'LLM'],
    repo: `${GH}/Hyrule-Quest-Board`,
  },
  {
    nom: 'SentinelBot',
    contexte: { fr: 'Machine learning, Twitch', en: 'Machine learning, Twitch' },
    description: {
      fr: 'Bot de modération Twitch : un modèle de ML détecte toxicité et spam en temps réel, puis un LLM local génère la réponse envoyée au bannissement.',
      en: 'A Twitch moderation bot: an ML model detects toxicity and spam in real time, then a local LLM writes the message sent when a user is banned.',
    },
    tags: ['Python', 'Machine Learning', 'TwitchIO', 'Ollama'],
    repo: `${GH}/Sent_iNel_Bot_simulate`,
  },
  {
    nom: 'Les Inséparables',
    contexte: { fr: 'Stage, Shopify', en: 'Internship, Shopify' },
    description: {
      fr: "Optimisation de la boutique en ligne d'une bijoutière créatrice : sections Liquid responsives sur mesure, audit SEO de 247 pages et 952 images, automatisation Shopify Flow du sitemap et déblocage du catalogue sur Google Shopping.",
      en: "Improving a jewellery designer's online store: custom responsive Liquid sections, an SEO audit of 247 pages and 952 images, a Shopify Flow automation for the sitemap, and getting the catalogue back on Google Shopping.",
    },
    tags: ['Shopify', 'Liquid', { fr: 'SEO technique', en: 'Technical SEO' }, 'JSON-LD'],
    site: 'https://lesinseparables.net',
  },
  {
    nom: 'Préface Bijoux',
    contexte: { fr: 'Stage, en ligne', en: 'Internship, live' },
    description: {
      fr: "Site vitrine d'une bijouterie-atelier à Metz : intégration responsive, SEO local (JSON-LD, Open Graph), accessibilité et prise de rendez-vous en ligne.",
      en: 'Showcase website for a jewellery shop and workshop in Metz: responsive build, local SEO (JSON-LD, Open Graph), accessibility and online booking.',
    },
    tags: ['HTML', 'CSS', 'JavaScript', { fr: 'SEO local', en: 'Local SEO' }],
    site: 'https://www.prefacebijoux.com',
  },
  {
    nom: 'Brickmarket',
    contexte: { fr: 'E-commerce, Django', en: 'E-commerce, Django' },
    description: {
      fr: 'Boutique en ligne de briques de construction : catalogue, fiches produit, panier, design system CSS et déploiement Docker via GitHub Actions.',
      en: 'Online shop for building bricks: catalogue, product pages, cart, a CSS design system and Docker deployment through GitHub Actions.',
    },
    tags: ['Django', 'Python', 'CSS', 'Docker'],
    repo: `${GH}/Brickmarket`,
  },
  {
    nom: { fr: 'Pierre, feuille, ciseaux', en: 'Rock, paper, scissors' },
    contexte: { fr: 'Vision par ordinateur', en: 'Computer vision' },
    description: {
      fr: "Classification d'images par transfer learning (MobileNetV2, environ 94 % de précision), jeu en direct à la webcam avec OpenCV et interface Streamlit avec Grad-CAM.",
      en: 'Image classification with transfer learning (MobileNetV2, about 94% accuracy), a live webcam game with OpenCV and a Streamlit interface with Grad-CAM.',
    },
    tags: ['TensorFlow', 'Keras', 'OpenCV', 'Streamlit'],
    repo: `${GH}/PierreFeuilleCiseaux`,
  },
]

export const projetsAnterieurs = [
  {
    nom: 'Game Recommender',
    description: {
      fr: 'Recommandation de catégories de jeux vidéo par un modèle de ML.',
      en: 'Recommends video game genres with an ML model.',
    },
    tags: ['Python', 'ML', 'JavaScript'],
    image: '/images/GameRecommander.webp',
    site: 'https://gamesrecommender.netlify.app/',
    repo: `${GH}/GameRecommender`,
  },
  {
    nom: 'Equipouet',
    description: { fr: "Portfolio d'illustratrice.", en: 'My illustration portfolio.' },
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/images/Equipouet.webp',
    site: 'https://equipouet.netlify.app/',
  },
  {
    nom: 'Nina Carducci',
    description: {
      fr: "Optimisation SEO et performances d'un portfolio de photographe.",
      en: "SEO and performance work on a photographer's portfolio.",
    },
    tags: ['JavaScript', 'SEO', 'Lighthouse'],
    image: '/images/Nina.webp',
    site: 'https://equinoxya.github.io/OPP5-Nina/',
    repo: `${GH}/OPP5-Nina`,
  },
  {
    nom: 'Booki',
    description: {
      fr: "Intégration responsive d'une plateforme de réservation touristique.",
      en: 'Responsive build of a travel booking platform.',
    },
    tags: ['HTML', 'CSS'],
    image: '/images/Booki.webp',
    site: 'https://equinoxya.github.io/Booki/',
    repo: `${GH}/Booki`,
  },
  {
    nom: { fr: 'Gestionnaire de bornes d’arcade', en: 'Arcade machine manager' },
    description: {
      fr: 'Application Python avec ORM et opérations CRUD.',
      en: 'Python application with an ORM and CRUD operations.',
    },
    tags: ['Python', 'ORM', 'CRUD'],
    image: '/images/Arcade.webp',
    repo: `${GH}/TP-Arcade`,
  },
]
