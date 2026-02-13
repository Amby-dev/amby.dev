<template>
  <section id="projects">
    <div class="section-label">Projects</div>
    <div class="projects-grid">
      <ProjectCard
        v-for="project in projects"
        :key="project.title"
        :title="project.title"
        :description="project.description"
        :tags="project.tags"
        :actions="project.actions"
        :image="project.image"
      />
    </div>
  </section>
</template>

<script setup>
import ProjectCard from './ProjectCard.vue';

const projects = [
  {
    title: 'Checklist Onboarding App',
    description:
      'A full-stack onboarding application with customisable checklists and user progress tracking. Designed to guide new users through setup workflows with a step-by-step interface.',
    tags: ['Symfony', 'React'],
    actions: [
      { label: 'Read more', route: '/projects/checklist' },
      { label: 'Visit', url: 'https://checklistsmadesimple.com', external: true },
    ],
    image: '/static/checklistsmadesimple.png',
  },
  {
    title: 'Stock Data Analysis Tool',
    description:
      'A personal tool for analysing financial stock data, integrating with external APIs for market data and experimenting with hyper-parameter optimisation for analysis models.',
    tags: ['Symfony', 'React', 'Python'],
    actions: [
      { label: 'Read more', route: '/projects/stock-analysis' },
    ],
    image: '/static/tgcstockscreener.png',
  },
  {
    title: 'Knowledge Base Chat Bot',
    description:
      'A conversational RAG app that crawls knowledge sources, generates vector embeddings via OpenAI, and stores them in PostgreSQL with pgvector for semantic retrieval. Users can chat with an AI assistant that provides contextual answers grounded in the knowledge base.',
    tags: ['Laravel', 'Livewire', 'OpenAI API'],
    actions: [
        { label: 'Read more', route: '/projects/knowledge-base' },
        { label: 'GitHub', url: 'https://github.com/Amby-dev/livewire-rag', external: true },
    ],
    image: '/static/livewire-rag.png',
  },
];
</script>

<style scoped>
.projects-grid {
  display: grid;
  gap: 2rem;
}
</style>
