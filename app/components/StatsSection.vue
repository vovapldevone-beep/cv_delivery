<script setup>
const { stats } = useStats()
</script>

<template>
  <section class="stats section">
    <div class="stats__inner container">
      <div
        v-for="(stat, i) in stats"
        :key="stat.label"
        class="stats__item"
        :class="{ 'stats__item--border': i > 0 }"
      >
        <span class="stats__value">{{ stat.value }}</span>
        <span class="stats__label">{{ stat.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats {
  background: var(--iron);
  padding: 64px 0;
  border-top: 1px solid var(--steel);
  border-bottom: 1px solid var(--steel);
}

.stats__inner {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.stats__item {
  text-align: center;
  padding: 16px 24px;
}

.stats__item--border {
  border-left: 1px solid var(--steel);
}

.stats__value {
  display: block;
  font-family: var(--font-heading);
  font-size: 72px;
  color: var(--amber);
  line-height: 1;
  margin-bottom: 12px;
}

.stats__label {
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--silver);
}

@media (max-width: 768px) {
  .stats__inner {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats__item:nth-child(3) {
    border-left: none;
    border-top: 1px solid var(--steel);
  }

  .stats__item:nth-child(4) {
    border-top: 1px solid var(--steel);
  }

  .stats__value {
    font-size: 48px;
  }
}
</style>
