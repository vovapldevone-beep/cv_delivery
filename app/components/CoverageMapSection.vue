<script setup>
const highlighted = ['Київ', 'Львів', 'Одеса', 'Харків', 'Дніпро']

const cities = [
  'Київ', 'Львів', 'Одеса', 'Харків', 'Дніпро', 'Запоріжжя', 'Вінниця',
  'Полтава', 'Чернігів', 'Суми', 'Тернопіль', 'Івано-Франківськ', 'Ужгород',
  'Рівне', 'Луцьк', 'Черкаси', 'Кропивницький', 'Миколаїв', 'Херсон',
  'Житомир', 'Кременчук', 'Біла Церква', 'Кам\'янське', 'Маріуполь',
  'Бровари', 'Кам\'янець-Подільський', 'Умань', 'Конотоп', 'Шостка',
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
  <section id="coverage" ref="sectionRef" class="coverage section">
    <div class="container">
      <div class="section-heading">
        <h2 class="section-heading__title">Географія покриття</h2>
        <span class="section-heading__underline" />
        <p class="section-heading__subtitle">
          Доставляємо по всій Україні — від великих міст до обласних центрів та промислових зон.
        </p>
      </div>

      <div class="coverage__tags reveal" :class="{ 'is-visible': visible }">
        <span
          v-for="city in cities"
          :key="city"
          class="tag"
          :class="{ 'tag--highlight': highlighted.includes(city) }"
        >
          {{ city }}
        </span>
      </div>

      <p class="coverage__international reveal" :class="{ 'is-visible': visible }">
        <strong>Міжнародні напрямки:</strong>
        країни ЄС, Туреччина, Польща, Молдова — повний цикл логістики з митним оформленням.
      </p>
    </div>
  </section>
</template>

<style scoped>
.coverage {
  background: var(--iron);
  border-top: 1px solid var(--steel);
  border-bottom: 1px solid var(--steel);
}

.coverage__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 40px;
}

.coverage__international {
  font-size: 15px;
  line-height: 1.7;
  padding: 24px;
  border: 1px solid var(--steel);
  background: var(--coal);
}

.coverage__international strong {
  color: var(--amber);
  font-weight: 600;
}
</style>
