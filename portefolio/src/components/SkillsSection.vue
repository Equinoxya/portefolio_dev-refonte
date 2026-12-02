<template>
  <section id="competences" class="section band" aria-labelledby="competences-title">
    <div class="container split">
      <header>
        <h2 id="competences-title" class="section-title">{{ t.skillsTitle }}</h2>
        <p class="section-intro">{{ t.skillsIntro }}</p>
      </header>

      <dl class="groups">
        <div v-for="g in groupes" :key="l(g.titre)" class="group">
          <dt>
            <span class="name">{{ l(g.titre) }}</span>
            <span class="hint">{{ l(g.texte) }}</span>
          </dt>
          <dd>
            <ul>
              <li v-for="s in g.outils" :key="s">{{ s }}</li>
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
import { useLang } from '../i18n.js'

const { t, l } = useLang()

const groupes = [
  {
    titre: { fr: 'IA et données', en: 'AI and data' },
    texte: {
      fr: 'Classification, NLP, vision par ordinateur et LLM exécutés en local.',
      en: 'Classification, NLP, computer vision and locally run LLMs.',
    },
    outils: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'Pandas', 'OpenCV', 'Ollama', 'Streamlit'],
  },
  {
    titre: 'Back-end',
    texte: { fr: 'API REST, ORM et architecture en couches.', en: 'REST APIs, ORMs and layered architecture.' },
    outils: ['Django', 'Flask', 'SQLAlchemy', 'Node.js', 'API REST'],
  },
  {
    titre: 'Front-end',
    texte: { fr: 'Interfaces responsives, accessibles et rapides.', en: 'Responsive, accessible and fast interfaces.' },
    outils: ['Vue.js', 'React', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind'],
  },
  {
    titre: { fr: 'Bases de données et DevOps', en: 'Databases and DevOps' },
    texte: { fr: 'Modélisation, versionnement et déploiement.', en: 'Data modelling, version control and deployment.' },
    outils: ['MySQL', 'PostgreSQL', 'MongoDB', 'Git / GitHub', 'Docker', 'GitHub Actions'],
  },
]
</script>

<style scoped>
.band {
  background: var(--paper-2);
}

.group {
  display: grid;
  grid-template-columns: minmax(0, 13rem) minmax(0, 1fr);
  gap: 0.5rem 2rem;
  padding-block: 1.5rem;
  border-top: 1px solid var(--line);
}

.group:first-child {
  padding-top: 0.25rem;
  border-top: 0;
}

.name {
  display: block;
  font-size: 1.15rem;
  font-weight: 700;
}

.hint {
  display: block;
  margin-top: 0.25rem;
  font-size: 0.875rem;
  color: var(--muted);
}

dd ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.4rem;
  font-weight: 500;
}

@media (max-width: 640px) {
  .group {
    grid-template-columns: 1fr;
  }
}
</style>
