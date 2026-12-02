// Mentions légales : chaque titre et chaque paragraphe garde ses deux langues
// côte à côte. Balisage RichText : [texte](lien) et **gras**.
const MAIL = '[obellissens@gmail.com](mailto:obellissens@gmail.com)'

export const mentions = {
  titre: { fr: 'Mentions légales', en: 'Legal notice' },
  note: { fr: '', en: 'This is a translation. The French version is the legally binding one.' },
  maj: { fr: 'Dernière mise à jour : 2 décembre 2026', en: 'Last updated: 2 December 2026' },
  sections: [
    {
      titre: { fr: 'Éditrice du site', en: 'Site publisher' },
      paras: [
        'Ophélie Bellissens, Thionville, France',
        MAIL,
        {
          fr: 'Site personnel à vocation professionnelle, sans activité commerciale et non immatriculé au RCS.',
          en: 'A personal, professional website with no commercial activity, not registered as a business.',
        },
      ],
    },
    {
      titre: { fr: 'Directrice de la publication', en: 'Publication director' },
      paras: ['Ophélie Bellissens'],
    },
    {
      titre: { fr: 'Hébergement', en: 'Hosting' },
      paras: [
        {
          fr: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. [vercel.com](https://vercel.com)',
          en: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States. [vercel.com](https://vercel.com)',
        },
      ],
    },
    {
      titre: { fr: 'Propriété intellectuelle', en: 'Intellectual property' },
      paras: [
        {
          fr: "L'ensemble des contenus de ce site (textes, images, projets) est la propriété de son autrice, sauf mention contraire. Toute reproduction sans autorisation est interdite.",
          en: 'All content on this site (text, images, projects) belongs to its author unless stated otherwise. Reproduction without permission is prohibited.',
        },
      ],
    },
    {
      titre: { fr: 'Données personnelles', en: 'Personal data' },
      paras: [
        {
          fr: `**Responsable du traitement :** Ophélie Bellissens, ${MAIL}.`,
          en: `**Data controller:** Ophélie Bellissens, ${MAIL}.`,
        },
        {
          fr: '**Données collectées :** le formulaire de contact recueille votre nom, votre adresse email et le contenu de votre message.',
          en: '**Data collected:** the contact form collects your name, your email address and your message.',
        },
        {
          fr: '**Finalité :** répondre à votre demande, et uniquement celle-ci.',
          en: '**Purpose:** replying to your message, and nothing else.',
        },
        {
          fr: "**Base légale :** votre consentement, donné au moment de l'envoi du formulaire. Vous pouvez le retirer à tout moment.",
          en: '**Legal basis:** your consent, given when you send the form. You can withdraw it at any time.',
        },
        {
          fr: '**Destinataires :** les messages ne sont pas enregistrés sur ce site. Ils transitent par le service [EmailJS](https://www.emailjs.com/legal/privacy-policy/), qui assure leur acheminement vers ma boîte mail, et ne sont communiqués à aucun autre tiers.',
          en: '**Recipients:** messages are not stored on this site. They pass through [EmailJS](https://www.emailjs.com/legal/privacy-policy/), which delivers them to my inbox, and are not shared with anyone else.',
        },
        {
          fr: "**Transfert hors Union européenne :** EmailJS et Vercel sont établis aux États-Unis. Vos données sont donc transférées hors de l'Union européenne, dans le cadre du Data Privacy Framework entre l'Union européenne et les États-Unis.",
          en: '**Transfers outside the EU:** EmailJS and Vercel are based in the United States, so your data is transferred outside the European Union under the EU–US Data Privacy Framework.',
        },
        {
          fr: '**Durée de conservation :** les messages reçus sont conservés douze mois après notre dernier échange, puis supprimés.',
          en: '**Retention:** messages are kept for twelve months after our last exchange, then deleted.',
        },
        {
          fr: `**Vos droits :** vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition au traitement, ainsi que d'un droit à la portabilité de vos données. Pour les exercer, écrivez à ${MAIL}.`,
          en: `**Your rights:** you have the right to access, correct, erase, restrict and object to the processing of your data, and the right to data portability. To use them, write to ${MAIL}.`,
        },
        {
          fr: 'Si la réponse apportée ne vous satisfait pas, vous pouvez introduire une réclamation auprès de la [CNIL](https://www.cnil.fr).',
          en: 'If you are not satisfied with the reply, you can file a complaint with the [CNIL](https://www.cnil.fr/en), the French data protection authority.',
        },
      ],
    },
    {
      titre: { fr: 'Cookies et stockage local', en: 'Cookies and local storage' },
      paras: [
        {
          fr: "Ce site ne dépose aucun cookie et n'utilise ni mesure d'audience ni traceur publicitaire. Votre choix de thème clair ou sombre est conservé dans le stockage local de votre navigateur, afin de le retrouver à votre prochaine visite. Cette donnée reste sur votre appareil, ne m'est jamais transmise, et n'est pas soumise à consentement puisqu'elle sert une préférence que vous avez vous-même exprimée.",
          en: "This site sets no cookies and uses no analytics or advertising trackers. Your light or dark theme choice is saved in your browser's local storage so it is kept on your next visit. It stays on your device, is never sent to me, and needs no consent because it only stores a preference you chose.",
        },
        {
          fr: 'Les polices de caractères sont hébergées sur ce site : leur affichage ne transmet votre adresse IP à aucun tiers.',
          en: 'Fonts are hosted on this site, so loading them does not send your IP address to any third party.',
        },
      ],
    },
  ],
}
