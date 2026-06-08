<script setup>
defineProps({
  service: {
    type: Object,
    required: true,
  },
  detailed: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <article class="service-card">
    <div class="service-card__top">
      <span class="service-card__icon">{{ service.icon }}</span>
      <h3 class="service-card__title">{{ service.title }}</h3>
    </div>
    <p class="service-card__short">{{ service.short }}</p>
    <p v-if="detailed" class="service-card__desc">{{ service.desc }}</p>
    <div class="service-card__features">
      <span v-for="feature in service.features" :key="feature" class="service-card__tag">
        {{ feature }}
      </span>
    </div>
    <div class="service-card__footer">
      <span class="service-card__price">{{ service.price }}</span>
      <NuxtLink to="/services" class="service-card__link">Детальніше →</NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.service-card {
  background: var(--iron);
  border: 1px solid var(--steel);
  border-top: 1px solid var(--steel);
  padding: 32px;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s ease, border-top 0.3s ease, box-shadow 0.3s ease;
  position: relative;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 0;
  background: var(--amber);
  transition: height 0.3s ease;
}

.service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.service-card:hover::before {
  height: 3px;
}

.service-card__top {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.service-card__icon {
  font-size: 32px;
  filter: sepia(1) saturate(3) hue-rotate(5deg);
}

.service-card__title {
  font-size: 28px;
  text-transform: uppercase;
}

.service-card__short {
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 16px;
  flex: 1;
}

.service-card__desc {
  font-size: 14px;
  line-height: 1.7;
  margin-bottom: 16px;
  color: var(--silver);
}

.service-card__features {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.service-card__tag {
  font-size: 11px;
  padding: 4px 10px;
  border: 1px solid var(--steel);
  color: var(--silver);
  text-transform: lowercase;
}

.service-card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--steel);
  margin-top: auto;
}

.service-card__price {
  font-size: 14px;
  font-weight: 600;
  color: var(--amber);
}

.service-card__link {
  font-size: 13px;
  font-weight: 500;
  color: var(--white);
  transition: color 0.2s ease;
}

.service-card__link:hover {
  color: var(--amber);
}
</style>
