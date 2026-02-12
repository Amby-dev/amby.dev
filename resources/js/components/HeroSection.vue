<template>
  <section class="hero">
    <span class="hero-label">Backend Developer</span>
    <h1>Andy Franklin</h1>
    <p class="hero-desc">
      Building tools for productivity and finance — backend-first,
      with a focus on clean architecture and practical problem-solving.
    </p>
    <div class="hero-links">
      <a href="#projects" class="primary">View Projects</a>
      <a href="https://github.com/yourusername" target="_blank">GitHub &rarr;</a>
      <a href="mailto:andyfranklin1993@gmail.com">Email &rarr;</a>
    </div>
    <div class="scroll-hint">
      <div class="scroll-line"></div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  border: none;
  padding: 0;
}

.hero-label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
  opacity: 0;
  animation: fadeUp 0.6s ease forwards;
  animation-delay: 0.2s;
}

.hero h1 {
  font-family: var(--font-display);
  font-size: clamp(3rem, 8vw, 5.5rem);
  font-weight: 400;
  line-height: 1.05;
  color: var(--white);
  letter-spacing: -0.02em;
  opacity: 0;
  animation: fadeUp 0.8s ease forwards;
  animation-delay: 0.4s;
}

.hero-desc {
  margin-top: 1.75rem;
  font-size: 1.1rem;
  color: var(--text);
  max-width: 520px;
  line-height: 1.7;
  opacity: 0;
  animation: fadeUp 0.8s ease forwards;
  animation-delay: 0.6s;
}

.hero-links {
  margin-top: 2.5rem;
  display: flex;
  gap: 2rem;
  align-items: center;
  opacity: 0;
  animation: fadeUp 0.8s ease forwards;
  animation-delay: 0.8s;
}

.hero-links a {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-muted);
  transition: color 0.3s;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.hero-links a:hover { color: var(--white); }

.hero-links a.primary {
  color: var(--white);
  border-bottom: 1px solid var(--border);
  padding-bottom: 2px;
}
.hero-links a.primary:hover { border-color: var(--white); }

.scroll-hint {
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-muted);
  font-size: 0.7rem;
  font-family: var(--font-mono);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  opacity: 0;
  animation: fadeUp 0.6s ease forwards;
  animation-delay: 1.2s;
}

.scroll-line {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, var(--text-muted), transparent);
  animation: pulse 2s ease-in-out infinite;
}
</style>
