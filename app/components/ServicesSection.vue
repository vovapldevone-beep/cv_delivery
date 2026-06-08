<script setup>
const { services } = useServices()

const gridRef = ref(null)
const visible = ref(false)

onMounted(() => {
  if (!gridRef.value) return

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.1 },
  )

  observer.observe(gridRef.value)
  onUnmounted(() => observer.disconnect())
})
</script>

<template>
  <section class="services section">
    <div class="container">
      <div class="section-heading">
        <h2 class="section-heading__title">Наші послуги</h2>
        <span class="section-heading__underline" />
        <p class="section-heading__subtitle">
          Повний спектр логістичних рішень — від збірних вантажів до міжнародних перевезень.
        </p>
      </div>

      <div ref="gridRef" class="services__grid">
        <div
          v-for="(service, i) in services"
          :key="service.id"
          class="reveal"
          :class="{ 'is-visible': visible }"
          :style="{ transitionDelay: `${i * 0.1}s` }"
        >
          <ServiceCard :service="service" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media (max-width: 900px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .services__grid {
    grid-template-columns: 1fr;
  }
}
</style>
