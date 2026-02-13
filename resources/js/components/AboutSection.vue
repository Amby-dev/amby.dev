<template>
  <section id="about">
    <div class="section-label">About</div>
    <div class="about-content reveal" ref="content">
      <p>
        I'm a fullstack developer with a backend focus and <strong>8 years' experience</strong> building
        web applications in the marketing and financial industries. My day-to-day
        is PHP and Laravel, architecting scalable systems, optimising queries, and
        working with real-time data processing at scale.
      </p>
      <p>
        Outside of work, I build tools that interest me, whether that's a
        full-stack onboarding app or a stock data analysis tool. I like solving
        problems cleanly and learning by building.
      </p>
      <div class="about-detail">
        <div class="about-detail-item" v-for="item in details" :key="item.label">
          <span class="about-detail-label">{{ item.label }}</span>
          <span class="about-detail-value">{{ item.value }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const content = ref(null);

const details = [
  { label: 'Location', value: 'Ayr, Scotland' },
  { label: 'Education', value: 'BSc Web & Mobile Dev (First Class)' },
  { label: 'Experience', value: '8+ years' },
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

  if (content.value) {
    observer.observe(content.value);
  }
});
</script>

<style scoped>
.about-content {
  max-width: 580px;
}

.about-content p {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--text);
}

.about-content p + p { margin-top: 1.25rem; }

.about-content strong {
  color: var(--white);
  font-weight: 500;
}

.about-detail {
  margin-top: 2.5rem;
  display: flex;
  gap: 3rem;
}

.about-detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.about-detail-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.about-detail-value {
  font-size: 0.9rem;
  color: var(--white);
}

@media (max-width: 640px) {
  .about-detail { flex-direction: column; gap: 1.5rem; }
}
</style>
