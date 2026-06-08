<script setup>
const team = [
  {
    name: 'Віктор Шевченко',
    role: 'Генеральний директор',
    bio: '15 років у логістиці. Заснував КаргоУА у 2017 році з місією зробити вантажні перевезення прозорими та надійними.',
  },
  {
    name: 'Олена Мельник',
    role: 'Комерційний директор',
    bio: 'Відповідає за роботу з ключовими клієнтами та розвиток нових напрямків — рефрижератори та міжнародна логістика.',
  },
  {
    name: 'Дмитро Бондар',
    role: 'Начальник автопарку',
    bio: 'Керує парком 50+ одиниць техніки. Забезпечує технічну справність та своєчасне призначення транспорту.',
  },
  {
    name: 'Ірина Кравчук',
    role: 'Керівник логістики',
    bio: 'Планує маршрути, оптимізує завантаження та контролює дотримання термінів на кожному рейсі.',
  },
]
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="container">
        <h1 class="page-hero__title">Про компанію</h1>
        <p class="page-hero__subtitle">
          КаргоУА — українська логістична компанія, яка з 2017 року забезпечує
          надійні вантажні перевезення по всій країні та за кордон.
        </p>
      </div>
    </section>

    <section class="section about-story">
      <div class="container about-story__grid">
        <div>
          <h2 class="section-heading__title">Наша історія</h2>
          <span class="section-heading__underline" />
        </div>
        <div class="about-story__text">
          <p>
            Ми починали з трьох автомобілів та амбіцією змінити підхід до вантажних перевезень
            в Україні. Сьогодні — це команда 80+ фахівців, власний автопарк та понад 1 200
            постійних клієнтів.
          </p>
          <p>
            Наш принцип простий: кожен вантаж — це відповідальність. Ми не обіцяємо
            неможливого, але завжди виконуємо те, що пообіцяли. GPS-трекінг, страхування,
            прозора ціна — це не опції, а стандарт нашої роботи.
          </p>
          <p>
            Працюємо з агробізнесом, харчовою промисловістю, будівельними компаніями,
            e-commerce та промисловими підприємствами. Розуміємо специфіку кожної галузі
            та пропонуємо рішення під конкретні задачі.
          </p>
        </div>
      </div>
    </section>

    <section class="section about-values">
      <div class="container">
        <div class="section-heading">
          <h2 class="section-heading__title">Наші цінності</h2>
          <span class="section-heading__underline" />
        </div>
        <div class="about-values__grid">
          <div class="about-values__item">
            <h3>Надійність</h3>
            <p>99.4% вантажів доставляємо без пошкоджень. Кожен рейс застрахований.</p>
          </div>
          <div class="about-values__item">
            <h3>Прозорість</h3>
            <p>Фіксована ціна в договорі. Жодних прихованих доплат після завантаження.</p>
          </div>
          <div class="about-values__item">
            <h3>Швидкість</h3>
            <p>Розрахунок за 30 хвилин. Експрес-доставка по Україні за 24 години.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section about-team">
      <div class="container">
        <div class="section-heading">
          <h2 class="section-heading__title">Команда</h2>
          <span class="section-heading__underline" />
          <p class="section-heading__subtitle">
            Люди, які щодня забезпечують безперебійну роботу ваших поставок.
          </p>
        </div>
        <div class="about-team__grid">
          <article v-for="member in team" :key="member.name" class="about-team__card">
            <div class="about-team__avatar">{{ member.name.charAt(0) }}</div>
            <h3 class="about-team__name">{{ member.name }}</h3>
            <p class="about-team__role">{{ member.role }}</p>
            <p class="about-team__bio">{{ member.bio }}</p>
          </article>
        </div>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<style scoped>
.about-story__grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 48px;
  align-items: start;
}

.about-story__text p {
  margin-bottom: 20px;
  font-size: 16px;
  line-height: 1.8;
}

.about-values {
  background: var(--iron);
  border-top: 1px solid var(--steel);
  border-bottom: 1px solid var(--steel);
}

.about-values__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}

.about-values__item {
  padding: 32px;
  border: 1px solid var(--steel);
  background: var(--coal);
}

.about-values__item h3 {
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 600;
  color: var(--amber);
  margin-bottom: 12px;
}

.about-values__item p {
  font-size: 14px;
  line-height: 1.6;
}

.about-team__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.about-team__card {
  background: var(--iron);
  border: 1px solid var(--steel);
  padding: 32px 24px;
}

.about-team__avatar {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--steel);
  font-family: var(--font-heading);
  font-size: 28px;
  color: var(--amber);
  margin-bottom: 16px;
}

.about-team__name {
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 600;
  color: var(--white);
  margin-bottom: 4px;
}

.about-team__role {
  font-size: 13px;
  color: var(--amber);
  margin-bottom: 12px;
}

.about-team__bio {
  font-size: 13px;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .about-story__grid {
    grid-template-columns: 1fr;
  }

  .about-values__grid {
    grid-template-columns: 1fr;
  }

  .about-team__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .about-team__grid {
    grid-template-columns: 1fr;
  }
}
</style>
