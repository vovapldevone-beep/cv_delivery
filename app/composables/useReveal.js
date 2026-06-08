export function useReveal(staggerIndex = 0) {
  const target = ref(null)
  const visible = ref(false)

  onMounted(() => {
    if (!target.value) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible.value = true
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )

    observer.observe(target.value)

    onUnmounted(() => observer.disconnect())
  })

  const revealClass = computed(() => ({
    reveal: true,
    'is-visible': visible.value,
    [`reveal-stagger-${staggerIndex}`]: staggerIndex > 0,
  }))

  const revealStyle = computed(() =>
    staggerIndex > 0 ? { transitionDelay: `${staggerIndex * 0.1}s` } : {},
  )

  return { target, visible, revealClass, revealStyle }
}
