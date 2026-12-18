const fs=require('fs');function edit(file,...changes){let t=fs.readFileSync(file,'utf8');for(const [a,b] of changes){let n=t.replace(a,b);if(n===t)throw Error(file+' '+a);t=n}fs.writeFileSync(file,t)}
edit('js/instruments.js',[/document.addEventListener\('keydown',[\s\S]*?\},true\)/,"options.addEventListener('keydown',e=>e.stopPropagation())"])
edit('js/start.js',['"js/menu",','"js/menu", "js/instruments",'])
edit('js/core.js',['  $("pause").textContent = a ? "Pause" : "Start";',`  if(typeof applyInstruments==="function")applyInstruments()
  if(!a&&document.pointerLockElement)document.exitPointerLock()
  $("pause").lastChild.textContent=a?"Pause":"Start";`])
edit('js/flight.js',['    clock = 0;','    clock = 0;instrumentFrame();'])
edit('js/effects.js',['document.body.classList.toggle("clear")','cycleHud()'])
edit('js/controls.js',['  lookX = clamp((e.clientX',`  if(document.pointerLockElement===s.canvas){
    lookX=clamp(lookX+e.movementX*.00004*cfg.mouse,-2.45,2.45)
    lookY=clamp(lookY-e.movementY*.00004*cfg.mouse*(cfg.invert?-1:1),-.95,1)
    return
  }
  lookX = clamp((e.clientX`])
edit('ui.html',[/M Ton · H HUD · K\s+Fotopause/,'M Ton · H HUD · V Centre'],['<div id="notice">Stadtmodell wird geladen …</div>','<div id="notice" role="status"></div>'],['<button id="pause">Start','<button id="pause">Pause'],['<small id="chosen">','<span id="contextTitle">ZÜRICH RC</span><small id="chosen">'],['<span id="fps">FPS','<span id="fps">FPS'])
edit('js/menu.js',["$('go').textContent=document.body.classList.contains('home')",`$('contextTitle').textContent=document.body.classList.contains('home')?'FLIGHT DECK':'PAUSED'
 $('go').textContent=document.body.classList.contains('home')`],["const pad=navigator.getGamepads?.()?.[0];","const pad=navigator.getGamepads?.()?.[0];\n if(pad&&!run)navigatePad(pad);"])
edit('js/maps.js',['  } else msg("");','  } else msg("");\n  wake();'])

