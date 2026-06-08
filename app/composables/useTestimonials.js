export function useTestimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Андрій Коваленко',
      company: 'AgroTech UA',
      text: 'Працюємо з компанією вже 2 роки. Жодного зриву дедлайну, вантаж завжди приходить у цілості. Рекомендуємо.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Марина Дяченко',
      company: 'FoodMarket Lviv',
      text: 'Рефрижераторні перевезення на вищому рівні. Температурний журнал, чіткі звіти — все як і домовлялись.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Олег Литвин',
      company: 'BudMaster',
      text: 'Перевозили екскаватор з Харкова до Одеси. Команда все організувала: дозволи, супровід. Жодних проблем.',
      rating: 5,
    },
  ]

  return { testimonials }
}
