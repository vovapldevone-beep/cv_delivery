<script setup>
const steps = [
  {
    num: '01',
    title: 'Заявка',
    desc: 'Залишаєте заявку на сайті або телефонуєте менеджеру. Описуєте маршрут, тип та вагу вантажу.',
  },
  {
    num: '02',
    title: 'Розрахунок',
    desc: 'Прораховуємо вартість за 30 хвилин. Надсилаємо комерційну пропозицію з усіма умовами.',
  },
  {
    num: '03',
    title: 'Завантаження',
    desc: 'Призначаємо транспорт та водія. Завантажуємо вантаж, оформлюємо документи та страховку.',
  },
  {
    num: '04',
    title: 'Доставка',
    desc: 'Відстежуєте вантаж онлайн. Доставляємо вчасно, передаємо документи та акт приймання.',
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
  <section ref="sectionRef" class="how section section--angled">
    <div class="container">
      <div class="section-heading">
        <h2 class="section-heading__title">Як це працює</h2>
        <span class="section-heading__underline" />
        <p class="section-heading__subtitle">
          Чотири простих кроки від заявки до доставки вашого вантажу.
        </p>
      </div>

      <div class="how__steps">
        <div
          v-for="(step, i) in steps"
          :key="step.num"
          class="how__step reveal"
          :class="{ 'is-visible': visible }"
          :style="{ transitionDelay: `${i * 0.15}s` }"
        >
          <span class="how__step-bg">{{ step.num }}</span>
          <span class="how__step-num">{{ step.num }}</span>
          <h3 class="how__step-title">{{ step.title }}</h3>
          <p class="how__step-desc">{{ step.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how {
  background: var(--iron);
}

.how__steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  position: relative;
}

.how__steps::before {
  content: '';
  position: absolute;
  top: 48px;
  left: 12%;
  right: 12%;
  height: 0;
  border-top: 2px dashed var(--amber);
  opacity: 0.5;
}

.how__step {
  position: relative;
  padding: 24px 16px;
  text-align: center;
}

.how__step-bg {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-heading);
  font-size: 100px;
  color: var(--white);
  opacity: 0.04;
  line-height: 1;
  pointer-events: none;
}

.how__step-num {
  display: block;
  font-family: var(--font-heading);
  font-size: 32px;
  color: var(--amber);
  margin-bottom: 16px;
  position: relative;
}

.how__step-title {
  font-family: var(--font-body);
  font-size: 18px;
  font-weight: 600;
  color: var(--white);
  margin-bottom: 12px;
  position: relative;
}

.how__step-desc {
  font-size: 14px;
  line-height: 1.6;
  position: relative;
}

@media (max-width: 768px) {
  .how__steps {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .how__steps::before {
    display: none;
  }

  .how__step {
    text-align: left;
    padding-left: 0;
  }

  .how__step-bg {
    left: 0;
    transform: none;
  }
}
</style>
