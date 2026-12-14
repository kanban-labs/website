<script setup lang="ts">
import TextScramble from '../scrambler'

const phrases = ['Kanban', 'consultation', 'kanban;', 'technical review', '.kanban()', 'development']

const el = ref<HTMLElement | null>(null)
let fx: TextScramble | null = null
let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  if (!el.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const scramble = new TextScramble(el.value)
  fx = scramble

  let counter = 1
  const next = async () => {
    await scramble.setText(phrases[counter])
    counter = (counter + 1) % phrases.length
    timer = setTimeout(next, 1100)
  }
  timer = setTimeout(next, 1400)
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  fx?.destroy()
})
</script>

<template>
  <div ref="el" class="scrambler" aria-hidden="true">{{ phrases[0] }}</div>
</template>

<style>
.scrambler {
  height: 1.1em;
  overflow: hidden;
  font-size: clamp(1.75rem, 8.2vw, 7.25rem);
  font-weight: 800;
  font-stretch: 75%;
  line-height: 1.1;
  letter-spacing: -0.035em;
  white-space: nowrap;
}
.scrambler .dud {
  opacity: 0.4;
}
</style>
