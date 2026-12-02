<template>
  <!-- Texte avec un balisage minimal : [texte](cible) pour un lien, **texte** pour du gras.
       Cible « #ancre » : section de l'accueil ; « .pdf » : téléchargement ;
       « mailto: » : email ; sinon lien externe ouvert dans un nouvel onglet. -->
  <template v-for="(m, i) in morceaux" :key="i">
    <template v-if="m.type === 'texte'">{{ m.valeur }}</template>
    <strong v-else-if="m.type === 'gras'">{{ m.valeur }}</strong>
    <RouterLink v-else-if="m.cible.startsWith('#')" :to="{ path: page('home'), hash: m.cible }" :class="linkClass">{{ m.valeur }}</RouterLink>
    <a v-else-if="m.cible.endsWith('.pdf')" :href="m.cible" :class="linkClass" download
      >{{ m.valeur }}<span v-if="hint" class="sr-only">{{ hint }}</span></a
    >
    <a v-else-if="m.cible.startsWith('mailto:')" :href="m.cible" :class="linkClass">{{ m.valeur }}</a>
    <a v-else :href="m.cible" :class="linkClass" target="_blank" rel="noopener noreferrer">{{ m.valeur }}</a>
  </template>
</template>

<script setup>
import { computed } from 'vue'
import { useLang } from '../i18n.js'

const props = defineProps({
  text: { type: String, required: true },
  linkClass: { type: String, default: '' },
  // Précision lue par les lecteurs d'écran après un lien de téléchargement
  hint: { type: String, default: '' },
})

const { page } = useLang()

const MOTIF = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g

const morceaux = computed(() => {
  const res = []
  let fin = 0
  for (const m of props.text.matchAll(MOTIF)) {
    if (m.index > fin) res.push({ type: 'texte', valeur: props.text.slice(fin, m.index) })
    res.push(m[1] ? { type: 'gras', valeur: m[1] } : { type: 'lien', valeur: m[2], cible: m[3] })
    fin = m.index + m[0].length
  }
  if (fin < props.text.length) res.push({ type: 'texte', valeur: props.text.slice(fin) })
  return res
})
</script>
