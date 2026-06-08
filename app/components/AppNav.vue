<script setup>
const scrolled = ref(false)
const mobileOpen = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 80
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

function scrollToContact() {
  const el = document.getElementById('contact')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  } else {
    navigateTo('/contact')
  }
}
</script>

<template>
  <header class="nav" :class="{ 'nav--scrolled': scrolled }">
    <div class="nav__inner container">
      <NuxtLink to="/" class="nav__logo">
        КАРГО<span class="nav__logo-accent">UA</span>
      </NuxtLink>

      <nav class="nav__links" aria-label="Головна навігація">
        <NuxtLink to="/services" class="nav__link">Послуги</NuxtLink>
        <NuxtLink to="/about" class="nav__link">Про нас</NuxtLink>
        <a href="/#coverage" class="nav__link">Покриття</a>
        <NuxtLink to="/contact" class="nav__link">Контакти</NuxtLink>
      </nav>

      <div class="nav__actions">
        <a href="tel:+380441234567" class="nav__phone">+38 (044) 123-45-67</a>
        <button type="button" class="btn btn--primary nav__cta" @click="scrollToContact">
          Замовити
        </button>
      </div>

      <button type="button" class="nav__burger" aria-label="Меню" @click="mobileOpen = !mobileOpen">
        <span />
        <span />
        <span />
      </button>
    </div>

    <div v-if="mobileOpen" class="nav__mobile">
      <NuxtLink to="/services" class="nav__mobile-link" @click="mobileOpen = false">Послуги</NuxtLink>
      <NuxtLink to="/about" class="nav__mobile-link" @click="mobileOpen = false">Про нас</NuxtLink>
      <a href="/#coverage" class="nav__mobile-link" @click="mobileOpen = false">Покриття</a>
      <NuxtLink to="/contact" class="nav__mobile-link" @click="mobileOpen = false">Контакти</NuxtLink>
      <a href="tel:+380441234567" class="nav__mobile-phone">+38 (044) 123-45-67</a>
      <button type="button" class="btn btn--primary btn--full" @click="scrollToContact(); mobileOpen = false">
        Замовити
      </button>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-height);
  background: var(--coal);
  border-bottom: 1px solid var(--steel);
  transition: box-shadow 0.3s ease, background 0.3s ease;
}

.nav--scrolled {
  background: rgba(15, 17, 20, 0.95);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
}

.nav__inner {
  display: flex;
  align-items: center;
  height: 100%;
  gap: 32px;
}

.nav__logo {
  font-family: var(--font-heading);
  font-size: 28px;
  color: var(--white);
  letter-spacing: 2px;
  flex-shrink: 0;
}

.nav__logo-accent {
  color: var(--amber);
}

.nav__links {
  display: flex;
  gap: 32px;
  margin-left: auto;
}

.nav__link {
  position: relative;
  font-size: 13px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--silver);
  transition: color 0.2s ease;
}

.nav__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--amber);
  transition: width 0.3s ease;
}

.nav__link:hover,
.nav__link.router-link-active {
  color: var(--white);
}

.nav__link:hover::after,
.nav__link.router-link-active::after {
  width: 100%;
}

.nav__actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav__phone {
  font-size: 14px;
  font-weight: 500;
  color: var(--white);
  white-space: nowrap;
}

.nav__cta {
  padding: 10px 20px;
}

.nav__burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  margin-left: auto;
}

.nav__burger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--white);
}

.nav__mobile {
  display: none;
  flex-direction: column;
  gap: 16px;
  padding: 24px var(--container-padding);
  background: var(--iron);
  border-bottom: 1px solid var(--steel);
}

.nav__mobile-link {
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--silver);
  padding: 8px 0;
}

.nav__mobile-phone {
  font-size: 16px;
  font-weight: 600;
  color: var(--white);
  padding: 8px 0;
}

@media (max-width: 900px) {
  .nav__links,
  .nav__actions {
    display: none;
  }

  .nav__burger {
    display: flex;
  }

  .nav__mobile {
    display: flex;
  }
}
</style>
