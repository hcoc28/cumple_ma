const stepsCount = 6
let current = 1
let autoInterval = null

const el = id => document.getElementById(id)
const prevBtn = el('prevBtn')
const nextBtn = el('nextBtn')
const autoBtn = el('autoBtn')
const resetBtn = el('resetBtn')
const stepIndicator = el('stepIndicator')
const stepsList = document.querySelectorAll('#stepsList li')

const layer0 = el('layer0')
const layer1 = el('layer1')
const layer2 = el('layer2')
const frosting = el('frosting')
const decorations = el('decorations')
const candles = el('candles')
const message = el('message')

function updateIndicator(){
  stepIndicator.textContent = `${current} / ${stepsCount}`
  stepsList.forEach((li,i)=> li.style.fontWeight = (i+1===current?700:400))
}

function clearExtras(){
  decorations.innerHTML = ''
  candles.innerHTML = ''
  document.querySelectorAll('.confetti-piece').forEach(n=>n.remove())
}

function showStep(n){
  current = Math.max(1, Math.min(stepsCount, n))
  updateIndicator()
  // reset visibility
  layer0.classList.remove('show')
  layer1.classList.remove('show')
  layer2.classList.remove('show')
  frosting.classList.remove('show')
  decorations.querySelectorAll('.dec-item').forEach(d=>d.classList.remove('show'))
  candles.querySelectorAll('.candle').forEach(c=>c.classList.remove('show'))
  candles.querySelectorAll('.flame').forEach(f=>f.classList.remove('on'))
  // step logic
  if(current>=1) layer0.classList.add('show')
  if(current>=2) layer1.classList.add('show')
  if(current>=3) layer2.classList.add('show')
  if(current>=4){
    frosting.classList.add('show')
    // decorations
    if(decorations.children.length===0){
      for(let i=0;i<10;i++){
        const d = document.createElement('div')
        d.className = 'dec-item'
        d.style.left = (10 + Math.random()*80) + '%'
        d.style.background = ['#ffe66d','#ff7ab6','#7ce3c7','#ffd1d9'][Math.floor(Math.random()*4)]
        decorations.appendChild(d)
        setTimeout(()=>d.classList.add('show'), 200 + i*80)
      }
    } else {
      decorations.querySelectorAll('.dec-item').forEach((d,i)=>setTimeout(()=>d.classList.add('show'), 200 + i*80))
    }
  }
  if(current>=5){
    if(candles.children.length===0){
      const count = 5
      for(let i=0;i<count;i++){
        const c = document.createElement('div')
        c.className = 'candle'
        const flame = document.createElement('div')
        flame.className = 'flame'
        c.appendChild(flame)
        candles.appendChild(c)
        setTimeout(()=>c.classList.add('show'), 150 + i*120)
      }
    } else {
      candles.querySelectorAll('.candle').forEach((c,i)=>setTimeout(()=>c.classList.add('show'), 150 + i*120))
    }
  }
  if(current>=6){
    // light flames
    candles.querySelectorAll('.flame').forEach((f,i)=>setTimeout(()=>f.classList.add('on'), 300 + i*140))
    // confetti
    launchConfetti()
    message.textContent = '¡Que comience la celebración!'
  } else {
    message.textContent = 'Sigue los pasos para construir tu pastel.'
  }
}

function launchConfetti(){
  const colors = ['#ff7ab6','#ffd166','#7ce3c7','#6a9cff']
  const root = document.createElement('div')
  root.className = 'confetti'
  for(let i=0;i<40;i++){
    const p = document.createElement('div')
    p.className = 'confetti-piece'
    p.style.left = Math.random()*100 + '%'
    p.style.background = colors[Math.floor(Math.random()*colors.length)]
    p.style.animationDelay = (Math.random()*0.8)+'s'
    p.style.width = (6 + Math.random()*12) + 'px'
    p.style.height = (8 + Math.random()*14) + 'px'
    p.style.transform = `translateY(-20vh) rotate(${Math.random()*360}deg)`
    root.appendChild(p)
  }
  document.body.appendChild(root)
  setTimeout(()=>root.remove(), 3500)
}

prevBtn.addEventListener('click', ()=>{ showStep(current-1) })
nextBtn.addEventListener('click', ()=>{ showStep(current+1) })
resetBtn.addEventListener('click', ()=>{ current=1; clearExtras(); showStep(1) })
autoBtn.addEventListener('click', ()=>{
  if(autoInterval){ clearInterval(autoInterval); autoInterval=null; autoBtn.textContent='Auto' }
  else { autoBtn.textContent='Parar'; autoInterval = setInterval(()=>{ if(current<stepsCount) showStep(current+1); else { clearInterval(autoInterval); autoInterval=null; autoBtn.textContent='Auto' } }, 1400) }
})

// init
document.addEventListener('DOMContentLoaded', ()=>{
  showStep(1)
  updateIndicator()
})
