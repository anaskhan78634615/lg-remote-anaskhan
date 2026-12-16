const $=id=>document.getElementById(id);
for(const n of [1,2,3,4,5,6,7,8,9,0]){const b=document.createElement('button');b.textContent=n;b.dataset.key=n;$('numbers').append(b);}
const ready=typeof NativeRemote!== 'undefined' && NativeRemote.hasIr();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let busy=false;
async function shortcut(key){
 const name=key==='HOTSTAR'?'JioHotstar':'YouTube';
 let saved=localStorage.getItem(key)||'';
 const raw=prompt('From the TV Home screen, enter the arrow sequence to highlight '+name+' (U,D,L,R separated by spaces). OK is sent automatically. Use NONE if already highlighted. Cancel to stop.',saved);
 if(raw===null)return;
 const seq=raw.trim().toUpperCase();
 if(!/^(NONE|[UDLR](\s+[UDLR])*)$/.test(seq)||seq.split(/\s+/).length>30){$('feedback').textContent='Invalid shortcut sequence';return;}
 localStorage.setItem(key,seq);busy=true;
 try{const send=k=>{const result=NativeRemote.command(k);if(!result.startsWith('IR sent:'))throw Error(result);};send('HOME');await wait(2500);if(seq!=='NONE')for(const k of seq.split(/\s+/)){send({U:'UP',D:'DOWN',L:'LEFT',R:'RIGHT'}[k]);await wait(450);}send('ENTER');$('feedback').textContent='Shortcut sent; check TV screen.';}catch(e){$('feedback').textContent=e.message;}finally{busy=false;}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(!b||busy)return;if(!ready){$('feedback').textContent='Requires an Android device with built-in IR';return;}const k=b.dataset.key;if(k==='HOTSTAR'||k==='YOUTUBE'){shortcut(k);return;}$('feedback').textContent=NativeRemote.command(k);});
