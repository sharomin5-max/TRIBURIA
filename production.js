/* V13: enable only clips actually added to assets/field or assets/voices.
   Values are filenames, not remote URLs. See production guide. */
const TriburiaProduction=(()=>{
 const videoFiles={}; // e.g. '001':'001-pov.mp4'
 const humanVoices={}; // e.g. '001-call-trace':'001-call-trace.mp3'
 function valid(file,extension){return typeof file==='string'&&new RegExp('^[a-zA-Z0-9_-]+\\.'+extension+'$').test(file);}
 function voice(id){const f=humanVoices[id];return valid(f,'mp3')?'assets/voices/'+f:null;}
 function video(id){const f=videoFiles[id];return valid(f,'mp4')?'assets/field/'+f:null;}
 function player(id,poster){const src=video(id);if(!src)return '';return `<section class="card v13-field-record"><div class="v13-record-head"><span>● REGISTRO DE CAMPO / ${id}</span><small>Recreación dramatizada</small></div><video controls playsinline preload="metadata" poster="${poster}" src="${src}"></video><p class="muted">Material dramatizado para el caso. Contraste sus observaciones con la documentación.</p></section>`;}
 return {voice,video,player};
})();
