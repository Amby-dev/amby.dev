<template>
  <section id="stack">
    <div class="section-label">Technical Skills</div>
    <div class="stack-list reveal" ref="grid">
      <span class="stack-item" v-for="item in stack" :key="item">{{ item }}</span>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const grid = ref(null);

const stack = [
  'PHP', 'Laravel', 'Symfony', 'JavaScript', 'MySQL',
  'Docker', 'Vue.js', 'React', 'OpenAI API', 'Git',
  'PHPUnit', 'Behat',
];

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  if (grid.value) {
    observer.observe(grid.value);
  }
});
</script>

<style scoped>
.stack-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.stack-item {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--white);
  padding: 0.4rem 1rem;
  border-radius: 100px;
  background: var(--bg-raised);
  border: 1px solid var(--border);
}
</style>
