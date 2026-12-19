export function preferences(value) {
 const o=value&&typeof value==="object"?value:{};
 return {volume:typeof o.volume==="number"&&Number.isFinite(o.volume)?Math.max(0,Math.min(1,o.volume)):.7,repeat:o.repeat===true};
}
export function nextIndex(index,length,repeat=false) {
 if(!Number.isInteger(index)||!Number.isInteger(length)||length<1||index<0||index>=length)return -1;
 return index+1<length?index+1:repeat?0:-1;
}
