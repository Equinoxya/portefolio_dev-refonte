import { computed } from 'vue'
import { useRoute } from 'vue-router'

/* Traduction maison : deux langues, pas besoin d'une bibliothèque.
   La langue vient de l'URL (/en/...) : chaque version a son adresse, donc
   elle est indexable et partageable telle quelle.
   Chaque texte garde ses deux versions côte à côte : { fr, en }. */

export const pages = {
  fr: { home: '/', legal: '/mentions-legales' },
  en: { home: '/en', legal: '/en/legal-notice' },
}

export const meta = {
  title: { fr: 'Ophélie Bellissens, développeuse web et IA', en: 'Ophélie Bellissens, web and AI developer' },
  legalTitle: { fr: 'Mentions légales, Ophélie Bellissens', en: 'Legal notice, Ophélie Bellissens' },
  description: {
    fr: "Portfolio d'Ophélie Bellissens, conceptrice développeuse intégratrice IA à Thionville et Metz : applications web, machine learning et LLM, projets et code source.",
    en: 'Portfolio of Ophélie Bellissens, AI application designer and developer based in Thionville and Metz, France: web apps, machine learning and LLMs, with source code.',
  },
}

const textes = {
  skip: { fr: "Aller au contenu", en: "Skip to content" },
  homeLabel: { fr: "Ophélie Bellissens, accueil", en: "Ophélie Bellissens, home" },
  navLabel: { fr: "Navigation principale", en: "Main navigation" },
  themeToLight: { fr: "Activer le thème clair", en: "Switch to light theme" },
  themeToDark: { fr: "Activer le thème sombre", en: "Switch to dark theme" },
  menuOpen: { fr: "Ouvrir le menu", en: "Open menu" },
  menuClose: { fr: "Fermer le menu", en: "Close menu" },
  switchLang: { fr: "Read in English", en: "Lire en français" },
  heroTitle: { fr: "Je suis Ophélie Bellissens", en: "I'm Ophélie Bellissens" },
  seeMore: { fr: "Voir mes projets", en: "See my projects" },
  cvHint: { fr: " (PDF, 333 Ko)", en: " (PDF in French, 333 KB)" },
  portraitAlt: { fr: "Portrait d'Ophélie Bellissens", en: "Portrait of Ophélie Bellissens" },
  inProgress: { fr: "En cours", en: "In progress" },
  projectsTitle: { fr: "Projets", en: "Projects" },
  projectsIntro: { fr: "Applications web, intégrations d'IA et sites clients, avec le code source quand il est public.", en: "Web apps, AI integrations and client websites, with source code when it is public." },
  site: { fr: "Voir le site", en: "Visit site" },
  code: { fr: "Code source", en: "Source code" },
  newTab: { fr: "nouvel onglet", en: "new tab" },
  techLabel: { fr: "Technologies", en: "Technologies" },
  olderTitle: { fr: "Projets de formation, 2022 à 2023", en: "Training projects, 2022 to 2023" },
  previewOf: { fr: "Aperçu du projet", en: "Preview of" },
  skillsTitle: { fr: "Compétences", en: "Skills" },
  skillsIntro: { fr: "Du modèle de données à l'interface, avec une spécialisation en intelligence artificielle.", en: "From data model to interface, with a focus on artificial intelligence." },
  pathTitle: { fr: "Parcours", en: "Background" },
  pathIntro: { fr: "Deux titres RNCP pour passer de l'intégration web à la conception d'applications qui intègrent de l'IA.", en: "Two French national qualifications (RNCP), from web integration to designing applications that use AI." },
  internship: { fr: "Stage", en: "Internship" },
  training: { fr: "Formation", en: "Training" },
  contactTitle: { fr: "Contact", en: "Contact" },
  contactLead: { fr: "Un stage, une alternance, un projet ou une question ? Écrivez-moi, je réponds rapidement.", en: "An internship, a work-study position, a project or a question? Write to me, I reply quickly." },
  downloadCv: { fr: "Télécharger mon CV", en: "Download my résumé (French)" },
  name: { fr: "Nom", en: "Name" },
  email: { fr: "Email", en: "Email" },
  message: { fr: "Message", en: "Message" },
  honeypot: { fr: "Ne pas remplir", en: "Leave empty" },
  send: { fr: "Envoyer le message", en: "Send message" },
  sending: { fr: "Envoi…", en: "Sending…" },
  errName: { fr: "Indiquez votre nom.", en: "Enter your name." },
  errEmail: { fr: "Adresse email invalide.", en: "Enter a valid email address." },
  errMessage: { fr: "Votre message doit contenir au moins 10 caractères.", en: "Your message needs at least 10 characters." },
  sent: { fr: "Merci, votre message a bien été envoyé. Je vous réponds rapidement.", en: "Thank you, your message was sent. I will get back to you soon." },
  wait: { fr: "Patientez quelques secondes avant un nouvel envoi.", en: "Wait a few seconds before sending again." },
  failed: { fr: "L'envoi a échoué. Réessayez ou écrivez-moi sur LinkedIn.", en: "Sending failed. Try again or message me on LinkedIn." },
  privacy: { fr: "Vos données servent uniquement à vous répondre.", en: "Your details are only used to reply to you." },
  learnMore: { fr: "En savoir plus", en: "Learn more" },
  socialLabel: { fr: "Réseaux", en: "Social" },
  legal: { fr: "Mentions légales", en: "Legal notice" },
  backHome: { fr: "Retour à l'accueil", en: "Back to home" },
  nav: {
    projets: { fr: 'Projets', en: 'Projects' },
    competences: { fr: 'Compétences', en: 'Skills' },
    parcours: { fr: 'Parcours', en: 'Background' },
    contact: { fr: 'Contact', en: 'Contact' },
  },
  // Liens au format [texte](cible) et gras au format **texte**, rendus par RichText
  heroProse: {
    fr: [
      "Conceptrice développeuse en intégration d'IA, entre Thionville et Metz. Je construis des applications web et j'y ajoute de l'IA quand elle sert vraiment : modèles de machine learning, LLM qui tournent en local, interfaces soignées. Vous trouverez mes [projets](#projets), mes [compétences](#competences) et mon [parcours](#parcours) plus bas.",
      "Illustratrice à côté, j'accorde autant d'attention au rendu qu'au code. Un stage, une alternance ou un projet en tête ? [Écrivez-moi](#contact), ou téléchargez mon [CV](/cv-ophelie-bellissens.pdf).",
    ],
    en: [
      'AI application designer and developer, based between Thionville and Metz, France. I build web apps and add AI where it actually helps: machine learning models, LLMs running locally, carefully made interfaces. You will find my [projects](#projets), [skills](#competences) and [background](#parcours) below.',
      'I also illustrate, so I care as much about how things look as about the code. An internship, a work-study position or a project in mind? [Write to me](#contact), or download my [résumé](/cv-ophelie-bellissens.pdf) (in French).',
    ],
  },
  toFix: {
    fr: (n) => `${n} ${n > 1 ? 'champs' : 'champ'} à corriger`,
    en: (n) => `${n} ${n > 1 ? 'fields' : 'field'} to fix`,
  },
}

// Une paire { fr, en } donne la version de la langue ; un objet de paires est parcouru
const estPaire = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'fr' in v && 'en' in v
const choisir = (v, lang) =>
  estPaire(v) ? v[lang] : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, choisir(x, lang)]))

const parLangue = { fr: choisir(textes, 'fr'), en: choisir(textes, 'en') }

export const langDe = (path) => (path === '/en' || path.startsWith('/en/') ? 'en' : 'fr')

export function useLang() {
  const route = useRoute()
  const lang = computed(() => langDe(route.path))
  const t = computed(() => parLangue[lang.value])
  // Champ de données bilingue { fr, en } ou valeur commune aux deux langues
  const l = (v) => (estPaire(v) ? v[lang.value] : v)
  const page = (nom) => pages[lang.value][nom]
  return { lang, t, l, page }
}
