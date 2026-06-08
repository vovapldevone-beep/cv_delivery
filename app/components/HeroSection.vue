<script setup>
const { stats } = useStats()

const displayValues = ref(stats.map(() => '0'))

function easeOutQuart(t) {
  return 1 - (1 - t) ** 4
}

function parseStatValue(value) {
  const match = value.match(/^([\d\s.]+)(.*)$/)
  if (!match) return { num: 0, suffix: value, decimals: 0 }

  const numStr = match[1].replace(/\s/g, '')
  const suffix = match[2] || ''
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0

  return { num: parseFloat(numStr), suffix, decimals, hasSpaces: match[1].includes(' ') }
}

function formatNumber(num, decimals, hasSpaces) {
  const fixed = num.toFixed(decimals)
  if (!hasSpaces) return fixed

  const [intPart, decPart] = fixed.split('.')
  const formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return decPart ? `${formatted}.${decPart}` : formatted
}

function animateCounters() {
  const duration = 2000
  const start = performance.now()
  const parsed = stats.map((s) => parseStatValue(s.value))

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1)
    const eased = easeOutQuart(progress)

    displayValues.value = parsed.map((p) => {
      const current = p.num * eased
      return formatNumber(current, p.decimals, p.hasSpaces) + p.suffix
    })

    if (progress < 1) requestAnimationFrame(tick)
  }

  requestAnimationFrame(tick)
}

onMounted(() => {
  animateCounters()
})

function scrollToContact() {
  const el = document.getElementById('contact')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section class="hero bg-grid">
    <div class="hero__inner container">
      <div class="hero__content">
        <p class="hero__eyebrow">Вантажні перевезення по Україні</p>
        <h1 class="hero__title">
          Доставляємо<br>
          <span class="hero__title-accent">ваш вантаж</span><br>
          вчасно
        </h1>
        <p class="hero__subtitle">
          Збірні та повні вантажі, рефрижератори, негабарит та міжнародна логістика.
          8 років на ринку — 50 000+ успішних рейсів.
        </p>
        <div class="hero__actions">
          <button type="button" class="btn btn--primary" @click="scrollToContact">
            Розрахувати вартість
          </button>
          <NuxtLink to="/services" class="btn btn--ghost">
            Наші послуги
          </NuxtLink>
        </div>
      </div>

      <div class="hero__stats-panel">
        <div
          v-for="(stat, i) in stats"
          :key="stat.label"
          class="hero__stat"
          :class="{ 'hero__stat--border': i > 0 }"
        >
          <span class="hero__stat-value">{{ displayValues[i] }}</span>
          <span class="hero__stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </div>

    <div class="hero__scroll">
      <span class="hero__scroll-line" />
      <span class="hero__scroll-text">гортайте вниз</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: var(--nav-height);
}

.hero__inner {
  display: grid;
  grid-template-columns: 60% 40%;
  gap: 48px;
  align-items: center;
  padding-top: 48px;
  padding-bottom: 80px;
}

.hero__eyebrow {
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: var(--amber);
  margin-bottom: 24px;
}

.hero__title {
  font-size: clamp(64px, 8vw, 120px);
  text-transform: uppercase;
  margin-bottom: 24px;
}

.hero__title-accent {
  color: var(--amber);
}

.hero__subtitle {
  font-size: 18px;
  font-weight: 300;
  line-height: 1.7;
  max-width: 520px;
  margin-bottom: 40px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.hero__stats-panel {
  background: var(--iron);
  border: 1px solid var(--steel);
  padding: 40px 32px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
}

.hero__stat {
  padding: 24px 20px;
  text-align: center;
}

.hero__stat--border {
  border-left: 1px solid var(--steel);
}

.hero__stat:nth-child(n + 3) {
  border-top: 1px solid var(--steel);
}

.hero__stat:nth-child(3) {
  border-left: none;
}

.hero__stat-value {
  display: block;
  font-family: var(--font-heading);
  font-size: clamp(36px, 4vw, 52px);
  color: var(--amber);
  line-height: 1;
  margin-bottom: 8px;
}

.hero__stat-label {
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--silver);
}

.hero__scroll {
  position: absolute;
  bottom: 40px;
  left: var(--container-padding);
  display: flex;
  align-items: center;
  gap: 12px;
}

.hero__scroll-line {
  display: block;
  width: 2px;
  height: 48px;
  background: var(--amber);
}

.hero__scroll-text {
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--silver);
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}

@media (max-width: 900px) {
  .hero__inner {
    grid-template-columns: 1fr;
  }

  .hero__stats-panel {
    max-width: 400px;
  }
}
</style>
