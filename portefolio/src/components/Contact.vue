<template>
  <section id="contact" class="section" aria-labelledby="contact-title">
    <span class="ghost" aria-hidden="true">{{ t.contactTitle }}</span>
    <div class="container">
      <div class="panel">
      <header class="intro">
        <h2 id="contact-title" class="section-title">{{ t.contactTitle }}.</h2>
        <p class="section-intro">{{ t.contactLead }}</p>
        <ul class="channels">
          <li>
            <a href="https://www.linkedin.com/in/ophelie-bellissens-dev/" target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" /> LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/Equinoxya" target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a>
          </li>
          <li>
            <a href="/cv-ophelie-bellissens.pdf" download>
              <Icon name="download" /> {{ t.downloadCv }}<span class="sr-only">{{ t.cvHint }}</span>
            </a>
          </li>
        </ul>
      </header>

      <form class="form" novalidate @submit.prevent="envoyer">
        <!-- Résumé repris du clavier et annoncé : les erreurs en ligne restent en place -->
        <div v-if="listeErreurs.length" ref="resume" class="resume" role="alert" tabindex="-1" aria-labelledby="resume-titre">
          <p id="resume-titre" class="resume-titre">
            <Icon name="alert" />
            {{ t.toFix(listeErreurs.length) }}
          </p>
          <ul>
            <li v-for="e in listeErreurs" :key="e.champ">
              <a :href="`#${e.champ}`" @click.prevent="allerAuChamp(e.champ)">{{ e.texte }}</a>
            </li>
          </ul>
        </div>

        <div class="row">
          <div class="field">
            <label for="nom">{{ t.name }}</label>
            <input id="nom" v-model.trim="form.nom" type="text" name="nom" autocomplete="name" maxlength="80" required :aria-invalid="!!erreurs.nom" :aria-describedby="erreurs.nom ? 'err-nom' : undefined" @blur="revalider('nom')" />
            <p id="err-nom" class="err">{{ erreurs.nom }}</p>
          </div>
          <div class="field">
            <label for="email">{{ t.email }}</label>
            <input id="email" v-model.trim="form.email" type="email" name="email" autocomplete="email" maxlength="120" required :aria-invalid="!!erreurs.email" :aria-describedby="erreurs.email ? 'err-email' : undefined" @blur="revalider('email')" />
            <p id="err-email" class="err">{{ erreurs.email }}</p>
          </div>
        </div>
        <div class="field">
          <label for="message">{{ t.message }}</label>
          <textarea id="message" v-model.trim="form.message" name="message" rows="6" maxlength="2000" required :aria-invalid="!!erreurs.message" :aria-describedby="erreurs.message ? 'err-message' : undefined" @blur="revalider('message')"></textarea>
          <p id="err-message" class="err">{{ erreurs.message }}</p>
        </div>

        <!-- Piège anti-spam : invisible pour les humains, rempli par les robots -->
        <div class="hp" aria-hidden="true">
          <label for="site">{{ t.honeypot }}</label>
          <input id="site" v-model="form.site" type="text" name="site" tabindex="-1" autocomplete="off" />
        </div>

        <button class="btn btn-primary" type="submit" :disabled="envoi">
          {{ envoi ? t.sending : t.send }}
        </button>
        <p class="status" :class="statut.type" role="status" aria-live="polite">{{ statut.texte }}</p>
        <p class="rgpd">
          {{ t.privacy }}
          <RouterLink :to="page('legal')" class="text-link">{{ t.learnMore }}</RouterLink>
        </p>
      </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, reactive, ref, watch } from 'vue'
import emailjs from '@emailjs/browser'
import Icon from './Icon.vue'
import { useLang } from '../i18n.js'

const { t, page } = useLang()

const form = reactive({ nom: '', email: '', message: '', site: '' })
const erreurs = reactive({ nom: '', email: '', message: '' })
const statut = reactive({ type: '', texte: '' })
const envoi = ref(false)
const resume = ref(null)
// Tant que rien n'a été soumis, quitter un champ vide ne doit pas afficher d'erreur
const soumis = ref(false)
let dernierEnvoi = 0

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const REGLES = {
  nom: (v) => (v.length >= 2 ? '' : t.value.errName),
  email: (v) => (EMAIL_RE.test(v) ? '' : t.value.errEmail),
  message: (v) => (v.length >= 10 ? '' : t.value.errMessage),
}

// Ordre fixe : le résumé doit suivre l'ordre visuel des champs
const listeErreurs = computed(() =>
  Object.keys(REGLES)
    .filter((champ) => erreurs[champ])
    .map((champ) => ({ champ, texte: erreurs[champ] })),
)

function valider() {
  for (const [champ, regle] of Object.entries(REGLES)) erreurs[champ] = regle(form[champ])
  return listeErreurs.value.length === 0
}

function revalider(champ) {
  if (soumis.value) erreurs[champ] = REGLES[champ](form[champ])
}

// Changement de langue : les messages déjà affichés suivent
watch(t, () => {
  if (soumis.value) valider()
  statut.type = statut.texte = ''
})

function allerAuChamp(champ) {
  document.getElementById(champ)?.focus()
}

async function envoyer() {
  statut.type = ''
  statut.texte = ''

  // Robot détecté : on simule un succès sans rien envoyer
  if (form.site) {
    statut.type = 'ok'
    statut.texte = t.value.sent
    return
  }

  soumis.value = true
  if (!valider()) {
    await nextTick()
    resume.value?.focus()
    return
  }

  if (Date.now() - dernierEnvoi < 30_000) {
    statut.type = 'ko'
    statut.texte = t.value.wait
    return
  }

  envoi.value = true
  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      { from_name: form.nom, from_email: form.email, message: form.message },
      { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
    )
    dernierEnvoi = Date.now()
    statut.type = 'ok'
    statut.texte = t.value.sent
    form.nom = form.email = form.message = ''
    soumis.value = false
  } catch {
    statut.type = 'ko'
    statut.texte = t.value.failed
  } finally {
    envoi.value = false
  }
}
</script>

<style scoped>
.panel {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(2rem, 6vw, 4.5rem);
}

.channels {
  display: grid;
  gap: 0.5rem;
  margin-top: 1.75rem;
}

.channels a {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 500;
  text-decoration: none;
  color: var(--muted);
  transition: color 0.2s;
}

.channels a:hover {
  color: var(--ink);
}

.channels svg {
  flex-shrink: 0;
  width: 1.1rem;
  height: 1.1rem;
}

.form {
  display: grid;
  gap: 0.5rem;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 1.5rem;
}

.field {
  display: grid;
  gap: 0.2rem;
}

label {
  font-size: 0.85rem;
  color: var(--muted);
}

/* Champs soulignés seulement : la page reste aérée */
input,
textarea {
  width: 100%;
  padding: 0.55rem 0;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  background: transparent;
  transition: border-color 0.2s;
}

textarea {
  resize: vertical;
  min-height: 7.5rem;
}

input:hover,
textarea:hover {
  border-color: var(--muted);
}

input:focus,
textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 1px 0 var(--accent);
}

input[aria-invalid='true'],
textarea[aria-invalid='true'] {
  border-color: var(--danger);
}

.err {
  min-height: 1.2rem;
  font-size: 0.825rem;
  color: var(--danger);
}

.resume {
  margin-bottom: 1rem;
  padding: 1rem 1.25rem;
  border: 1px solid var(--danger);
  border-radius: 10px;
}

.resume-titre {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: var(--danger);
}

.resume-titre svg {
  flex-shrink: 0;
  width: 1.15rem;
  height: 1.15rem;
}

.resume ul {
  display: grid;
  gap: 0.25rem;
  margin-top: 0.5rem;
  padding-left: 1.75rem;
  list-style: disc;
}

.resume a {
  font-size: 0.925rem;
  text-underline-offset: 2px;
}

.hp {
  position: absolute;
  left: -9999px;
}

.btn {
  justify-self: start;
  margin-top: 0.5rem;
}

.btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

.status {
  min-height: 1.4rem;
  font-size: 0.925rem;
}

.status.ok {
  color: var(--success);
}

.status.ko {
  color: var(--danger);
}

.rgpd {
  font-size: 0.85rem;
  color: var(--muted);
}

@media (max-width: 820px) {
  .panel {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .row {
    grid-template-columns: 1fr;
  }
}
</style>
