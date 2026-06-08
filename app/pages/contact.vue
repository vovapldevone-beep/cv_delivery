<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <h1 class="page-hero__title">Контакти</h1>
        <p class="page-hero__subtitle">
          Зв'яжіться з нами для розрахунку вартості або консультації.
          Працюємо цілодобово, без вихідних.
        </p>
      </div>
    </section>

    <section class="section contact-page">
      <div class="container contact-page__grid">
        <div class="contact-page__info">
          <h2 class="section-heading__title">Як нас знайти</h2>
          <span class="section-heading__underline" />

          <div class="contact-page__block">
            <h3>Офіс</h3>
            <p>м. Київ, вул. Промислова, 14<br>офіс 302, 03058</p>
          </div>

          <div class="contact-page__block">
            <h3>Телефон</h3>
            <p>
              <a href="tel:+380441234567">+38 (044) 123-45-67</a><br>
              <a href="tel:+380671234567">+38 (067) 123-45-67</a>
            </p>
          </div>

          <div class="contact-page__block">
            <h3>Email</h3>
            <p>
              <a href="mailto:info@kargoua.com">info@kargoua.com</a><br>
              <a href="mailto:logistics@kargoua.com">logistics@kargoua.com</a>
            </p>
          </div>

          <div class="contact-page__block">
            <h3>Графік роботи</h3>
            <p>Диспетчерська: цілодобово<br>Офіс: Пн–Пт 9:00–18:00</p>
          </div>
        </div>

        <div class="contact-page__form">
          <h2 class="section-heading__title">Форма заявки</h2>
          <span class="section-heading__underline" />
          <p class="contact-page__form-desc">
            Заповніть поля нижче — ми розрахуємо вартість та передзвонимо.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-page__grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 64px;
  align-items: start;
}

.contact-page__block {
  margin-top: 32px;
}

.contact-page__block h3 {
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--amber);
  margin-bottom: 8px;
}

.contact-page__block p {
  font-size: 15px;
  line-height: 1.8;
}

.contact-page__block a:hover {
  color: var(--amber);
}

.contact-page__form-desc {
  margin: 16px 0 32px;
  font-size: 15px;
}

@media (max-width: 768px) {
  .contact-page__grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }
}
</style>
