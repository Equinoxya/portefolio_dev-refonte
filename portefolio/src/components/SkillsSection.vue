<template>
  <section id="competences" class="section" aria-labelledby="competences-title">
    <div class="container">
      <header class="section-head">
        <h2 id="competences-title" class="section-title">{{ t.skillsTitle }}</h2>
        <p class="section-intro">{{ t.skillsIntro }}</p>
      </header>

      <ul class="groups">
        <li v-for="g in groupes" :key="l(g.titre)" class="group block" :style="{ '--c': `var(--${g.couleur})` }">
          <h3><span class="dot" aria-hidden="true"></span>{{ l(g.titre) }}</h3>
          <p>{{ l(g.texte) }}</p>
          <ul class="slots" :aria-label="t.techLabel">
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
.groups {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
  gap: 1.5rem;
}

.group {
  padding: 1.25rem 1.25rem 1.4rem;
  border-top: 10px solid var(--c);
}

h3 {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.35rem;
}

.dot {
  flex-shrink: 0;
  width: 0.9rem;
  height: 0.9rem;
  border: 2px solid var(--line);
  border-radius: 4px;
  background: var(--c);
  transform: rotate(45deg);
}

.group > p {
  margin-top: 0.4rem;
  font-size: 0.925rem;
  color: var(--muted);
}

/* Les outils rangés comme des cases d'inventaire */
.slots {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
}

.slots li {
  padding: 0.2rem 0.6rem;
  border: 2px solid var(--line);
  border-radius: 8px;
  background: var(--soft);
  font-size: 0.85rem;
  font-weight: 700;
}
</style>
