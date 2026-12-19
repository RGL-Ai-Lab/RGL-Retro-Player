import {preferences,nextIndex} from "./state.mjs";
const $=id=>document.getElementById(id);
const audio=$("audio"),list=$("list"),title=$("track"),files=$("files"),volume=$("volume"),repeat=$("repeat");
let items=[],index=-1,url=null,p;
try{p=preferences(JSON.parse(localStorage.getItem("rgl-retro-preferences")||"{}"))}catch{p=preferences(null)}
audio.volume=p.volume;volume.value=String(p.volume);repeat.checked=p.repeat;
function save(){try{localStorage.setItem("rgl-retro-preferences",JSON.stringify(p))}catch{}}
function select(i,play=false){
 if(i<0||i>=items.length)return;
 audio.pause();audio.removeAttribute("src");audio.load();if(url)URL.revokeObjectURL(url);
 index=i;url=URL.createObjectURL(items[i]);audio.src=url;title.textContent=items[i].name;
 Array.from(list.children).forEach((el,k)=>el.setAttribute("aria-current",String(k===i)));
 if(play)audio.play().catch(()=>{$("status").textContent="Playback unavailable. Try Play or a supported audio format."});
}
files.addEventListener("change",()=>{
 items=Array.from(files.files).filter(f=>f.type.startsWith("audio/")||/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(f.name));list.replaceChildren();
 items.forEach((f,i)=>{const b=document.createElement("button");b.type="button";b.textContent=f.name;b.addEventListener("click",()=>select(i,true));list.append(b)});
 if(items.length)select(0);else{audio.pause();audio.removeAttribute("src");audio.load();if(url)URL.revokeObjectURL(url);url=null;index=-1;title.textContent="No supported files";}
 $("status").textContent=items.length+" local tracks";
});
$("next").addEventListener("click",()=>{const n=nextIndex(index,items.length,p.repeat);if(n>=0)select(n,true)});
$("prev").addEventListener("click",()=>{if(index>0)select(index-1,true);else audio.currentTime=0});
audio.addEventListener("ended",()=>{const n=nextIndex(index,items.length,p.repeat);if(n>=0)select(n,true)});
volume.addEventListener("input",()=>{p=preferences({...p,volume:Number(volume.value)});audio.volume=p.volume;save()});
repeat.addEventListener("change",()=>{p=preferences({...p,repeat:repeat.checked});save()});
