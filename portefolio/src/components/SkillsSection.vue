<template>
  <section id="competences" class="section" aria-labelledby="competences-title">
    <span class="ghost" aria-hidden="true">{{ t.skillsTitle }}</span>
    <div class="container">
      <header class="section-head">
        <h2 id="competences-title" class="section-title">{{ t.skillsTitle }}.</h2>
        <p class="section-intro">{{ t.skillsIntro }}</p>
      </header>

      <ul class="timeline">
        <li v-for="g in groupes" :key="l(g.titre)">
          <div class="tl-head">
            <h3>{{ l(g.titre) }}</h3>
          </div>
          <p class="tl-body">{{ l(g.texte) }}</p>
          <ul class="tools" :aria-label="t.techLabel">
            <li v-for="s in g.outils" :key="s">{{ s }}</li>
          </ul>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { useLang } from '../i18n.js'

const { t, l } = useLang()

const groupes = [
  {
    couleur: 'grape',
    titre: { fr: 'IA et données', en: 'AI and data' },
    texte: {
      fr: 'Classification, NLP, vision par ordinateur et LLM exécutés en local.',
      en: 'Classification, NLP, computer vision and locally run LLMs.',
    },
    outils: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'Pandas', 'OpenCV', 'Ollama', 'Streamlit'],
  },
  {
    couleur: 'mint',
    titre: 'Back-end',
    texte: { fr: 'API REST, ORM et architecture en couches.', en: 'REST APIs, ORMs and layered architecture.' },
    outils: ['Django', 'Flask', 'SQLAlchemy', 'Node.js', 'API REST'],
  },
  {
    couleur: 'sky',
    titre: 'Front-end',
    texte: { fr: 'Interfaces responsives, accessibles et rapides.', en: 'Responsive, accessible and fast interfaces.' },
    outils: ['Vue.js', 'React', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind'],
  },
  {
    couleur: 'tangerine',
    titre: { fr: 'Bases de données et DevOps', en: 'Databases and DevOps' },
    texte: { fr: 'Modélisation, versionnement et déploiement.', en: 'Data modelling, version control and deployment.' },
    outils: ['MySQL', 'PostgreSQL', 'MongoDB', 'Git / GitHub', 'Docker', 'GitHub Actions'],
  },
]
</script>

<style scoped>
.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  margin-top: 0.6rem;
  font-size: 0.95rem;
  font-weight: 500;
}
</style>
