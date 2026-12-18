// Preview in the flight scene so placement and lighting match the selected route.
(() => {
  const dialog = $('hangar'), list = $('library'), report = $('report');
  $('copyKit').onclick=async()=>{
    try{
      const response=await fetch($('creator').href);
      if(!response.ok)throw Error();
      await navigator.clipboard.writeText(await response.text());
      report.textContent='Copied'
    }catch{report.textContent='Use Download MD to save the prompt.'}
  };
  const inputs=['leftWing','rightWing','elevator','rudder'];
  const fields = {turn:0,pitch:0,size:100,eye:-.54,height:.17,tail:1.28};
  let original, preview, record, bounds, revision = 0, db;
  function store(method, ...args) {
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('models','readwrite');
      const req=tx.objectStore('models')[method](...args);
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(tx.error);
    });
  }
  async function refresh() {
    list.replaceChildren(new Option('MiG-21 · 165',''));
    for(const key of await store('getAllKeys')) list.add(new Option(key,key));
  }
  function resetPreview(){
    $('airThumb').hidden=true;
    plane.show=false;
    if(preview) s.primitives.remove(preview);
    preview=record=bounds=null;
    $('trim').disabled=true;
    $('useAir').disabled=true;
    $('removeAir').disabled=true;
    plane=original.plane;
    customPose=original.pose;showWheels=original.showWheels;
    V.clone(original.eye,seatEye);
    nozzle[12]=original.tail;
    plane.show=true;
    wake();
  }
  function adjust(){
    if(!bounds)return;
    for(const k in fields){
      const el=$(k);
      if(!el.value || !el.validity.valid)return;
      record[k]=+el.value;
    }
    for(const input of inputs)record[input]=$(input).value;
    const rotation=C.Matrix3.multiply(C.Matrix3.fromRotationZ(record.turn*rad),
      C.Matrix3.fromRotationY(record.pitch*rad),new C.Matrix3());
    const scale=1.35*record.size/100/bounds.radius;
    const offset=C.Matrix3.multiplyByVector(rotation,bounds.center,new V());
    customPose=M.fromRotationTranslation(rotation,V.multiplyByScalar(offset,-scale,offset));
    M.multiplyByUniformScale(customPose,scale,customPose);
    record.gameWheels=showWheels=$('gameWheels').checked;
    record.finish=$('finishColor').value;
    plane.color=C.Color.fromCssColorString(record.finish);
    seatEye.x=record.eye;
    seatEye.z=record.height;
    nozzle[12]=record.tail;
    wake();
  }
  $('trim').oninput=adjust;
  async function asset(files){
    const roots=files.filter(f=>/\.gl(tf|b)$/i.test(f.name));
    if(roots.length!==1 || files.reduce((n,f)=>n+f.size,0)>128*1024*1024)
      throw Error('Ein Modell wählen, maximal 128 MB.');
    const bytes=new Uint8Array(await roots[0].arrayBuffer());
    if(bytes.length<20)throw Error('Incomplete model file');
    const view=new DataView(bytes.buffer);
    const binary=view.getUint32(0,true)===0x46546c67;
    if(binary && (view.getUint32(4,true)!==2 || view.getUint32(8,true)!==bytes.length))
      throw Error('Ungültige GLB-Datei');
    if(binary&&(view.getUint32(16,true)!==0x4e4f534a||view.getUint32(12,true)>bytes.length-20))throw Error('Invalid JSON chunk');
    if(!binary && /\.glb$/i.test(roots[0].name))throw Error('Invalid GLB signature');
    const json=JSON.parse(new TextDecoder().decode(binary?bytes.subarray(20,20+view.getUint32(12,true)):bytes));
    if(json.asset?.version!=='2.0'||!json.meshes?.length)throw Error('glTF 2.0 mit Geometrie erforderlich');
    if((json.nodes?.length||0)>8192 || json.meshes.length>4096 ||
       json.accessors?.reduce((n,a)=>n+(Number.isSafeInteger(a.count)&&a.count>0?a.count:Infinity),0)>16000000)
       throw Error('Model exceeds geometry budget');
    if((json.images?.length||0)>128||(json.buffers||[]).reduce((sum,b)=>sum+(Number.isSafeInteger(b.byteLength)&&b.byteLength>=0?b.byteLength:Infinity),0)>134217728)
       throw Error('Model exceeds resource budget');
    const active=new Set(),done=new Set();
    function visit(index,depth){
      if(depth>128||active.has(index)||!Number.isInteger(index)||!json.nodes[index])throw Error('Invalid scene graph');
      if(done.has(index))return;
      active.add(index);
      for(const child of json.nodes[index].children||[])visit(child,depth+1);
      active.delete(index);done.add(index);
    }
    json.nodes?.forEach((node,i)=>visit(i,0));
    for(const part of [...json.buffers||[],...json.images||[]]){
      if(part.uri===undefined)continue;
      if(typeof part.uri!=='string')throw Error('Invalid URI');
      if(/^data:(application\/(octet-stream|gltf-buffer)|image\/(png|jpe?g|webp|ktx2));base64,/i.test(part.uri))continue;
      if(/[:\\]|(^|\/)\.\.(\/|$)|^\//.test(decodeURIComponent(part.uri)))throw Error('Local files only');
      const file=files.find(f=>f.name===decodeURIComponent(part.uri).split('/').pop());
      if(!file||binary)throw Error('Zubehör fehlt oder GLB nicht eingebettet');
      part.uri=await new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(reader.result);
        reader.onerror=()=>reject(reader.error);
        reader.readAsDataURL(file);
      });
    }
    return {gltf:binary?bytes:json,names:(json.nodes||[]).map(n=>n.name).filter(n=>typeof n==='string'&&n)};
  }
  async function load(files){
    const token=++revision;
    resetPreview();
    report.textContent='Laden …';
    try{
      if(!files&&!list.value){
        plane.show=false;
        plane=stockPlane;
        customPose=null;showWheels=true;
        seatEye.x=-.361*jetSize;seatEye.z=.111*jetSize;nozzle[12]=.852*jetSize;
        report.textContent='Standardmodell';
        $('useAir').disabled=false;
        return;
      }
      const data=files?{...fields,files}:await store('get',list.value);
      const root=data.files.find(f=>/\.gl(tf|b)$/i.test(f.name));
      const {gltf,names}=await asset(data.files);
      if(token!==revision)return;
      const model=await C.Model.fromGltfAsync({gltf,forwardAxis:C.Axis.X,
        modelMatrix:M.clone(modelScratch),shadows:C.ShadowMode.ENABLED});
      if(token!==revision){model.destroy();return}
      preview=s.primitives.add(model);
      model.errorEvent.addEventListener(()=>{
        if(token===revision && preview===model){resetPreview();report.textContent='Modell konnte nicht geladen werden.'}
      });
      model.readyEvent.addEventListener(()=>{
        if(token!==revision || preview!==model)return;
        const sphere=model.boundingSphere;
        if(!Number.isFinite(sphere.radius)||sphere.radius<1e-6){
          resetPreview();report.textContent='Ungültige Abmessungen';return;
        }
        bounds={radius:sphere.radius,center:M.multiplyByPoint(M.inverseTransformation(model.modelMatrix,new M()),sphere.center,new V())};
        record=data;
        $('gameWheels').checked=data.gameWheels!==false;
        $('finishColor').value=data.finish||'#ffffff';
        if(typeof data.thumb==='string'&&data.thumb.startsWith('data:image/jpeg;base64,')){
          $('airThumb').src=data.thumb;$('airThumb').hidden=false
        }
        for(const input of inputs){
          const select=$(input);
          select.replaceChildren(new Option('?',''));
          for(const name of names)select.add(new Option(name,name));
          select.value=data[input]||'';
        }
        plane.show=false;
        plane=model;
        for(const k in fields)$(k).value=data[k];
        $('airname').value=list.value||root.name.replace(/\.gl(tf|b)$/i,'');
        $('trim').disabled=$('useAir').disabled=false;
        $('removeAir').disabled=!list.value;
        report.textContent='Vorschau · Ø '+(2*bounds.radius).toFixed(2)+' m vor Skalierung';
        adjust();
      });
      wake();
    }catch(e){if(token===revision)report.textContent=e.message}
  }
  $('fleet').onclick=async()=>{
    if(!stockPlane?.ready)return;
    original={plane,showWheels,pose:customPose,eye:V.clone(seatEye),tail:nozzle[12],fpv};
    fpv=false;
    keys={};
    $('card').hidden=true;
    dialog.showModal();
    try{
      if(!db)db=await new Promise((resolve,reject)=>{
        const req=indexedDB.open('rc-hangar',1);
        req.onupgradeneeded=()=>req.result.createObjectStore('models');
        req.onsuccess=()=>resolve(req.result);
        req.onerror=()=>reject(req.error);
      });
      await refresh();
      if(dialog.open)load();
    }catch{report.textContent='Lokaler Speicher nicht verfügbar'}
  };
  function finish(commit){
    revision++;
    if(!commit){plane.show=false;resetPreview()}
    else if(original.plane!==stockPlane)s.primitives.remove(original.plane);
    preview=null;
    fpv=original.fpv;
    $('card').hidden=false;
    dialog.close();
    wake();
  }
  $('back').onclick=()=>finish(false);
  dialog.oncancel=e=>{e.preventDefault();finish(false)};
  dialog.onkeydown=e=>e.stopPropagation();
  list.onchange=()=>load();
  function importFiles(files){list.value='';load(Array.from(files))}
  $('assets').onchange=e=>{importFiles(e.target.files);e.target.value=''};
  dialog.ondragover=e=>e.preventDefault();
  dialog.ondrop=e=>{e.preventDefault();importFiles(e.dataTransfer.files)};
  $('useAir').onclick=async()=>{
    const token=revision;
    const name=record?$('airname').value.trim():'MiG-21 · 165';
    if(record){
      if(!name||$('trim').querySelector('input:invalid')){report.textContent='Eingaben prüfen';return}
      if(name!==list.value&&Array.from(list.options).some(o=>o.value===name)){report.textContent='Name bereits vergeben';return}
      const old=list.value;
      try{
        const saving=record;
        await new Promise(resolve=>{
          const off=s.postRender.addEventListener(()=>{
            off();
            try{
              const thumb=document.createElement('canvas');
              thumb.width=144;thumb.height=81;
              thumb.getContext('2d').drawImage(s.canvas,0,0,144,81);
              saving.thumb=thumb.toDataURL('image/jpeg',.8)
            }catch{}
            resolve()
          });wake()
        });
        if(token!==revision)return;
        await store('put',saving,name);
        if(old&&old!==name)await store('delete',old);
      }catch{report.textContent='Speichern fehlgeschlagen';return}
    }
    if(token!==revision)return;
    hullScale=record?record.size/100:1;
    surfaces=[];
    if(record)for(const input of inputs){
      if(!record[input])continue;
      const node=plane.getNode(record[input]);
      if(node)surfaces.push({input,node,rest:M.clone(node.matrix),matrix:new M()});
    }
    $('chosen').textContent=name;
    finish(true);
  };
  $('removeAir').onclick=async()=>{
    if(!list.value||!confirm('Modell aus der Bibliothek entfernen?'))return;
    await store('delete',list.value);
    await refresh();
    load();
  };
})();
