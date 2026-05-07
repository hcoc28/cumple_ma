const startScreen = document.getElementById('startScreen')
const startBtn = document.getElementById('startBtn')

const layer0 = document.getElementById('layer0')
const layer1 = document.getElementById('layer1')
const layer2 = document.getElementById('layer2')

const candles = document.getElementById('candles')
const celebration = document.getElementById('celebration')
const celebrationPhoto = document.getElementById('celebrationPhoto')
const celebrationVideo = document.getElementById('celebrationVideo')
const roses = document.getElementById('roses')
const petals = document.getElementById('petals')
const birthdaySong = document.getElementById('birthdaySong')

const pauseBtn = document.getElementById('pauseBtn')
const restartBtn = document.getElementById('restartBtn')

const availableFiles = [
  '1333837035588.jpg',
  'FB_IMG_1634034043578.jpg',
  'IMG_20190803_212734.jpg',
  'IMG_20191116_170332.jpg',
  'IMG_20210822_113023_894.jpg',
  'IMG_20220629_202045_346.webp',
  'IMG_20231015_130037.jpg',
  'IMG_20260222_125602.jpg',
  'IMG-20201029-WA0011.jpg',
  'IMG-20250112-WA0020.jpg ',
  'IMG-20250824-WA0023.jpg ',
  'IMG-20251228-WA0072.jpg ',
  'IMG-20251228-WA0137.jpg ',
  'IMG-20260103-WA0099.jpg ',
  'IMG-20260103-WA0022.jpg ',
  'IMG-20260503-WA0073.jpg'
]
    
let currentPhotoIndex = 0
let photoShowInterval = null
let petalInterval = null
let timeouts = []
let paused = false

function addTimeout(callback, delay){
  const id = setTimeout(callback, delay)
  timeouts.push(id)
}

/* Fotos */

function showPhoto(index){
  if(availableFiles.length > 0){
    currentPhotoIndex = (index + availableFiles.length) % availableFiles.length
    celebrationPhoto.src = availableFiles[currentPhotoIndex]
  }
}

function showNextPhoto(){
  showPhoto(currentPhotoIndex + 1)
}

function startPhotoCarousel(){
  showPhoto(currentPhotoIndex)
  stopPhotoCarousel()
  photoShowInterval = setInterval(showNextPhoto, 3000)
}

function stopPhotoCarousel(){
  if(photoShowInterval){
    clearInterval(photoShowInterval)
    photoShowInterval = null
  }
}

/* Música y video */

function playSong(){
  birthdaySong.currentTime = 0
  birthdaySong.volume = 0.7
  birthdaySong.play()
}

function playVideo(){
  celebrationVideo.currentTime = 0
  celebrationVideo.muted = true
  celebrationVideo.play().catch(()=>{})
}

function stopMedia(){
  birthdaySong.pause()
  celebrationVideo.pause()
}

function resumeMedia(){
  birthdaySong.play().catch(()=>{})
  celebrationVideo.play().catch(()=>{})
}

/* Animación */

function startCakeAnimation(){
  addTimeout(()=> layer0.classList.add('show'), 300)
  addTimeout(()=> layer1.classList.add('show'), 1200)
  addTimeout(()=> layer2.classList.add('show'), 2100)
  addTimeout(()=> addCandles(), 3000)

  addTimeout(()=>{
    celebration.classList.remove('hidden')
    addRoses()
    startPhotoCarousel()
    playVideo()
    launchPetals()
  }, 4600)

  addTimeout(()=>{
    launchConfetti()
    launchHearts()
  }, 5400)
}

/* Velas */

function addCandles(){
  candles.innerHTML = ''

  for(let i = 0; i < 5; i++){
    const candle = document.createElement('div')
    candle.className = 'candle'

    const wick = document.createElement('div')
    wick.className = 'wick'

    const flame = document.createElement('div')
    flame.className = 'flame'

    candle.appendChild(wick)
    candle.appendChild(flame)
    candles.appendChild(candle)

    addTimeout(()=>{
      candle.classList.add('show')
    }, i * 150)

    addTimeout(()=>{
      flame.classList.add('on')
    }, 800 + i * 150)
  }
}

/* Rosas */

function addRoses(){
  roses.innerHTML = ''

  for(let i = 0; i < 60; i++){
    const rose = document.createElement('div')
    rose.className = 'rose'

    rose.innerHTML = `
      <svg width="90" height="170" viewBox="0 0 90 170" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M45 165 C43 130 45 95 47 58" stroke="#111" stroke-width="3" stroke-linecap="round"/>

        <path d="M47 105 C28 95 15 98 7 118 C25 120 39 116 47 105Z" fill="#ffffff" stroke="#111" stroke-width="3"/>
        <path d="M47 128 C64 116 78 117 86 135 C69 137 55 134 47 128Z" fill="#ffffff" stroke="#111" stroke-width="3"/>

        <path d="M45 58
                 C30 44 28 25 45 16
                 C62 25 60 44 45 58Z"
              fill="#ff8eb5" stroke="#111" stroke-width="3"/>

        <path d="M45 55
                 C25 55 18 38 29 27
                 C41 28 45 38 45 55Z"
              fill="#ffb4cc" stroke="#111" stroke-width="3"/>

        <path d="M45 55
                 C65 55 72 38 61 27
                 C49 28 45 38 45 55Z"
              fill="#ffb4cc" stroke="#111" stroke-width="3"/>

        <path d="M45 50
                 C35 42 36 30 45 24
                 C54 30 55 42 45 50Z"
              fill="#ff6f9f" stroke="#111" stroke-width="3"/>

        <path d="M45 45
                 C38 42 39 34 45 31
                 C51 34 52 42 45 45Z"
              fill="#ff4f8f" stroke="#111" stroke-width="2"/>
      </svg>
    `

    roses.appendChild(rose)

    addTimeout(()=>{
      rose.classList.add('show')
    }, i * 140)
  }
}

/* Pétalos */

function launchPetals(){
  const colors = [
    '#ffb6d5',
    '#ffc8df',
    '#ffd9ea',
    '#ff9fc8'
  ]

  stopPetals()

  petalInterval = setInterval(()=>{
    const petal = document.createElement('div')
    petal.className = 'petal'

    petal.style.left = Math.random() * 100 + 'vw'
    petal.style.top = '-40px'
    petal.style.background = colors[Math.floor(Math.random() * colors.length)]
    petal.style.animationDuration = (6 + Math.random() * 4) + 's'
    petal.style.animationDelay = Math.random() * 1 + 's'
    petal.style.transform = `scale(${0.7 + Math.random() * 0.6})`

    petals.appendChild(petal)

    setTimeout(()=>{
      if(petal.parentNode){
        petal.remove()
      }
    }, 11000)
  }, 350)
}

function stopPetals(){
  if(petalInterval){
    clearInterval(petalInterval)
    petalInterval = null
  }
}

/* Confetti */

function launchConfetti(){
  const colors = ['#ffffff','#ffe066','#ff9cc0','#d7ff8c']
  const root = document.createElement('div')
  root.className = 'confetti'

  for(let i = 0; i < 55; i++){
    const p = document.createElement('div')
    p.className = 'confetti-piece'
    p.style.left = Math.random() * 100 + '%'
    p.style.background = colors[Math.floor(Math.random() * colors.length)]
    p.style.top = '-20px'
    p.style.animationDelay = Math.random() * 1.2 + 's'
    root.appendChild(p)
  }

  document.body.appendChild(root)

  setTimeout(()=>{
    root.remove()
  }, 4000)
}

/* Corazones */

function launchHearts(){
  const colors = ['#ffffff','#ff9cbc','#ffdbe8','#dfff70']
  const root = document.createElement('div')
  root.className = 'hearts'

  for(let i = 0; i < 22; i++){
    const heart = document.createElement('div')
    heart.className = 'heart'
    heart.style.left = 5 + Math.random() * 90 + '%'
    heart.style.bottom = '-20px'
    heart.style.animationDelay = Math.random() + 's'

    const color = colors[Math.floor(Math.random() * colors.length)]

    heart.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path fill="${color}" d="M12 21s-7-4.8-9-7.2C-0.7 9.5 4 4 7 6.2C8.6 7.5 9 9 12 11s3.4-3.5 5-4.8c3-2.2 7.7.7 4 7.6C19 16.2 12 21 12 21z"/>
      </svg>
    `

    root.appendChild(heart)
  }

  document.body.appendChild(root)

  setTimeout(()=>{
    root.remove()
  }, 3500)
}

/* Detener y reiniciar */

function pauseEverything(){
  paused = true
  stopMedia()
  stopPhotoCarousel()
  stopPetals()
  pauseBtn.textContent = 'Continuar'
}

function continueEverything(){
  paused = false
  resumeMedia()
  startPhotoCarousel()
  launchPetals()
  pauseBtn.textContent = 'Detener'
}

function restartEverything(){
  timeouts.forEach(id => clearTimeout(id))
  timeouts = []

  stopPhotoCarousel()
  stopPetals()

  document.querySelectorAll('.confetti, .hearts').forEach(el => el.remove())

  petals.innerHTML = ''
  roses.innerHTML = ''
  candles.innerHTML = ''

  layer0.classList.remove('show')
  layer1.classList.remove('show')
  layer2.classList.remove('show')
  celebration.classList.add('hidden')

  currentPhotoIndex = 0
  showPhoto(0)

  birthdaySong.currentTime = 0
  celebrationVideo.currentTime = 0

  playSong()
  startCakeAnimation()

  paused = false
  pauseBtn.textContent = 'Detener'
}

/* Eventos */

document.addEventListener('DOMContentLoaded', ()=>{
  showPhoto(0)
})

pauseBtn.addEventListener('click', ()=>{
  if(paused){
    continueEverything()
  }else{
    pauseEverything()
  }
})

restartBtn.addEventListener('click', ()=>{
  restartEverything()
})

startBtn.addEventListener('click', ()=>{
  startScreen.classList.add('hidden')
  playSong()
  startCakeAnimation()
})
