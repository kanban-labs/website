interface Queue {
  from: string
  to: string
  start: number
  end: number
  char?: string
}

const escapeHtml = (c: string) => (c === '<' ? '&lt;' : c === '>' ? '&gt;' : c)

export default class TextScramble {
  el: HTMLElement
  chars = '!<>-_\\/[]{}=+*^?#________'
  resolve: () => void = () => {}
  queue: Queue[] = []
  frame = 0
  frameRequest = 0

  constructor (el: HTMLElement) {
    this.el = el
    this.update = this.update.bind(this)
  }

  setText (newText: string): Promise<void> {
    const oldText = this.el.textContent || ''
    const length = Math.max(oldText.length, newText.length)
    const promise = new Promise<void>(resolve => (this.resolve = resolve))

    this.queue = []
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || ''
      const to = newText[i] || ''
      const start = Math.floor(Math.random() * 40)
      const end = Math.floor(Math.random() * 40) + start
      this.queue.push({ from, to, start, end })
    }

    cancelAnimationFrame(this.frameRequest)
    this.frame = 0
    this.update()
    return promise
  }

  update () {
    let output = ''
    let complete = 0

    for (let i = 0, n = this.queue.length; i < n; i++) {
      const item = this.queue[i]

      if (this.frame >= item.end) {
        complete++
        output += escapeHtml(item.to)
      } else if (this.frame >= item.start) {
        if (!item.char || Math.random() < 0.28) {
          item.char = this.randomChar()
        }
        output += `<span class="dud">${escapeHtml(item.char)}</span>`
      } else {
        output += escapeHtml(item.from)
      }
    }
    this.el.innerHTML = output
    if (complete === this.queue.length) {
      this.resolve()
    } else {
      this.frameRequest = requestAnimationFrame(this.update)
      this.frame++
    }
  }

  randomChar () {
    return this.chars[Math.floor(Math.random() * this.chars.length)]
  }

  destroy () {
    cancelAnimationFrame(this.frameRequest)
  }
}
