<template>
  <div>
    <HeroSection />
    <StatsSection />
    <ServicesSection />
    <HowItWorksSection />
    <WhyUsSection />
    <CoverageMapSection />
    <TestimonialsSection />
    <CtaSection />
    <section id="contact" class="contact-home section">
      <div class="container">
        <div class="contact-home__grid">
          <div class="contact-home__info">
            <h2 class="section-heading__title">Залишити заявку</h2>
            <span class="section-heading__underline" />
            <p class="contact-home__text">
              Заповніть форму — наш менеджер розрахує вартість та зв'яжеться з вами
              протягом 30 хвилин у робочий час.
            </p>
            <ul class="contact-home__details">
              <li><strong>Телефон:</strong> <a href="tel:+380441234567">+38 (044) 123-45-67</a></li>
              <li><strong>Email:</strong> <a href="mailto:info@kargoua.com">info@kargoua.com</a></li>
              <li><strong>Адреса:</strong> м. Київ, вул. Промислова, 14</li>
            </ul>
          </div>
          <div class="contact-home__form">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-home {
  background: var(--coal);
  border-top: 1px solid var(--steel);
}

.contact-home__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

.contact-home__text {
  margin-top: 20px;
  font-size: 16px;
  line-height: 1.7;
  margin-bottom: 32px;
}

.contact-home__details {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 15px;
}

.contact-home__details strong {
  color: var(--white);
  font-weight: 500;
}

.contact-home__details a:hover {
  color: var(--amber);
}

@media (max-width: 768px) {
  .contact-home__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>
