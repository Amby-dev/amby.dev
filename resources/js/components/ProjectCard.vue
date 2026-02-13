<template>
  <div class="project-card reveal" ref="card">
    <div class="project-content">
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
      <div class="tag-row">
        <span class="tag" v-for="tag in tags" :key="tag">{{ tag }}</span>
      </div>
      <div class="project-actions">
        <template v-for="action in actions" :key="action.label">
          <router-link
            v-if="action.route"
            :to="action.route"
            class="project-action"
          >{{ action.label }} &rarr;</router-link>
          <a
            v-else
            :href="action.url"
            :target="action.external ? '_blank' : undefined"
            :rel="action.external ? 'noopener noreferrer' : undefined"
            class="project-action"
          >{{ action.label }} &rarr;</a>
        </template>
      </div>
    </div>
    <div class="project-image">
      <img v-if="image" :src="image" :alt="title" />
      <div v-else class="project-image-placeholder">Screenshot</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

defineProps({
  title: String,
  description: String,
  tags: Array,
  actions: Array,
  image: String,
});

const card = ref(null);

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  if (card.value) {
    observer.observe(card.value);
  }
});
</script>

<style scoped>
.project-card {
  background: var(--bg-raised);
  border: 1px solid var(--border);
  border-radius: 16px;
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1fr 50%;
  min-height: 280px;
}

.project-content {
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.project-image {
  position: relative;
  overflow: hidden;
  clip-path: polygon(20% 0, 100% 0, 100% 100%, 0% 100%);
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.project-image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #16161a 0%, #1a1a22 50%, #1e1e28 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-muted);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.project-image::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 60%;
  height: 100%;
  background: linear-gradient(to right, var(--bg-raised) 0%, transparent 100%);
  pointer-events: none;
  z-index: 1;
}

.project-card h3 {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 400;
  color: var(--white);
  margin-bottom: 0.75rem;
}

.project-card p {
  color: var(--text);
  font-size: 0.95rem;
  line-height: 1.7;
  max-width: 580px;
  margin-bottom: 1.5rem;
}

.project-actions {
  display: flex;
  gap: 1.5rem;
  margin-top: 1.25rem;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  padding: 0.35rem 0.75rem;
  border-radius: 100px;
  background: rgba(200, 180, 255, 0.06);
  color: var(--accent);
  border: 1px solid rgba(200, 180, 255, 0.1);
}

.project-action {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--white);
  border-bottom: 1px solid var(--border);
  padding-bottom: 2px;
  transition: border-color 0.3s, color 0.3s;
  width: fit-content;
}

.project-action:hover {
  border-color: var(--accent);
  color: var(--accent);
}

@media (max-width: 700px) {
  .project-card {
    grid-template-columns: 1fr;
  }
  .project-image {
    clip-path: none;
    height: 180px;
    order: -1;
  }
  .project-image::after {
    width: 100%;
    height: 60%;
    top: auto;
    bottom: 0;
    background: linear-gradient(to top, var(--bg-raised) 0%, transparent 100%);
  }
}

@media (max-width: 640px) {
  .project-content { padding: 1.75rem; }
}
</style>
