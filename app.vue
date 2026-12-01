<script setup lang="ts">
const email = 'team@kanban.ee'
const mailto = `mailto:${email}?subject=Hi%20there%20%F0%9F%91%8B`
const year = new Date().getFullYear()

const services = [
  {
    name: 'Consultation',
    desc: 'Talk it through before building it. Scope, stack, and an honest list of what to skip.'
  },
  {
    name: 'Technical review',
    desc: 'We read your code and architecture, then tell you what is solid, what is fragile and what to fix first.'
  },
  {
    name: 'Development',
    desc: 'Fast, accessible, maintainable web apps, built by the same people you talked to.'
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
          <p class="hero__lede">Great UX, serving people, keeping the web simple.</p>
          <a :href="mailto" class="cta">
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

      <section class="contact reveal" style="--i: 3" aria-labelledby="contact">
        <h2 id="contact" class="contact__title">Got something to build, break or review?</h2>
        <a :href="mailto" class="contact__mail">{{ email }}</a>
        <p class="contact__note">We read everything and reply like humans.</p>
      </section>
    </main>

    <footer class="footer">
      <span>&copy; {{ year }} Kanban Labs</span>
      <span>Made by hand in Estonia</span>
    </footer>
  </div>
</template>
