import './style.css'

let COLS = 0
let ROWS = 0
let showRose = false

const canvas = document.getElementById('canvas')
const ctx = canvas.getContext('2d')


const BLOCK_SIZE = 32
function resize() {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  COLS = Math.floor(canvas.width / BLOCK_SIZE)
  ROWS = Math.floor(canvas.height / BLOCK_SIZE)
}

window.addEventListener('resize', resize)
resize()





const LETTERS = {
  H: [
    "X   X",
    "X   X",
    "XXXXX",
    "X   X",
    "X   X",
  ],
  A: [
    " XXX ",
    "X   X",
    "XXXXX",
    "X   X",
    "X   X",
  ],
  P: [
    "XXXX ",
    "X   X",
    "XXXX ",
    "X    ",
    "X    ",
  ],
  Y: [
    "X   X",
    " X X ",
    "  X  ",
    "  X  ",
    "  X  ",
  ],
  R: [
    "XXXX ",
    "X   X",
    "XXXX ",
    "X  X ",
    "X   X",
  ],
  O: [
    " XXX ",
    "X   X",
    "X   X",
    "X   X",
    " XXX ",
  ],
  S: [
    " XXXX",
    "X    ",
    " XXX ",
    "    X",
    "XXXX ",
  ],
  E: [
    "XXXXX",
    "X    ",
    "XXXX ",
    "X    ",
    "XXXXX",
  ],
  D: [
    "XXXX ",
    "X   X",
    "X   X",
    "X   X",
    "XXXX ",
  ],
}

class Block {
  constructor(x, startY, targetY, color, delay) {
    this.x = x
    this.y = startY
    this.targetY = targetY
    this.color = color
    this.delay = delay
    this.startTime = performance.now()
  }

  update(time) {
    if (time - this.startTime < this.delay) return
    if (this.y < this.targetY) {
      this.y += 0.35
    }
  }

  draw() {
  const px = this.x * BLOCK_SIZE
  const py = this.y * BLOCK_SIZE
  const size = BLOCK_SIZE - 4
  const radius = 6

  ctx.fillStyle = this.color
  ctx.beginPath()
  ctx.moveTo(px + radius, py)
  ctx.lineTo(px + size - radius, py)
  ctx.quadraticCurveTo(px + size, py, px + size, py + radius)
  ctx.lineTo(px + size, py + size - radius)
  ctx.quadraticCurveTo(px + size, py + size, px + size - radius, py + size)
  ctx.lineTo(px + radius, py + size)
  ctx.quadraticCurveTo(px, py + size, px, py + size - radius)
  ctx.lineTo(px, py + radius)
  ctx.quadraticCurveTo(px, py, px + radius, py)
  ctx.closePath()
  ctx.fill()
}


}
class RoseParticle {
  constructor(x, y, vx, vy, size = 42) {
    this.x = x
    this.y = y
    this.vx = vx
    this.vy = vy
    this.size = size
  }

  update() {
    this.x += this.vx
    this.y += this.vy

    // bounce off walls
    if (this.x <= 0 || this.x >= canvas.width) {
      this.vx *= -1
    }
    if (this.y <= 0 || this.y >= canvas.height) {
      this.vy *= -1
    }
  }

  draw() {
    ctx.font = `${this.size}px serif`
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("🌹", this.x, this.y)
    ctx.shadowColor = "#b23a48"
  ctx.shadowBlur = 12
  }
}
let roses = []
let showRoses = false
const margin = 20


function spawnCornerRoses() {
  const speed = 6   

  const margin = 20

  roses = [
    // top-left → bottom-right
    new RoseParticle(
      margin,
      margin,
      speed,
      speed,
      42
    ),

    // bottom-right → top-left
    new RoseParticle(
      canvas.width - margin,
      canvas.height - margin,
      -speed,
      -speed,
      42
    ),
  ]
}

function createWord(word, startCol, startRow, color) {
  const blocks = []
  let offsetX = startCol
  let delay = 0

  for (const letter of word) {
    const shape = LETTERS[letter]

    shape.forEach((row, r) => {
      row.split('').forEach((cell, c) => {
        if (cell === 'X') {
          blocks.push(
            new Block(
              offsetX + c,
              -10,
              startRow + r,
              color,
              delay
            )
          )
          delay += 60 // stagger fall ✨
        }
      })
    })

    offsetX += shape[0].length + 1
  }

  return blocks
}
let blocks = []

function animate(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // draw blocks
  blocks.forEach(b => {
    b.update(time)
    b.draw()
  })

  // draw bouncing roses
  if (showRoses) {
    roses.forEach(r => {
      r.update()
      r.draw()
    })
  }

  requestAnimationFrame(animate)
}
requestAnimationFrame(animate)


function centerWord(word) {
  let width = 0
  for (const letter of word) {
    width += LETTERS[letter][0].length + 1
  }
  return Math.floor((COLS - width) / 2)
}

function showWord(word, color) {
  blocks = createWord(
    word,
    centerWord(word),
    Math.floor(ROWS / 2) - 3,
    color
  )
}
const gifOverlay = document.getElementById("gif-overlay")

setTimeout(() => {
  gifOverlay.classList.add("show")
}, 15500)


setTimeout(() => showWord("HAPPY", "#e86b8a"), 500)
setTimeout(() => showWord("ROSE", "#d1495b"), 7000)
setTimeout(() => showWord("DAY", "#b56576"), 13000)
setTimeout(() => {
  showRoses = true
  spawnCornerRoses()
}, 800)



setTimeout(() => {
  ctx.font = "48px serif"
  ctx.textAlign = "center"
  ctx.fillText("🌹", canvas.width / 2, canvas.height / 2 + 140)
}, 17000)