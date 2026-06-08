<script setup>
function scrollToContact() {
  const el = document.getElementById('contact')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
  else navigateTo('/contact')
}
</script>

<template>
  <section class="cta section noise-overlay">
    <div class="cta__inner container">
      <h2 class="cta__title">Готові відправити вантаж?</h2>
      <p class="cta__subtitle">
        Залиште заявку — розрахуємо вартість за 30 хвилин. Без зобов'язань.
      </p>
      <div class="cta__actions">
        <button type="button" class="btn btn--dark" @click="scrollToContact">
          Розрахувати вартість
        </button>
        <a href="tel:+380441234567" class="btn btn--dark">
          Зателефонувати
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  background: var(--amber);
  padding: 80px 0;
  text-align: center;
}

.cta__inner {
  position: relative;
  z-index: 1;
}

.cta__title {
  font-size: clamp(40px, 5vw, 64px);
  color: var(--coal);
  text-transform: uppercase;
  margin-bottom: 16px;
}

.cta__subtitle {
  font-size: 18px;
  font-weight: 400;
  color: var(--coal);
  opacity: 0.85;
  max-width: 520px;
  margin: 0 auto 32px;
}

.cta__actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 16px;
}
</style>
