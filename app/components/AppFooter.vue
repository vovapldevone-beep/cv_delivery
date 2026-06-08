<template>
  <footer class="footer">
    <div class="footer__main container">
      <div class="footer__col">
        <div class="footer__logo">
          КАРГО<span class="footer__logo-accent">UA</span>
        </div>
        <p class="footer__tagline">
          Надійні вантажні перевезення по Україні та за кордон. Ваш вантаж — наша відповідальність.
        </p>
      </div>

      <div class="footer__col">
        <h3 class="footer__heading">Навігація</h3>
        <ul class="footer__links">
          <li><NuxtLink to="/services">Послуги</NuxtLink></li>
          <li><NuxtLink to="/about">Про нас</NuxtLink></li>
          <li><a href="/#coverage">Покриття</a></li>
          <li><NuxtLink to="/contact">Контакти</NuxtLink></li>
        </ul>
      </div>

      <div class="footer__col">
        <h3 class="footer__heading">Контакти</h3>
        <ul class="footer__contacts">
          <li><a href="tel:+380441234567">+38 (044) 123-45-67</a></li>
          <li><a href="mailto:info@kargoua.com">info@kargoua.com</a></li>
          <li>м. Київ, вул. Промислова, 14</li>
          <li>Пн–Нд: цілодобово</li>
        </ul>
      </div>
    </div>

    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <span>© {{ year }} КаргоУА. Усі права захищені.</span>
        <span>Ліцензія МТУ № UA-2024-78432</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  background: var(--iron);
  border-top: 1px solid var(--steel);
}

.footer__main {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 48px;
  padding-top: 64px;
  padding-bottom: 48px;
}

.footer__logo {
  font-family: var(--font-heading);
  font-size: 32px;
  color: var(--white);
  letter-spacing: 2px;
  margin-bottom: 16px;
}

.footer__logo-accent {
  color: var(--amber);
}

.footer__tagline {
  font-size: 14px;
  font-weight: 300;
  line-height: 1.7;
  max-width: 320px;
}

.footer__heading {
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
  color: var(--white);
  margin-bottom: 20px;
}

.footer__links li,
.footer__contacts li {
  margin-bottom: 10px;
  font-size: 14px;
}

.footer__links a:hover,
.footer__contacts a:hover {
  color: var(--amber);
}

.footer__bottom {
  border-top: 1px solid var(--steel);
  padding: 20px 0;
}

.footer__bottom-inner {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 12px;
  color: var(--silver);
}

@media (max-width: 768px) {
  .footer__main {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .footer__bottom-inner {
    flex-direction: column;
    text-align: center;
  }
}
</style>
