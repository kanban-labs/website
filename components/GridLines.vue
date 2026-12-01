<template>
  <div class="grid-lines" aria-hidden="true"></div>
</template>

<style>
.grid-lines {
  position: absolute;
  inset: 0 var(--gutter);
  z-index: -1;
  pointer-events: none;
  background-image: linear-gradient(to right, var(--hairline) 1px, transparent 1px);
  background-size: calc(100% / 6) 100%;
  border-right: 1px solid var(--hairline);
}

@media (min-width: 52rem) {
  .grid-lines {
    background-size: calc(100% / 12) 100%;
  }
}
</style>
