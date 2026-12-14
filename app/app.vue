<script setup lang="ts">
const email = 'team@kanban.ee'
const mailto = `mailto:${email}?subject=Hi%20there%20%F0%9F%91%8B`
const year = new Date().getFullYear()

const status = ref('')

async function copy(auto = false) {
  try {
    await navigator.clipboard.writeText(email)
    status.value = auto ? `No mail app opened. Copied ${email} instead.` : `Copied ${email}`
  } catch {
    status.value = `Copy failed. Our address is ${email}`
  }
}

// no reliable API for mailto support: if nothing steals focus, assume no handler
function onMailClick() {
  let handled = false
  const mark = () => (handled = true)
  window.addEventListener('blur', mark, { once: true })
  document.addEventListener('visibilitychange', mark, { once: true })
  setTimeout(() => {
    window.removeEventListener('blur', mark)
    document.removeEventListener('visibilitychange', mark)
    if (!handled) copy(true)
  }, 1200)
}

const services = [
  {
    name: 'Consultation',
    desc: "Let's talk it through before building. We'll help you scope & sequence the work, and reflect on what could be skipped."
  },
  {
    name: 'Technical review',
    desc: 'We read your code and architecture, then tell you what is solid, what is fragile and what to fix first.'
  },
  {
    name: 'Development',
    desc: 'Fast, accessible, maintainable web apps, built by folks with a proven track record.'
  }
]
</script>

<template>
  <div class="page">
    <grid-lines />

    <header class="bar reveal" style="--i: 0">
      <a href="/" class="brand" aria-label="Kanban Labs, home">
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path d="M0 0H44L64 20V64H20L0 44Z" fill="var(--signal)" />
          <path d="M21 14V50M21 33L43 14M21 33L43 50" fill="none" stroke="var(--ink)" stroke-width="8" />
        </svg>
        Kanban Labs
      </a>
      <span class="bar__meta">Estonia</span>
    </header>

    <main>
      <section class="hero reveal" style="--i: 1">
        <h1 class="sr-only">Kanban Labs: consultation, technical review and development</h1>
        <p class="hero__kicker">Small dev studio, Estonia</p>
        <scrambler />
        <div class="hero__foot">
          <p class="hero__lede">We stand for great UX, serving people &amp; keeping the web simple.</p>
          <a href="#contact" class="cta">
            Say hi
            <svg class="cta__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1 8H14M9 3L14 8L9 13" fill="none" stroke="currentColor" stroke-width="2" />
            </svg>
          </a>
        </div>
      </section>

      <section class="section reveal" style="--i: 2" aria-labelledby="what">
        <h2 id="what" class="section__title">What we do</h2>
        <ol class="services">
          <li v-for="(service, i) in services" :key="service.name" class="service">
            <span class="service__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="service__name">{{ service.name }}</h3>
            <p class="service__desc">{{ service.desc }}</p>
          </li>
        </ol>
      </section>

      <section id="contact" class="contact reveal" style="--i: 3" aria-labelledby="contact-title">
        <h2 id="contact-title" class="contact__title">Got something to build, break or review?</h2>
        <a :href="mailto" class="contact__mail" @click="onMailClick">{{ email }}</a>
        <div class="contact__actions">
          <button type="button" class="contact__copy" @click="copy()">Copy address</button>
          <p class="contact__note" role="status">{{ status || 'We read and reply to you all, both big and small.' }}</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <span>&copy; {{ year }} Kanban Labs</span>
      <span>Made by hand in Estonia</span>
    </footer>
  </div>
</template>
