<template>
  <footer>
    <span>&copy; 2026 Andy Franklin</span>
    <nav>
      <a href="https://github.com/Amby-dev">GitHub</a>
      <a href="https://uk.linkedin.com/in/ambyfranklin">LinkedIn</a>
    </nav>
  </footer>
</template>

<style scoped>
footer {
  padding: 3rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: var(--text-muted);
}

footer nav { display: flex; gap: 2rem; }
footer a { transition: color 0.3s; }
footer a:hover { color: var(--white); }

@media (max-width: 640px) {
  footer { flex-direction: column; gap: 1rem; text-align: center; }
  footer nav { justify-content: center; }
}
</style>
