<script setup>
defineProps({
  testimonial: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="testimonial-card">
    <div class="testimonial-card__stars">
      <span v-for="n in testimonial.rating" :key="n">★</span>
    </div>
    <blockquote class="testimonial-card__quote">
      «{{ testimonial.text }}»
    </blockquote>
    <footer class="testimonial-card__author">
      <strong class="testimonial-card__name">{{ testimonial.name }}</strong>
      <span class="testimonial-card__company">{{ testimonial.company }}</span>
    </footer>
  </article>
</template>

<style scoped>
.testimonial-card {
  background: var(--iron);
  border: 1px solid var(--steel);
  border-left: 3px solid var(--amber);
  padding: 32px;
  transition: border-left-width 0.3s ease, transform 0.3s ease;
}

.testimonial-card:hover {
  border-left-width: 6px;
}

.testimonial-card__stars {
  color: var(--amber);
  font-size: 16px;
  letter-spacing: 2px;
  margin-bottom: 20px;
}

.testimonial-card__quote {
  font-style: italic;
  font-size: 15px;
  line-height: 1.7;
  margin-bottom: 24px;
}

.testimonial-card__author {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.testimonial-card__name {
  font-size: 15px;
  color: var(--white);
}

.testimonial-card__company {
  font-size: 13px;
  color: var(--silver);
}
</style>
