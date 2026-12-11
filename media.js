/* Archivo sonoro V11. Audio generado a partir de las transcripciones existentes. */
const TriburiaMedia=(()=>{const docs={"001": ["09", "10"], "002": ["14", "17"], "003": ["13", "17"], "004": ["17"], "005": []};
function player(id,type,key){const human=TriburiaProduction.voice(`${id}-${type}-${key}`);return `<div class="v11-audio"><div class="v11-audio-label"><span aria-hidden="true">▂▅▃▇▂▆▃▅</span><b>${type==='call'?'Registro de comunicación':'Lectura del testimonio'}</b><small>MP3 · ${human?'voz interpretada':'voz sintética'}</small></div><audio controls preload="none" src="${human||`assets/audio/${id}-${type}-${key}.mp3`}"></audio><small>${human?'Interpretación dramatizada de la transcripción.':'Recreación sonora de la transcripción. No es una grabación original.'}</small></div>`;}
function call(id,key){return player(id,'call',key);}
function doc(id,key){return docs[id]?.includes(key)?player(id,'doc',key):'';}
document.addEventListener('play',ev=>{if(ev.target instanceof HTMLMediaElement){document.querySelectorAll('audio,video').forEach(x=>{if(x!==ev.target)x.pause()});window.speechSynthesis?.cancel();}},true);
return {call,doc};})();
