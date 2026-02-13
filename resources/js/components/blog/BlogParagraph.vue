<template>
  <div class="blog-paragraph">
    <h2 v-if="heading">{{ heading }}</h2>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  heading: String,
});
</script>

<style scoped>
.blog-paragraph {
  margin-bottom: 2.5rem;
}

.blog-paragraph h2 {
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 400;
  color: var(--white);
  margin-bottom: 1rem;
}

.blog-paragraph :deep(p) {
  color: var(--text);
  font-size: 0.95rem;
  line-height: 1.8;
  margin-bottom: 1rem;
}

.blog-paragraph :deep(p:last-child) {
  margin-bottom: 0;
}

.blog-paragraph :deep(strong) {
  color: var(--white);
  font-weight: 600;
}

.blog-paragraph :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.85em;
  background: var(--bg-raised);
  border: 1px solid var(--border);
  padding: 0.15em 0.4em;
  border-radius: 4px;
  color: var(--accent);
}

.blog-paragraph :deep(a) {
  color: var(--accent);
  border-bottom: 1px solid transparent;
  transition: border-color 0.3s;
}

.blog-paragraph :deep(a:hover) {
  border-bottom-color: var(--accent);
}

.blog-paragraph :deep(ul),
.blog-paragraph :deep(ol) {
  color: var(--text);
  font-size: 0.95rem;
  line-height: 1.8;
  padding-left: 1.5rem;
  margin-bottom: 1rem;
}

.blog-paragraph :deep(li) {
  margin-bottom: 0.25rem;
}

.blog-paragraph :deep(pre) {
  background: var(--bg-raised);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1.25rem;
  overflow-x: auto;
  margin-bottom: 1rem;
}

.blog-paragraph :deep(pre code) {
  background: none;
  border: none;
  padding: 0;
  font-size: 0.85rem;
  color: var(--text);
}
</style>
