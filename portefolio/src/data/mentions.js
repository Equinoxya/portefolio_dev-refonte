// Mentions légales, une entrée par langue. Chaque paragraphe est une liste de
// morceaux rendus par RichText : texte, { strong }, ou lien { label, href }.
const EMAIL = 'obellissens@gmail.com'
const mail = { label: EMAIL, href: `mailto:${EMAIL}` }
const vercel = { label: 'vercel.com', href: 'https://vercel.com' }
const emailjs = { label: 'EmailJS', href: 'https://www.emailjs.com/legal/privacy-policy/' }

export const mentions = {
  fr: {
    titre: 'Mentions légales',
    maj: 'Dernière mise à jour : 2 décembre 2026',
    sections: [
      {
        titre: 'Éditrice du site',
        paras: [
          ['Ophélie Bellissens, Thionville, France'],
          [mail],
          ['Site personnel à vocation professionnelle, sans activité commerciale et non immatriculé au RCS.'],
        ],
      },
      { titre: 'Directrice de la publication', paras: [['Ophélie Bellissens']] },
      {
        titre: 'Hébergement',
        paras: [['Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis. ', vercel]],
      },
      {
        titre: 'Propriété intellectuelle',
        paras: [
          [
            "L'ensemble des contenus de ce site (textes, images, projets) est la propriété de son autrice, sauf mention contraire. Toute reproduction sans autorisation est interdite.",
          ],
        ],
      },
      {
        titre: 'Données personnelles',
        paras: [
          [{ strong: 'Responsable du traitement :' }, ' Ophélie Bellissens, ', mail, '.'],
          [
            { strong: 'Données collectées :' },
            ' le formulaire de contact recueille votre nom, votre adresse email et le contenu de votre message.',
          ],
          [{ strong: 'Finalité :' }, ' répondre à votre demande, et uniquement celle-ci.'],
          [
            { strong: 'Base légale :' },
            " votre consentement, donné au moment de l'envoi du formulaire. Vous pouvez le retirer à tout moment.",
          ],
          [
            { strong: 'Destinataires :' },
            ' les messages ne sont pas enregistrés sur ce site. Ils transitent par le service ',
            emailjs,
            ', qui assure leur acheminement vers ma boîte mail, et ne sont communiqués à aucun autre tiers.',
          ],
          [
            { strong: 'Transfert hors Union européenne :' },
            " EmailJS et Vercel sont établis aux États-Unis. Vos données sont donc transférées hors de l'Union européenne, dans le cadre du Data Privacy Framework entre l'Union européenne et les États-Unis.",
          ],
          [
            { strong: 'Durée de conservation :' },
            ' les messages reçus sont conservés douze mois après notre dernier échange, puis supprimés.',
          ],
          [
            { strong: 'Vos droits :' },
            " vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition au traitement, ainsi que d'un droit à la portabilité de vos données. Pour les exercer, écrivez à ",
            mail,
            '.',
          ],
          [
            'Si la réponse apportée ne vous satisfait pas, vous pouvez introduire une réclamation auprès de la ',
            { label: 'CNIL', href: 'https://www.cnil.fr' },
            '.',
          ],
        ],
      },
      {
        titre: 'Cookies et stockage local',
        paras: [
          [
            "Ce site ne dépose aucun cookie et n'utilise ni mesure d'audience ni traceur publicitaire. Votre choix de thème clair ou sombre est conservé dans le stockage local de votre navigateur, afin de le retrouver à votre prochaine visite. Cette donnée reste sur votre appareil, ne m'est jamais transmise, et n'est pas soumise à consentement puisqu'elle sert une préférence que vous avez vous-même exprimée.",
          ],
          ['Les polices de caractères sont hébergées sur ce site : leur affichage ne transmet votre adresse IP à aucun tiers.'],
        ],
      },
    ],
  },
  en: {
    titre: 'Legal notice',
    note: 'This is a translation. The French version is the legally binding one.',
    maj: 'Last updated: 2 December 2026',
    sections: [
      {
        titre: 'Site publisher',
        paras: [
          ['Ophélie Bellissens, Thionville, France'],
          [mail],
          ['A personal, professional website with no commercial activity, not registered as a business.'],
        ],
      },
      { titre: 'Publication director', paras: [['Ophélie Bellissens']] },
      {
        titre: 'Hosting',
        paras: [['Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States. ', vercel]],
      },
      {
        titre: 'Intellectual property',
        paras: [
          [
            'All content on this site (text, images, projects) belongs to its author unless stated otherwise. Reproduction without permission is prohibited.',
          ],
        ],
      },
      {
        titre: 'Personal data',
        paras: [
          [{ strong: 'Data controller:' }, ' Ophélie Bellissens, ', mail, '.'],
          [{ strong: 'Data collected:' }, ' the contact form collects your name, your email address and your message.'],
          [{ strong: 'Purpose:' }, ' replying to your message, and nothing else.'],
          [{ strong: 'Legal basis:' }, ' your consent, given when you send the form. You can withdraw it at any time.'],
          [
            { strong: 'Recipients:' },
            ' messages are not stored on this site. They pass through ',
            emailjs,
            ', which delivers them to my inbox, and are not shared with anyone else.',
          ],
          [
            { strong: 'Transfers outside the EU:' },
            ' EmailJS and Vercel are based in the United States, so your data is transferred outside the European Union under the EU–US Data Privacy Framework.',
          ],
          [{ strong: 'Retention:' }, ' messages are kept for twelve months after our last exchange, then deleted.'],
          [
            { strong: 'Your rights:' },
            ' you have the right to access, correct, erase, restrict and object to the processing of your data, and the right to data portability. To use them, write to ',
            mail,
            '.',
          ],
          [
            'If you are not satisfied with the reply, you can file a complaint with the ',
            { label: 'CNIL', href: 'https://www.cnil.fr/en' },
            ', the French data protection authority.',
          ],
        ],
      },
      {
        titre: 'Cookies and local storage',
        paras: [
          [
            "This site sets no cookies and uses no analytics or advertising trackers. Your light or dark theme choice is saved in your browser's local storage so it is kept on your next visit. It stays on your device, is never sent to me, and needs no consent because it only stores a preference you chose.",
          ],
          ['Fonts are hosted on this site, so loading them does not send your IP address to any third party.'],
        ],
      },
    ],
  },
}
