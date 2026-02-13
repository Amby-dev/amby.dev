<template>
  <div class="blog-page">
    <nav class="blog-nav">
      <router-link to="/" class="back-link">&larr; Back</router-link>
    </nav>

    <header class="blog-header">
      <div class="tag-row" v-if="tags && tags.length">
        <span class="tag" v-for="tag in tags" :key="tag">{{ tag }}</span>
      </div>
      <h1>{{ title }}</h1>
      <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
    </header>

    <div class="hero-image" v-if="image">
      <img :src="image" :alt="title" />
    </div>

    <div class="blog-content">
      <slot />
    </div>

    <footer class="blog-footer">
      <router-link to="/" class="back-link">&larr; Back to home</router-link>
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';

const props = defineProps({
  title: { type: String, required: true },
  subtitle: String,
  image: String,
  tags: Array,
});

onMounted(() => {
  document.title = `${props.title} — Amby.dev`;
});
</script>

<style scoped>
.blog-page {
  max-width: 860px;
  margin: 0 auto;
  padding: 0 2rem 4rem;
}

.blog-nav {
  padding: 2rem 0;
}

.back-link {
  font-size: 0.85rem;
  color: var(--text-muted);
  transition: color 0.3s;
}

.back-link:hover {
  color: var(--accent);
}

.blog-header {
  margin-bottom: 2.5rem;
}

.blog-header h1 {
  font-family: var(--font-display);
  font-size: 2.75rem;
  font-weight: 400;
  color: var(--white);
  line-height: 1.2;
  margin-bottom: 0.75rem;
}

.subtitle {
  font-size: 1.1rem;
  color: var(--text);
  line-height: 1.7;
  max-width: 680px;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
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

.hero-image {
  margin-bottom: 2.5rem;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border);
}

.hero-image img {
  width: 100%;
  display: block;
}

.blog-content {
  max-width: 680px;
}

.blog-footer {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
}

@media (max-width: 640px) {
  .blog-page { padding: 0 1.25rem 3rem; }
  .blog-header h1 { font-size: 2rem; }
}
</style>
