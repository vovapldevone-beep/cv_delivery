<script setup>
const { services } = useServices()
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <h1 class="page-hero__title">Наші послуги</h1>
        <p class="page-hero__subtitle">
          Повний спектр вантажних перевезень — від економних збірних відправлень
          до міжнародної логістики з митним оформленням.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container services-page__grid">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :service="service"
          detailed
        />
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<style scoped>
.services-page__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

@media (max-width: 768px) {
  .services-page__grid {
    grid-template-columns: 1fr;
  }
}
</style>
