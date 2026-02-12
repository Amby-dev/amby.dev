<template>
  <section id="stack">
    <div class="section-label">Tech Stack</div>
    <div class="stack-grid reveal" ref="grid">
      <div class="stack-item" v-for="item in stack" :key="item.name">
        <div class="stack-icon">{{ item.icon }}</div>
        <div class="stack-info">
          <div class="stack-name">{{ item.name }}</div>
          <div class="stack-note" v-if="item.note">{{ item.note }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const grid = ref(null);

const stack = [
  { icon: 'PHP', name: 'PHP', note: '8 years' },
  { icon: 'Lv', name: 'Laravel', note: 'Primary framework' },
  { icon: 'Sf', name: 'Symfony', note: 'Primary framework' },
  { icon: 'JS', name: 'JavaScript', note: null },
  { icon: 'My', name: 'MySQL', note: null },
  { icon: 'Dk', name: 'Docker', note: null },
  { icon: 'Vu', name: 'Vue.js', note: 'Familiar' },
  { icon: 'Re', name: 'React', note: 'Familiar' },
  { icon: 'AI', name: 'OpenAI API', note: 'RAG / Typesense' },
  { icon: 'Gt', name: 'Git', note: null },
  { icon: 'PU', name: 'PHPUnit', note: 'Testing' },
  { icon: 'Bh', name: 'Behat', note: 'BDD Testing' },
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
.stack-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1px;
  background: var(--border);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
}

.stack-item {
  background: var(--bg);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  transition: background 0.3s;
}

.stack-item:hover { background: var(--bg-raised); }

.stack-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--bg-raised);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 500;
  color: var(--accent);
  flex-shrink: 0;
}

.stack-info { flex: 1; min-width: 0; }

.stack-name {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--white);
}

.stack-note {
  font-size: 0.7rem;
  color: var(--text-muted);
  margin-top: 0.15rem;
}

@media (max-width: 640px) {
  .stack-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
