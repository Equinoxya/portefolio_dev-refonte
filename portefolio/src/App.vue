<template>
  <a class="skip-link" href="#main">{{ t.skip }}</a>
  <NavBar />
  <!-- tabindex : sans lui, le lien d'évitement déplace la vue mais pas le focus clavier -->
  <main id="main" tabindex="-1">
    <RouterView />
  </main>
  <SiteFooter />
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import SiteFooter from './components/Footer.vue'
import { useLang } from './i18n.js'

const { t } = useLang()
</script>

<style>
.skip-link {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 100;
  padding: 0.6rem 1rem;
  border-radius: var(--radius);
  background: var(--ink);
  color: var(--paper);
  font-weight: 700;
  text-decoration: none;
}
.skip-link:focus {
  top: 1rem;
}
</style>
