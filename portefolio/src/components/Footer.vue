<template>
  <footer class="footer">
    <div class="container inner">
      <p>© {{ annee }} Ophélie Bellissens</p>
      <nav class="social" :aria-label="t.socialLabel">
        <a href="https://github.com/Equinoxya" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/ophelie-bellissens-dev/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <RouterLink :to="page('legal')">{{ t.legal }}</RouterLink>
      </nav>
    </div>
  </footer>
</template>

<script setup>
import { useLang } from '../i18n.js'

const { t, page } = useLang()
const annee = new Date().getFullYear()
</script>

<style scoped>
.footer {
  border-top: var(--border);
  background: var(--card);
  padding-block: 2rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 2rem;
}

.social {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.5rem;
}

.social a {
  padding-block: 0.6rem;
  text-decoration: none;
}

.social a:hover {
  color: var(--ink);
  text-decoration: underline;
}
</style>
