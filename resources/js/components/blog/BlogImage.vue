<template>
  <figure class="blog-image">
    <div class="blog-image__wrapper">
      <img :src="src" :alt="alt" />
      <button class="blog-image__expand" @click="open = true" aria-label="Expand image">
        <svg width="20" height="20" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
    <figcaption v-if="caption">{{ caption }}</figcaption>
    <button class="blog-image__expand-text" @click="open = true">Expand Image</button>
  </figure>

  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="blog-image-modal" @click.self="open = false">
        <button class="blog-image-modal__close" @click="open = false" aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
        <img :src="src" :alt="alt" class="blog-image-modal__img" />
        <p v-if="caption" class="blog-image-modal__caption">{{ caption }}</p>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  caption: String,
});

const open = ref(false);

watch(open, (isOpen) => {
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

function onKeydown(e) {
  if (e.key === 'Escape') open.value = false;
}

watch(open, (isOpen) => {
  if (isOpen) {
    document.addEventListener('keydown', onKeydown);
  } else {
    document.removeEventListener('keydown', onKeydown);
  }
});
</script>

<style scoped>
.blog-image {
  margin: 2rem 0;
}

.blog-image__wrapper {
  position: relative;
}

.blog-image__wrapper img {
  width: 100%;
  border-radius: 12px;
  border: 1px solid var(--border);
  display: block;
}

.blog-image__expand {
  position: absolute;
  bottom: 0.6rem;
  right: 0.6rem;
  background: rgba(10, 10, 12, 0.75);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text-muted);
  padding: 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease, background 0.2s ease;
}

.blog-image__expand:hover {
  color: var(--white);
  background: rgba(10, 10, 12, 0.9);
}

.blog-image__expand-text {
  display: block;
  margin: 0.35rem auto 0;
  background: none;
  border: none;
  font-size: 0.8rem;
  color: var(--text-muted);
  font-family: var(--font-mono);
  cursor: pointer;
  transition: color 0.2s ease;
}

.blog-image__expand-text:hover {
  color: var(--white);
}

.blog-image figcaption {
  margin-top: 0.75rem;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-align: center;
  font-family: var(--font-mono);
}

/* Modal */
.blog-image-modal {
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(10, 10, 12, 0.85);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  cursor: zoom-out;
}

.blog-image-modal__close {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  background: none;
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--text-muted);
  padding: 0.4rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
}

.blog-image-modal__close:hover {
  color: var(--white);
}

.blog-image-modal__img {
  max-width: 90vw;
  max-height: 80vh;
  border-radius: 12px;
  border: 1px solid var(--border);
  object-fit: contain;
  cursor: default;
}

.blog-image-modal__caption {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: var(--text-muted);
  font-family: var(--font-mono);
  text-align: center;
}

/* Transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
