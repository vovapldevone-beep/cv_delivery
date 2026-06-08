<script setup>
const { testimonials } = useTestimonials()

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
  <section ref="sectionRef" class="testimonials section">
    <div class="container">
      <div class="section-heading">
        <h2 class="section-heading__title">Відгуки клієнтів</h2>
        <span class="section-heading__underline" />
        <p class="section-heading__subtitle">
          Нам довіряють агробізнес, ритейл, будівельні та промислові компанії.
        </p>
      </div>

      <div class="testimonials__grid">
        <div
          v-for="(item, i) in testimonials"
          :key="item.id"
          class="reveal"
          :class="{ 'is-visible': visible }"
          :style="{ transitionDelay: `${i * 0.1}s` }"
        >
          <TestimonialCard :testimonial="item" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media (max-width: 768px) {
  .testimonials__grid {
    grid-template-columns: 1fr;
  }
}
</style>
