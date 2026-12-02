import { computed } from 'vue'
import { useRoute } from 'vue-router'

/* Traduction maison : deux langues, pas besoin d'une bibliothèque.
   La langue vient de l'URL (/en/...) : chaque version a son adresse, donc
   elle est indexable et partageable telle quelle. */

export const pages = {
  fr: { home: '/', legal: '/mentions-legales' },
  en: { home: '/en', legal: '/en/legal-notice' },
}

export const meta = {
  fr: {
    title: 'Ophélie Bellissens, développeuse web et IA',
    legalTitle: 'Mentions légales, Ophélie Bellissens',
    description:
      "Portfolio d'Ophélie Bellissens, conceptrice développeuse intégratrice IA à Thionville et Metz : applications web, machine learning et LLM, projets et code source.",
  },
  en: {
    title: 'Ophélie Bellissens, web and AI developer',
    legalTitle: 'Legal notice, Ophélie Bellissens',
    description:
      'Portfolio of Ophélie Bellissens, AI application designer and developer based in Thionville and Metz, France: web apps, machine learning and LLMs, with source code.',
  },
}

const dict = {
  fr: {
    skip: 'Aller au contenu',
    homeLabel: 'Ophélie Bellissens, accueil',
    navLabel: 'Navigation principale',
    nav: { projets: 'Projets', competences: 'Compétences', parcours: 'Parcours', contact: 'Contact' },
    themeToLight: 'Activer le thème clair',
    themeToDark: 'Activer le thème sombre',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    switchLang: 'Read in English',

    heroTitle: 'Je suis Ophélie Bellissens',
    // Bio rédigée comme un texte : les mots en gras sont les liens vers les sections
    heroProse: [
      [
        "Conceptrice développeuse en intégration d'IA, entre Thionville et Metz. Je construis des applications web et j'y ajoute de l'IA quand elle sert vraiment : modèles de machine learning, LLM qui tournent en local, interfaces soignées. Vous trouverez mes ",
        { label: 'projets', hash: '#projets' },
        ', mes ',
        { label: 'compétences', hash: '#competences' },
        ' et mon ',
        { label: 'parcours', hash: '#parcours' },
        ' plus bas.',
      ],
      [
        "Illustratrice à côté, j'accorde autant d'attention au rendu qu'au code. Un stage, une alternance ou un projet en tête ? ",
        { label: 'Écrivez-moi', hash: '#contact' },
        ', ou téléchargez mon ',
        { label: 'CV', href: '/cv-ophelie-bellissens.pdf', download: true, hint: ' (PDF, 333 Ko)' },
        '.',
      ],
    ],
    seeMore: 'Voir mes projets',
    seeProjects: 'Voir les projets',
    contactMe: 'Me contacter',
    cv: 'CV',
    cvHint: ' (PDF, 333 Ko)',
    location: 'Thionville et Metz',
    portraitAlt: "Portrait d'Ophélie Bellissens",
    player: 'Joueuse 1',
    cardClass: 'Classe',
    cardClassValue: 'Développeuse web et IA',
    cardZone: 'Zone',
    cardGear: 'Équipement',
    cardQuest: 'Quête en cours',
    cardQuestValue: 'Titre RNCP Concepteur Développeur Intégrateur IA',
    done: 'Terminée',
    inProgress: 'En cours',

    projectsTitle: 'Projets',
    projectsIntro: "Applications web, intégrations d'IA et sites clients, avec le code source quand il est public.",
    site: 'Voir le site',
    code: 'Code source',
    newTab: 'nouvel onglet',
    techLabel: 'Technologies',
    olderTitle: 'Projets de formation, 2022 à 2023',
    previewOf: 'Aperçu du projet',

    skillsTitle: 'Compétences',
    skillsIntro: "Du modèle de données à l'interface, avec une spécialisation en intelligence artificielle.",

    pathTitle: 'Parcours',
    pathIntro: "Deux titres RNCP pour passer de l'intégration web à la conception d'applications qui intègrent de l'IA.",
    internship: 'Stage',
    training: 'Formation',

    contactTitle: 'Contact',
    contactLead: 'Un stage, une alternance, un projet ou une question ? Écrivez-moi, je réponds rapidement.',
    downloadCv: 'Télécharger mon CV',
    name: 'Nom',
    email: 'Email',
    message: 'Message',
    honeypot: 'Ne pas remplir',
    send: 'Envoyer le message',
    sending: 'Envoi…',
    toFix: (n) => `${n} ${n > 1 ? 'champs' : 'champ'} à corriger`,
    errName: 'Indiquez votre nom.',
    errEmail: 'Adresse email invalide.',
    errMessage: 'Votre message doit contenir au moins 10 caractères.',
    sent: 'Merci, votre message a bien été envoyé. Je vous réponds rapidement.',
    wait: 'Patientez quelques secondes avant un nouvel envoi.',
    failed: "L'envoi a échoué. Réessayez ou écrivez-moi sur LinkedIn.",
    privacy: 'Vos données servent uniquement à vous répondre.',
    learnMore: 'En savoir plus',

    socialLabel: 'Réseaux',
    legal: 'Mentions légales',
    backHome: "Retour à l'accueil",
  },
  en: {
    skip: 'Skip to content',
    homeLabel: 'Ophélie Bellissens, home',
    navLabel: 'Main navigation',
    nav: { projets: 'Projects', competences: 'Skills', parcours: 'Background', contact: 'Contact' },
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    switchLang: 'Lire en français',

    heroTitle: "I'm Ophélie Bellissens",
    heroProse: [
      [
        'AI application designer and developer, based between Thionville and Metz, France. I build web apps and add AI where it actually helps: machine learning models, LLMs running locally, carefully made interfaces. You will find my ',
        { label: 'projects', hash: '#projets' },
        ', ',
        { label: 'skills', hash: '#competences' },
        ' and ',
        { label: 'background', hash: '#parcours' },
        ' below.',
      ],
      [
        'I also illustrate, so I care as much about how things look as about the code. An internship, a work-study position or a project in mind? ',
        { label: 'Write to me', hash: '#contact' },
        ', or download my ',
        { label: 'résumé', href: '/cv-ophelie-bellissens.pdf', download: true, hint: ' (PDF, 333 KB)' },
        ' (in French).',
      ],
    ],
    seeMore: 'See my projects',
    seeProjects: 'See my projects',
    contactMe: 'Get in touch',
    cv: 'Résumé',
    cvHint: ' (PDF in French, 333 KB)',
    location: 'Thionville and Metz, France',
    portraitAlt: 'Portrait of Ophélie Bellissens',
    player: 'Player 1',
    cardClass: 'Class',
    cardClassValue: 'Web and AI developer',
    cardZone: 'Zone',
    cardGear: 'Gear',
    cardQuest: 'Current quest',
    cardQuestValue: 'AI Application Designer and Developer qualification',
    done: 'Completed',
    inProgress: 'In progress',

    projectsTitle: 'Projects',
    projectsIntro: 'Web apps, AI integrations and client websites, with source code when it is public.',
    site: 'Visit site',
    code: 'Source code',
    newTab: 'new tab',
    techLabel: 'Technologies',
    olderTitle: 'Training projects, 2022 to 2023',
    previewOf: 'Preview of',

    skillsTitle: 'Skills',
    skillsIntro: 'From data model to interface, with a focus on artificial intelligence.',

    pathTitle: 'Background',
    pathIntro: 'Two French national qualifications (RNCP), from web integration to designing applications that use AI.',
    internship: 'Internship',
    training: 'Training',

    contactTitle: 'Contact',
    contactLead: 'An internship, a work-study position, a project or a question? Write to me, I reply quickly.',
    downloadCv: 'Download my résumé (French)',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    honeypot: 'Leave empty',
    send: 'Send message',
    sending: 'Sending…',
    toFix: (n) => `${n} ${n > 1 ? 'fields' : 'field'} to fix`,
    errName: 'Enter your name.',
    errEmail: 'Enter a valid email address.',
    errMessage: 'Your message needs at least 10 characters.',
    sent: 'Thank you, your message was sent. I will get back to you soon.',
    wait: 'Wait a few seconds before sending again.',
    failed: 'Sending failed. Try again or message me on LinkedIn.',
    privacy: 'Your details are only used to reply to you.',
    learnMore: 'Learn more',

    socialLabel: 'Social',
    legal: 'Legal notice',
    backHome: 'Back to home',
  },
}

export const langDe = (path) => (path === '/en' || path.startsWith('/en/') ? 'en' : 'fr')

export function useLang() {
  const route = useRoute()
  const lang = computed(() => langDe(route.path))
  const t = computed(() => dict[lang.value])
  // Champ de données bilingue { fr, en } ou valeur commune aux deux langues
  const l = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang.value] : v)
  const page = (nom) => pages[lang.value][nom]
  return { lang, t, l, page }
}
