// Keep labels and figures in the DOM, rotate only the dial hands.
const instruments=$('dash'),dialHands=[],modeTitles=['Standard','Technical','Minimal','Cinematic']
const icons={
 fleet:'M2 13l8-4 1-6 1-1 1 1 1 6 8 4v2l-8-1-1 5 3 2H8l3-2-1-5-8 1Z',
 search:'M12 22s7-8 7-13a7 7 0 1 0-14 0c0 5 7 13 7 13ZM9 9a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
 weatherMenu:'M6 18h12a4 4 0 1 0-1-8A6 6 0 0 0 5 11a3.5 3.5 0 0 0 1 7Z',
 setup:'M3 7h5m4 0h9M3 17h9m4 0h5M8 4h4v6H8ZM12 14h4v6h-4Z',
 keysMenu:'M2 5h20v14H2ZM6 9h1m3 0h1m3 0h1m3 0h1M7 15h10',
 helpMenu:'M9 8a3 3 0 1 1 5 2l-2 2v2m0 3v1M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0',
 pause:'M8 5v14m8-14v14',wheels:'M12 2v8m-6 6a6 6 0 1 0 12 0 6 6 0 0 0-12 0'
}
for(const id in icons){
 const b=$(id)
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg')
 icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true')
 icon.innerHTML='<path d="'+icons[id]+'"/>'
 b.prepend(icon)
}
for(const [id,unit,max] of [['vel','KM/H',600],['alt','M AGL',3000]]){
 const dial=$(id).parentElement
 dial.className='dial '+id
 dial.querySelector('small').textContent=unit
 const plate=document.createElement('div')
 plate.className='plate'
 for(let i=0;i<=50;i++){
  const mark=document.createElement('i');mark.style.transform='rotate('+(i*5.4-135)+'deg)'
  if(i%5===0)mark.className='major'
  if(i%10===0){
   const number=document.createElement('em')
   number.textContent=max*i/50;number.style.transform='rotate('+(135-i*5.4)+'deg)'
   mark.append(number)
  }
  plate.append(mark)
 }
 const hand=document.createElement('span')
 hand.className='hand';plate.append(hand);dial.append(plate)
 dialHands.push({hand,max})
}
$('hd').nextElementSibling.textContent='HDG'
$('gas').nextElementSibling.textContent='POWER'
const toggle=action('hudButton','HUD',()=>cycleHud())
function cycleHud(){
 cfg.hudMode=(cfg.hudMode+1)%4
 save()
}
function applyInstruments(){
 const b=document.body
 b.dataset.hud=modeTitles[cfg.hudMode]
 b.style.setProperty('--uiScale',cfg.uiScale/100)
 b.classList.toggle('contrast',!!cfg.highContrast)
 b.classList.toggle('ivory',!!cfg.ivory)
 b.classList.toggle('plain',!cfg.gauges)
 b.classList.toggle('clear',run&&cfg.hudMode===3)
 toggle.title=modeTitles[cfg.hudMode]+' · H'
}
function instrumentFrame(){
 if(!run||cfg.hudMode===3||!cfg.gauges)return
 for(let i=0;i<2;i++){
  const {hand,max}=dialHands[i],reading=i?flightPosition.altitude-ground:spd*3.6
  const angle=Math.round(2700*clamp(reading/max,0,1))/10-135
  if(angle!==dialHands[i].angle){
    hand.style.transform='rotate('+angle+'deg)'
    dialHands[i].angle=angle
  }
 }
}
applyInstruments()
options.addEventListener('keydown',e=>e.stopPropagation())
canvas.addEventListener('dblclick',()=>{
 if(run&&drawer.hidden&&canvas.requestPointerLock)canvas.requestPointerLock()?.catch(()=>msg('Pointer capture unavailable'))
})
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement)keys={}})
let lastPadMask=0
function navigatePad(pad){
 const mask=[12,13,14,15,0,1].reduce((a,n,i)=>a+(pad.buttons[n]?.pressed?1<<i:0),0)
 const edge=mask&~lastPadMask;lastPadMask=mask
 if(!edge)return
 const root=document.querySelector('dialog[open]')||(!drawer.hidden?drawer:!$('finder').hidden?$('finder'):$('ui'))
 const controls=[...root.querySelectorAll('button,input,select,summary,a')].filter(el=>el.offsetWidth&&!el.disabled)
 const current=document.activeElement,i=controls.indexOf(current)
 if(edge&32){
  if(root===options)options.close()
  else if(root===$('hangar'))$('back').click()
  else if(root===drawer)$('done').click()
  else if(root===$('finder'))$('close').click()
  return
 }
 if(edge&16)return (controls[i]||$('go')).click()
 if(edge&12&&current.type==='range'){
  current[edge&8?'stepUp':'stepDown']();current.dispatchEvent(new Event('input',{bubbles:true}));return
 }
 controls[(i+(edge&5?-1:1)+controls.length)%controls.length]?.focus()
}
