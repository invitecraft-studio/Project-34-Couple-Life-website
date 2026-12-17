// Edit names and story lines here. Everything on the site reads from this file.
export const couple = { a: 'Anusha', b: 'Nani' }

export const img = (n) => `/images/${String(n).padStart(2, '0')}.png`

export const story = {
  heroLine: 'Two strangers. One quiet love. A lifetime together.',
  strangers: {
    title: 'We began as strangers',
    lines: [
      'Two windows. Two different lives, moving side by side.',
      'Neither of us knew that the person across the way would one day be home.',
    ],
    caption: 'Two balconies, one city, not a single word between us.',
  },
  glance: {
    title: 'Then came the first glance',
    text: 'A door left open just a little. A look I was not supposed to notice. Somewhere in that small moment, everything began to shift.',
    flipFront: 'Tap to read',
    flipBack: 'She checked the mirror, and in it, found someone looking back at her.',
  },
  unspoken: {
    title: 'A love that stayed unspoken',
    letter:
      'I held it in for so long. Every smile, every glance, every almost-said sentence. I carried a flower for you and never found the courage to hand it over. If you ever read this, know that I was always yours.',
    sign: 'Unsent, but never forgotten',
    refused: 'Some hearts speak only in silence.',
  },
  noticing: {
    title: 'Slowly, you noticed me too',
    cards: [
      { n: 3, t: 'A flower, a smile', d: 'The first time the world went quiet around us.' },
      { n: 2, t: 'City lights at night', d: 'We said nothing and understood everything.' },
      { n: 5, t: 'Under the open sky', d: 'Stars heard what we were too shy to say.' },
    ],
    hint: 'Swipe or tap the photographs',
    eyes: 'And then one day, our eyes met and neither of us looked away.',
  },
  yes: {
    title: 'And she said yes',
    text: 'All those unspoken words finally found their place. A single yes turned a silent love into our forever.',
    button: 'Tap to say yes',
  },
  wedding: {
    title: 'Hand in hand, we became one',
    stepsTitle: 'Seven steps, seven promises',
    vows: [
      { t: 'We will feed each other\u2019s dreams', d: 'Whatever you hope for, I will help you grow it.' },
      { t: 'We will be each other\u2019s strength', d: 'When one of us is tired, the other carries on.' },
      { t: 'We will build a life together', d: 'Small joys, big plans, and a home that feels like us.' },
      { t: 'We will share every happiness', d: 'Every laugh is sweeter when it belongs to both of us.' },
      { t: 'We will raise a family of love', d: 'With patience, warmth and a table that always has room.' },
      { t: 'We will walk through every season', d: 'In sunshine and in rain, still holding hands.' },
      { t: 'We will always be best friends', d: 'Above everything else, you are my favourite person.' },
    ],
  },
  finale: {
    title: 'Husband and wife',
    text: 'From strangers to one-sided love to this. Our story is still being written, one beautiful night at a time.',
  },
}
