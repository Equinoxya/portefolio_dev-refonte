<template>
  <section class="section">
    <div class="container legal">
      <template v-if="lang === 'fr'">
        <h1 class="section-title">Mentions légales</h1>

        <h2>Éditrice du site</h2>
        <p>Ophélie Bellissens, Thionville, France</p>
        <p><a :href="mail">{{ email }}</a></p>
        <p>Site personnel à vocation professionnelle, sans activité commerciale et non immatriculé au RCS.</p>

        <h2>Directrice de la publication</h2>
        <p>Ophélie Bellissens</p>

        <h2>Hébergement</h2>
        <p>
          Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          L'ensemble des contenus de ce site (textes, images, projets) est la propriété de son autrice, sauf mention
          contraire. Toute reproduction sans autorisation est interdite.
        </p>

        <h2>Données personnelles</h2>
        <p><strong>Responsable du traitement :</strong> Ophélie Bellissens, <a :href="mail">{{ email }}</a>.</p>
        <p>
          <strong>Données collectées :</strong> le formulaire de contact recueille votre nom, votre adresse email et le
          contenu de votre message.
        </p>
        <p><strong>Finalité :</strong> répondre à votre demande, et uniquement celle-ci.</p>
        <p>
          <strong>Base légale :</strong> votre consentement, donné au moment de l'envoi du formulaire. Vous pouvez le
          retirer à tout moment.
        </p>
        <p>
          <strong>Destinataires :</strong> les messages ne sont pas enregistrés sur ce site. Ils transitent par le
          service
          <a href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">EmailJS</a>,
          qui assure leur acheminement vers ma boîte mail, et ne sont communiqués à aucun autre tiers.
        </p>
        <p>
          <strong>Transfert hors Union européenne :</strong> EmailJS et Vercel sont établis aux États-Unis. Vos données
          sont donc transférées hors de l'Union européenne, dans le cadre du Data Privacy Framework entre l'Union
          européenne et les États-Unis.
        </p>
        <p>
          <strong>Durée de conservation :</strong> les messages reçus sont conservés douze mois après notre dernier
          échange, puis supprimés.
        </p>
        <p>
          <strong>Vos droits :</strong> vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation
          et d'opposition au traitement, ainsi que d'un droit à la portabilité de vos données. Pour les exercer,
          écrivez à <a :href="mail">{{ email }}</a>.
        </p>
        <p>
          Si la réponse apportée ne vous satisfait pas, vous pouvez introduire une réclamation auprès de la
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.
        </p>

        <h2>Cookies et stockage local</h2>
        <p>
          Ce site ne dépose aucun cookie et n'utilise ni mesure d'audience ni traceur publicitaire. Votre choix de thème
          clair ou sombre est conservé dans le stockage local de votre navigateur, afin de le retrouver à votre
          prochaine visite. Cette donnée reste sur votre appareil, ne m'est jamais transmise, et n'est pas soumise à
          consentement puisqu'elle sert une préférence que vous avez vous-même exprimée.
        </p>
        <p>Les polices de caractères sont hébergées sur ce site : leur affichage ne transmet votre adresse IP à aucun tiers.</p>

        <p class="maj">Dernière mise à jour : 2 décembre 2026</p>
      </template>

      <template v-else>
        <h1 class="section-title">Legal notice</h1>
        <p class="note">This is a translation. The French version is the legally binding one.</p>

        <h2>Site publisher</h2>
        <p>Ophélie Bellissens, Thionville, France</p>
        <p><a :href="mail">{{ email }}</a></p>
        <p>A personal, professional website with no commercial activity, not registered as a business.</p>

        <h2>Publication director</h2>
        <p>Ophélie Bellissens</p>

        <h2>Hosting</h2>
        <p>
          Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States<br />
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>
        </p>

        <h2>Intellectual property</h2>
        <p>
          All content on this site (text, images, projects) belongs to its author unless stated otherwise. Reproduction
          without permission is prohibited.
        </p>

        <h2>Personal data</h2>
        <p><strong>Data controller:</strong> Ophélie Bellissens, <a :href="mail">{{ email }}</a>.</p>
        <p><strong>Data collected:</strong> the contact form collects your name, your email address and your message.</p>
        <p><strong>Purpose:</strong> replying to your message, and nothing else.</p>
        <p>
          <strong>Legal basis:</strong> your consent, given when you send the form. You can withdraw it at any time.
        </p>
        <p>
          <strong>Recipients:</strong> messages are not stored on this site. They pass through
          <a href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">EmailJS</a>,
          which delivers them to my inbox, and are not shared with anyone else.
        </p>
        <p>
          <strong>Transfers outside the EU:</strong> EmailJS and Vercel are based in the United States, so your data is
          transferred outside the European Union under the EU–US Data Privacy Framework.
        </p>
        <p><strong>Retention:</strong> messages are kept for twelve months after our last exchange, then deleted.</p>
        <p>
          <strong>Your rights:</strong> you have the right to access, correct, erase, restrict and object to the
          processing of your data, and the right to data portability. To use them, write to
          <a :href="mail">{{ email }}</a>.
        </p>
        <p>
          If you are not satisfied with the reply, you can file a complaint with the
          <a href="https://www.cnil.fr/en" target="_blank" rel="noopener noreferrer">CNIL</a>, the French data
          protection authority.
        </p>

        <h2>Cookies and local storage</h2>
        <p>
          This site sets no cookies and uses no analytics or advertising trackers. Your light or dark theme choice is
          saved in your browser's local storage so it is kept on your next visit. It stays on your device, is never
          sent to me, and needs no consent because it only stores a preference you chose.
        </p>
        <p>Fonts are hosted on this site, so loading them does not send your IP address to any third party.</p>

        <p class="maj">Last updated: 2 December 2026</p>
      </template>

      <RouterLink :to="page('home')" class="btn back">{{ t.backHome }}</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { useLang } from '../i18n.js'

const { lang, t, page } = useLang()
const email = 'obellissens@gmail.com'
const mail = `mailto:${email}`
</script>

<style scoped>
.legal {
  max-width: 44rem;
}

h2 {
  margin: 2.25rem 0 0.6rem;
  font-size: 1.25rem;
}

p {
  color: var(--muted);
}

p + p {
  margin-top: 0.5rem;
}

.note {
  margin-top: 0.75rem;
}

strong {
  color: var(--ink);
  font-weight: 700;
}

p a {
  color: var(--blue);
}

.maj {
  margin-top: 2.5rem;
  font-size: 0.9rem;
}

.back {
  margin-top: 1.5rem;
}
</style>
