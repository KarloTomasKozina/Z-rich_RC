const fs=require('fs');function edit(file,...changes){let t=fs.readFileSync(file,'utf8');for(const [a,b] of changes){let n=t.replace(a,b);if(n===t)throw Error(file+' '+a);t=n}fs.writeFileSync(file,t)}
edit('ui.html',[/M Ton · H HUD · K\s+Fotopause/,'M Ton · H HUD · V Centre'],['<div id="notice">Stadtmodell wird geladen …</div>','<div id="notice" role="status"></div>'],['<button id="pause">Start','<button id="pause">Pause'],['<small id="chosen">','<span id="contextTitle">ZÜRICH RC</span><small id="chosen">'])
edit('js/menu.js',["$('go').textContent=document.body.classList.contains('home')",`$('contextTitle').textContent=document.body.classList.contains('home')?'FLIGHT DECK':'PAUSED'
 $('go').textContent=document.body.classList.contains('home')`],["const pad=navigator.getGamepads?.()?.[0];","const pad=navigator.getGamepads?.()?.[0];\n if(pad&&!run)navigatePad(pad);"])
edit('js/maps.js',['  } else msg("");','  } else msg("");\n  wake();'])

