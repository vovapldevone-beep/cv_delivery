<script setup>
const reasons = [
  {
    icon: '🚚',
    title: 'Власний автопарк',
    text: '50+ одиниць техніки — тенти, рефрижератори, платформи для негабариту.',
  },
  {
    icon: '🛡️',
    title: 'Страхування вантажу',
    text: 'Кожен рейс застрахований. Ви отримуєте поліс та акт приймання-передачі.',
  },
  {
    icon: '📍',
    title: 'GPS-трекінг онлайн',
    text: 'Відстежуйте вантаж у реальному часі через особистий кабінет або SMS-сповіщення.',
  },
  {
    icon: '⏱️',
    title: 'Досвід 8 років',
    text: 'Понад 50 000 рейсів без критичних інцидентів. Знаємо маршрути та нюанси.',
  },
  {
    icon: '📞',
    title: 'Цілодобова підтримка',
    text: 'Менеджер на зв\'язку 24/7. Водій, диспетчер — завжди можна дізнатися статус.',
  },
  {
    icon: '📋',
    title: 'Документи та митниця',
    text: 'CMR, TIR, митне оформлення — беремо на себе всю документальну частину.',
  },
]

const sectionRef = ref(null)
const visible = ref(false)

onMounted(() => {
  if (!sectionRef.value) return

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.1 },
  )

  observer.observe(sectionRef.value)
  onUnmounted(() => observer.disconnect())
})
</script>

<template>
  <section ref="sectionRef" class="why section">
    <div class="container">
      <div class="section-heading">
        <h2 class="section-heading__title">Чому обирають нас</h2>
        <span class="section-heading__underline" />
        <p class="section-heading__subtitle">
          Ми будуємо логістику на прозорості, надійності та досвіді.
        </p>
      </div>

      <div class="why__grid">
        <div
          v-for="(reason, i) in reasons"
          :key="reason.title"
          class="why__item reveal"
          :class="{ 'is-visible': visible }"
          :style="{ transitionDelay: `${i * 0.1}s` }"
        >
          <span class="why__icon">{{ reason.icon }}</span>
          <h3 class="why__title">{{ reason.title }}</h3>
          <p class="why__text">{{ reason.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.why__item {
  padding: 32px;
  background: var(--iron);
  border: 1px solid var(--steel);
}

.why__icon {
  display: block;
  font-size: 28px;
  margin-bottom: 16px;
  filter: sepia(1) saturate(3) hue-rotate(5deg);
}

.why__title {
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 600;
  color: var(--white);
  margin-bottom: 10px;
}

.why__text {
  font-size: 14px;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .why__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .why__grid {
    grid-template-columns: 1fr;
  }
}
</style>
