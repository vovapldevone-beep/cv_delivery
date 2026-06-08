<script setup>
const form = reactive({
  name: '',
  phone: '',
  from: '',
  to: '',
  cargoType: '',
  weight: '',
  comment: '',
})

const errors = reactive({
  name: false,
  phone: false,
  from: false,
  to: false,
  cargoType: false,
  weight: false,
})

const submitted = ref(false)

const cargoTypes = [
  'Збірний вантаж',
  'Повне завантаження',
  'Рефрижератор',
  'Негабарит',
  'Експрес',
  'Міжнародне',
]

function validate() {
  errors.name = !form.name.trim()
  errors.phone = !form.phone.trim()
  errors.from = !form.from.trim()
  errors.to = !form.to.trim()
  errors.cargoType = !form.cargoType
  errors.weight = !form.weight.trim()

  return !Object.values(errors).some(Boolean)
}

function handleSubmit() {
  submitted.value = false

  if (!validate()) return

  submitted.value = true
}
</script>

<template>
  <form class="contact-form" novalidate @submit.prevent="handleSubmit">
    <div v-if="submitted" class="form-success">
      Дякуємо! Ваша заявка прийнята. Менеджер зв'яжеться з вами протягом 30 хвилин.
    </div>

    <template v-else>
      <div class="contact-form__row">
        <div class="form-group">
          <label for="name">Ім'я *</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            placeholder="Ваше ім'я"
            :class="{ 'is-error': errors.name }"
          >
        </div>
        <div class="form-group">
          <label for="phone">Телефон *</label>
          <input
            id="phone"
            v-model="form.phone"
            type="tel"
            placeholder="+38 (0__) ___-__-__"
            :class="{ 'is-error': errors.phone }"
          >
        </div>
      </div>

      <div class="contact-form__row">
        <div class="form-group">
          <label for="from">Звідки (місто) *</label>
          <input
            id="from"
            v-model="form.from"
            type="text"
            placeholder="Місто відправлення"
            :class="{ 'is-error': errors.from }"
          >
        </div>
        <div class="form-group">
          <label for="to">Куди (місто) *</label>
          <input
            id="to"
            v-model="form.to"
            type="text"
            placeholder="Місто призначення"
            :class="{ 'is-error': errors.to }"
          >
        </div>
      </div>

      <div class="contact-form__row">
        <div class="form-group">
          <label for="cargoType">Тип вантажу *</label>
          <select
            id="cargoType"
            v-model="form.cargoType"
            :class="{ 'is-error': errors.cargoType }"
          >
            <option value="" disabled>Оберіть тип</option>
            <option v-for="type in cargoTypes" :key="type" :value="type">
              {{ type }}
            </option>
          </select>
        </div>
        <div class="form-group">
          <label for="weight">Вага *</label>
          <input
            id="weight"
            v-model="form.weight"
            type="text"
            placeholder="напр. 500 кг"
            :class="{ 'is-error': errors.weight }"
          >
        </div>
      </div>

      <div class="form-group">
        <label for="comment">Коментар</label>
        <textarea
          id="comment"
          v-model="form.comment"
          placeholder="Додаткова інформація про вантаж..."
        />
      </div>

      <button type="submit" class="btn btn--primary btn--full">
        Надіслати заявку
      </button>
    </template>
  </form>
</template>

<style scoped>
.contact-form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 600px) {
  .contact-form__row {
    grid-template-columns: 1fr;
  }
}
</style>
