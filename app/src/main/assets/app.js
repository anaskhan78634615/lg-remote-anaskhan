const $=id=>document.getElementById(id);
for(const n of [1,2,3,4,5,6,7,8,9,0]){const b=document.createElement('button');b.textContent=n;b.dataset.key=n;$('numbers').append(b);}
const ready=typeof NativeRemote!== 'undefined' && NativeRemote.hasIr();
$('status').classList.toggle('ready',ready);
$('status').textContent=ready?'Infrared ready • No Wi-Fi needed':'IR blaster unavailable (or browser preview)';
document.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(b){$('feedback').textContent=ready?NativeRemote.command(b.dataset.key):'Requires an Android device with built-in IR';}});
