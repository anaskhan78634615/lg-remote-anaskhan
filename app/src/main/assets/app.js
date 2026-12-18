const $=id=>document.getElementById(id);
for(const n of [1,2,3,4,5,6,7,8,9,0]){const b=document.createElement('button');b.textContent=n;b.dataset.key=n;$('numbers').append(b);}
const ready=typeof NativeRemote!== 'undefined' && NativeRemote.hasIr();
function send(k){if(!ready){$('feedback').textContent='Requires an Android device with built-in IR';return false;}try{const result=NativeRemote.command(k);$('feedback').textContent=result;return result.startsWith('IR sent:');}catch(e){$('feedback').textContent='IR transmission failed';return false;}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(!b)return;const k=b.dataset.key;if(send(k)&&b.id==='playback'){b.dataset.key=k==='PLAY'?'PAUSE':'PLAY';b.textContent=k==='PLAY'?'Ⅱ Pause':'▶ Play';}});
$('keyboard').addEventListener('click',()=>{if(send('ENTER'))$('feedback').textContent='Select a TV search or text field first. OK may open its on-screen keyboard. Use arrows and OK to type.';});
