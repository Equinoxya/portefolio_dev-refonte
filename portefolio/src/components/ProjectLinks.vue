<template>
  <p :class="['project-links', variant]">
    <a v-for="lien in liens" :key="lien.url" :href="lien.url" target="_blank" rel="noopener noreferrer" :class="variant === 'arrow' ? 'arrow-link' : 'text-link'">
      {{ lien.label }} <Icon v-if="variant === 'arrow'" name="arrow" /><span class="sr-only"> {{ nom }} ({{ t.newTab }})</span>
    </a>
  </p>
</template>

<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'
import { useLang } from '../i18n.js'

const props = defineProps({
  projet: { type: Object, required: true },
  variant: { type: String, default: 'arrow' },
})

const { t, l } = useLang()
const nom = computed(() => l(props.projet.nom))
const liens = computed(() =>
  [
    props.projet.site && { url: props.projet.site, label: t.value.site },
    props.projet.devlog && { url: props.projet.devlog, label: t.value.devlog },
    props.projet.repo && { url: props.projet.repo, label: t.value.code },
  ].filter(Boolean),
)
</script>

<style scoped>
.project-links {
  display: flex;
  flex-wrap: wrap;
}

.arrow {
  gap: 0.5rem 1.75rem;
  margin-top: auto;
  padding-top: 0.75rem;
  font-size: 0.95rem;
}

.arrow svg {
  width: 1.3rem;
}

.text {
  gap: 1rem;
  margin-top: 0.4rem;
}

.text a {
  color: var(--ink);
}
</style>
