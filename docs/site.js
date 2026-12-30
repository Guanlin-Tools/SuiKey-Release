const el=id=>document.getElementById(id);
let os='mac',mode='light';
function render(){
 document.querySelector('.device').className='device '+os+' '+mode;
 el('screen').src=os+'-'+mode+'.jpg';
 for(const id of ['mac','win','light','dark'])el(id).setAttribute('aria-pressed',String(id===os||id===mode));
 const keys=os==='mac'?['⌥','⌘','K']:['Ctrl','Alt','K'];
 document.querySelectorAll('kbd').forEach((k,i)=>k.textContent=keys[i])
}
for(const k of ['mac','win','light','dark'])el(k).onclick=()=>{if(k==='mac'||k==='win')os=k;else mode=k;render()};
el('press').onclick=()=>{const box=el('sample');box.setRangeText('收到，我们明天下午两点见。',box.selectionStart,box.selectionEnd,'end');box.focus({preventScroll:true});el('press').classList.add('pressed');setTimeout(()=>el('press').classList.remove('pressed'),180)};
el('reset').onclick=()=>{el('sample').value=''};
if(/Win/.test(navigator.platform)){os='win';render()}
