(function(){
var cv=document.getElementById('c');
var el=function(i){return document.getElementById(i);};
var gl=(cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'})||cv.getContext('experimental-webgl'));
cv.addEventListener('webglcontextlost',function(e){e.preventDefault();try{sessionStorage.setItem('vertij.lost','1');}catch(x){}},false);cv.addEventListener('webglcontextrestored',function(){var n=0;try{n=+sessionStorage.getItem('vertij.lostN')||0;sessionStorage.setItem('vertij.lostN',n+1);}catch(x){}if(n<3)location.reload();else{var E=document.getElementById('err');if(E){E.style.display='grid';E.textContent='Browserul acesta nu poate porni WebGL, așa că simularea nu se poate desena. Încearcă într-un browser actualizat, cu accelerarea grafică pornită.';}}},false);
if(!gl){el('err').style.display='grid';return;}
function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){var lg=gl.getShaderInfoLog(s)||'';console.error(lg);var E=el('err');if(!lastPS){E.style.display='grid';E.textContent='Shader: '+lg.slice(0,300);}}return s;}
var VS=sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
function prog(id,names,pre){var pr=gl.createProgram();gl.attachShader(pr,VS);gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,(pre||'')+el(id).textContent));
  gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){var lg=gl.getProgramInfoLog(pr)||'';console.error(id,lg);var E=el('err');if(!lastPS){E.style.display='grid';E.textContent='Shader '+id+': '+lg.slice(0,300);}return null;}
  var U={};names.forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});return {p:pr,U:U};}
var SN=['uRes','uJit','uTime','uFade','uYaw','uPitch','uZone','uPal','uFog','uSky','uP','uCamP','uCartP','uCR','uCU','uCF','uLC','uLF','uLU','uGhP','uGhR','uGhU','uGhF','uK','uKRot','uFov','uPhoto','uStereo','uRelax','uBeat','uQ','uCus','uGhost','uBrake','uBeads','uHA','uLZ','uCalm','uIt','uW','uDepth','uTrueW','uBar','uProbe','uHP','uHil','uHN','uDome','uShift','uTrail','uGT','uG','uFeat','uEc','uEcN','uEcS','uEcW','uEcT','uEt','uEcA','uEcB','uEcC','uEcD','uEn'],DEFS=['','#define LITE\n','#define LITE\n#define STEPS 56\n'],lite=0,PS=null;
var ZN=['apo','menger','mbox','sier','coral','cubes','bulb','julia','tess','horizon','garden'],PSZ={},zCur=9,lastPS=null,PE=gl.getExtension('KHR_parallel_shader_compile'),noUp=false,upW=0;
(function(){if(!gl)return;var f1=gl.uniform1f,f2=gl.uniform2f,f3=gl.uniform3f,f4=gl.uniform4f,i1=gl.uniform1i;
  gl.uniform1f=function(l,a){if(l){if(l._a===a)return;l._a=a;}f1.call(gl,l,a);};gl.uniform1i=function(l,a){if(l){if(l._a===a)return;l._a=a;}i1.call(gl,l,a);};
  gl.uniform2f=function(l,a,b){if(l){if(l._a===a&&l._b===b)return;l._a=a;l._b=b;}f2.call(gl,l,a,b);};
  gl.uniform3f=function(l,a,b,c){if(l){if(l._a===a&&l._b===b&&l._c===c)return;l._a=a;l._b=b;l._c=c;}f3.call(gl,l,a,b,c);};
  gl.uniform4f=function(l,a,b,c,d){if(l){if(l._a===a&&l._b===b&&l._c===c&&l._d===d)return;l._a=a;l._b=b;l._c=c;l._d=d;}f4.call(gl,l,a,b,c,d);};})();
function progA(pre){var pr=gl.createProgram(),f=gl.createShader(gl.FRAGMENT_SHADER);gl.shaderSource(f,pre+el('fs').textContent);gl.compileShader(f);gl.attachShader(pr,VS);gl.attachShader(pr,f);gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);return {p:pr,U:null,ok:null};}
function pready(o){if(o.ok!==null)return o.ok;if(PE&&!gl.getProgramParameter(o.p,PE.COMPLETION_STATUS_KHR))return false;
  o.ok=!!gl.getProgramParameter(o.p,gl.LINK_STATUS);if(!o.ok){var lg=gl.getProgramInfoLog(o.p)||'';console.error('fs',lg);if(o.L!==undefined&&o.L===lite&&lite<2){lite++;noUp=true;try{localStorage.removeItem('vertij.tier0');}catch(e){}}else if(!lastPS){var E=el('err');E.style.display='grid';E.textContent='Shader: '+lg.slice(0,300);}return false;}
  o.U={};SN.forEach(function(n){o.U[n]=gl.getUniformLocation(o.p,n);});return true;}
function psFor(zi,L){if(L===undefined)L=lite;if(L>2)L=lite=2;var k=L*16+zi,o=PSZ[k];if(o===undefined)o=PSZ[k]=progA('#define ZONE '+zi+'\n#define ZMAP '+ZN[zi]+'\n'+DEFS[L]);o.L=L;return pready(o)?o:null;}
try{if(PE&&!localStorage.getItem('vertij.tier0'))lite=2;}catch(e){}
try{if(!PE){var di=gl.getExtension('WEBGL_debug_renderer_info'),rn=di?String(gl.getParameter(di.UNMASKED_RENDERER_WEBGL)):'';if(gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS)<180||/SwiftShader|llvmpipe|softpipe|Mali-4|Mali-T[0-7]|Adreno \(TM\) [1-4]\d\d|PowerVR|VideoCore|Vivante|GMA|HD Graphics [2-4]\d{3}\b/i.test(rn))lite=2;}}catch(e){}
var zWarm=-1;
var PA=prog('fsAcc',['uA','uB','uRes','uMix']),PB=prog('fsBlur',['uT','uRes','uDir','uThr']),PC=prog('fsComp',['uS','uB','uRes','uBloom','uMB','uCA','uDof','uStereo','uAA']);
if(!PA||!PB||!PC){el('err').style.display='grid';return;}
var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);

/* ținte de desen */
function mkT(w,h){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  return {t:t,f:f,w:w,h:h};}
function delT(o){if(o){gl.deleteTexture(o.t);gl.deleteFramebuffer(o.f);}}
var TS=null,TH=[null,null],TB=[null,null],hi=0,accN=0,TP=mkT(4,1),pbuf=new Uint8Array(16),probe=null;
function targets(w,h){delT(TS);delT(TH[0]);delT(TH[1]);delT(TB[0]);delT(TB[1]);
  TS=mkT(w,h);TH=[mkT(w,h),mkT(w,h)];var bw=Math.max(8,w>>2),bh=Math.max(8,h>>2);TB=[mkT(bw,bh),mkT(bw,bh)];accN=0;}
function pass(P,target,w,h){gl.bindFramebuffer(gl.FRAMEBUFFER,target);gl.viewport(0,0,w,h);gl.useProgram(P.p);}
function tex(unit,t,loc){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(loc,unit);}

var GT=new Uint8Array(1024*4*4),gtTex=gl.createTexture(),gtDirty=true;
var gtInit=false;
function gtUp(){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,gtTex);if(gtInit){gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,1024,4,gl.RGBA,gl.UNSIGNED_BYTE,GT);gtDirty=false;return;}gtInit=true;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,4,0,gl.RGBA,gl.UNSIGNED_BYTE,GT);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gtDirty=false;}
var ZL=1200,NZ=11,L=ZL*NZ,NG=L/40,W=2*Math.PI/L,W1=2*Math.PI/ZL,LR=7,NH=12,TAU=2*Math.PI;
var zones=[
 {n:'Catedrala Apollonian',pal:[.05,.18,.32],fog:[.05,.04,.10],sky:[.16,.10,.30],root:220,it:6,
  f:'p → p · s / |p|²   (după pliere în celulă)',t:'Garnitura apoloniană: spațiul e răsturnat prin sfere (inversiune), iar și iar. Fiecare inversiune umple golurile cu sfere mai mici, tangente între ele.'},
 {n:'Orașul Menger',pal:[.55,.45,.35],fog:[.02,.07,.09],sky:[.05,.22,.26],root:196,it:4,
  f:'cub − cruce, apoi la scara 1/3',t:'Buretele lui Menger: scoți din cub o cruce centrală și repeți în fiecare dintre cele 20 de cuburi rămase. Volumul tinde la zero, suprafața la infinit.'},
 {n:'Flota Mandelbox',pal:[.0,.10,.20],fog:[.10,.04,.03],sky:[.26,.11,.07],root:261.6,it:8,
  f:'z → s · sferă(cutie(z)) + c',t:'Mandelbox: punctul e îndoit ca într-o cutie cu oglinzi, apoi răsturnat printr-o sferă, mărit și deplasat. Opt repetări dau orașul de pereți și turnuri.'},
 {n:'Templele Sierpinski',pal:[.30,.20,.60],fog:[.03,.04,.10],sky:[.07,.11,.28],root:174.6,it:8,
  f:'p → 2·|p| − vârf, cu o mică rotire',t:'Piramida lui Sierpinski în varianta pliată: spațiul e oglindit spre un colț și dublat. Rotirea mică de la fiecare pas o transformă din piramidă în templu.'},
 {n:'Reciful giroid',pal:[.85,.60,.45],fog:[.02,.08,.07],sky:[.06,.26,.20],root:246.9,it:10,
  f:'sin x·cos y + sin y·cos z + sin z·cos x = 0',t:'Giroidul e o suprafață minimală care împarte spațiul în două labirinturi egale. Aici sunt trei giroide la scări diferite, săpate unul în altul. Glisorul de iterații nu îl schimbă.'},
 {n:'Labirintul de cuburi',pal:[.02,.36,.68],fog:[.02,.02,.03],sky:[.10,.10,.12],root:207.7,it:10,
  f:'cameră = celulă mod 14, trapă pe fiecare față',t:'O rețea de camere identice, repetată prin restul împărțirii la 14. Nu e fractal: e structura din care vin numerele camerelor.'},
 {n:'Grădina Mandelbulb',pal:[.62,.42,.22],fog:[.06,.03,.08],sky:[.20,.08,.24],root:233.1,it:5,
  f:'z → z⁸ + c   (în coordonate sferice)',t:'Mandelbulb: ridicarea la puterea a opta înseamnă că unghiurile se înmulțesc cu 8, iar raza se ridică la a opta. De aici vin cele opt rânduri de muguri.'},
 {n:'Julia cuaternionic',pal:[.48,.58,.70],fog:[.02,.04,.09],sky:[.05,.12,.26],root:185,it:9,
  f:'q → q² + c   (q cu patru componente)',t:'Mulțimea Julia cu numere cuaternionice. Vedem o felie 3D dintr-o formă 4D, iar constanta c se plimbă încet, de aceea forma se topește și se reface.'},
 {n:'Hipercubul 4D',pal:[.10,.40,.75],fog:[.01,.01,.03],sky:[.04,.04,.12],root:277.2,it:10,
  f:'felie 3D prin fețele unui cub 4D rotit',t:'Un tesseract are 24 de fețe pătrate. Tăiat cu spațiul nostru, lasă segmente; când îl rotești în a patra dimensiune, segmentele alunecă, apar și dispar.'},
 {n:'Orizontul etern',pal:[.95,.30,.55],fog:[.13,.04,.12],sky:[.05,.02,.12],root:196,it:10,
  f:'mare: y = −40 + valuri   ·   soarele: mereu în față',t:'Singura lume care nu e fractal: o mare oglindă, turnuri conice și un soare la orizont. Șina merge mereu spre el și nu îl ajunge niciodată, fiindcă soarele e desenat pe cer, nu în spațiu.'},
 {n:'Grădina ta',pal:[.08,.2,.35],fog:[.03,.06,.05],sky:[.08,.16,.14],root:220,it:8,
  f:'ramură → N ramuri, rotite și micșorate de 1,45 ori',t:'Un arbore fractal: fiecare ramură naște N ramuri mai mici. N e simetria pe care ai ales-o la caleidoscop, înclinarea vine din culoarea de cristal culeasă cel mai des, iar numărul de niveluri crește cu lanțurile de trei pe care le-ai făcut.'}
];
function sstep(a,b,x){var t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);}
/* schema fiecărei zone */
function noFork(){return camp>=0&&camp<3;}function noGap(){return camp>=0&&camp<2;}function noLoop(){return camp>=0&&camp<5;}
function forkOn(s){return s%4!==1&&!noFork();}
function forkSh(s){return 30*((s*3)%4)-45;}
function gapPos(s){return 660+20*((s*7+3)%5);}
function gapLen(s){return noGap()?0:(s%3===0?130:(s%3===1?12:0));}
function loopOn(s){return s%3!==1;}
function slotOf(z){return Math.floor((((z%L)+L)%L)/ZL);}
function bump(zz,s){if(!forkOn(s))return 0;zz-=forkSh(s);return sstep(200,260,zz)*(1-sstep(380,440,zz));}

/* traseu: aceleași formule ca în shader */
var cus=false,calm=false,HA=new Float32Array(48);
function pathXY(z){
  if(cus){var th=z*W1,x=0,y=0;for(var n=0;n<NH;n++){var s=Math.sin((n+1)*th),c=Math.cos((n+1)*th);x+=HA[n]*s+HA[n+12]*c;y+=HA[n+24]*s+HA[n+36]*c;}return [x,y];}
  return [14*Math.sin(44*W*z)+6*Math.sin(99*W*z+1),20*Math.sin(47*W*z)+6*Math.cos(111*W*z)];}
function rollJ(z){if(calm)return 0;var xdd=0;
  if(cus){var th=z*W1;for(var n=0;n<NH;n++){var w=(n+1)*W1;xdd-=w*w*(HA[n]*Math.sin((n+1)*th)+HA[n+12]*Math.cos((n+1)*th));}}
  else{var a=44*W,b=99*W;xdd=-14*a*a*Math.sin(a*z)-6*b*b*Math.sin(b*z+1);}
  var zz=((z%ZL)+ZL)%ZL,sg=slotOf(z)%2===0?1:-1;return Math.max(-.9,Math.min(.9,-35*xdd))+TAU*sg*(sstep(480,560,zz)-sstep(880,950,zz));}
function rawPt(z,br){var p=pathXY(z),b=bump(((z%ZL)+ZL)%ZL,slotOf(z))*br;return [p[0]+9*b,p[1]-5*b,z];}
function sub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function add(a,b,s){return [a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function norm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];}
function loopFrame(z0){var P=rawPt(z0,0),a=rollJ(z0),e2=[-Math.sin(a),Math.cos(a),0];
  var F=norm(sub(rawPt(z0+3,0),P)),R=norm(cross(e2,F)),U=cross(F,R);return {P:P,R:R,U:U,F:F};}
function hasLoop(z){return loopOn(slotOf(z))&&!calm&&!noLoop();}
function loZ(d,dref){return dref<0?-.75*sstep(-40,-5,d):.75*(1-sstep(5,40,d));}
function pt(z,br,zref){var P=rawPt(z,br);if(!hasLoop(zref))return P;
  var z0=Math.floor(zref/ZL)*ZL+1040,o=loZ(z-z0,zref-z0);
  if(o){var R=loopFrame(z0).R;P[0]+=R[0]*o;P[1]+=R[1]*o;}return P;}
function frameAt(z,br){var P=pt(z,br,z),a=rollJ(z),e2=[-Math.sin(a),Math.cos(a),0];
  var F=norm(sub(pt(z+3,br,z),P)),R=norm(cross(e2,F)),U=cross(F,R);return {P:P,R:R,U:U,F:F};}

/* stare */
var z=60,v=10,mult=1,thr=1,paused=false,yaw=0,pitch=0,fov=1.15,kUser=0;
var lane=0,lean=0,br=1,jumpT=0,score=0,chain=[],beads=[],kUntil=-1,symN=6,trueW=0;
var lap=0,lapT=0,order=[9,0,1,2,3,10,4,5,6,7,8],mode=0,lives=3,photo=false,stereo=false,demo=false,demoT=0;
var P=[0,0,0],beat=0,time=0,prevZZ=null,lastC=null,lastB=null,shownRoom='',toastT=0,loopTh=-1,brakeV=0,caV=0;
var wAng=0,depth=0,itMax=99,coords=[14,14,14],forkN=0,exiting=false,glide=null,moore=0,mooreOn=false;
var wShown=-1,audT=0,rmo=false;try{rmo=matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
var qLv=[['auto',1,1],['eco',0,.55],['ultra',1,1.5],['cinema',2,1]],qi=0,scale=.7,ft=20,rsig='',warm=6;try{if(sessionStorage.getItem('vertij.lost')){scale=.3;}}catch(e){}
var best={score:0,lap:0,laps:{}},ghost=null,ghostStep=.5,rec=[],recT=0,trackId='orig';
function load(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var KEYRE=/^[A-Za-z0-9][A-Za-z0-9_-]{0,19}$/;
function okGh(g,mn){return Array.isArray(g)&&g.length>=(mn||11)&&g.length<=5000&&g.every(function(x){return typeof x==='number'&&isFinite(x);});}
function cleanLaps(o){var r={};if(o&&typeof o==='object'&&!Array.isArray(o))Object.keys(o).forEach(function(k){if(KEYRE.test(k)&&typeof o[k]==='number'&&isFinite(o[k])&&o[k]>30)r[k]=o[k];});return r;}
var sv=load('vertij.best');if(sv&&typeof sv.score==='number'&&isFinite(sv.score)){best.score=sv.score;best.laps=cleanLaps(sv.laps||(sv.lap?{orig:sv.lap}:{}));}
function loadTrackRec(){ghostG=load('vertij.ghostg.'+trackId)||null;if(gemsReady)buildGems();best.lap=best.laps[trackId]||0;var g=load('vertij.ghost.'+trackId)||(trackId==='orig'?load('vertij.ghost'):null);ghost=okGh(g)?g:null;ghostStep=.5;rec=[];recT=0;}
loadTrackRec();
function fmtT(s){s=Math.round(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function drawRec(){el('rec').textContent=(best.score?'Record '+best.score+' p':'')+(best.lap?(best.score?' · ':'')+'tur '+fmtT(best.lap):'');}
function drawLives(){el('lives').textContent=mode===2?'♦♦♦'.slice(0,lives):'';}
function drawScale(){el('scale').textContent='Scara '+(depth===0?'1:1':depth===1?'1:1.000':depth===2?'1:1.000.000':'1:10^'+3*depth)+' · cub '+coords.join(' ');}
var SX=['Într-o cameră fără umbre','Sub un tavan care respira','Lângă o trapă încă rece','Pe o podea de sticlă neagră','Între patru pereți identici','Într-un coridor care se închidea în urmă','Acolo unde lumina venea de jos','Într-o cameră care tocmai sosise','La marginea unde pereții se subțiau'],
 SY=['am numărat cifrele până au ieșit egale','am auzit șina cântând singură','cineva lăsase un cristal neatins','numerele s-au schimbat cât am clipit','am ales fără să știu de ce','am recunoscut drumul dintr-un tur mai vechi','oglinzile au arătat șase dintre mine','un număr prim aștepta pe ușă','am rotit lumea până s-a deschis'],
 SZ=['și am înțeles că cubul nu doarme','iar cineva, undeva, a notat asta','și camera următoare era deja altundeva','așa că am mers mai departe','și frica a rămas cu o cameră în urmă','iar suma a ieșit, în sfârșit, altfel','și pentru o clipă am știut unde sunt','iar liniștea a ținut exact trei bătăi','și ieșirea a părut mai aproape'];
var newRm=0,story=[],lastStory='',visited=[],snaps=[],snapReq=null,atlasData=null,daily=null;
function addStory(){rooms[coords.join('.')]=1;story.push(SX[coords[0]-10]+' '+SY[coords[1]-10]+', '+SZ[coords[2]-10]+'.');visited.push(coords.slice());}
function snap(l){snapReq=l;}
function newCube(){newRm=0;for(var i=0;i<3;i++)coords[i]=12+Math.floor(Math.random()*5);forkN=0;exiting=false;story=[];visited=[];addStory();drawScale();}
drawRec();

function resize(){var dpr=Math.min(window.devicePixelRatio||1,2);var q=qLv[qi];
  var s=qi===0?scale:Math.min(q[2],dpr);
  if(qi===0){var cwh=Math.max(1,cv.clientWidth*cv.clientHeight);s=Math.min(s,Math.sqrt(650000/cwh));if(warm>0)s=Math.min(s,.22);}
  var w=Math.max(160,Math.round(cv.clientWidth*s)),h=Math.max(160,Math.round(cv.clientHeight*s));
  if(cv.width!==w||cv.height!==h||!TS){cv.width=w;cv.height=h;targets(w,h);}}
window.addEventListener('resize',resize);

/* sunet */
var ac=null,gain=null,filt=null,sound=false,analyser=null,fbuf=null,audioEl=null,beatAcc=0,stepN=0,songBuf=null,genBeat=0;
function ensureAC(){if(ac)return true;try{var AC=window.AudioContext||window.webkitAudioContext;ac=new AC();
  var b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  noiseBuf=b;
  var s=ac.createBufferSource();s.buffer=b;s.loop=true;filt=ac.createBiquadFilter();filt.type='bandpass';filt.Q.value=.6;
  gain=ac.createGain();gain.gain.value=0;s.connect(filt);filt.connect(gain);gain.connect(ac.destination);s.start();return true;}catch(e){ac=null;return false;}}
function note(f,vol,dur,type,when,pan){if(!ac||!sound)return;try{var t=ac.currentTime+(when||0);var o=ac.createOscillator(),g=ac.createGain();o.type=type||'triangle';o.frequency.value=f;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);
  if(pan&&ac.createStereoPanner){var sp=ac.createStereoPanner();sp.pan.value=Math.max(-1,Math.min(1,pan));g.connect(sp);sp.connect(ac.destination);}else g.connect(ac.destination);
  o.start(t);o.stop(t+dur+.02);}catch(e){}}
function blip(f){note(gemF(f),.18,.25);}
/* „Orizont etern”: sol minor, 85 de bătăi pe minut */
var musT0=null,beatOn=true,noiseBuf=null,mus=0,BPM=85,SPB=60/BPM,S16=SPB/4,nextStep=0,stepI=0,lastKick=-9,mOut=null;
var ROOTS=[98,77.78,116.54,87.31],CH=[[1,1.1892,1.4983],[1,1.2599,1.4983],[1,1.2599,1.4983],[1,1.2599,1.4983]];
function musInit(){if(mOut)return;mOut=ac.createGain();mOut.gain.value=.6;mOut.connect(ac.destination);
  var d=ac.createDelay(1);d.delayTime.value=SPB*.75;var fb=ac.createGain();fb.gain.value=.38;var wet=ac.createGain();wet.gain.value=.28;
  mOut.connect(d);d.connect(fb);fb.connect(d);d.connect(wet);wet.connect(ac.destination);}
function tone(type,f,t,dur,vol,att,lp,pan,f2){var o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur*.5);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+(att||.005));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  var n=o;if(lp){var fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;o.connect(fl);n=fl;}n.connect(g);
  if(pan&&ac.createStereoPanner){var sp=ac.createStereoPanner();sp.pan.value=pan;g.connect(sp);sp.connect(mOut);}else g.connect(mOut);
  o.start(t);o.stop(t+dur+.05);}
function hit(t,dur,vol,type,freq){var s=ac.createBufferSource();s.buffer=noiseBuf;var fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=freq;
  var g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl);fl.connect(g);g.connect(mOut);s.start(t,Math.random());s.stop(t+dur+.02);}
function musStep(i,t,fast){var bar=Math.floor(i/16)%4,s=i%16,root=ROOTS[bar],ch=CH[bar];
  if(s===0&&orchOn(0))for(var k=0;k<3;k++){tone('sawtooth',root*2*ch[k]*1.003,t,S16*16.5,.028,.5,900);tone('sawtooth',root*2*ch[k]*.997,t,S16*16.5,.028,.5,900);}
  if((s===0||s===6||s===8||s===14)&&orchOn(1))tone('triangle',root,t,.34,.26,.01,400);
  if((s%2===0||fast)&&orchOn(2))tone('triangle',root*4*ch[(fast?s:s/2)%3]*(s%8>=4?2:1),t,.26,.07,.005,0,(s%4<2?-.5:.5));
  var dr=orchOn(3);if(s%8===0){if(dr)tone('sine',130,t,.26,.55,.003,0,0,42);lastKick=t;}
  if(s%8===4&&dr)hit(t,.13,.13,'bandpass',1800);
  if(s%2===1&&dr)hit(t,.04,.045,'highpass',7000);}
function musRun(fast){if(!ac||!sound||mus!==0)return;try{musInit();var now=ac.currentTime;if(nextStep<now){nextStep=now+.06;musT0=nextStep-stepI*S16;}
  while(nextStep<now+.18){musStep(stepI++,nextStep,fast);nextStep+=S16;}}catch(e){}}
var PENT=[1,1.125,1.25,1.5,1.6667,2,2.25,2.5,3,3.3333];
function hNote(h){return PENT[Math.max(0,Math.min(9,Math.floor((h+1)*5)))];}
function curZone(){return order[slotOf(z)];}

/* afișaj */
var GC=['#ff9a1a','#1ae6ff','#ff33cc'],audioMode=false,cueG=null,kSnapAt=-1;
var tts=null;
function hasVoice(ss){var p=bcp().slice(0,2).toLowerCase();try{return ss.getVoices().some(function(v){return (v.lang||'').toLowerCase().replace('_','-').slice(0,2)===p;});}catch(e){return false;}}
function speak(t){try{var ss=window.speechSynthesis;if(ss&&ss.getVoices&&ss.getVoices().length&&!hasVoice(ss))return;if(!ss||!ss.getVoices||!ss.getVoices().length){if(tts)tts.speak(t,{language:bcp().slice(0,2),rate:1.2}).catch(function(){});return;}var u=new SpeechSynthesisUtterance(t);u.lang=bcp();u.rate=1.15;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
var gst=load('vertij.garden');if(!gst||!gst.c||gst.c.length!==3)gst={c:[0,0,0],ch:0};
function toast(t){if(demo)return;if(audioMode)speak(t);el('toast').textContent=t;el('toast').style.opacity=1;toastT=2.2;}
function drawChain(){var d=el('chain').children;for(var i=0;i<3;i++)d[i].style.background=i<chain.length?GC[chain[0]]:'transparent';}
function setScore(n){score=Math.max(0,n);el('score').textContent=score;if(score>best.score&&!demo){best.score=score;save('vertij.best',best);drawRec();}}
function kMul(){return time<kUntil?symN/3:1;}
function penalty(msg){
  rewT=4;var m=kMul();chain=[];kUntil=-1;drawChain();note(110,.25,.4,'sawtooth');
  if(!demo&&!calm){el('flash').style.opacity=rmo?.15:.55;setTimeout(function(){el('flash').style.opacity=0;},180);}
  if(calm&&!demo&&mode!==2)toast(msg);
  if(mode===2){lives--;if(lives<=0){toast('Joc terminat: '+score+' p');score=0;el('score').textContent=0;lives=3;beads=[];}else toast(msg);drawLives();}
  else{setScore(score-Math.round(300*m));toast(msg);}
}

/* jurnal de reglaj, campanie, regizor */
var LG={},camp=-1,campN=0,campDone=false,director=true,dir={fj:0,ok:0,hit:0,ch:0},easyJump=false,trapCue=false,lastJumpAt=0,lastInput=performance.now();
var rewT=0,bank=0,rewUsed=0,hist=[],histT=0,bookMul=1,bookBr=0,palAdd=0,slowT=0,echoRec=[],echoLay=[],echoP=[0,0,0];
var stars=new Uint8Array(330),rooms=load('vertij.rooms')||{},lineage={pa:[],gp:[]},orchV={};
(function(){var s=load('vertij.stars');if(typeof s==='string')for(var i=0;i<330&&i<s.length;i++)stars[i]=s[i]==='1'?1:0;})();
function isTr(n){return n.indexOf('capcană')===0;}
var CH=[{t:'Benzile',o:'culege 12 cristale',n:12,m:1,ev:function(n,ok){return n==='cristal'&&ok;}},
 {t:'Lanțul',o:'fă două lanțuri de trei cristale de aceeași culoare',n:2,m:1,ev:function(n){return n==='lanț';}},
 {t:'Saltul și zborul',o:'reușește două salturi sau aterizări',n:2,m:0,ev:function(n,ok){return (n==='salt'||n==='aterizare')&&ok;}},
 {t:'Macazul',o:'ia ramura de sus la un macaz (banda stângă)',n:1,m:1,ev:function(n){return n==='macaz-sus';}},
 {t:'Numerele',o:'treci de 4 camere cu număr prim fără să fii lovit',n:4,m:0,ev:function(n,ok){return isTr(n)&&ok;}},
 {t:'Ieșirea',o:'ieși din cub: du o coordonată la 18',n:1,m:0,ev:function(n){return n==='ieșire';},setup:function(){coords[0]=17;forkN=0;exiting=false;drawScale();shownRoom='';}},
 {t:'Orarul',o:'treci de 6 capcane cu orarul pornit',n:6,m:0,sched:true,ev:function(n,ok){return isTr(n)&&ok;}},
 {t:'Teorema',o:'prinde 10 cristale corecte într-o teoremă',n:10,m:0,theo:true,ev:function(n){return n==='teoremă';}},
 {t:'A patra dimensiune',o:'deschide 3 porți 4D în Hipercub',n:3,m:0,ev:function(n,ok){return n==='poartă4D'&&ok;},setup:function(){var s=(slotOf(z)+1)%NZ,i=order.indexOf(8);order[i]=order[s];order[s]=8;}},
 {t:'Simetria',o:'culege 4 cristale într-un caleidoscop cu 12 oglinzi',n:4,m:0,sym:12,ev:function(n){return n==='cristal-k';}},
 {t:'Expert',o:'sari peste 3 capcane invizibile',n:3,m:3,ev:function(n,ok){return n==='capcană-expert'&&ok;}}];

/* Ecoul Stringurilor: câte un traseu pentru fiecare dimensiune de pe centrulstring.com (0D … Singularitatea Finală); stadiile 1D–52D poartă și câte un capitol al cărții */
var ECD=[["Timpul destrămat","Soarele răsare dinspre apus, iar timpul se destramă. MaRa și echipa descoperă că stringurile vibrează dezacordat și aleg să lase Universul să-și regăsească singur armonia.","The Sun rises in the west as time unravels. MaRa and her team find the strings vibrating out of tune, and choose to let the Universe find its own harmony again.","time",0.6,0.5],["Spațiul învolburat","După timp, spațiul însuși se răsucește în jurul unui nou nod de energie. MaRa străbate haosul cu o navă special pregătită și calibrează stringurile, dar simte că o altă amenințare așteaptă.","After time, space itself twists around a new knot of energy. MaRa crosses the chaos in a specially prepared ship and tunes the strings, sensing another threat waiting.","space",0.55,0.55],["Umbrele Multiversului","Stele se sting, iar umbrele universurilor paralele se revarsă peste realitatea noastră. MaRa pătrunde în Nodul Multiversal și găsește frecvența de echilibru, dar știe că și alte noduri sunt instabile.","Stars go dark as shadows of parallel universes spill into ours. MaRa enters the Multiversal Knot and finds the balancing frequency, knowing other knots remain unstable.","multiverse",0.72,0.7],["Multiversuri imaginare","MaRa simte noduri născute din imaginație și posibilități nerealizate. Călătoria o duce într-o cameră albă, unde o siluetă îi spune că nu a fost niciodată reală.","MaRa senses knots born of imagination and unrealised possibilities. Her journey ends in a white room, where a figure tells her she was never real.","multiverse",0.8,0.6],["Noul Fundament","În Noul Fundament, originea realităților, MaRa îl regăsește pe CosTelor, schimbat și aproape uman în alt fel. Sub privirea gardienilor, ea alege să creeze o lume liberă, fără stăpâni.","In the New Foundation, the origin of realities, MaRa meets CosTelor again, transformed. Under the guardians' gaze she chooses to create a free world without masters.","origin",0.15,0.45],["Generații în rezonanță","În noul Univers se nasc generații cu puteri care îi depășesc pe creatori. MaRa și CosTelor înțeleg că nu sunt separați de ele și că ei înșiși se transformă într-o specie nouă.","In the new Universe, generations are born with powers beyond their makers. MaRa and CosTelor realise they are not apart from them and are becoming a new species themselves.","genesis",0.33,0.3],["Fractura Eternității","Libertatea totală a tinerilor destabilizează stringurile și deschide o fractură în Univers. MaRa o închide găsind o armonie ascunsă, dar simte că ecoul ajunge în tot Multiversul.","The young generations' total freedom destabilises the strings and opens a fracture in the Universe. MaRa closes it with a hidden harmony, yet its echo reaches the whole Multiverse.","fracture",0.05,0.75],["Umbrele Nemărginirii","Pe drumul prin dimensiuni, MaRa și CosTelor sunt urmăriți de umbre mai vechi decât orice Univers. O Umbră îi avertizează că Nemărginirea va reveni, iar ei ridică o barieră de rezonanță.","Travelling through dimensions, MaRa and CosTelor are stalked by shadows older than any Universe. One warns that the Boundless will return, and they raise a barrier of resonance.","shadow",0.78,0.8],["Vortexul infinitului","Cei doi pătrund într-un vortex unde se află Inima Infinitului. MaRa își deschide mintea și unește ordinea cu haosul, restabilind echilibrul și înțelegând că ele sunt două fețe ale aceleiași monede.","The two enter a vortex holding the Heart of Infinity. MaRa opens her mind and joins order with chaos, restoring balance and seeing them as two faces of one coin.","paradox",0.7,0.7],["Nodul Zeilor","O nouă prezență tulbură stringurile și îi conduce spre legendarul Nodul Zeilor. Ultimul dintre creatori le cere să devină veghetori, iar MaRa acceptă.","A new presence disturbs the strings and leads them to the legendary Knot of Gods. The last of the creators asks them to become watchers, and MaRa accepts.","transcendence",0.13,0.5],["Ascensiunea vechilor creatori","Ca veghetori ai Nodului, MaRa și CosTelor aud chemarea unor Vechi Creatori mai vechi decât Nodul. Reușesc să le oprească întoarcerea, dar se contopesc și mai adânc cu Nodul.","As watchers of the Knot, MaRa and CosTelor hear the call of Old Creators older than the Knot itself. They stop their return, but merge even deeper with the Knot.","origin",0.08,0.75],["Căderea nodului","O frecvență necunoscută lovește Nodul, iar Căzutul încearcă să preia controlul stringurilor. MaRa și CosTelor îl înving amplificându-i puterea dincolo de control, dar echilibrul rămâne slăbit.","An unknown frequency strikes the Knot, and the Fallen tries to seize the strings. MaRa and CosTelor defeat him by amplifying his power beyond control, leaving the balance weakened.","fracture",0,0.85],["Focul Regenerării","Nodul nu mai e sursa centrală a Multiversului, iar un foc al regenerării se trezește. Cei doi îl domolesc doar temporar și înțeleg că regenerarea face parte din existență.","The Knot is no longer the Multiverse's central source, and a fire of regeneration awakens. The two only tame it for a time, learning that regeneration is part of existence.","fire",0.03,0.65],["Apexul Tăcerii","MaRa și CosTelor descoperă o forță a absenței totale care absoarbe realitatea. Trezind Focul pentru a o înfrunta, cele două forțe se contopesc într-o energie nouă care împacă creația și tăcerea.","MaRa and CosTelor discover a force of total absence that swallows reality. Waking the Fire to face it, the two forces merge into a new energy that reconciles creation and silence.","silence",0.75,0.8],["Era Fracturii","Într-un Multivers remodelat apare Fractura, o conștiință născută din tensiunea dintre Foc și Tăcere, care se hrănește cu realitățile prăbușite. MaRa o slăbește printr-o rezonanță nouă care împletește haosul și tăcerea.","In a remodelled Multiverse, the Fracture appears, a consciousness born of the tension between Fire and Silence that feeds on collapsing realities. MaRa weakens it with a new resonance weaving chaos and silence together.","fracture",0.95,0.75],["Nodul Paradoxurilor","Realitățile încep să se suprapună și să se contrazică, iar în centrul Nodului se naște Paradoxul Final. MaRa propune să nu-l anuleze, ci să-l ghideze, făcând din paradox un ciclu de creație și distrugere.","Realities begin to overlap and contradict one another, and the Final Paradox is born at the heart of the Knot. MaRa proposes guiding it rather than erasing it, turning paradox into a cycle of creation and destruction.","paradox",0.8,0.65],["Călătorii în realitatea fracturată","Într-o dimensiune unde timpul curge în bucle, eroii întâlnesc suflete prinse în paradox. Resetând stringurile din epicentrul fracturii, restabilesc cauzalitatea, dar știu că prețul nu e încă cunoscut.","In a dimension where time runs in loops, the heroes meet souls trapped in paradox. By resetting the strings at the fracture's epicentre they restore causality, knowing the price is still unknown.","time",0.55,0.7],["Umbrele viitorului fracturat","O umbră venită dintr-un viitor posibil le propune o fuziune totală a realităților. MaRa și CosTelor aleg o cale de mijloc, în care realitățile se intersectează fără să se contopească.","A shadow from a possible future proposes a total fusion of realities. MaRa and CosTelor choose a middle path in which realities intersect without merging.","shadow",0.72,0.8],["Cronicile rezonanței inversate","Echilibrul recent creează dimensiuni oglindite în care timpul curge invers. Călătorind acolo, cei doi o înfruntă pe Umbra Rezonanței și sincronizează stringurile ambelor lumi într-o armonie inversată.","The recent balance gives rise to mirrored dimensions where time runs backward. Travelling there, the two face the Shadow of Resonance and synchronise the strings of both worlds into an inverted harmony.","echo",0.62,0.6],["Fragmentarea ascunsă","MaRa simte o fisură tăcută: realitățile vor să scape de echilibrul impus de Nod. Într-un labirint ascuns, o entitate le pune dilema dintre control stabil și libertate haotică.","MaRa senses a quiet rift: realities wish to escape the balance imposed by the Knot. In a hidden labyrinth, an entity poses the dilemma between stable control and chaotic freedom.","multiverse",0.7,0.65],["Nodul libertății infinitului","Eroii creează un spațiu de libertate controlată pentru realitățile care vor să evolueze. Întâlnind Fractalii Infinitului, înțeleg că soluția este o legătură flexibilă, nu o impunere.","The heroes create a space of controlled freedom for realities that wish to evolve. Meeting the Fractals of Infinity, they learn the answer is a flexible bond, not an imposition.","unity",0.45,0.35],["Vârfurile Conștiinței Colective","Realitățile eliberate încep să convergă spre o conștiință colectivă ce depășește individualitatea. MaRa și CosTelor o acceptă ca pe o nouă formă de existență și îi ghidează discret evoluția.","The freed realities begin to converge into a collective consciousness that transcends individuality. MaRa and CosTelor accept it as a new form of existence and quietly guide its growth.","transcendence",0.15,0.25],["Pulsul Eternității","O pulsație străveche din adâncul Multiversului îi conduce la Pulsul Eternității, garantul echilibrului primordial. Acesta cere ca libertatea nou creată să fie integrată în fluxul existenței.","An ancient pulse from the depths of the Multiverse leads them to the Pulse of Eternity, guarantor of primordial balance. It demands that the newly made freedom be integrated into the flow of existence.","origin",0.12,0.45],["Armonia furtunii cosmice","O furtună inteligentă, venită din afara Nodurilor, se hrănește cu haosul și răspândește disonanță. MaRa și CosTelor construiesc o rețea adaptivă care integrează haosul ca forță creatoare.","An intelligent storm from beyond the Knots feeds on chaos and spreads dissonance. MaRa and CosTelor build an adaptive network that integrates chaos as a creative force.","storm",0.58,0.7],["Cântecul singularităților","MaRa aude un cântec venit dintr-o zonă necartografiată, unde nici ordinea, nici haosul nu domnesc. Aflând că singularitățile sunt semințe ale unor realități noi, ei acceptă schimbarea ca esență a creației.","MaRa hears a song from an uncharted zone where neither order nor chaos rules. Learning that singularities are seeds of new realities, they accept change as the essence of creation.","harmony",0.85,0.4],["Gardienii creației dinamice","Înțelegând că prăbușirea și creația sunt faze ale aceluiași ciclu, cei doi devin gardienii acestui proces. Ei conduc o realitate pe moarte spre o tranziție lină, din care se naște o lume nouă.","Understanding that collapse and creation are phases of one cycle, the two become guardians of the process. They guide a dying reality through a gentle transition from which a new world is born.","genesis",0.33,0.3],["Umbrea Eternului Flux","MaRa și CosTelor descoperă o forță care vrea să oprească orice ciclu al Creației într-un îngheț total. O singularitate controlată eliberează fluxul și o respinge, dar entitatea promite să revină.","MaRa and CosTelor find a force that wants to freeze every cycle of Creation into total stillness. A controlled singularity frees the flow and drives it back, though the entity promises to return.","silence",0.6,0.8],["Focul Nemuritorilor","Un foc primordial vrea să mistuie și să transforme realitatea fără nicio limită. Gardienii îl atrag într-o singularitate, însă o scânteie continuă să ardă în adânc.","A primordial fire seeks to consume and transform reality without limit. The Guardians draw it into a singularity, yet a spark keeps burning deep within.","fire",0.05,0.65],["Umbra Scânteii Reînviate","Din scânteia rămasă se naște o entitate care amestecă focul și umbra și promite o transformare eternă. Gardienii o despart cu ajutorul a două singularități opuse.","From the lingering spark rises an entity blending fire and shadow, promising endless transformation. The Guardians tear it apart using two opposing singularities.","shadow",0.08,0.75],["Născuți din Paradox","Două entități născute din separarea focului și a umbrei trăiesc în stări contradictorii, în afara oricărui ciclu. Gardienii nu le pot distruge, așa că le închid într-un nod paradoxal.","Two entities born from the separation of fire and shadow live in contradictory states beyond every cycle. Unable to destroy them, the Guardians enclose them in a paradoxical knot.","paradox",0.75,0.6],["Fractura Realității Comune","Realitatea începe să se destrame din interior, într-un loc unde dimensiunile se ciocnesc. MaRa și CosTelor recalibrează stringurile ca fiecare realitate să-și găsească locul fără a se distruge reciproc.","Reality starts to unravel from within where dimensions collide. MaRa and CosTelor recalibrate the strings so each reality finds its place without destroying the others.","fracture",0.9,0.6],["Confluxul Destinelor Multiple","Un punct în care toate destinele converg riscă să le anuleze reciproc. Gardienii nu îl opresc, ci ghidează alegerile comune spre o intersecție armonioasă și o renaștere.","A point where all destinies converge threatens to cancel them out. The Guardians do not block it but steer shared choices into a harmonious crossing and a rebirth.","harmony",0.5,0.4],["Furtuna destinelor sincrone","O furtună forțează toate destinele într-un singur fir temporal, condusă de o voință care vrea ordine absolută. Gardienii desfac firele și redau Multiversului pluralitatea.","A storm forces all destinies into a single timeline, driven by a will craving absolute order. The Guardians untangle the threads and restore the Multiverse's plurality.","storm",0.6,0.7],["Umbra Adevărului Fractal","Realitatea se fragmentează într-o rețea fractală în care fiecare conștiință urmează simultan toate destinele. Gardienii izolează nodurile fractale și opresc dezintegrarea, știind că fracturile vor reveni.","Reality splinters into a fractal web where each consciousness follows every destiny at once. The Guardians isolate the fractal nodes and halt the disintegration, knowing fractures will return.","fracture",0.78,0.7],["Zorii infinitului multiplu","Nodurile fractale încep să conveargă, iar Primul Convergator anunță un Multivers unit fără pierderea identității. Gardienii liniștesc nodurile rebele care se tem de unitate.","The fractal nodes begin to converge, and the First Convergator announces a united Multiverse that keeps every identity. The Guardians calm the rebel nodes that fear unity.","unity",0.15,0.2],["Esența unității trecătoare","În armonia Infinitului Multiplu apar fisuri create de conștiințe care refuză unirea. Gardienii le oferă un spațiu separat, unde pot exista fără să rupă întregul.","Cracks appear in the harmony of the Infinite Multiple, made by consciousnesses that refuse union. The Guardians give them a separate space where they can exist without breaking the whole.","shadow",0.7,0.55],["Dimensiunea renăscută","Într-o regiune uitată, o entitate străveche cere să-și continue ciclurile, rămase în bucle închise. Gardienii caută o cale de a le elibera și a le integra în noua ordine.","In a forgotten region, an ancient entity demands to continue its cycles, trapped in closed loops. The Guardians seek a way to free them and fold them into the new order.","time",0.45,0.55],["Focul ascensiunii colective","O energie uriașă crește din conștiința colectivă a Multiversului și poate fie ridica, fie distruge totul. Gardienii îi pregătesc pe oameni pentru ascensiune, în timp ce o facțiune refuză.","A vast energy rises from the Multiverse's collective consciousness and could either uplift or destroy everything. The Guardians prepare beings for ascension while one faction refuses.","transcendence",0.12,0.45],["Ecoul realității primordiale","Un ecou din începuturi îi duce pe Gardieni la Nodul Primordial, unde un arhetip cere reconectarea Multiversului la sursa lui. Unele ființe aleg unirea, altele se tem de pierderea autonomiei.","An echo from the beginning leads the Guardians to the Primordial Node, where an archetype asks the Multiverse to reconnect with its source. Some beings embrace it, others fear losing autonomy.","origin",0.55,0.4],["Eternul expandat","Un sector al Multiversului dispare fără urmă, absorbit de o entitate făcută din potențiale nemanifestate. Gardienii îi creează un tărâm propriu, iar realitățile sunt eliberate.","A whole sector of the Multiverse vanishes, absorbed by an entity made of unmanifested potentials. The Guardians build it a realm of its own, and the stolen realities are released.","multiverse",0.55,0.5],["Vălul timpului nemărginit","La Limita Eternului apare o ființă care e memoria tuturor clipelor și avertizează că timpul liniar se destramă. Gardienii țes un nou Văl care separă destinele, iar ea îi devine păstrătoare.","At the Edge of the Eternal, a being embodying every moment warns that linear time is unravelling. The Guardians weave a new Veil to keep destinies apart, and the being becomes its keeper.","time",0.62,0.45],["Freamătul esenței cosmice","O chemare din afara realității îi duce la Esența Cosmică, care îi invită să devină Gardieni ai întregii existențe. Apoi îl conving pe Kael, distrugătorul de granițe, să unească realitățile fără a le șterge.","A call from beyond reality leads them to the Cosmic Essence, which invites them to guard all existence. They then persuade Kael, a breaker of boundaries, to link realities without erasing them.","transcendence",0.7,0.4],["Sinergia absolută","O sferă de întuneric ascunde Entropia Supremă, care cere dezintegrare pentru a preveni stagnarea. Gardienii și Consiliul creează un ciclu de expansiune și contracție în care ea își găsește rolul.","A sphere of darkness hides Supreme Entropy, which demands dissolution to prevent stagnation. The Guardians and their Council forge a cycle of expansion and contraction in which it finds a role.","harmony",0.8,0.7],["Rezonanța infinitului ascuns","O rezonanță dincolo de Esența Cosmică îi duce la Infinitul Ascuns, care le oferă transcendența. O încearcă, dar descoperă că știința totală fără putere de a acționa e stagnare, așa că revin.","A resonance beyond the Cosmic Essence leads them to the Hidden Infinite, which offers transcendence. They try it, find that total knowledge without the power to act is stagnation, and return.","transcendence",0.72,0.5],["Calea către nexusul existenței","O fluctuație uriașă amenință Esența Cosmică și îi conduce la Nexusul Existenței, unde Ananke spune că echilibrul lor blochează inevitabilul. Gardienii acceptă schimbările necesare și ajută la vindecare.","A vast fluctuation threatens the Cosmic Essence and leads them to the Nexus of Existence, where Ananke says their balance blocks the inevitable. The Guardians accept necessary upheaval and help the healing.","knot",0.05,0.75],["Apoteoza conștiinței universale","O regiune fără conștiință îl dezvăluie pe Eon, care vrea să readucă totul la unitate absolută. Gardienii propun Confluxul Esențelor, unde ființele se leagă fără a-și pierde unicitatea, iar o nouă voce le face o ofertă.","A region emptied of consciousness reveals Eon, who wants everything returned to absolute unity. The Guardians propose the Confluence of Essences, linking beings without erasing them, until a new voice makes an offer.","unity",0.5,0.55],["Originile necreate","Într-un tărâm unde gândul devine realitate, Originea Necreată îi face Inițiatori ai unor universuri noi. Ei creează împreună cu toate conștiințele, își revizitează originile și se retrag să contemple.","In a realm where thought becomes reality, the Uncreated Origin makes them Initiators of new universes. They create alongside every consciousness, revisit their origins, and withdraw to contemplate.","origin",0.15,0.3],["Simfonia Eternității","Harmonia îi invită să unifice toate existențele într-o armonie supremă, dar Discordia susține că haosul e vital. Ei împletesc ordinea și disonanța într-o simfonie mai bogată și veșnic vie.","Harmony invites them to unite all existence in supreme accord, but Discord argues that chaos is vital. They weave order and dissonance into a richer, ever-living symphony.","harmony",0.15,0.25],["Mozaicul existenței multidimensionale","O notă falsă din simfonie îi duce în Nexusul Contradicțiilor, unde Enigma le arată valoarea paradoxului. Integrându-l, simfonia devine un mozaic polifonic de posibilități.","A false note in the symphony leads them to the Nexus of Contradictions, where Enigma shows the value of paradox. Integrating it turns the symphony into a polyphonic mosaic of possibilities.","paradox",0.85,0.4],["Cercul infinitului reînnoit","Se întorc la Nodul Primordial, unde Eternium cere unirea esențelor lor pentru a naște un nou ciclu cosmic. Acceptă, apoi renasc în universuri noi, fără amintiri, dar cu o legătură ce persistă.","They return to the Primordial Knot, where Eternium asks them to merge their essences to birth a new cosmic cycle. They accept, then are reborn in new universes without memories but still bound.","origin",0.12,0.35],["Redescoperirea infinită","Ca astrofiziciană și muzician, se întâlnesc în jurul unui semnal cosmic ce se potrivește cu muzica lui. Într-un templu își recapătă amintirile și domolesc haosul lui Vortexia, transformându-l în stele.","As an astrophysicist and a musician, they meet over a cosmic signal that matches his music. In a temple they regain their memories and calm Vortexia's chaos, turning it into stars.","echo",0.58,0.35],["Transcendența eternă","Infinitus le oferă unirea cu infinitul, dar ei simt că pierd legătura personală cu cei ocrotiți. Își împart conștiința și revin ca ghizi subtili, inspirând omenirea, între alții pe cercetătorul AleXio.","Infinitus offers union with the infinite, but they feel they are losing personal bonds with those they protected. They split their consciousness and return as subtle guides, inspiring humanity, including a researcher named AleXio.","transcendence",0.13,0.15]];
var DIM=[["0D","Spațiu zerodimensional","punct, fără extindere","0D","Zero-dimensional space","a point, with no extension"],["1D","Spațiu unidimensional","linie sau curbă, descrisă de lungime","1D","One-dimensional space","a line or curve, described by length"],["2D","Spațiu bidimensional","plan sau suprafață, cu arie","2D","Two-dimensional space","a plane or surface, with area"],["3D","Spațiu tridimensional","volum, poliedre, axe de rotație","3D","Three-dimensional space","volume, polyhedra, axes of rotation"],["4D","Spațiu-timp","continuumul spațiu-timp","4D","Spacetime","the space-time continuum"],["5D","Gravitație","gravitația ca efect al curburii spațiu-timpului; dimensiunea în care existăm","5D","Gravity","gravity as an effect of the curvature of spacetime; the dimension in which we exist"],["6D","Dimensiunea energiei","potențialul de transformare al realității, care ar putea tensiona țesătura spațiu-timpului","6D","The dimension of energy","the transformative potential of reality, which could strain the fabric of spacetime"],["7D","Dimensiunea informației","informația ca dimensiune fundamentală; realitatea vizibilă ar fi proiecția a ceva mai complex","7D","The dimension of information","information as a fundamental dimension; visible reality would be the projection of something more complex"],["8D","Dimensiunea conștiinței și a percepției","spațiul percepției, care ar modela realitatea","8D","The dimension of consciousness and perception","the space of perception, which would shape reality"],["9D","Dimensiunea cauzalității multiple","ramurile posibile ale realității, ca un arbore de timpuri","9D","The dimension of multiple causality","the possible branches of reality, like a tree of timelines"],["10D","Dimensiunea coerenței cuantice","superpoziția, unde realitatea clasică ar fi o secțiune a unui câmp coerent","10D","The dimension of quantum coherence","superposition, where classical reality would be a slice of a coherent field"],["11D","Dimensiunea rezonanței","frecvențele care leagă entități aparent separate","11D","The dimension of resonance","the frequencies that link seemingly separate entities"],["12D","Dimensiunea armoniei și a entropiei inverse","tendința spre ordine și echilibru","12D","The dimension of harmony and inverse entropy","the tendency toward order and balance"],["13D","Dimensiunea arhetipurilor","tipare fundamentale care modelează dimensiunile inferioare","13D","The dimension of archetypes","fundamental patterns that shape the lower dimensions"],["14D","Dimensiunea creației și a emergenței","procesul prin care apare ceva nou din posibilitate pură","14D","The dimension of creation and emergence","the process by which something new arises from pure possibility"],["15D","Dimensiunea unității","rădăcina comună a tuturor lucrurilor, dincolo de separări","15D","The dimension of unity","the common root of all things, beyond separation"],["16D","Dimensiunea observației absolute","actul de observare care creează realitatea, fără observator separat","16D","The dimension of absolute observation","the act of observing that creates reality, with no separate observer"],["17D","Dimensiunea paradoxului","opozițiile coexistă fără să se excludă","17D","The dimension of paradox","opposites coexist without excluding each other"],["18D","Dimensiunea potențialului infinit","posibilitatea pură, încă nemanifestată","18D","The dimension of infinite potential","pure possibility, not yet manifested"],["19D","Dimensiunea reflecției infinite","realitatea care se reflectă în sine; entități simultan observator și obiect","19D","The dimension of infinite reflection","reality reflecting itself; entities that are both observer and object"],["20D","Dimensiunea simultaneității totale","toate evenimentele există într-un acum absolut","20D","The dimension of total simultaneity","all events exist in an absolute now"],["21D","Dimensiunea intenției","direcția și voința care orientează realitatea","21D","The dimension of intention","the direction and will that orient reality"],["22D","Dimensiunea memoriei cosmice","un câmp viu care înregistrează tot ce a existat","22D","The dimension of cosmic memory","a living field that records everything that has ever existed"],["23D","Dimensiunea transcendenței","realitatea care depășește orice formă și regulă","23D","The dimension of transcendence","reality that goes beyond every form and rule"],["24D","Dimensiunea paradoxului rezolvat","paradoxurile se dizolvă, dualitățile dispar","24D","The dimension of resolved paradox","paradoxes dissolve, dualities vanish"],["25D","Dimensiunea sursei pure","fundamentul ultim, Unitatea nemanifestată din care emană toate celelalte","25D","The dimension of the pure source","the ultimate foundation, the unmanifested Unity from which all others emanate"],["26D","Dimensiunea armonizării cosmice","un regulator care echilibrează frecvențele dimensiunilor","26D","The dimension of cosmic harmonization","a regulator that balances the frequencies of the dimensions"],["27D","Dimensiunea sensului","semnificații profunde, context și scop","27D","The dimension of meaning","deep significance, context and purpose"],["28D","Dimensiunea structurării tiparelor dinamice","tipare care devin procese auto-reorganizate","28D","The dimension of dynamic pattern structuring","patterns that become self-reorganizing processes"],["29D","Dimensiunea negocierii între realități","un protocol care decide ce devine real și ce rămâne potențial","29D","The dimension of negotiation between realities","a protocol that decides what becomes real and what stays potential"],["30D","Dimensiunea meta-creativității","capacitatea de a crea reguli noi pentru creație","30D","The dimension of meta-creativity","the capacity to create new rules for creation"],["31D","Dimensiunea legislației cosmice","principii care guvernează interacțiunile dintre dimensiuni","31D","The dimension of cosmic legislation","principles that govern the interactions between dimensions"],["32D","Dimensiunea echivalenței valorice","conversia directă între energie, informație și conștiință","32D","The dimension of value equivalence","direct conversion between energy, information and consciousness"],["33D","Dimensiunea sincronizării intenționale","evenimente și intenții aliniate la scară largă","33D","The dimension of intentional synchronization","events and intentions aligned on a large scale"],["34D","Dimensiunea configurațiilor meta-istorice","rearanjarea liniei istoriei la un nivel superior","34D","The dimension of meta-historical configurations","the rearrangement of the timeline of history at a higher level"],["35D","Dimensiunea echilibrului dinamic","mecanism care temperează excesele și haosul","35D","The dimension of dynamic balance","a mechanism that tempers excess and chaos"],["36D","Dimensiunea pluralității de sine","identitatea nu mai e unitară; versiunile alternative coexistă","36D","The dimension of plurality of self","identity is no longer unitary; alternate versions coexist"],["37D","Dimensiunea meta-percepției","percepția propriilor moduri de percepție","37D","The dimension of meta-perception","perception of one's own modes of perceiving"],["38D","Dimensiunea relațională primordială","relațiile devin substanță, cu proprietăți fizice proprii","38D","The dimension of primordial relation","relationships become substance, with physical properties of their own"],["39D","Dimensiunea echivalenței temporale","timpurile devin convertibile","39D","The dimension of temporal equivalence","times become convertible"],["40D","Dimensiunea meta-coeziunii","un câmp care leagă nivelurile 1D–39D","40D","The dimension of meta-cohesion","a field that binds levels 1D–39D"],["41D","Dimensiunea dialecticii universale","contrariile generează noi niveluri de realitate","41D","The dimension of universal dialectics","opposites generate new levels of reality"],["42D","Dimensiunea topologiei sensibile","topologia universului răspunde la evenimente emoționale sau intenționale","42D","The dimension of sensitive topology","the topology of the universe responds to emotional or intentional events"],["43D","Dimensiunea meta-informației","informația despre informație","43D","The dimension of meta-information","information about information"],["44D","Dimensiunea actualizării continue","realitatea se rescrie în timp real","44D","The dimension of continuous updating","reality rewrites itself in real time"],["45D","Dimensiunea reciprocei creative","entitățile și mediile se co-creează","45D","The dimension of creative reciprocity","entities and environments co-create each other"],["46D","Dimensiunea arhitecturii relațiilor sacre","modele de legătură care susțin viața complexă","46D","The dimension of the architecture of sacred relations","patterns of connection that sustain complex life"],["47D","Dimensiunea invariabilității valorice","proprietăți care rămân neschimbate prin transformări","47D","The dimension of value invariance","properties that remain unchanged through transformations"],["48D","Dimensiunea meta-finalității","scopuri care depășesc scopurile","48D","The dimension of meta-finality","purposes that go beyond purposes"],["49D","Dimensiunea infrastructurii posibilităților","scheletul structural al tuturor posibilităților","49D","The dimension of the infrastructure of possibilities","the structural skeleton of all possibilities"],["50D","Dimensiunea convergenței totale","nivel în care dimensiunile anterioare pot fi reconciliate","50D","The dimension of total convergence","a level at which the preceding dimensions can be reconciled"],["51D","Dimensiunea rescrierii fundamentale","se rescriu și regulile prin care realitatea poate fi rescrisă","51D","The dimension of fundamental rewriting","even the rules by which reality can be rewritten are rewritten"],["52D","Dimensiunea convergenței identităților","entitățile se unesc fără să-și piardă unicitatea","52D","The dimension of the convergence of identities","entities unite without losing their uniqueness"],["53D","Dimensiunea ecoului etern","fiecare eveniment reverberează prin toate dimensiunile","53D","The dimension of the eternal echo","every event reverberates through all dimensions"],["54D","Dimensiunea transparenței absolute","nicio opacitate; conștiințele se văd integral","54D","The dimension of absolute transparency","no opacity; minds see one another completely"],["55D","Dimensiunea tăcerii cosmice","liniștea totală, în care potențialele stau în suspensie","55D","The dimension of cosmic silence","total stillness, in which potentials hang in suspension"],["56D","Dimensiunea auto-susținerii","universul nu mai depinde de nimic exterior","56D","The dimension of self-sustenance","the universe no longer depends on anything external"],["57D","Dimensiunea rețelei absolute","totul e interconectat instantaneu","57D","The dimension of the absolute network","everything is interconnected instantly"],["58D","Dimensiunea transfigurării","orice formă se poate transforma în orice altă formă","58D","The dimension of transfiguration","any form can turn into any other form"],["59D","Dimensiunea libertății pure","fără legi, cauze sau tipare","59D","The dimension of pure freedom","without laws, causes or patterns"],["60D","Dimensiunea întoarcerii la origine","toate dimensiunile revin la un punct-sursă, păstrându-și memoria călătoriei","60D","The dimension of return to the origin","all dimensions return to a source-point, keeping the memory of the journey"],["61–70D","Reflecție, iubire, memorie, vis, interpretare, frumusețe","primul bloc al treptelor poetice","61–70D","Reflection, love, memory, dream, interpretation, beauty","the first block of the poetic steps"],["71–80D","Dans, ecuație, recunoștință, lumină, joc, revelație, eternitate","al doilea bloc al treptelor poetice","71–80D","Dance, equation, gratitude, light, play, revelation, eternity","the second block of the poetic steps"],["81–90D","Fuziune, transcendență, ciclicitate, compasiune, unitate","al treilea bloc al treptelor poetice","81–90D","Fusion, transcendence, cyclicity, compassion, unity","the third block of the poetic steps"],["91–100D","Paradoxuri finale, plenitudine, copilărie eternă, gol-plin, sursa finală","ultimul bloc numerotat","91–100D","Final paradoxes, plenitude, eternal childhood, empty-full, the final source","the last numbered block"],["101–120D","Un drum metaforic","treptele în care limbajul începe să cedeze","101–120D","A metaphorical road","the steps where language begins to give way"],["121–130D","Treptele nemenționate","tăcerea dintre trepte","121–130D","The unmentioned steps","the silence between the steps"],["131–140D","Reverberațiile non-existenței","fiecare dimensiune devine o meditație metafizică","131–140D","The reverberations of non-existence","each dimension becomes a metaphysical meditation"],["141–150D","Oglindirile sursei","Cercul Surselor, ecourile surselor multiple","141–150D","The reflections of the source","the Circle of Sources, the echoes of multiple sources"],["Peste 150D","Sursa fără nume","dincolo de timp și ființă","Beyond 150D","The Nameless Source","beyond time and being"],["151–160D","Câmpurile Absolutului","stări imposibil de distins","151–160D","The Fields of the Absolute","states impossible to tell apart"],["161–180D","Oglinzile Infinitului","dimensiuni care se reflectă și nu mai există","161–180D","The Mirrors of the Infinite","dimensions that reflect each other and no longer exist"],["181–200D","Calea spre Fără-Număr","ultimele trepte accesibile prin limbaj","181–200D","The Path to the Numberless","the last steps reachable through language"],["Peste 200D","∞D","o singură realitate fără început și sfârșit","Beyond 200D","∞D","a single reality without beginning or end"],["Peste 1000D","∞D – Dimensiunea Fără-Nume","totul absorbit într-o realitate fără margini","Beyond 1000D","∞D – The Nameless Dimension","everything absorbed into a boundless reality"],["Peste ∞D","Absolut-∞ (∞^∞D)","pură tăcere și potențial","Beyond ∞D","Absolute-∞ (∞^∞D)","pure silence and potential"],["Peste ∞D","Meta-∞ (∞²D)","infinituri care coexistă","Beyond ∞D","Meta-∞ (∞²D)","infinities that coexist"],["Peste ∞D","Ultra-∞ (∞³D)","infinituri de infinituri","Beyond ∞D","Ultra-∞ (∞³D)","infinities of infinities"],["Dincolo de Absolut-∞","Singularitatea Finală","Oglinda fără imagine, Respirația nemanifestului, Originea fără origine","Beyond Absolute-∞","The Final Singularity","The mirror without an image, the Breath of the unmanifest, the Origin without origin"]];
var ECT=[[5,'Structura fizică: spațiu, timp, gravitație','Physical structure: space, time, gravity'],[10,'Informație și nivel cuantic','Information and the quantum level'],[15,'Arhetipuri și armonie universală','Archetypes and universal harmony'],[18,'Dincolo de rațiune: observație și paradox','Beyond reason: observation and paradox'],[25,'Nivelul cosmic suprem','The supreme cosmic level'],[50,'Dincolo de manifestare','Beyond manifestation'],[60,'Rescriere și întoarcere la origine','Rewriting and return to the origin'],[64,'Treptele poetice','The poetic steps'],[72,'Unde limbajul cedează','Where language gives way'],[99,'Infinituri și Singularitatea Finală','Infinities and the Final Singularity']];
var ZK={time:9,space:7,multiverse:8,genesis:10,fracture:3,fire:4,silence:2,paradox:5,harmony:0,storm:6,unity:1,origin:9,transcendence:0,shadow:2,knot:6,echo:4};
var KW53=['echo','harmony','silence','unity','knot','fire','storm','origin','echo','fire','genesis','paradox','space','silence','shadow','echo','origin','multiverse','paradox','transcendence','transcendence','silence','silence','multiverse','knot','origin'];
var ECO={4:8,9:3,10:7,15:1,16:9,20:6,12:2,17:4,25:5};
var ECTE=["Time Unraveled","Swirling Space","Shadows of the Multiverse","Imagined Multiverses","The New Foundation","Generations in Resonance","Fracture of Eternity","Shadows of the Boundless","Vortex of the Infinite","The Knot of Gods","Rise of the Old Creators","Fall of the Knot","Fire of Regeneration","Apex of Silence","The Age of Fracture","Knot of Paradoxes","Journeys into Fractured Reality","Shadows of the Fractured Future","Chronicles of Inverted Resonance","The Hidden Fragmentation","Knot of Infinite Freedom","Peaks of Collective Consciousness","Pulse of Eternity","Harmony of the Cosmic Storm","Song of Singularities","Guardians of Dynamic Creation","Shadow of the Eternal Flux","Fire of the Immortals","Shadow of the Rekindled Spark","Born of Paradox","Fracture of Shared Reality","Confluence of Manifold Destinies","Storm of Synchronous Destinies","Shadow of Fractal Truth","Dawn of the Manifold Infinite","Essence of Fleeting Unity","The Reborn Dimension","Fire of Collective Ascension","Echo of Primordial Reality","The Expanded Eternal","Veil of Boundless Time","Tremor of Cosmic Essence","Absolute Synergy","Resonance of the Hidden Infinite","Path to the Nexus of Existence","Apotheosis of Universal Consciousness","Uncreated Origins","Symphony of Eternity","Mosaic of Multidimensional Existence","Circle of the Renewed Infinite","Infinite Rediscovery","Eternal Transcendence"];
var ec=-1,ecZ=-1,ecSaved=null,adT=0,stK='',stH=0;
/* Ce se vede pe trepte: 0D doar cristalele; 1D șina ca linie; 2D grila; 3D rețeaua de cuburi; de la 4D lumile fractale.
   De la 1D, fiecare stadiu are și făptura lui: un fractal pliat ales după cuvântul-cheie al capitolului, desenat ca linie (1D), secțiune plată (2D) sau corp (3D+).
   EK: unghi 1, unghi 2, scară, formă (0 sferă, 1 octaedru, 2 cub, 3 tor), mărime, animație, nuanță, întunecat, strălucire */
var EK={time:[.6,.3,2,3,.75,1,.12,0,1],space:[.4,.9,2.2,2,.8,.4,.6,0,.9],multiverse:[0,0,2.1,0,.85,.3,.75,0,1],genesis:[.2,.5,1.8,0,.8,.5,.33,0,1],
  fracture:[.9,.7,2.4,1,1.1,.2,0,1,1.2],fire:[.5,.2,1.9,1,1,2,.06,0,1.8],silence:[0,0,2,0,.85,0,.6,1,.8],paradox:[1.2,1.2,2,3,.7,1.5,.85,1,1.3],
  harmony:[0,.785,2,3,.7,.3,.5,0,1],storm:[.7,.35,2.1,2,.8,3,.58,1,1.2],unity:[0,0,1.6,0,.9,.2,.15,0,1.6],origin:[.785,.785,2,1,1,.3,.1,0,1.1],
  transcendence:[.3,1,1.7,1,1,.4,.13,0,1.6],shadow:[.6,.6,2.3,2,.8,.6,.78,1,1],knot:[.9,.4,2.2,3,.7,.8,.45,0,1],echo:[.3,.3,2,0,.85,.5,.55,0,1]};
/* Personajele numite din roman au figura lor (EKC, pe numărul capitolului, aceleași câmpuri ca EK). ETH: capitolele în care făptura e o amenințare și întinde un braț peste banda dinspre ea. */
var EKC={3:[.6,.2,2.2,0,.8,.5,.74,1,1],7:[1,.6,2.5,1,1.1,.3,.02,1,1.2],8:[.6,.6,2.3,2,.85,.6,.78,1,1.1],11:[.785,.4,1.7,1,1.2,.15,.1,1,1.4],12:[1.4,.9,2.5,3,.7,.9,.98,1,1.5],13:[.5,.2,1.9,1,1,2.5,.06,0,2],
  14:[0,0,2,0,.95,0,.6,1,.9],15:[1,.8,2.6,1,1.15,.3,0,1,1.4],16:[1.2,1.2,2,3,.7,1.5,.85,1,1.4],18:[.4,.8,2.3,2,.8,.8,.7,1,1.1],19:[.8,.5,2.2,2,.8,1.2,.52,1,1.2],24:[.7,.35,2.1,2,.8,3,.58,1,1.3],
  27:[0,0,2,2,.9,0,.55,0,.9],28:[.6,.3,1.8,1,1.1,3,.04,0,2.2],29:[.6,.5,2,1,1,2,.06,1,1.9],30:[1.3,1.1,2.1,3,.75,2,.88,1,1.4],33:[.75,.5,2.2,2,.8,3.2,.62,1,1.3],40:[.1,.1,2.1,0,.85,.4,.7,1,1],
  42:[.8,.2,2.2,1,1.05,.7,0,1,1.3],43:[0,0,2,0,1.1,0,.75,1,1],45:[.3,.3,2,3,.75,.4,.1,1,1.2],46:[0,0,1.6,0,.95,.2,.15,0,1.7],48:[1.1,.5,2.2,2,.8,2,.9,1,1.3],49:[.9,1.3,2,3,.7,1,.8,1,1.2],51:[.7,.3,2.1,2,.8,3,.58,1,1.3]};
var ETH={};[3,7,8,11,12,13,14,15,16,18,19,24,27,28,29,30,33,40,42,43,45,46,48,49,51].forEach(function(c){ETH[c]=1;});
function ecThreat(){return ecFin<0&&ec>=3&&ETH[ec]===1&&mode!==1;}
var lastE=null,lastW=null,ecFin=-1,ecFinT=0;
function ecFinale(){if(ecFin>=0)return;ecFin=performance.now();note(523,.6,.25,'sine');clearTimeout(ecFinT);ecFinT=setTimeout(function(){if(ecFin<0||ec<0)return;var s=DIM.length-1,d=DIM[s],ti=ecTier(s);
  el('ecT').textContent=ecX(d[0],d[3])+' · '+ecX(d[1],d[4]);el('ecD').textContent=ecX(ti[1],ti[2]);el('ecP').textContent=ecX(d[2],d[5]);el('ecO').textContent=ecX('Ai străbătut toate dimensiunile din Ecoul Stringurilor');ecNav(s);el('bEcGo').textContent='Continuă';setPause(true);openSheet('ecS');},9000);}
function ecFinEnd(){if(ecFin<0)return;ecFin=-1;clearTimeout(ecFinT);if(ec>=0){ecRestore();camp=-1;lockMenu(false);campShow();}}
function entWarn(k){if(!ecThreat()||demo)return;var side=k%2?1:-1;try{if(ac&&sound)tone('sawtooth',70,ac.currentTime,.55,.22,.02,320,side*.85);}catch(e){}if(audioMode)toast(side>0?'Făptură pe dreapta':'Făptură pe stânga');}
function entPass(k){if(!ecThreat()||demo)return;var side=k%2?1:-1,hit=lean*side>.35&&!(glide||jumpH()>.6);logE('făptură',!hit);
  if(hit){chain=[];drawChain();note(90,.3,.4,'sawtooth');if(!calm){el('flash').style.opacity=rmo?.15:.5;setTimeout(function(){el('flash').style.opacity=0;},180);}setScore(score-100);toast('Te-a atins făptura capitolului: −100');}
  else setScore(score+30);}
var enArr=new Float32Array(6),etArr=new Float32Array(6);
function ecUni(U){if(ecFin>=0&&ec>=0){var ft2=(performance.now()-ecFin)/1000;gl.uniform1f(U.uEc,ft2<2?3:(ft2<4?2:(ft2<6?1:0)));gl.uniform1f(U.uEcN,0);gl.uniform1f(U.uEcS,0);gl.uniform1f(U.uEcT,0);gl.uniform4f(U.uEcB,0,0,0,0);return;}
  gl.uniform1f(U.uEc,ec>=0?Math.min(ec,9):-1);gl.uniform1f(U.uEcN,ec>=5?Math.min(ec,60):0);gl.uniform1f(U.uEcS,ec>=5?3+Math.min(7,Math.floor(ec/8)):0);gl.uniform1f(U.uEcW,TAU*Math.min(ec,60)/160);
  if(ec<1){gl.uniform4f(U.uEcB,0,0,0,0);gl.uniform1f(U.uEcT,0);return;}
  var k=ecKey(ec),e=EKC[ec]||EK[k]||EK.echo,it=(k==='silence'||ec===43)?0:(ec===2?3:(ec===3?2:(ec===4?3:(ec<26?4:5)))),h=e[6]*TAU;
  gl.uniform4f(U.uEcA,e[0]+.07*(ec%7),e[1]+.05*(ec%5),e[2],it);gl.uniform4f(U.uEcB,e[3],e[4],e[5],Math.min(ec,3));
  gl.uniform3f(U.uEcC,.55+.45*Math.cos(h),.55+.45*Math.cos(h-2.094),.55+.45*Math.cos(h+2.094));gl.uniform2f(U.uEcD,e[7],e[8]);
  var k0=Math.floor((z-25)/160);for(var i=0;i<2;i++){var zc=(k0+i+.5)*160,q=pathXY(zc);var sd=((k0+i)%2?1:-1)*(ec===1?3:(ec===2?6:6.8));enArr[i*3]=q[0]+sd;enArr[i*3+1]=q[1]+(ec===2?2.9:1.4);enArr[i*3+2]=zc;etArr[i*3]=q[0]+(sd>0?.85:-.85);etArr[i*3+1]=q[1]+.1;etArr[i*3+2]=zc;}
  gl.uniform3fv(U.uEn,enArr);gl.uniform3fv(U.uEt,etArr);gl.uniform1f(U.uEcT,ecThreat()?1:0);}
function chOf(s){return s>=1&&s<=52?s-1:-1;}
function ecTier(s){var d=s<=60?s:(s<=64?61:(s<=72?65:200));for(var k=0;k<ECT.length;k++)if(s<=60?d<=ECT[k][0]:(s<=64?k===7:(s<=72?k===8:k===9)))return ECT[k];return ECT[ECT.length-1];}
function ecKey(s){var c=chOf(s);if(c>=0)return ECD[c][3];return s===0?'origin':(KW53[s-53]||'origin');}
function ecHue(s){var c=chOf(s);return c>=0?ECD[c][4]:(s*.137)%1;}
function ecX(ro,en){if(lang==='ro')return ro;var t=trS(ro);return t!==ro?t:(en===undefined?ro:en);}
function ecSpec(s){var t=ECO[s]!==undefined?ECO[s]:s%11,b=CH[t].n,ti=0;for(var k=0;k<ECT.length;k++)if(ecTier(s)===ECT[k])ti=k;return {tpl:t,n:new RegExp('\\b'+b+'\\b').test(CH[t].o)?Math.max(b,Math.round(b*(1+ti*.25))):b,sp:Math.min(1.6,.9+s*.01)};}
function ecObj(s){var sp=ecSpec(s),c=CH[sp.tpl];return trS(c.o).replace(new RegExp('\\b'+c.n+'\\b'),String(sp.n));}
function ecRng(seed){var a=seed*2654435761%4294967296||1;return function(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function ecCurve(arr,r,nh,amp,hi){var ph=[],am=[],i,h;for(h=1;h<=nh;h++){ph.push(r()*TAU);am.push((hi&&h>nh-2?1.4:1)*(r()*.5+.5)/h);}
  var mx=1e-6;for(i=0;i<EN;i++){var v=0,t=i/EN*TAU;for(h=1;h<=nh;h++)v+=am[h-1]*Math.sin(h*t+ph[h-1]);arr[i]=v;mx=Math.max(mx,Math.abs(v));}
  for(i=0;i<EN;i++)arr[i]=arr[i]/mx*amp;}
function ecRoute(s){var r=ecRng(s+7),k=ecKey(s),calmK=k==='silence'||k==='harmony'||k==='unity',wild=k==='paradox'||k==='storm'||k==='fracture'||k==='shadow';
  var nh=Math.max(1,Math.min(6,1+Math.floor(s/9))),amp=calmK?.45:(wild?.95:.7);
  if(s<1){for(var i=0;i<EN;i++){eX[i]=0;eY[i]=0;}}
  else if(s<=2){ecCurve(eX,r,s+1,.7,false);for(var j=0;j<EN;j++)eY[j]=0;}
  else{ecCurve(eX,r,calmK?Math.min(nh,2):(wild?Math.max(nh,4):nh),amp,wild);ecCurve(eY,r,calmK?Math.min(nh,3):(wild?Math.max(nh,5):nh+1),amp,wild);}
  applyTrack(true);
  P=[Math.sin(s*1.7)*.8,Math.cos(s*2.3)*.8,Math.sin(s*.9+1)*.8].map(function(x){return Math.max(-1,Math.min(1,x));});syncP();}
/* cel mai înalt stadiu atins: până la el se poate alege orice stadiu din fișă */
function ecMax(){var m=load('vertij.ecMax');return typeof m==='number'&&m>=0?Math.min(m,DIM.length-1):0;}
function ecNav(s){var mx=ecMax(),pb=el('bEcPrev'),nb=el('bEcNext'),fin=ecFin>=0;pb.hidden=fin||s<=0;nb.hidden=fin||s>=mx;if(s>0)pb.setAttribute('aria-label','‹ '+DIM[s-1][0]);if(s<mx)nb.setAttribute('aria-label',DIM[s+1][0]+' ›');}
function ecShow(s){var d=DIM[s],ti=ecTier(s),c=chOf(s);ecNav(s);el('bEcGo').textContent='Pornește nivelul';
  el('ecT').textContent=ecX(d[0],d[3])+' · '+ecX(d[1],d[4])+(c>=0?' · '+ecX(ECD[c][0],ECTE[c]):'');
  el('ecD').textContent=ecX(ti[1],ti[2]);
  el('ecP').textContent=ecX(d[2],d[5])+(c>=0?' — '+ecX(ECD[c][1],ECD[c][2]):'');
  el('ecO').textContent=trS('Obiectiv: ')+ecObj(s);setPause(true);openSheet('ecS');}
function ecSet(s){var sp=ecSpec(s),k=ecKey(s);if(ecSaved===null)ecSaved={x:Array.from(eX),y:Array.from(eY),cus:cus,tid:trackId,P:P.slice(),order:order.slice()};
  ec=s;campSet(sp.tpl);campN=0;ecRoute(s);lastZone=-1;
  var zk=ZK[k];if(zk===ecZ)zk=(zk+1)%11;if(sp.tpl===8)zk=8;else if(s<4)zk=9;ecZ=zk;var sl=slotOf(z),j=order.indexOf(zk);if(j>=0&&j!==sl){order[j]=order[sl];order[sl]=zk;}
  palAdd=(ecHue(s)-.5)*.3;mult=sp.sp;mi=0;el('bSpeed').textContent='Viteză '+String(mult).replace('.',',')+'×';
  save('vertij.ec',s);if(s>ecMax())save('vertij.ecMax',s);campShow();ecShow(s);}
function ecRestore(){var sv=ecSaved;ecSaved=null;ec=-1;palAdd=0;lastZone=-1;if(sv){for(var i=0;i<EN;i++){eX[i]=sv.x[i];eY[i]=sv.y[i];}P=sv.P;syncP();order=sv.order;
    if(sv.cus){applyTrack(true);}else{cus=false;trackId=sv.tid||'orig';loadTrackRec();}drawRec();}}
function ecStop(){ecFin=-1;clearTimeout(ecFinT);campSet(-1);}
function campShow(){var sv2=load('vertij.camp');if(camp>=0)el('sub').style.display='none';el('obj').textContent=camp<0?'':(ec>=0?ecX(DIM[ec][0],DIM[ec][3])+' · '+ecX(DIM[ec][1],DIM[ec][4])+' · '+ecObj(ec)+' · '+Math.min(campN,ecSpec(ec).n)+'/'+ecSpec(ec).n:'Capitolul '+(camp+1)+': '+CH[camp].t+' · '+CH[camp].o+' · '+Math.min(campN,CH[camp].n)+'/'+CH[camp].n);var se=load('vertij.ec');el('bEc').textContent=ec>=0?ecX('Ecoul Stringurilor: nivelul ')+(ec+1)+ecX(' (oprește)'):(typeof se==='number'&&se>0?ecX('Ecoul Stringurilor: continuă nivelul ')+(se+1):ecX('Ecoul Stringurilor: pornește'));
  el('bCamp').textContent=camp<0?(typeof sv2==='number'&&sv2>0?'Campanie: continuă capitolul '+(sv2+1):'Campanie: pornește'):'Campanie: capitolul '+(camp+1)+' (oprește)';}
function want(id,cur,val){if(cur!==val)el(id).click();}
var LOCK=['bMode','bSched','bTheo','bSym','bDuet','bKal','bDirector','bDaily','bAudio','bDemo','bHall'];
function lockMenu(on){LOCK.forEach(function(id){el(id).disabled=on;});}
function campSet(i){lockMenu(false);camp=i;campN=0;campDone=false;if(i<0){if(ecSaved)ecRestore();ec=-1;campShow();return;}var c=CH[i],g=0;
  while(mode!==(c.m||0)&&g++<5)el('bMode').click();
  want('bSched',sched,!!c.sched);want('bTheo',theo,!!c.theo);
  if(c.sym){g=0;while(symN!==c.sym&&g++<5)el('bSym').click();}
  if(c.setup)c.setup();if(ec<0)save('vertij.camp',i);campShow();lockMenu(true);if(ec<0)toast('Capitolul '+(i+1)+': '+c.t);}
var win=[],paceMul=1,paceT=1;
function direct(n,ok){
  if(n==='cristal'||isTr(n)||n==='salt'||n==='aterizare'||n==='poartă4D'){win.push(ok?1:0);if(win.length>20)win.shift();
    if(win.length>=12){var rt2=win.reduce(function(a,b){return a+b;},0)/win.length,nt=rt2>.8?1.15:(rt2<.45?.85:1);
      if(nt!==paceT){paceT=nt;toast(nt>1?'Regizorul: măresc ritmul':nt<1?'Regizorul: încetinesc puțin':'Regizorul: ritm obișnuit');}}}
  if(n==='salt'){dir.fj=ok?0:dir.fj+1;if(dir.fj>=3&&!easyJump){easyJump=true;toast('Regizorul: te avertizez mai devreme la salturi');}}
  if(isTr(n)){if(ok){dir.ok++;dir.hit=0;}else{dir.hit++;dir.ok=0;}
    if(dir.ok>=10&&!sched){dir.ok=0;el('bSched').click();toast('Regizorul: pornesc orarul cubului');}
    if(dir.hit>=3){dir.hit=0;if(sched){el('bSched').click();toast('Regizorul: opresc orarul');}else if(!trapCue){trapCue=true;toast('Regizorul: capcanele sună înainte să ajungi');}}}
  if(n==='lanț'){dir.ch++;if(dir.ch>=4&&!theo){dir.ch=0;el('bTheo').click();toast('Regizorul: pornesc teoremele');}}}
function logE(n,ok){var e=LG[n]||(LG[n]={n:0,ok:0,v:0});e.n++;if(ok)e.ok++;e.v+=v*mult;
  if(camp>=0){var c=ec>=0?{n:ecSpec(ec).n,ev:CH[camp].ev}:CH[camp];if(!campDone&&c.ev(n,ok)){campN++;campShow();
      if(campN>=c.n&&ec>=0){campDone=true;if(ec+1<DIM.length){var ne=ec+1;setTimeout(function(){toast('Nivel trecut');},100);setTimeout(function(){if(ec===ne-1)ecSet(ne);},2600);}else{save('vertij.ec',-1);save('vertij.ecMax',DIM.length-1);ecFinale();}}
      else if(campN>=c.n){campDone=true;if(camp+1<CH.length){var nx=camp+1;setTimeout(function(){toast('Capitol trecut');},100);setTimeout(function(){if(camp>=0)campSet(nx);},2600);}
        else{camp=-1;lockMenu(false);save('vertij.camp',-1);campShow();setTimeout(function(){toast('Campanie încheiată: de acum e joc liber');},100);}}}}
  else if(director&&!demo)direct(n,ok);}
function gAt(zz2,vv){var a=pathXY(zz2-2),b=pathXY(zz2),c=pathXY(zz2+2),xdd=(a[0]-2*b[0]+c[0])/4,ydd=(a[1]-2*b[1]+c[1])/4;return Math.hypot(1+vv*vv*ydd/8.5,vv*vv*xdd/8.5);}
function gemF(f){if(mus===0){var sc=[392,466.16,523.25,587.33,698.46,783.99];return sc[Math.round(f)%6]||f;}return f;}
function orchOn(l){if(hall!==1)return true;var any=false,on=false;for(var k in orchV){any=true;if(orchV[k][l])on=true;}return any?on:true;}
/* numerele camerelor: suma cifrelor = coordonată (ca în film), prim sau putere de prim = capcană */
var PPL=[121,125,128,169,243,256,289,343,361,512,529,625,729,841,961],bySum={};
(function(){function isP(n){for(var k=2;k*k<=n;k++)if(n%k===0)return false;return true;}
  for(var n=100;n<1000;n++){var ds=Math.floor(n/100)+Math.floor(n/10)%10+n%10;var b=bySum[ds]||(bySum[ds]={p:[],q:[],s:[],c:[]});
    if(isP(n))b.p.push(n);else if(PPL.indexOf(n)>=0)b.q.push(n);else if(n%2&&n%3&&n%5)b.s.push(n);else b.c.push(n);}})();
function trapOK(){for(var i=0;i<3;i++){var b=bySum[coords[i]];if(b.p.length||b.q.length)return true;}return false;}
var sched=false,theo=false,duet=false,ghostG=null,recG=[],gemsReady=false;
function shiftNow(){return sched?Math.floor(time/8)%6:0;}
function isTrap(gi){var g=gi+shiftNow();return (g*5+Math.floor(g/7)+2*Math.floor(g/3))%6===5&&trapOK()&&!(ec>=0&&ec<3);}
function trapTy(gi){return Math.floor((gi+shiftNow())/7)%3;}
var laneOv=new Int8Array(330).fill(2),hid=new Uint8Array(330),mis=new Array(330),mDone={},fibK=0;
function gLane(gi){return laneOv[gi]!==2?laneOv[gi]:((gi*2+Math.floor(gi/3))%3)-1;}
function isPrimeS(n){if(n<2)return false;for(var k=2;k*k<=n;k++)if(n%k===0)return false;return true;}
var FIB=[1,1,2,3,5,8,13,21,34,55,89,144,233],FW='abaababaabaababaababaabaababaabaab';
function buildGems(){var gi,s,jj;for(gi=0;gi<330;gi++){laneOv[gi]=2;hid[gi]=0;mis[gi]=null;}
  if(theo)for(s=0;s<NZ;s++){var ty=s%3,n=[7,9,11,6,15][s%5];
    for(jj=0;jj<30;jj++){gi=s*30+jj;
      if(ty===0)mis[gi]={t:0,n:jj+2};
      else if(ty===1){mis[gi]={t:1,n:n};laneOv[gi]=n===1?0:(n%2?1:-1);n=n===1?4:(n%2?3*n+1:n/2);}
      else{mis[gi]={t:2,n:FIB[jj%12+1]};laneOv[gi]=FW[jj]==='a'?-1:1;}}}
  if(duet&&ghostG)ghostG.forEach(function(g){if(g>=0&&g<330)hid[g]=1;});
  for(gi=0;gi<330;gi++){GT[gi*4]=hid[gi]?51:(laneOv[gi]===2?0:(laneOv[gi]+3)*51);GT[gi*4+1]=stars[gi]?255:0;}
  gtDirty=true;el('sub').style.display=(theo||sched)?'none':'';}
function roomNums(gi){var out=[],trap=isTrap(gi),tn=0,tj=-1;
  if(trap)for(var q=0;q<3&&tj<0;q++){var bb=bySum[coords[(gi+q)%3]];if(bb.p.length||bb.q.length)tj=(gi+q)%3;}
  for(var j=0;j<3;j++){var b=bySum[coords[j]],list;
    if(j===tj){list=((lap>=1&&gi%2===0&&b.q.length)||!b.p.length)?b.q:b.p;}
    else list=(mode===3&&b.s.length)?b.s:b.c;
    var n=list[(gi*7+j*13)%list.length];out.push(n);if(j===tj)tn=n;}
  return {a:out,trap:tn};}
function jumpH(){if(jumpT<=0)return 0;var t=1-jumpT/.75;return 4.8*t*(1-t);}
function jump(){lastJumpAt=performance.now();if(jumpT<=0&&!paused&&!glide){jumpT=.75;note(330,.12,.3,'sine');}}
function gemPass(gi){
  var ln=gLane(gi),c=(gi+Math.floor(gi/4))%3,inLane=Math.abs(lean-ln)<=.45,high=glide?Math.abs(glide.y)>.5:jumpH()>.6;
  if(isTrap(gi)){
    if(mode===1)return;var ty=trapTy(gi),hit,tn=roomNums(gi).trap;
    if(mode===3){hit=!(glide||jumpH()>.3);if(!hit){setScore(score+150);toast(tn+': capcană evitată +150');}}
    else if(ty===0)hit=inLane&&!high;
    else if(ty===1)hit=Math.abs(lean*.85-.85*Math.sin(time*1.5+gi))<.3;
    else hit=!inLane;
    logE(mode===3?'capcană-expert':['capcană-cub','capcană-laser','capcană-pereți'][ty],!hit);
    if(hit)penalty('Capcană: '+tn+(PPL.indexOf(tn)>=0?' e putere de număr prim':' e număr prim'));
    return;}
  var M=mis[gi];
  if(hid[gi])return;
  if(!inLane||high){if(M&&M.t===2)fibK=0;logE('cristal',0);return;}
  var pts=Math.round(10*Math.min(3,Math.max(.5,v*mult/18))*kMul())*10,sl0=Math.floor(gi/30);
  if(M){if(M.t===0){if(isPrimeS(M.n)){pts=200;mDone[sl0]=(mDone[sl0]||0)+1;logE('teoremă',1);}else{setScore(score-100);toast(M.n+' nu e prim: −100');chain=[];drawChain();return;}}
    else if(M.t===1){pts+=50;mDone[sl0]=(mDone[sl0]||0)+1;logE('teoremă',1);}
    else{fibK=Math.min(12,fibK+1);pts=FIB[fibK]*10;mDone[sl0]=(mDone[sl0]||0)+1;logE('teoremă',1);}}
  recG.push(gi);gst.c[c]++;logE('cristal',1);if(time<kUntil&&symN===12)logE('cristal-k',1);if(!stars[gi]){stars[gi]=1;GT[gi*4+1]=255;gtDirty=true;}
  if(chain.length&&chain[0]!==c)chain=[];chain.push(c);beads.push(c);if(beads.length>8)beads.shift();
  var gf0=gemF(zones[curZone()].root*PENT[(c*2+chain.length)%6]*2);note(gf0,.18,.25);echoRec.push({z:z,f:gf0,p:ln*.6});
  if(chain.length>=3){gst.ch++;logE('lanț',1);}
  if(chain.length>=3&&!calm){kSnapAt=time+.6;chain=[];pts+=500;kUntil=time+12;trueW=Math.floor(Math.random()*symN);toast('Caleidoscop ×'+symN+': o singură felie e adevărată');blip(1200);}
  else if(chain.length>=3){chain=[];pts+=500;}
  setScore(score+pts);drawChain();}
function autopilot(zz,s){
  var g=(Math.floor((z-20)/40)+1)%NG,ln=gLane(g);
  if(isTrap(g)&&mode!==1){var ty=trapTy(g);
    if(ty===0)lane=ln===0?1:0;else if(ty===1){lane=Math.sin(time*1.5+g)>0?-1:1;}else lane=ln;}
  else lane=ln;
  if(glide){glide.tx=lane*.85;glide.ty=.1;}
  var gp=gapPos(s);if(gapLen(s)===12&&zz>gp-12&&zz<gp)jump();
  wAng=(Math.floor(z/120)+1)*Math.PI/2%TAU;}

/* atingeri */
var pts={},np=0,multi=false,dx0=0,dy0=0,t0=0,d0=1,a0=0,fov0=1,k0=0,ctl=0,steerId=null,tiltSeen=false,tiltG=0;
function two(){var k=Object.keys(pts);var a=pts[k[0]],b=pts[k[1]];return {d:Math.hypot(a.x-b.x,a.y-b.y)||1,a:Math.atan2(b.y-a.y,b.x-a.x)};}
var sheets=['ecS','menu','editor','worlds','lesson','story','logS','mapS','bookS'];
function closeSheets(){sheets.forEach(function(s){el(s).classList.remove('open');});el('bMenu').setAttribute('aria-expanded',false);}
function openSheet(id){closeSheets();el(id).classList.add('open');}
function steer(e){var x=Math.max(-1,Math.min(1,(e.clientX/window.innerWidth-.5)*3.2));if(glide)glide.tx=x*1.5;else lane=x;}
cv.addEventListener('pointerdown',function(e){
  if(demo){demo=false;photo=false;document.body.classList.remove('hide');yaw=0;pitch=0;return;}
  if(document.body.classList.contains('hide')&&!photo){document.body.classList.remove('hide');return;}
  closeSheets();
  if(ctl===1&&!photo&&steerId===null&&e.clientY>window.innerHeight*.5){steerId=e.pointerId;steer(e);try{cv.setPointerCapture(e.pointerId);}catch(x){}return;}
  pts[e.pointerId]={x:e.clientX,y:e.clientY};np=Object.keys(pts).length;
  if(np===1){multi=false;dx0=e.clientX;dy0=e.clientY;t0=performance.now();}
  if(np===2){multi=true;var w=two();d0=w.d;a0=w.a;fov0=fov;k0=kUser;}
  try{cv.setPointerCapture(e.pointerId);}catch(x){}});
cv.addEventListener('pointermove',function(e){if(e.pointerId===steerId){steer(e);return;}var p=pts[e.pointerId];if(!p)return;
  if(np===1&&!multi){
    if(glide&&!photo){glide.tx=Math.max(-7,Math.min(7,glide.tx+(e.clientX-p.x)*.03));glide.ty=Math.max(-5,Math.min(7,glide.ty-(e.clientY-p.y)*.03));}
    else{yaw+=(e.clientX-p.x)*.006;pitch+=(e.clientY-p.y)*.005;var ym=photo?3.14:2.6;yaw=Math.max(-ym,Math.min(ym,yaw));pitch=Math.max(-1.1,Math.min(1.1,pitch));}}
  p.x=e.clientX;p.y=e.clientY;
  if(np===2){var w=two();fov=Math.max(.45,Math.min(3,fov0*w.d/d0));kUser=k0+(w.a-a0);}});
function stepLane(d){if(glide)glide.tx=Math.max(-7,Math.min(7,glide.tx+d*.85));else lane=Math.max(-1,Math.min(1,Math.round(lane)+d));}
function up(e){if(e.pointerId===steerId){steerId=null;return;}if(!pts[e.pointerId])return;delete pts[e.pointerId];np=Object.keys(pts).length;
  if(np===0&&!multi&&e.type==='pointerup'&&performance.now()-t0<350&&Math.abs(e.clientX-dx0)+Math.abs(e.clientY-dy0)<12)stepLane(e.clientX<window.innerWidth/2?-1:1);}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',function(e){e.preventDefault();fov=Math.max(.45,Math.min(3,fov*(e.deltaY<0?1.08:.93)));},{passive:false});

/* butoane */
function hold(id,val){var b=el(id);var on=function(e){e.preventDefault();thr=val;b.classList.add('on');},off=function(){if(thr===val)thr=1;b.classList.remove('on');};
  b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(function(n){b.addEventListener(n,off);});}
hold('bBrake',.45);hold('bTurbo',1.7);
el('bJump').onclick=jump;
/* ecranul rămâne aprins cât timp cursa merge (Screen Wake Lock); la pauză sau când pagina e ascunsă îl lăsăm să se stingă */
var wl=null;
var wv=null;
function wakeV(on){try{if(on){if(!wv){wv=document.createElement('video');wv.setAttribute('playsinline','');wv.setAttribute('muted','');wv.muted=true;wv.loop=true;wv.setAttribute('aria-hidden','true');wv.tabIndex=-1;wv.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none';wv.src='data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAZSbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAD6AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAApN0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAD6AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAA+gAAAAAAABAAAAAAILbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAABAABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABtm1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAXZzdGJsAAAAtnN0c2QAAAAAAAAAAQAAAKZhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALGF2Y0MBQsAe/+EAFWdCwB7aewEQAAADABAAAAMAQPFi6gEABGjOPIAAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQAAAAAAAAFzgAABc4AAAAYc3R0cwAAAAAAAAABAAAACAAAIAAAAAAgc3RzcwAAAAAAAAAEAAAAAQAAAAMAAAAFAAAABwAAABxzdHNjAAAAAAAAAAEAAAABAAAAAQAAAAEAAAA0c3RzegAAAAAAAAAAAAAACAAAAo0AAAAJAAAAEgAAAAkAAAASAAAACQAAABIAAAAJAAAAMHN0Y28AAAAAAAAACAAABpcAAAk0AAAJTQAACW8AAAmIAAAJqgAACcMAAAnlAAAC6XRyYWsAAABcdGtoZAAAAAMAAAAAAAAAAAAAAAIAAAAAAAAPoAAAAAAAAAAAAAAAAQEAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAACRlZHRzAAAAHGVsc3QAAAAAAAAAAQAAD6AAAAQAAAEAAAAAAmFtZGlhAAAAIG1kaGQAAAAAAAAAAAAAAAAAAB9AAACBAFXEAAAAAAAtaGRscgAAAAAAAAAAc291bgAAAAAAAAAAAAAAAFNvdW5kSGFuZGxlcgAAAAIMbWluZgAAABBzbWhkAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAAHQc3RibAAAAH5zdHNkAAAAAAAAAAEAAABubXA0YQAAAAAAAAABAAAAAAAAAAAAAQAQAAAAAB9AAAAAAAA2ZXNkcwAAAAADgICAJQACAASAgIAXQBUAAAAAAB9AAAABIAWAgIAFFYhW5QAGgICAAQIAAAAUYnRydAAAAAAAAB9AAAABIAAAACBzdHRzAAAAAAAAAAIAAAAgAAAEAAAAAAEAAAEAAAAAKHN0c2MAAAAAAAAAAgAAAAEAAAABAAAAAQAAAAIAAAAEAAAAAQAAAJhzdHN6AAAAAAAAAAAAAAAhAAAAFQAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAABAAAAAQAAAAEAAAANHN0Y28AAAAAAAAACQAABoIAAAkkAAAJPQAACV8AAAl4AAAJmgAACbMAAAnVAAAJ7gAAABpzZ3BkAQAAAHJvbGwAAAACAAAAAf//AAAAHHNiZ3AAAAAAcm9sbAAAAAEAAAAhAAAAAQAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNjAuMTYuMTAwAAAACGZyZWUAAAOEbWRhdN4CAExhdmM2MC4zMS4xMDIAAjBADgAAAncGBf//c9xF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjQgcjMxMDggMzFlMTlmOSAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjMgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0xIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxIG1lPWhleCBzdWJtZT0yIHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTAgbWVfcmFuZ2U9MTYgY2hyb21hX21lPTEgdHJlbGxpcz0wIDh4OGRjdD0wIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PTAgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBzdGl0Y2hhYmxlPTEgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD0yIGtleWludF9taW49MSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTIgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAADmWIhAX///8PRQABPf+AARggBwEYIAcBGCAHARggBwAAAAVBmiAX9QEYIAcBGCAHARggBwEYIAcAAAAOZYiCAZ///8PRQABT3+ABGCAHARggBwEYIAcBGCAHAAAABUGaIBf1ARggBwEYIAcBGCAHARggBwAAAA5liIQGf///D0UAAU9/gAEYIAcBGCAHARggBwEYIAcAAAAFQZogF/UBGCAHARggBwEYIAcBGCAHAAAADmWIggGf///D0UAAU9/gARggBwEYIAcBGCAHARggBwAAAAVBmiAV9QEYIAcBGCAHARggBwEYIAc=';document.body.appendChild(wv);}var pr=wv.play();if(pr&&pr.catch)pr.catch(function(){});}else if(wv)wv.pause();}catch(e){}}
var wlP=0;
function wake(){try{if(paused||document.hidden)return;if(!navigator.wakeLock){wakeV(true);return;}if(wl||wlP)return;wlP=1;navigator.wakeLock.request('screen').then(function(l){wlP=0;wl=l;l.addEventListener('release',function(){if(wl===l)wl=null;});if(paused)unwake();},function(){wlP=0;});}catch(e){}}
function unwake(){wakeV(false);try{if(wl){var l=wl;wl=null;l.release();}}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)wakeV(false);else{wake();last=performance.now();ft=16;adT=0;upW=0;rsig='';}});
['pointerdown','keydown','touchstart'].forEach(function(n){window.addEventListener(n,wake,{passive:true});});
setTimeout(wake,1500);
function setPause(p){paused=p;if(p)unwake();else wake();el('bPause').setAttribute('aria-pressed',p);el('bPause').textContent=p?'Continuă':'Pauză';if(!p){photo=false;document.body.classList.remove('photo');}}
el('bPause').onclick=function(){setPause(!paused);};
el('bMenu').onclick=function(){var was=el('menu').classList.contains('open');closeSheets();if(!was){el('menu').classList.add('open');this.setAttribute('aria-expanded',true);}};
var mults=[1,1.5,2.5,.5],mi=0;
el('bSpeed').onclick=function(){mi=(mi+1)%mults.length;mult=mults[mi];this.textContent='Viteză '+String(mult).replace('.',',')+'×';};
el('bQual').onclick=function(){qi=(qi+1)%qLv.length;this.textContent='Calitate: '+qLv[qi][0];resize();};
function jumpTo(nz){hist=[];echoP=echoLay.map(function(Ly){var n=0;while(n<Ly.length&&Ly[n].z<nz)n++;return n;});while(echoP.length<3)echoP.push(0);z=nz;prevZZ=null;lastC=null;lastB=null;loopTh=-1;glide=null;hil=null;lastZone=-1;}
el('bNext').onclick=function(){jumpTo((Math.floor(z/ZL)+1)*ZL%L+1);};
var kModes=['joc',6,8,12,'oprit'],ki=0;
el('bKal').onclick=function(){ki=(ki+1)%kModes.length;this.textContent='Caleidoscop: '+kModes[ki];};
var syms=[3,6,8,12];
el('bSym').onclick=function(){symN=syms[(syms.indexOf(symN)+1)%4];this.textContent='Simetrie bonus: '+symN+' (×'+String(Math.round(symN/3*10)/10).replace('.',',')+')';};
var modes=['normal','relaxare','provocare','expert'];
el('bMode').onclick=function(){mode=(mode+1)%4;this.textContent='Mod: '+modes[mode];lives=3;drawLives();shownRoom='';
  toast(mode===1?'Relaxare: fără capcane':mode===2?'Provocare: trei vieți':mode===3?'Expert: capcanele nu se văd, sari peste ele':'Mod normal');};
el('bCalm').onclick=function(){calm=!calm;this.setAttribute('aria-pressed',calm);loopTh=-1;toast(calm?'Fără rotiri, bucle și caleidoscop':'Rotirile au revenit');};
['p1','p2','p3'].forEach(function(id,i){el(id).addEventListener('input',function(){P[i]=parseFloat(this.value);});});
function syncP(){['p1','p2','p3'].forEach(function(id,i){el(id).value=P[i];});}
el('bReset').onclick=function(){P=[0,0,0];syncP();fov=1.15;};
el('bPhoto').onclick=function(){photo=true;setPause(true);closeSheets();document.body.classList.add('hide','photo');};
el('bDemo').onclick=function(){demo=true;demoT=0;setPause(false);closeSheets();document.body.classList.add('hide');};
el('bVR').onclick=function(){stereo=!stereo;this.setAttribute('aria-pressed',stereo);};
el('bHide').onclick=function(){closeSheets();document.body.classList.add('hide');};
el('bFull').onclick=function(){try{if(document.fullscreenElement)document.exitFullscreen();else{var p=document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(function(){});}}catch(e){}};
el('bSound').onclick=function(){sound=!sound;if(sound&&!ensureAC())sound=false;if(sound)try{ac.resume();}catch(e){}
  this.setAttribute('aria-pressed',sound);if(audioEl)audioEl.muted=!sound;};
function soundOn(){if(!ensureAC())return false;try{ac.resume();}catch(e){}sound=true;el('bSound').setAttribute('aria-pressed',true);return true;}
el('bTrack').onclick=function(){el('file').click();};
el('bMus').onclick=function(){mus=1-mus;this.textContent=mus?'Muzică: după dealuri':'Muzică: Orizont etern';};
el('file').addEventListener('change',function(){var f=this.files&&this.files[0];if(!f)return;
  if(!soundOn()){toast('Sunetul nu poate porni în acest browser');return;}
  try{if(audioEl){audioEl.pause();}
    audioEl=new Audio(URL.createObjectURL(f));audioEl.loop=true;
    var src=ac.createMediaElementSource(audioEl);analyser=ac.createAnalyser();analyser.fftSize=256;fbuf=new Uint8Array(analyser.frequencyBinCount);
    src.connect(analyser);analyser.connect(ac.destination);
    audioEl.play().then(function(){toast('Fractalii pulsează pe muzica ta');}).catch(function(){toast('Fișierul nu a putut fi redat');});
    el('bTrack').textContent='Altă piesă din fișier';
    var fr=new FileReader();fr.onload=function(){try{ac.decodeAudioData(fr.result,function(b){songBuf=b;if(wantSong){wantSong=false;songTrack();}},function(){});}catch(x){}};fr.readAsArrayBuffer(f);
  }catch(e){toast('Fișierul nu a putut fi redat');}});
var ctls=['atingeri','volan','înclinare'];
window.addEventListener('deviceorientation',function(e){if(typeof e.gamma==='number'&&e.gamma!==null){tiltSeen=true;tiltG=e.gamma;}});
el('bCtl').onclick=function(){var self=this;ctl=(ctl+1)%3;self.textContent='Control: '+ctls[ctl];
  if(ctl===2){try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().catch(function(){});}catch(x){}
    setTimeout(function(){if(ctl===2&&!tiltSeen){ctl=1;self.textContent='Control: volan';toast('Senzorul de înclinare nu răspunde aici: am trecut pe volan');}},1500);}};
window.addEventListener('keydown',function(e){
  if(e.key==='Escape'){var so=sheets.some(function(x){return el(x).classList.contains('open');});if(so){closeSheets();el('bMenu').focus();}return;}
  if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;
  if(e.target&&(e.target.tagName==='BUTTON'||e.target.tagName==='SELECT')&&sheets.some(function(x){return el(x).classList.contains('open');}))return;
  if(e.key===' '){e.preventDefault();el('bPause').click();}
  if(e.key==='ArrowLeft')stepLane(-1);if(e.key==='ArrowRight')stepLane(1);
  if(glide){if(e.key==='ArrowUp')glide.ty=Math.min(7,glide.ty+.6);if(e.key==='ArrowDown')glide.ty=Math.max(-5,glide.ty-.6);}
  else{if(e.key==='ArrowUp')thr=1.7;if(e.key==='ArrowDown')thr=.45;}
  if(e.key==='Enter')jump();if(e.key==='q')wAng=(wAng+TAU-Math.PI/8)%TAU;if(e.key==='e')wAng=(wAng+Math.PI/8)%TAU;});
window.addEventListener('keyup',function(e){if(e.key==='ArrowUp'||e.key==='ArrowDown')thr=1;});
el('wSl').addEventListener('input',function(){wAng=parseFloat(this.value);});

/* fotografie */
var capReq=false,cvCopy=document.createElement('canvas'),shotBlob=null,dl=null;
el('bShot').onclick=function(){capReq=true;};
el('bExitPhoto').onclick=function(){setPause(false);document.body.classList.remove('hide','photo');};
el('bShotClose').onclick=function(){el('shot').classList.remove('open');};
el('bCopy').onclick=function(){var b=this;try{if(!shotBlob)throw 0;navigator.clipboard.write([new ClipboardItem({'image/png':shotBlob})]).then(function(){b.textContent='Copiată';},function(){b.textContent='Copierea e blocată aici';});}catch(x){b.textContent='Copierea e blocată aici';}};
el('bSave').onclick=function(){var b=this;if(!shotBlob)return;if(!dl){var u=URL.createObjectURL(shotBlob),k=document.createElement('a');k.href=u;k.download='vertij.png';document.body.appendChild(k);k.click();k.remove();setTimeout(function(){URL.revokeObjectURL(u);},4000);b.textContent='Salvată';return;}dl.save({filename:'vertij.png',data:shotBlob}).then(function(){b.textContent='Salvată';},function(e){b.textContent=e&&e.code==='declined'?'Salvează imaginea':'Salvarea nu merge aici';});};

/* gamepad */
var gpThr=false,gpJ=false;
function gamepad(){var gs;try{gs=navigator.getGamepads?navigator.getGamepads():[];}catch(x){return;}
  for(var i=0;i<gs.length;i++){var g=gs[i];if(!g||!g.axes)continue;
    if(Math.abs(g.axes[0])>.15){var x=Math.max(-1,Math.min(1,g.axes[0]*1.3));if(glide)glide.tx=x*1.5;else lane=x;}
    if(glide&&Math.abs(g.axes[1])>.15)glide.ty=-g.axes[1]*1.3;
    var bt=function(n){return g.buttons[n]&&g.buttons[n].pressed;};
    if(bt(0)){if(!gpJ)jump();gpJ=true;}else gpJ=false;
    if(bt(7)){thr=1.7;gpThr=true;}else if(bt(6)){thr=.45;gpThr=true;}else if(gpThr){thr=1;gpThr=false;}
    return;}}

/* editor de traseu */
var EN=64,eY=new Float32Array(EN),eX=new Float32Array(EN);
function eDefault(){for(var i=0;i<EN;i++){var t=i/EN*TAU;eY[i]=.7*Math.sin(t)+.3*Math.sin(3*t+1);eX[i]=.6*Math.sin(2*t)+.3*Math.cos(5*t);}}
eDefault();
function eDraw(id,arr){var c=el(id),w=c.clientWidth||300,h=c.clientHeight||96;if(c.width!==w){c.width=w;c.height=h;}
  var x=c.getContext('2d');x.clearRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();
  x.strokeStyle='#ffb347';x.lineWidth=2;x.beginPath();for(var i=0;i<EN;i++){var px=(i+.5)/EN*w,py=(1-arr[i])*h/2;if(i)x.lineTo(px,py);else x.moveTo(px,py);}x.stroke();}
function eRedraw(){eDraw('eY',eY);eDraw('eX',eX);}
function eBind(id,arr){var c=el(id),lastI=-1,down=false;
  function at(e){var r=c.getBoundingClientRect();var i=Math.max(0,Math.min(EN-1,Math.floor((e.clientX-r.left)/r.width*EN)));
    var val=Math.max(-1,Math.min(1,1-2*(e.clientY-r.top)/r.height));
    if(lastI<0)lastI=i;var a=Math.min(i,lastI),b=Math.max(i,lastI);for(var k=a;k<=b;k++)arr[k]=val;lastI=i;mooreOn=false;eDraw(id,arr);}
  c.addEventListener('pointerdown',function(e){down=true;lastI=-1;try{c.setPointerCapture(e.pointerId);}catch(x){}at(e);});
  c.addEventListener('pointermove',function(e){if(down)at(e);});
  ['pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,function(){down=false;});});}
eBind('eY',eY);eBind('eX',eX);
function harmonics(arr,amp,off,lim){var n,i,mx=0;
  for(n=1;n<=NH;n++){var s=0,c=0;for(i=0;i<EN;i++){var t=TAU*n*i/EN;s+=arr[i]*Math.sin(t);c+=arr[i]*Math.cos(t);}
    HA[off+n-1]=2/EN*s*amp;HA[off+12+n-1]=2/EN*c*amp;}
  for(i=0;i<480;i++){var th=i/480*TAU,d=0;for(n=1;n<=NH;n++)d+=n*W1*(HA[off+n-1]*Math.cos(n*th)-HA[off+12+n-1]*Math.sin(n*th));mx=Math.max(mx,Math.abs(d));}
  if(mx>lim){var k=lim/mx;for(n=0;n<24;n++)HA[off+n]*=k;}}
function applyTrack(quiet){harmonics(eX,16,0,.4);harmonics(eY,20,24,.55);cus=true;
  var h=0;for(var i=0;i<48;i++)h=(h*31+Math.round(HA[i]*20)+1000)%1000003;trackId='c'+h;
  if(ec<0)save('vertij.track',{x:Array.from(eX),y:Array.from(eY)});loadTrackRec();drawRec();if(!quiet)toast('Traseul tău e activ');}
el('bEdit').onclick=function(){openSheet('editor');eRedraw();};
el('bApply').onclick=function(){applyTrack(false);closeSheets();};
el('bOrig').onclick=function(){cus=false;mooreOn=false;trackId='orig';eDefault();eRedraw();save('vertij.track',null);loadTrackRec();drawRec();toast('Traseul inițial');};
el('bClose').onclick=closeSheets;
el('bListen').onclick=function(){if(!soundOn())return;var rt=zones[curZone()].root;
  for(var i=0;i<32;i++)note(rt*hNote(eY[i*2]),.12,.22,'triangle',i*.17,eX[i*2]);};
el('bSnap').onclick=function(){for(var i=0;i<EN;i+=4){var m=(eY[i]+eY[i+1]+eY[i+2]+eY[i+3])/4,q=(Math.floor((m+1)*5)+.5)/5-1;q=Math.max(-.9,Math.min(.9,q));for(var k=0;k<4;k++)eY[i+k]=q;}eRedraw();};
function mooreCurve(order){var s='LFL+F+LFL',i,k;
  for(k=1;k<order;k++){var o='';for(i=0;i<s.length;i++){var ch=s[i];o+=ch==='L'?'-RF+LFL+FR-':ch==='R'?'+LF-RFR-FL+':ch;}s=o;}
  var x=0,y=0,dx=0,dy=1,pts2=[[0,0]];
  for(i=0;i<s.length;i++){var c=s[i];if(c==='F'){x+=dx;y+=dy;pts2.push([x,y]);}else if(c==='+'){var t=dx;dx=dy;dy=-t;}else if(c==='-'){var t2=dx;dx=-dy;dy=t2;}}
  var mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;pts2.forEach(function(p){mnx=Math.min(mnx,p[0]);mxx=Math.max(mxx,p[0]);mny=Math.min(mny,p[1]);mxy=Math.max(mxy,p[1]);});
  var n=pts2.length;for(i=0;i<EN;i++){var f=i/EN*n,i0=Math.floor(f)%n,i1=(i0+1)%n,u=f-Math.floor(f);
    eX[i]=((pts2[i0][0]*(1-u)+pts2[i1][0]*u)-mnx)/(mxx-mnx||1)*1.8-.9;eY[i]=((pts2[i0][1]*(1-u)+pts2[i1][1]*u)-mny)/(mxy-mny||1)*1.8-.9;}}
el('bMoore').onclick=function(){moore=moore%3+1;mooreOn=true;mooreCurve(moore);eRedraw();applyTrack(true);this.textContent='Curbă Moore: ordin '+moore;toast('Curbă Moore de ordin '+moore+': '+Math.pow(4,moore)+' colțuri pe zonă');};
var wantSong=false;
function songTrack(){var d=songBuf.getChannelData(0),seg=Math.floor(d.length/EN),r=[],zc=[],i,k;
  for(i=0;i<EN;i++){var s=0,c=0,st=Math.max(1,Math.floor(seg/4000));for(k=i*seg;k<(i+1)*seg-st;k+=st){s+=d[k]*d[k];if((d[k]<0)!==(d[k+st]<0))c++;}r.push(Math.sqrt(s/(seg/st)));zc.push(c);}
  function nrm(a){var mn=Math.min.apply(null,a),mx=Math.max.apply(null,a),o=[];for(var j=0;j<a.length;j++)o.push((a[j]-mn)/((mx-mn)||1)*2-1);
    var sm=[];for(j=0;j<o.length;j++)sm.push((o[(j+o.length-1)%o.length]+2*o[j]+o[(j+1)%o.length])/4);return sm;}
  var ry=nrm(r),rx=nrm(zc);for(i=0;i<EN;i++){eY[i]=-ry[i]*.9;eX[i]=rx[i]*.8;}
  mooreOn=false;eRedraw();applyTrack(true);toast('Traseul urmează piesa: pasajele tari sunt văile rapide');}
el('bSong').onclick=function(){if(songBuf)songTrack();else{wantSong=true;el('file').click();}};
var tk=load('vertij.track');if(tk&&tk.x&&tk.x.length===EN){for(var ti=0;ti<EN;ti++){eX[ti]=Math.max(-1,Math.min(1,+tk.x[ti]||0));eY[ti]=Math.max(-1,Math.min(1,+(tk.y&&tk.y[ti])||0));}applyTrack(true);}

/* lumi și coduri */
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function worldCode(){var g=[];if(ghost){var st=Math.max(1,Math.round(2/ghostStep));for(var i=0;i<ghost.length;i+=st)g.push(Math.round(ghost[i]));}
  var tr='';try{var rw=(1+lap%3)*1024;for(var q=0;q<128;q++){var ix=(rw+q*8)*4;tr+=String.fromCharCode(GT[ix+3]?Math.max(1,GT[ix]):0,GT[ix+1]);}tr=btoa(tr);}catch(e){tr='';}
  var sb='';for(var qs=0;qs<330;qs+=6){var bv=0;for(var qb=0;qb<6;qb++)bv|=(stars[qs+qb]?1:0)<<qb;sb+=String.fromCharCode(48+bv);}
  var o={v:1,tr:tr,st:sb,sn:(el('stName').value||'').slice(0,30),pa:lineage.pa,gp:lineage.gp,P:P.map(function(x){return Math.round(x*100)/100;}),o:order,c:cus?1:0,s:symN,g:g,
    x:Array.from(eX).map(function(x){return Math.round(x*50);}),y:Array.from(eY).map(function(x){return Math.round(x*50);})};
  var hh=2166136261,js=JSON.stringify(o);for(var qh=0;qh<js.length;qh++){hh^=js.charCodeAt(qh);hh=Math.imul(hh,16777619);}o.id=('0000'+((hh>>>0)%65536).toString(16)).slice(-4);
  return btoa(unescape(encodeURIComponent(JSON.stringify(o))));}
function parseCode(txt){try{var o=JSON.parse(decodeURIComponent(escape(atob(txt.trim()))));return o&&o.v===1?o:null;}catch(e){return null;}}
function linShow(){el('lin').textContent=lineage.pa.length?'Părinți: '+lineage.pa.join(' × ')+(lineage.gp.length?' · bunici: '+lineage.gp.join(', '):''):'';}
function applyCode(txt){var o=parseCode(txt);
  if(!o||!Array.isArray(o.P)||o.P.length!==3||!Array.isArray(o.o)||o.o.length!==NZ)return false;
  var seen={},ok=true;o.o.forEach(function(n){if(typeof n!=='number'||n<0||n>=NZ||n%1||seen[n])ok=false;seen[n]=1;});if(!ok)return false;
  P=o.P.map(function(x){return Math.max(-1,Math.min(1,+x||0));});syncP();order=o.o.slice();
  if(syms.indexOf(o.s)>=0){symN=o.s;}
  if(o.c&&Array.isArray(o.x)&&o.x.length===EN&&Array.isArray(o.y)&&o.y.length===EN){for(var i=0;i<EN;i++){eX[i]=Math.max(-1,Math.min(1,(+o.x[i]||0)/50));eY[i]=Math.max(-1,Math.min(1,(+o.y[i]||0)/50));}applyTrack(true);}
  else{cus=false;trackId='orig';loadTrackRec();}
  if(okGh(o.g,6)&&o.g.every(function(x,i,a){return !i||x>=a[i-1];})){ghost=o.g.slice();ghostStep=2;}
  if(typeof o.tr==='string'&&o.tr.length>40&&o.tr.length<400){try{var ts2=atob(o.tr),rw2=3*1024,any=false;for(var q2=0;q2<1024;q2++){var f2=q2/8,i2=Math.min(126,Math.floor(f2)),u2=f2-i2,a2=ts2.charCodeAt(i2*2),b2=ts2.charCodeAt(i2*2+2),o2=(rw2+q2)*4;
      if(a2&&b2){GT[o2]=Math.round(a2+(b2-a2)*u2);GT[o2+1]=Math.round(ts2.charCodeAt(i2*2+1)*(1-u2)+ts2.charCodeAt(i2*2+3)*u2);GT[o2+3]=255;any=true;}else{GT[o2]=0;GT[o2+1]=0;GT[o2+3]=0;}}
    gtDirty=true;if(any)setTimeout(function(){toast('Urma prietenului e pe traseu');},2500);}catch(e){}}
  lineage={pa:Array.isArray(o.pa)?o.pa.slice(0,2).map(String):[],gp:Array.isArray(o.gp)?o.gp.slice(0,4).map(String):[]};linShow();
  if(typeof o.st==='string'&&o.st.length===55){for(var qs=0;qs<330;qs++)if((o.st.charCodeAt(Math.floor(qs/6))-48)>>(qs%6)&1)GT[qs*4+1]=255;gtDirty=true;
    if(o.sn)setTimeout(function(){toast('Pe cer: constelația „'+String(o.sn).slice(0,30)+'”');},4200);}
  drawRec();jumpTo(60);lapT=0;rec=[];return true;}
el('bWorlds').onclick=function(){openSheet('worlds');};
el('bWorldsClose').onclick=closeSheets;
el('bCodeMake').onclick=function(){el('code').value=worldCode();};
el('bCodeCopy').onclick=function(){var b=this,t=el('code');if(!t.value)t.value=worldCode();
  try{navigator.clipboard.writeText(t.value).then(function(){b.textContent='Copiat';},function(){t.select();b.textContent='Selectat: copiază manual';});}catch(e){t.select();b.textContent='Selectat: copiază manual';}};
el('bCodeApply').onclick=function(){if(applyCode(el('code').value)){closeSheets();toast('Lumea din cod e activă');}else toast('Codul nu e valid');};
function makeWorld(w){var i;
  var h=2166136261;for(var i=0;i<w.length;i++){h^=w.charCodeAt(i);h=Math.imul(h,16777619);}var r=mulberry(h);
  P=[r()*1.2-.6,r()*1-.5,r()*.8-.4];syncP();order=[9,0,1,2,3,10,4,5,6,7,8];
  for(i=NZ-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=order[i];order[i]=order[j];order[j]=t;}
  var a=[r(),r(),r(),r(),r(),r()],f=[1+Math.floor(r()*3),2+Math.floor(r()*4),1+Math.floor(r()*2),3+Math.floor(r()*4)];
  for(i=0;i<EN;i++){var th=i/EN*TAU;eY[i]=.6*Math.sin(f[0]*th+a[0]*6)+.35*Math.sin(f[1]*th+a[1]*6);eX[i]=.6*Math.sin(f[2]*th+a[2]*6)+.3*Math.sin(f[3]*th+a[3]*6);}
  mooreOn=false;applyTrack(true);jumpTo(60);lapT=0;return r;}
el('bWord').onclick=function(){var w=el('word').value.trim().toLowerCase();if(!w){toast('Scrie întâi un cuvânt');return;}makeWorld(w);closeSheets();toast('Lumea „'+w+'”');};
el('bDaily').onclick=function(){var d=new Date(),lb=('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear();
  var r=makeWorld('vertij-zi-'+lb);newCube();for(var i=0;i<3;i++)coords[i]=12+Math.floor(r()*5);story=[];visited=[];addStory();drawScale();shownRoom='';
  score=0;el('score').textContent=0;daily=lb;closeSheets();toast('Cubul zilei '+lb+': aceeași lume pentru toți');};

/* salvare de mutat pe alt dispozitiv */
el('bSaveMake').onclick=function(){var gh={};try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('vertij.ghost.')===0)gh[k.slice(13)]=load(k);}}catch(e){}
  el('code').value=btoa(JSON.stringify({v:2,best:best,track:load('vertij.track'),gh:gh}));};
el('bSaveApply').onclick=function(){var o,cv0=el('code').value.trim();try{o=cv0.length>400000?null:JSON.parse(atob(cv0));}catch(e){o=null;}
  if(!o||o.v!==2||!o.best||typeof o.best.score!=='number'||!isFinite(o.best.score)){toast('Codul nu e o salvare validă');return;}
  best.score=Math.max(best.score,o.best.score);var lp=o.best.laps||{};var lq=cleanLaps(lp);for(var k in lq){if(!best.laps[k]||lq[k]<best.laps[k])best.laps[k]=lq[k];}
  save('vertij.best',best);if(o.gh)for(var g in o.gh){if(KEYRE.test(g)&&okGh(o.gh[g]))save('vertij.ghost.'+g,o.gh[g]);}
  if(o.track&&o.track.x&&o.track.x.length===EN&&o.track.y&&o.track.y.length===EN){for(var i=0;i<EN;i++){eX[i]=Math.max(-1,Math.min(1,+o.track.x[i]||0));eY[i]=Math.max(-1,Math.min(1,+o.track.y[i]||0));}save('vertij.track',{x:Array.from(eX),y:Array.from(eY)});applyTrack(true);}
  loadTrackRec();drawRec();closeSheets();toast('Salvarea a fost adusă');};

/* limbă: traducere în engleză a comenzilor și mesajelor */
var lang='ro',pack=null,PK={};
var VLANGS=[['en','English'],['ro','Română'],['fr','Français'],['it','Italiano'],['es','Español'],['pt','Português'],['de','Deutsch'],['hu','Magyar'],['uk','Українська'],['rmy','Romani čhib'],['tr','Türkçe'],['crh','Qırımtatarca'],['ru','Русский'],['sr','Српски'],['sk','Slovenčina'],['bg','Български'],['hr','Hrvatski'],['el','Ελληνικά'],['yi','ייִדיש'],['cs','Čeština'],['pl','Polski'],['hy','Հայերեն'],['rue','Русиньскый язык'],['sq','Shqip'],['mk','Македонски'],['eo','Esperanto'],['la','Latina']];
var BCP={ro:'ro-RO',en:'en-US',pt:'pt-PT',sr:'sr-RS',el:'el-GR',hy:'hy-AM',yi:'yi',la:'la'};
function bcp(){return BCP[lang]||lang;}
function prep(p){var F=(p.f||[]).slice(),E=p.e||{};for(var k in E)if(k.length>=14&&!/^\s|\s$/.test(k))F.push([k,E[k]]);F.sort(function(a,b){return b[0].length-a[0].length;});return {e:E,f:F};}
window.VL=function(code,p){PK[code]=prep(p);};
VL('en',{"e":{"Frână":"Brake","Salt":"Jump","Pauză":"Pause","Continuă":"Resume","Meniu":"Menu","Joc":"Game","Fractal":"Fractal","Imagine și sunet":"Picture and sound","Zona următoare":"Next zone","Tur de prezentare":"Demo tour","Editor de traseu":"Track editor","Fără amețeală":"No dizziness","Lumi și coduri":"Worlds and codes","Lecția zonei":"Zone lesson","Introducere":"Intro","Scară":"Scale","Undă":"Wave","Răsucire":"Twist","Fractal inițial":"Reset fractal","Mod foto":"Photo mode","Vedere VR alăturată":"Side-by-side VR","Sunet și muzică":"Sound and music","Muzica ta din fișier":"Your music from a file","Altă piesă din fișier":"Another track from a file","Ecran complet":"Full screen","Ascunde comenzile":"Hide controls","Aplică traseul":"Apply track","Ascultă traseul":"Listen to the track","Aliniază la note":"Snap to notes","Traseu din piesa ta":"Track from your song","Traseul inițial":"Original track","Închide":"Close","Fotografiază":"Take photo","Ieși din foto":"Leave photo mode","Salvează imaginea":"Save image","Copiază imaginea":"Copy image","Scrie codul lumii mele":"Write my world code","Copiază":"Copy","Aplică codul":"Apply code","Creează lumea cuvântului":"Create the word world","Scrie codul salvării":"Write save code","Aplică salvarea":"Apply save","Închide și continuă":"Close and resume","Înainte":"Next","Pornește":"Start","Sari peste":"Skip","Sus":"Up","Jos":"Down","Ieși din vot":"Leave vote","Sala alege macazul":"The hall picks the switch","Trei benzi":"Three lanes","Salt, frână, turbo":"Jump, brake, turbo","Numerele camerei":"The room numbers","Rotire 4D":"4D rotation","Iterații":"Iterations","Codul lumii":"World code","Lume dintr-un cuvânt":"World from a word","Dealuri (sus, jos)":"Hills (up, down)","Viraje (stânga jos, dreapta sus)":"Turns (left low, right high)","Catedrala Apollonian":"Apollonian Cathedral","Orașul Menger":"Menger City","Flota Mandelbox":"Mandelbox Fleet","Templele Sierpinski":"Sierpinski Temples","Reciful giroid":"Gyroid Reef","Labirintul de cuburi":"Cube Maze","Grădina Mandelbulb":"Mandelbulb Garden","Julia cuaternionic":"Quaternion Julia","Hipercubul 4D":"4D Hypercube","Orizontul etern":"Eternal Horizon","Atinge stânga sau dreapta ca să schimbi banda. Trage ca să privești în jur.":"Tap left or right to change lane. Drag to look around.","Atinge jumătatea stângă sau dreaptă a ecranului ca să schimbi banda. Culege cristalele: trei de aceeași culoare pornesc caleidoscopul.":"Tap the left or right half of the screen to change lane. Collect crystals: three of one colour start the kaleidoscope.","Butoanele de jos. Sari când șina se întrerupe. Acolo unde șina lipsește mult, zbori liber: tragi cu degetul, poți aluneca pe fractal, dar revino pe mijloc până la capăt.":"The buttons below. Jump where the rail breaks. Where a long stretch is missing you fly free: drag to steer, slide on the fractal if you like, but be back on the centre line by the end.","Dacă unul dintre cele trei numere e prim, camera ascunde o capcană. Suma cifrelor fiecărui număr îți spune unde ești în cub; la macaz alegi ramura care te duce spre margine.":"If one of the three numbers is prime, the room hides a trap. Each number's digit sum tells you where you are in the cube; at a switch, pick the branch that takes you to the edge.","Votează ramura pe care o va lua cursa de pe ecranul mare.":"Vote for the branch the ride on the big screen will take.","Regizor":"Director","Harta cubului":"Cube map","Partitura ecourilor":"Echo score","Cartea pe șină":"Book on rails","Jurnal de reglaj":"Tuning log","Încrucișează cu codul lipit":"Cross with the pasted code","Lume din fotografie":"World from a photo","Proba inginerului":"Engineer's test","Pornește lectura":"Start reading","Oprește":"Stop","Încarcă .txt":"Load .txt","Numele constelației tale":"Your constellation's name","Arpegiu":"Arpeggio","Tobe":"Drums","Bas":"Bass","Creație":"Create","Reglaje":"Settings","Reguli":"Rules","Feluri de a juca":"Ways to play","Sunet":"Sound","Orarul cubului":"Cube timetable","Teoreme pe șină":"Theorems on rails","Totul pe bătaie":"Everything on the beat","Duet cu fantoma":"Duet with the ghost","Cubul zilei":"Cube of the day","Cursa pe auz":"Ride by ear","Atlasul cursei":"Ride atlas","Povestea drumului":"Story of the route","Urma turelor":"Lap trails","Cupolă 180°":"180° dome","Aplică semnătura":"Apply signature","Fragmentele mele":"My fragments","Salvează fragmentele":"Save fragments","Sus +1":"Up +1","Jos −1":"Down −1","Capcană!":"Trap!","Ieși":"Leave","VERTIJ montagne-russe fractal":"VERTIJ fractal roller coaster","Simulare montagne-russe prin fractali":"Roller-coaster simulation through fractals","Camera":"Room","Trei cristale de aceeași culoare pornesc caleidoscopul":"Three crystals of the same colour start the kaleidoscope","Campanie: pornește":"Campaign: start","Mod: normal":"Mode: normal","Viteză 1×":"Speed 1×","Control: atingeri":"Control: taps","Caleidoscop: joc":"Kaleidoscope: game","Simetrie bonus: 6 (×2)":"Bonus symmetry: 6 (×2)","Sală: oprit":"Hall: off","Cubul: cele trei numere ale camerei ascund poziția ta. Suma cifrelor fiecărui număr e o coordonată între 10 și 18; la 10 sau 18 pe orice axă ai ieșit din cub. Fiecare macaz mută o axă: ramura de sus +1, cea de jos −1. Dacă vreunul dintre numere e prim, camera e capcană. Un număr cu suma cifrelor divizibilă cu 3 nu poate fi prim, deci unde toate cele trei coordonate sunt 12 sau 15 camerele sunt sigure. În modul expert capcanele nu se văd: sari peste ele.":"The cube: the room's three numbers hide your position. Each number's digit sum is a coordinate between 10 and 18; at 10 or 18 on any axis you have left the cube. Each switch moves one axis: the upper branch +1, the lower −1. If any of the numbers is prime, the room is a trap. A number whose digit sum is divisible by 3 cannot be prime, so where all three coordinates are 12 or 15 the rooms are safe. In expert mode the traps are invisible: jump over them.","Sală: „gazdă” numără voturile spectatorilor la macaz. „Pilot” și „navigator” împart același vagonet pe două telefoane: pilotul conduce fără să vadă numerele, navigatorul vede doar numerele, alege ramura și rotește lumea 4D.":"Hall: “host” counts the audience's votes at the switch. “Pilot” and “navigator” share the same cart on two phones: the pilot drives without seeing the numbers, the navigator sees only the numbers, picks the branch and rotates the 4D world.","Grădina ta, a unsprezecea lume, crește din felul în care joci: simetria aleasă dă numărul de ramuri, culoarea culeasă cel mai des dă înclinarea și frunzele, lanțurile de trei dau adâncimea.":"Your garden, the eleventh world, grows from the way you play: the symmetry you chose sets the number of branches, the colour you collect most often sets the tilt and the leaves, chains of three set the depth.","Calitate: auto":"Quality: auto","Limbă: română":"Language: English","Muzică: Orizont etern":"Music: Eternal Horizon","Calitatea „cinema” adaugă umbre, reflexii, refracție prin cristale și lumină volumetrică; e gândită pentru laptop și pentru modul foto. În pauză imaginea se netezește singură în câteva secunde.":"“Cinema” quality adds shadows, reflections, refraction through crystals and volumetric light; it is meant for laptops and photo mode. When paused, the picture smooths itself out over a few seconds.","Control „volan”: ții degetul în jumătatea de jos a ecranului și îl miști stânga-dreapta. Merge și un gamepad: maneta stângă pentru bandă, A salt, declanșatoarele frână și turbo.":"“Wheel” control: hold your finger on the lower half of the screen and move it left and right. A gamepad works too: left stick for the lane, A to jump, triggers for brake and turbo.","Două degete: depărtezi sau apropii pentru câmpul vizual, rotești ca să învârți oglinzile caleidoscopului. Tastatură: săgeți stânga/dreapta pentru bandă, sus turbo, jos frână, Enter salt, spațiu pauză.":"Two fingers: pinch to change the field of view, twist to spin the kaleidoscope mirrors. Keyboard: left/right arrows for lane, up turbo, down brake, Enter jump, space pause.","Desenează cu degetul profilul unei zone de 1,2 km; se repetă în fiecare zonă. Traseul e netezit și pantele prea abrupte sunt îndulcite.":"Draw with your finger the profile of a 1.2 km zone; it repeats in every zone. The track is smoothed and slopes that are too steep are softened.","Semnătură: scrie un cuvânt de mână; linia lui devine șina, văzută din față":"Signature: write a word by hand; its line becomes the rail, seen from the front","Curbă Moore: ordin 1":"Moore curve: order 1","Dealurile sunt și melodie: înălțimea dă nota, virajul dă partea din care se aude. Curba Moore e varianta închisă a curbei Hilbert și crește cu un ordin la fiecare tur.":"The hills are also a melody: height gives the note, the turn gives the side it is heard from. The Moore curve is the closed variant of the Hilbert curve and grows by one order every lap.","Codul conține traseul, forma fractalilor, ordinea zonelor și fantoma ta. Trimite-l cuiva; cine îl aplică primește aceeași cursă. Codul salvării mută recordurile și traseul tău pe alt dispozitiv.":"The code holds the track, the shape of the fractals, the order of the zones and your ghost. Send it to someone; whoever applies it gets the same ride. The save code moves your records and your track to another device.","apare în codul lumii":"appears in the world code","un nume sau un cuvânt":"a name or a word","Mută glisorul: la 1 vezi forma de pornire, iar fiecare pas adaugă un nivel de detaliu.":"Move the slider: at 1 you see the starting shape, and each step adds a level of detail.","Povestea se scrie din camerele prin care treci. Ia un macaz ca să înceapă.":"The story is written from the rooms you pass through. Take a switch to begin.","Fiecare frază se leagă din trei bucăți, alese de coordonatele X, Y și Z: 9 rânduri de loc, 9 de întâmplare, 9 de urmare. Scrie-le pe ale tale, câte una pe rând.":"Each sentence is joined from three pieces, picked by the X, Y and Z coordinates: 9 lines of place, 9 of event, 9 of aftermath. Write your own, one per line.","Lipește un text sau încarcă un fișier .txt. E rostit în timpul cursei: propozițiile scurte grăbesc șina, replicile de dialog aleg ramura de sus la macaz, un capitol nou schimbă lumea.":"Paste a text or load a .txt file. It is read aloud during the ride: short sentences speed up the rail, lines of dialogue pick the upper branch at a switch, a new chapter changes the world.","Lipește aici textul tău":"Paste your text here","Navigator: aștept pilotul…":"Navigator: waiting for the pilot…","Suma cifrelor fiecărui număr e o coordonată între 10 și 18. La 10 sau 18 ieșiți din cub. Un număr prim înseamnă capcană.":"Each number's digit sum is a coordinate between 10 and 18. At 10 or 18 you leave the cube. A prime number means a trap.","Orchestra sălii: pornește sau oprește un strat din muzica de pe ecranul mare.":"Hall orchestra: turn a layer of the big-screen music on or off.","Pad":"Pad","Fotografia făcută în VERTIJ":"Photo taken in VERTIJ","Ține apăsat pe imagine ca să o salvezi sau să o trimiți.":"Press and hold the image to save or send it.","Progres pe traseu":"Track progress","Turbo":"Turbo","Înapoi 5 s":"Back 5 s","Browserul acesta nu poate porni WebGL, așa că simularea nu se poate desena. Încearcă într-un browser actualizat, cu accelerarea grafică pornită.":"This browser cannot start WebGL, so the simulation cannot be drawn. Try an up-to-date browser with graphics acceleration turned on.","Garnitura apoloniană: spațiul e răsturnat prin sfere (inversiune), iar și iar. Fiecare inversiune umple golurile cu sfere mai mici, tangente între ele.":"The Apollonian gasket: space is flipped through spheres (inversion), again and again. Each inversion fills the gaps with smaller spheres, tangent to one another.","Buretele lui Menger: scoți din cub o cruce centrală și repeți în fiecare dintre cele 20 de cuburi rămase. Volumul tinde la zero, suprafața la infinit.":"The Menger sponge: remove a central cross from the cube and repeat in each of the 20 remaining cubes. The volume tends to zero, the surface to infinity.","Mandelbox: punctul e îndoit ca într-o cutie cu oglinzi, apoi răsturnat printr-o sferă, mărit și deplasat. Opt repetări dau orașul de pereți și turnuri.":"Mandelbox: the point is folded as in a box of mirrors, then flipped through a sphere, scaled up and shifted. Eight repetitions give the city of walls and towers.","Piramida lui Sierpinski în varianta pliată: spațiul e oglindit spre un colț și dublat. Rotirea mică de la fiecare pas o transformă din piramidă în templu.":"The Sierpinski pyramid in its folded version: space is mirrored toward a corner and doubled. The small rotation at each step turns it from a pyramid into a temple.","Giroidul e o suprafață minimală care împarte spațiul în două labirinturi egale. Aici sunt trei giroide la scări diferite, săpate unul în altul. Glisorul de iterații nu îl schimbă.":"The gyroid is a minimal surface that splits space into two equal mazes. Here are three gyroids at different scales, carved into one another. The iterations slider does not change it.","O rețea de camere identice, repetată prin restul împărțirii la 14. Nu e fractal: e structura din care vin numerele camerelor.":"A lattice of identical rooms, repeated through the remainder of division by 14. It is not a fractal: it is the structure the room numbers come from.","Mandelbulb: ridicarea la puterea a opta înseamnă că unghiurile se înmulțesc cu 8, iar raza se ridică la a opta. De aici vin cele opt rânduri de muguri.":"Mandelbulb: raising to the eighth power means the angles are multiplied by 8 while the radius is raised to the eighth. That is where the eight rows of buds come from.","Mulțimea Julia cu numere cuaternionice. Vedem o felie 3D dintr-o formă 4D, iar constanta c se plimbă încet, de aceea forma se topește și se reface.":"The Julia set with quaternion numbers. We see a 3D slice of a 4D shape, and the constant c drifts slowly, which is why the shape melts and re-forms.","Singura lume care nu e fractal: o mare oglindă, turnuri conice și un soare la orizont. Șina merge mereu spre el și nu îl ajunge niciodată, fiindcă soarele e desenat pe cer, nu în spațiu.":"The only world that is not a fractal: a great mirror, conical towers and a sun on the horizon. The rail always heads toward it and never reaches it, because the sun is painted on the sky, not placed in space.","Grădina ta":"Your garden","Un arbore fractal: fiecare ramură naște N ramuri mai mici. N e simetria pe care ai ales-o la caleidoscop, înclinarea vine din culoarea de cristal culeasă cel mai des, iar numărul de niveluri crește cu lanțurile de trei pe care le-ai făcut.":"A fractal tree: each branch gives birth to N smaller ones. N is the symmetry you chose in the kaleidoscope, the tilt comes from the crystal colour you collected most often, and the number of levels grows with the chains of three you made.","Într-o cameră fără umbre":"In a room without shadows","Sub un tavan care respira":"Under a ceiling that breathed","Lângă o trapă încă rece":"Beside a hatch still cold","Pe o podea de sticlă neagră":"On a floor of black glass","Între patru pereți identici":"Between four identical walls","Într-un coridor care se închidea în urmă":"In a corridor that closed behind me","Acolo unde lumina venea de jos":"Where the light came from below","Într-o cameră care tocmai sosise":"In a room that had just arrived","La marginea unde pereții se subțiau":"At the edge where the walls grew thin","am numărat cifrele până au ieșit egale":"I counted the digits until they came out equal","am auzit șina cântând singură":"I heard the rail singing by itself","cineva lăsase un cristal neatins":"someone had left a crystal untouched","numerele s-au schimbat cât am clipit":"the numbers changed while I blinked","am ales fără să știu de ce":"I chose without knowing why","am recunoscut drumul dintr-un tur mai vechi":"I recognised the road from an older lap","oglinzile au arătat șase dintre mine":"the mirrors showed six of me","un număr prim aștepta pe ușă":"a prime number waited at the door","am rotit lumea până s-a deschis":"I turned the world until it opened","și am înțeles că cubul nu doarme":"and I understood that the cube never sleeps","iar cineva, undeva, a notat asta":"and someone, somewhere, wrote that down","și camera următoare era deja altundeva":"and the next room was already somewhere else","așa că am mers mai departe":"so I kept going","și frica a rămas cu o cameră în urmă":"and the fear stayed one room behind","iar suma a ieșit, în sfârșit, altfel":"and the sum, at last, came out differently","și pentru o clipă am știut unde sunt":"and for a moment I knew where I was","iar liniștea a ținut exact trei bătăi":"and the silence lasted exactly three beats","și ieșirea a părut mai aproape":"and the exit seemed closer","capcană":"trap","Benzile":"Lanes","Lanțul":"The chain","lanț":"chain","Saltul și zborul":"Jump and flight","Macazul":"The switch","Numerele":"The numbers","Ieșirea":"The exit","ieșire":"exit","Orarul":"The timetable","Teorema":"The theorem","teoremă":"theorem","A patra dimensiune":"The fourth dimension","Simetria":"Symmetry","Expert":"Expert","capcană-expert":"expert trap","capcană-cub":"cube trap","capcană-laser":"laser trap","capcană-pereți":"wall trap","Sunetul nu poate porni în acest browser":"Sound cannot start in this browser","înclinare":"tilt","gazdă":"host","Nu ai drept de vot pe această pagină: cere rol de colaborator.":"You have no voting rights on this page: ask for the collaborator role.","Votul nu a plecat. Încearcă din nou.":"The vote was not sent. Try again.","Votul nu poate fi trimis din această vizualizare.":"The vote cannot be sent from this view.","Am nevoie de 27 de rânduri: 9 de loc, 9 de întâmplare, 9 de urmare":"I need 27 lines: 9 of place, 9 of event, 9 of aftermath","Atlasul nu a putut fi făcut":"The atlas could not be made","Nu ai drept de navigator: cere rol de colaborator.":"You have no navigator rights: ask for the collaborator role.","Mesajul nu a plecat.":"The message was not sent.","Legătura nu e disponibilă în această vizualizare.":"The link is not available in this view.","Încă nu s-a întâmplat nimic de notat. Joacă o cursă și revino.":"Nothing worth noting has happened yet. Play a ride and come back.","Turul de acum":"This lap","Notele culese într-un tur se aud din nou, la același loc, în următoarele trei.":"The notes collected in one lap are heard again, in the same place, in the next three.","Trece limita de 4 g: încearcă să scazi timpul.":"Over the 4 g limit: try to lower the time.","Depășește limita de 4 g: îndulcește dealul sau virajul de acolo.":"Over the 4 g limit: soften the hill or the turn there.","Nu ai drept să cânți pe această pagină: cere rol de colaborator.":"You have no right to play on this page: ask for the collaborator role.","Curba Hilbert":"Hilbert curve","Apoi peretele s-a deschis și cubul a rămas în urmă.":"Then the wall opened and the cube was left behind.","buclă":"loop","Ai ieșit din cub! +2000":"You left the cube! +2000","Marginea cubului":"Cube edge","Salt reușit +300":"Clean jump +300","Aluneci pe fractal +20":"Sliding on the fractal +20","Aterizare reușită +400":"Clean landing +400","Bucla":"The loop","Calitate: eco":"Quality: eco","Caleidoscop":"Kaleidoscope","Înapoi 5 s (":"Back 5 s (","Fotografia nu a putut fi făcută":"The photo could not be taken","Cameră nouă +150":"New room +150","Aproape de marginea cubului":"Close to the edge of the cube","Pornește nivelul":"Start level","Obiectiv:":"Objective:","Nivel trecut":"Level cleared","Capitol trecut":"Chapter cleared","Făptură pe stânga": "Creature on the left", "Făptură pe dreapta": "Creature on the right","Te-a atins făptura capitolului: −100": "The chapter’s creature touched you: −100","Cod sală":"Hall code","Cod nou":"New code","Arată codul QR":"Show QR code","Releu":"Relay","În afara lui Claude, sala leagă dispozitivele printr-un releu (implicit ntfy.sh): alege un cod, apoi deschide pe celelalte telefoane legătura sau codul QR. Pe aceeași rețea, mesajele merg apoi direct între dispozitive. Prin releu trec doar voturile și comenzile, fără date despre tine.":"Outside Claude, the hall links devices through a relay (ntfy.sh by default): pick a code, then open the link or the QR code on the other phones. On the same network, messages then travel directly between devices. Only votes and commands pass through the relay, with no data about you.","Scanează ca să intri în sală":"Scan to join the hall","Cod QR":"QR code","Spectator":"Spectator","Navigator":"Navigator","Copiază legătura":"Copy link","Releul nu răspunde":"The relay is not responding","Limita releului public a fost atinsă. Folosește propriul releu.":"The public relay’s limit has been reached. Use your own relay.","Scrie codul sălii primit de la gazdă sau apasă „Cod nou”.":"Type the hall code you got from the host, or press “New code”.","Releul trebuie să înceapă cu https://":"The relay must start with https://","Legătură copiată":"Link copied","Sală: se conectează…":"Hall: connecting…","Sală: prin releu":"Hall: via relay","Sală: legătură directă":"Hall: direct link","Ecoul Stringurilor: pornește":"Ecoul Stringurilor: start","Ecoul Stringurilor: continuă nivelul":"Ecoul Stringurilor: continue level","Ecoul Stringurilor: nivelul":"Ecoul Stringurilor: level","(oprește)":"(stop)","Ecoul Stringurilor s-a oprit: joc liber":"Ecoul Stringurilor stopped: free play","Ai străbătut toate dimensiunile din Ecoul Stringurilor":"You have crossed all the dimensions of Ecoul Stringurilor"},"f":[["Campanie: continuă capitolul ","Campaign: continue chapter "],["Campanie: capitolul ","Campaign: chapter "],[" (oprește)"," (stop)"],["Capitol trecut","Chapter passed"],["Campanie încheiată: de acum e joc liber","Campaign finished: free play from now on"],["Campania s-a oprit: joc liber","Campaign stopped: free play"],["Capitolul ","Chapter "],[": Benzile",": Lanes"],[": Lanțul",": The chain"],[": Saltul și zborul",": Jump and flight"],[": Macazul",": The switch"],[": Numerele",": The numbers"],[": Ieșirea",": The exit"],[": Orarul",": The timetable"],[": Teorema",": The theorem"],[": A patra dimensiune",": The fourth dimension"],[": Simetria",": Symmetry"],["culege 12 cristale","collect 12 crystals"],["fă două lanțuri de trei cristale de aceeași culoare","make two chains of three same-colour crystals"],["reușește două salturi sau aterizări","land two jumps or flights"],["ia ramura de sus la un macaz (banda stângă)","take the upper branch at a switch (left lane)"],["treci de 4 camere cu număr prim fără să fii lovit","pass 4 prime-number rooms without being hit"],["ieși din cub: du o coordonată la 18","leave the cube: bring a coordinate to 18"],["treci de 6 capcane cu orarul pornit","pass 6 traps with the timetable on"],["prinde 10 cristale corecte într-o teoremă","catch 10 correct crystals in a theorem"],["deschide 3 porți 4D în Hipercub","open 3 4D gates in the Hypercube"],["culege 4 cristale într-un caleidoscop cu 12 oglinzi","collect 4 crystals in a 12-mirror kaleidoscope"],["sari peste 3 capcane invizibile","jump over 3 invisible traps"],["Regizorul: te avertizez mai devreme la salturi","Director: I will warn you earlier before jumps"],["Regizorul: pornesc orarul cubului","Director: starting the cube timetable"],["Regizorul: opresc orarul","Director: stopping the timetable"],["Regizorul: capcanele sună înainte să ajungi","Director: traps now sound before you reach them"],["Regizorul: pornesc teoremele","Director: starting the theorems"],["Regizorul: măresc ritmul","Director: picking up the pace"],["Regizorul: încetinesc puțin","Director: slowing down a little"],["Regizorul: ritm obișnuit","Director: normal pace"],["Regizorul potrivește cursa după cum joci","The director fits the ride to how you play"],["Regizorul s-a oprit","Director off"],["Înapoi cinci secunde","Back five seconds"],["Nu pot derula peste linia de start","Cannot rewind across the start line"],["Telefonul nu ține pasul: am trecut pe calitatea eco","The phone cannot keep up: switched to eco quality"],["Am trecut pe o variantă mai simplă a imaginii","Switched to a simpler picture"],["S-a născut o lume cu doi părinți","A world with two parents was born"],["Lipește întâi codul celeilalte lumi","Paste the other world's code first"],["Lumea din fotografie: culorile și relieful vin din ea","World from the photo: its colours and relief come from it"],["Fotografia nu a putut fi citită","The photo could not be read"],["Pe cer: constelația „","In the sky: the constellation “"],["Lectura începe: ","Reading starts: "],[" propoziții"," sentences"],["Sfârșitul lecturii","End of the reading"],["Lectura s-a oprit","Reading stopped"],["Lipește întâi un text","Paste a text first"],["Părinți: ","Parents: "],[" · bunici: "," · grandparents: "],["Sală: pilot","Hall: pilot"],["Sală: navigator","Hall: navigator"],["Orar: capcanele se mută la fiecare 8 secunde","Timetable: traps move every 8 seconds"],["Orarul s-a oprit","Timetable stopped"],["Teoreme: ciur, Collatz și Fibonacci, pe rând, în zone","Theorems: sieve, Collatz and Fibonacci, zone by zone"],["Teoremele s-au oprit","Theorems stopped"],["Teoremă trecută: ","Theorem passed: "],["ciurul lui Eratostene","the sieve of Eratosthenes"],["șirul Collatz","the Collatz sequence"],["șirul Fibonacci","the Fibonacci sequence"],["Ciur: ","Sieve: "],[" (culege doar numerele prime)"," (collect primes only)"],[" (par la stânga, impar la dreapta)"," (even left, odd right)"],[" nu e prim: "," is not prime: "],["Cristalele cad pe bătaie când muzica e pornită","Crystals land on the beat when music is on"],["Viteza nu mai urmează ritmul","Speed no longer follows the beat"],["Duet: cristalele culese de fantomă lipsesc","Duet: crystals the ghost took are gone"],["Duetul începe după primul tur complet","The duet starts after your first full lap"],["Duetul s-a oprit","Duet stopped"],["Proiecție pentru cupolă, 180 de grade","Dome projection, 180 degrees"],["Imagine obișnuită","Normal picture"],["Cursa pe auz: ascultă din ce parte vine cristalul","Ride by ear: listen for the side the crystal comes from"],["Imaginea a revenit","The picture is back"],["Cubul zilei ","Cube of the day "],[": aceeași lume pentru toți",": the same world for everyone"],["Pilot: numerele le vede doar navigatorul","Pilot: only the navigator sees the numbers"],["Navigatorul a ales sus","The navigator chose up"],["Navigatorul a ales jos","The navigator chose down"],["Navigatorul: capcană!","Navigator: trap!"],["Șina are acum forma scrisului tău","The rail now has the shape of your handwriting"],["Scrie întâi ceva în caseta de semnătură","Write something in the signature box first"],[" mutare în "," shift in "],["Zbor liber","Free flight"],["Fragmentele tale sunt salvate","Your fragments are saved"],["Am nevoie de 27 de rânduri","I need 27 lines"],["Urma prietenului e pe traseu","Your friend's trail is on the track"],["Mod: relaxare","Mode: relaxed"],["Mod: provocare","Mode: challenge"],["Mod: ","Mode: "],["Viteză ","Speed "],["Caleidoscop: oprit","Kaleidoscope: off"],["Caleidoscop: ","Kaleidoscope: "],["Control: volan","Control: wheel"],["Control: înclinare","Control: tilt"],["Simetrie bonus: ","Bonus symmetry: "],["Sală: gazdă","Hall: host"],["Sală: spectator","Hall: audience"],["Calitate: ","Quality: "],["Muzică: după dealuri","Music: follows the hills"],["Curbă Moore: ordin ","Moore curve: order "],["Curba Hilbert, ordin ","Hilbert curve, order "],["Curba Hilbert în față","Hilbert curve ahead"],["Curba Hilbert parcursă: ","Hilbert curve done: "],[" celule"," cells"],["Camera ","Room "],["Scara ","Scale "],[" · cub "," · cube "],["Record ","Best "],[" · tur "," · lap "],["Fantomă ","Ghost "],["Voturi: ","Votes: "],[" sus · "," up · "],[" jos"," down"],["Macaz în față: alege banda","Switch ahead: pick a lane"],["Macaz pe axa ","Switch on axis "],[": sus +1, jos −1",": up +1, down −1"],["Axa ","Axis "],["Sala a ales sus","The hall chose up"],["Sala a ales jos","The hall chose down"],["Gol în șină: sari!","Gap in the rail: jump!"],["Șina se termină: zbori liber și revino pe mijloc!","The rail ends: fly free and come back to the centre!"],["Salt reușit","Clean jump"],["Ai ratat saltul","You missed the jump"],["Aterizare reușită","Clean landing"],["Aterizare ratată","Missed landing"],["Aluneci pe fractal","Sliding on the fractal"],["Buclă verticală!","Vertical loop!"],["Capcană: ","Trap: "],[" e putere de număr prim"," is a prime power"],[" e număr prim"," is prime"],[": capcană evitată",": trap avoided"],["Poartă 4D închisă: rotește lumea","4D gate closed: rotate the world"],[": o singură felie e adevărată",": only one slice is real"],["Caleidoscop ×","Kaleidoscope ×"],["Joc terminat: ","Game over: "],["Ai ieșit din cub!","You left the cube!"],["Camere sigure: niciun număr de aici nu poate fi prim","Safe rooms: no number here can be prime"],["Cub nou","New cube"],["Turul ","Lap "],[": ai coborât la scara ",": you descended to scale "],["Relaxare: fără capcane","Relaxed: no traps"],["Provocare: trei vieți","Challenge: three lives"],["Expert: capcanele nu se văd, sari peste ele","Expert: traps are invisible, jump over them"],["Mod normal","Normal mode"],["Fără rotiri, bucle și caleidoscop","No rolls, loops or kaleidoscope"],["Rotirile au revenit","Rolls are back"],["Traseul tău e activ","Your track is active"],["Lumea din cod e activă","The coded world is active"],["Codul nu e valid","The code is not valid"],["Codul nu e o salvare validă","The code is not a valid save"],["Salvarea a fost adusă","Save imported"],["Scrie întâi un cuvânt","Type a word first"],["Fractalii pulsează pe muzica ta","The fractals pulse to your music"],["Fișierul nu a putut fi redat","The file could not be played"],["Traseul urmează piesa: pasajele tari sunt văile rapide","The track follows the song: loud parts are the fast valleys"],["Senzorul de înclinare nu răspunde aici: am trecut pe volan","The tilt sensor does not respond here: switched to wheel"],["Modul sală nu e disponibil în această vizualizare","Hall mode is not available in this view"],["Ai votat: sus","You voted: up"],["Ai votat: jos","You voted: down"],[". Poți schimba până la macaz.",". You can change it until the switch."],["Lumea „","World “"],["Curbă Moore de ordin ","Moore curve of order "],[" colțuri pe zonă"," corners per zone"],["Copiată","Copied"],["Copiat","Copied"],["Salvată","Saved"],["Selectat: copiază manual","Selected: copy by hand"],["Copierea e blocată aici","Copying is blocked here"],["Salvarea nu merge aici","Saving does not work here"],["tur ","lap "],[": capcană evitată +150",": trap avoided +150"],[" nu e prim: −100"," is not prime: −100"],["Control: ","Control: "],[" · următorul macaz: axa "," · next switch: axis "],["Sală: ","Hall: "],["Ai votat: ","You voted: "],[" · ieșit din cub"," · left the cube"],["Drumul prin cub: ","Path through the cube: "],["eveniment\tîncercări\treușite\t%\tviteză medie km/h\n","event\tattempts\tsuccesses\t%\taverage speed km/h\n"],["Acum ","Now "],[" tur"," lap"],[" tururi"," laps"],[" note):\n"," notes):\n"],["Ai văzut ","You saw "],["Proba inginerului: apăsare maximă ","Engineer's test: peak load "],[" g la metrul "," g at metre "],[", zonă parcursă în ",", zone completed in "],["VERTIJ · cubul zilei ","VERTIJ · cube of the day "],[" celule +500"," cells +500"],["Sala a ales ","The hall chose "],["Navigatorul a ales ","The navigator chose "],["Collatz: ","Collatz: "],["Fibonacci: ","Fibonacci: "],["Camere noi: ","New rooms: "],["p → p · s / |p|²   (după pliere în celulă)","p → p · s / |p|²   (after folding into the cell)"],["z → s · sferă(cutie(z)) + c","z → s · sphere(box(z)) + c"],["p → 2·|p| − vârf, cu o mică rotire","p → 2·|p| − apex, with a slight rotation"],["cameră = celulă mod 14, trapă pe fiecare față","room = cell mod 14, a trapdoor on every face"],["z → z⁸ + c   (în coordonate sferice)","z → z⁸ + c   (in spherical coordinates)"],["q → q² + c   (q cu patru componente)","q → q² + c   (q with four components)"],["felie 3D prin fețele unui cub 4D rotit","3D slice through the faces of a rotated 4D cube"],["Un tesseract are 24 de fețe pătrate. Tăiat cu spațiul nostru, lasă segmente; când îl rotești în a patra dimensiune, segmentele alunecă, apar și dispar.","A tesseract has 24 square faces. Cut by our space, it leaves segments; when you rotate it in the fourth dimension, the segments slide, appear and vanish."],["mare: y = −40 + valuri   ·   soarele: mereu în față","sea: y = −40 + waves   ·   sun: always ahead"],["ramură → N ramuri, rotite și micșorate de 1,45 ori","branch → N branches, rotated and shrunk by a factor of 1.45"],["ieșit din cub","left the cube"],[" din 729 de camere. Marginile, cu albastru, sunt ieșirile. Fiecare felie e un nivel Z; X merge spre dreapta, Y în sus."," of 729 rooms. The edges, in blue, are the exits. Each slice is a Z level; X goes right, Y goes up."]]});
function trS(t){if(!pack)return t;var k=t.trim();if(!k)return t;var e=pack.e[k];if(e!==undefined&&Object.prototype.hasOwnProperty.call(pack.e,k))return t.replace(k,function(){return e;});
  var F=pack.f,used=[],hits=[];for(var i=0;i<F.length;i++){var a=F[i][0],p=-1,from=0;while((p=t.indexOf(a,from))>=0){var ok=true;for(var j=0;j<used.length;j++)if(p<used[j][1]&&p+a.length>used[j][0]){ok=false;break;}if(ok){used.push([p,p+a.length]);hits.push([p,a.length,F[i][1]]);}from=p+a.length;}}
  if(!hits.length)return t;hits.sort(function(a,b){return a[0]-b[0];});var o='',pos=0;for(var h=0;h<hits.length;h++){o+=t.slice(pos,hits[h][0])+hits[h][2];pos=hits[h][0]+hits[h][1];}return o+t.slice(pos);}
var TRC={},TRN=0;
function trC(t){var r=TRC[t];if(r===undefined){r=trS(t);if(TRN>4000){TRC={};TRN=0;}TRC[t]=r;TRN++;}return r;}
function trNode(n){if(!pack)return;if(n.__tr===n.data)return;n.__ro=n.data;var t=trC(n.data);n.__tr=t;if(t!==n.data)n.data=t;}
function walk(root,fn){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;while((n=w.nextNode())){var pn=n.parentNode&&n.parentNode.nodeName;if(pn!=='SCRIPT'&&pn!=='STYLE'&&pn!=='TEXTAREA'&&pn!=='OPTION')fn(n);}}
var ATT=['placeholder','title','aria-label','alt'];
function trAttrs(root){var L=root.nodeType===1?[root].concat([].slice.call(root.querySelectorAll('[placeholder],[title],[aria-label],[alt]'))):[];L.forEach(function(x){ATT.forEach(function(a){var v=x.getAttribute&&x.getAttribute(a);if(!v)return;x.__oa=x.__oa||{};var o=x.__oa[a];if(o&&o.t===v)return;var t=trC(v);x.__oa[a]={o:v,t:t};if(t!==v)x.setAttribute(a,t);});});}
function untrAttrs(){[].forEach.call(document.querySelectorAll('[placeholder],[title],[aria-label],[alt]'),function(x){if(!x.__oa)return;for(var a in x.__oa){if(x.getAttribute(a)===x.__oa[a].t)x.setAttribute(a,x.__oa[a].o);}x.__oa=null;});}
try{new MutationObserver(function(ms){if(!pack)return;ms.forEach(function(m){if(m.type==='characterData')trNode(m.target);else if(m.type==='attributes'){trAttrs(m.target);}else for(var i=0;i<m.addedNodes.length;i++){var a=m.addedNodes[i];if(a.nodeType===3)trNode(a);else if(a.nodeType===1){walk(a,trNode);trAttrs(a);}}});}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATT});}catch(e){}
function setLangUI(code){document.documentElement.lang=code;document.documentElement.dir=code==='yi'?'rtl':'ltr';var s=el('selLang');if(s)s.value=code;}
var wantL='',LDG={};
function applyLang(code,cb){wantL=code;
  if(code==='ro'){pack=null;lang='ro';walk(document.body,function(n){if(n.__ro!==undefined&&n.__tr===n.data)n.data=n.__ro;n.__ro=undefined;n.__tr=undefined;});untrAttrs();TRC={};TRN=0;setLangUI('ro');save('vertij.lang','ro');if(cb)cb();return;}
  if(!PK[code]){if(LDG[code])return;LDG[code]=1;var sc=document.createElement('script');sc.src='lang/'+code+'.js';sc.onload=function(){delete LDG[code];if(PK[code]){if(wantL===code)applyLang(code,cb);}else toast('Language pack empty');};sc.onerror=function(){delete LDG[code];toast('Language pack unavailable offline');setLangUI(lang);};document.head.appendChild(sc);return;}
  if(pack){walk(document.body,function(n){if(n.__ro!==undefined&&n.__tr===n.data)n.data=n.__ro;n.__ro=undefined;n.__tr=undefined;});untrAttrs();}
  pack=PK[code];lang=code;TRC={};TRN=0;walk(document.body,trNode);trAttrs(document.body);setLangUI(code);save('vertij.lang',code);if(cb)cb();}
(function(){var s=el('selLang');if(!s)return;VLANGS.forEach(function(v){var o=document.createElement('option');o.value=v[0];o.textContent=v[1];s.appendChild(o);});s.value='ro';s.onchange=function(){applyLang(this.value);};})();

/* lecția zonei */
function drawLesson(){var Z=zones[curZone()];el('lesT').textContent=Z.n;el('lesF').textContent=Z.f;el('lesP').textContent=Z.t;el('itSl').max=Z.it;el('itSl').value=Z.it;itMax=99;}
el('bLesson').onclick=function(){drawLesson();openSheet('lesson');setPause(true);};
el('itSl').addEventListener('input',function(){var m=+this.max,vv=+this.value;itMax=vv>=m?99:vv;});
el('bLesClose').onclick=function(){itMax=99;closeSheets();setPause(false);};

/* introducere */
var IN=[['Trei benzi','Atinge jumătatea stângă sau dreaptă a ecranului ca să schimbi banda. Culege cristalele: trei de aceeași culoare pornesc caleidoscopul.'],
 ['Salt, frână, turbo','Butoanele de jos. Sari când șina se întrerupe. Acolo unde șina lipsește mult, zbori liber: tragi cu degetul, poți aluneca pe fractal, dar revino pe mijloc până la capăt.'],
 ['Numerele camerei','Dacă unul dintre cele trei numere e prim, camera ascunde o capcană. Suma cifrelor fiecărui număr îți spune unde ești în cub; la macaz alegi ramura care te duce spre margine.']],inI=0;
function showIntro(i){inI=i;el('inT').textContent=IN[i][0];el('inP').textContent=IN[i][1];el('bInNext').textContent=i===2?'Pornește':'Înainte';el('intro').classList.add('open');paused=true;}
function endIntro(){el('intro').classList.remove('open');save('vertij.intro',1);setPause(false);if(typeof ecAuto==='function')ecAuto();}
el('bInNext').onclick=function(){if(inI<2)showIntro(inI+1);else endIntro();};
el('bInSkip').onclick=endIntro;
el('bIntro').onclick=function(){closeSheets();showIntro(0);};

/* sala alege macazul */
var room=null,hall=0,votes={},halls=['oprit','gazdă','spectator','pilot','navigator'],myVote=0;
/* Sala în fișierul de sine stătător: aceeași interfață ca room-ul de artefact (on/emit).
   Dispozitivele se găsesc printr-un releu compatibil ntfy (implicit ntfy.sh, subiectul „vertij-COD”); pe aceeași rețea trec apoi pe un canal WebRTC direct.
   Gazda și pilotul sunt ancore: spectatorii și navigatorul le trimit oferta. Filele aceluiași browser se aud și prin BroadcastChannel. */
var alone=false;
function rid(n){var a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',o='',u=new Uint8Array(n),i;try{crypto.getRandomValues(u);}catch(e){for(i=0;i<n;i++)u[i]=Math.floor(Math.random()*256);}for(i=0;i<n;i++)o+=a.charAt(u[i]%a.length);return o;}
function hallSt(t){el('hallSt').textContent=t;}
function roomBind(r){
    r.on('nav',function(m){var d=m&&m.data;if(hall!==3||!d)return;if(typeof d.w==='number'&&d.w>=0&&d.w<=6.3)wAng=d.w;if(d.br===1||d.br===-1)navBr=d.br;
      if(d.warn===1){if(!calm){el('flash').style.opacity=rmo?.15:.4;setTimeout(function(){el('flash').style.opacity=0;},200);}toast('Navigatorul: capcană!');}},function(){});
    r.on('st',function(m){var d=m&&m.data;if(hall!==4||!d||d.n==null||d.z==null||d.ax==null)return;el('navN').textContent=String(d.n).slice(0,20);el('navZ').textContent=String(d.z).slice(0,40)+' · următorul macaz: axa '+String(d.ax).slice(0,1);},function(){});
    r.on('orch',function(m){var d=m&&m.data;if(hall===1&&d&&Array.isArray(d.l)&&d.l.length===4&&typeof m.peer==='string'&&(orchV[m.peer]!==undefined||Object.keys(orchV).length<64))orchV[m.peer]=d.l.map(function(x){return x?1:0;});},function(){});
    r.on('vote',function(m){var vv=m&&m.data&&m.data.v;if(hall===1&&(vv===1||vv===-1)&&typeof m.peer==='string'&&(votes[m.peer]!==undefined||Object.keys(votes).length<64)){votes[m.peer]=vv;}},function(){});}
function mkRoom(code,relay){
  var me=rid(10),H=Object.create(null),seen=Object.create(null),seenN=0,pcs=Object.create(null),dcs=Object.create(null),peers=Object.create(null),closed=false,ok=false,q=Object.create(null),qT=0,rT=0,es=null,bc=null,url=relay.replace(/\/+$/,'')+'/vertij-'+code;
  function anchor(){return hall===1||hall===3;}
  function parse(t){if(typeof t!=='string'||t.length>12000)return null;try{return JSON.parse(t);}catch(x){return null;}}
  function direct(){for(var k in dcs)if(dcs[k].readyState==='open')return true;return false;}
  function stat(){if(!closed)hallSt(direct()?'Sală: legătură directă':(ok?'Sală: prin releu':'Sală: se conectează…'));}
  function got(m){if(closed||!m||typeof m!=='object'||m.p===me||typeof m.e!=='string'||typeof m.p!=='string'||typeof m.i!=='string'||m.p.length>24||m.i.length>24)return;
    if(m.to&&m.to!==me)return;if(seen[m.i])return;seen[m.i]=1;if(++seenN>600){seen=Object.create(null);seenN=0;}
    if(m.e==='_hi'){if(!anchor()&&hall)offer();return;}
    if(m.e==='_sdp'){sdp(m);return;}
    var h=H[m.e];if(h)try{h({data:m.d,peer:m.p});}catch(x){}}
  function post(m,again){return fetch(url,{method:'POST',body:JSON.stringify(m),headers:{'X-Cache':'no'}}).then(function(r){
    if(r.status===429&&!again)return new Promise(function(res){setTimeout(res,2500);}).then(function(){return post(m,1);});
    if(r.status===429){hallSt('Limita releului public a fost atinsă. Folosește propriul releu.');throw {code:'rate'};}if(!r.ok)throw {code:'relay'};if(again)stat();});}
  function pump(){if(qT||closed)return;var ks=Object.keys(q);if(!ks.length)return;var it=q[ks[0]];delete q[ks[0]];post(it.m).then(it.res,it.rej);qT=setTimeout(function(){qT=0;pump();},400);}
  function emit(e,d){if(closed)return Promise.reject({code:'closed'});var m={e:e,d:d,p:me,i:rid(8)},s=JSON.stringify(m),sent=false,k;
    for(k in dcs)if(dcs[k].readyState==='open'){try{dcs[k].send(s);sent=true;}catch(x){}}
    if(bc)try{bc.postMessage(s);}catch(x){}
    var need=!sent;if(sent&&anchor())for(k in peers)if(!(dcs[k]&&dcs[k].readyState==='open')){need=true;break;}
    if(!need)return Promise.resolve();
    var key=e+':'+(d&&typeof d==='object'?Object.keys(d).join():'');
    return new Promise(function(res,rej){if(q[key])q[key].res();q[key]={m:m,res:res,rej:rej};pump();});}
  function sig(m){m.p=me;m.i=rid(8);return post(m).catch(function(){});}
  function gathered(pc,cb){var done=false;function go(){if(done)return;done=true;cb();}if(pc.iceGatheringState==='complete'){go();return;}
    pc.addEventListener('icegatheringstatechange',function(){if(pc.iceGatheringState==='complete')go();});setTimeout(go,2500);}
  function wire(p,dc){dcs[p]=dc;dc.onmessage=function(ev){got(parse(ev.data));};dc.onopen=stat;dc.onclose=function(){if(dcs[p]===dc)delete dcs[p];stat();};}
  function offer(){if(typeof RTCPeerConnection==='undefined'){sig({e:'_sdp',k:'x'});return;}
    try{if(pcs['@'])pcs['@'].close();var pc=pcs['@']=new RTCPeerConnection(iceCfg());wire('@',pc.createDataChannel('v'));
      pc.createOffer().then(function(o){return pc.setLocalDescription(o);}).then(function(){gathered(pc,function(){if(!closed&&pc.localDescription)sig({e:'_sdp',k:'o',s:pc.localDescription.sdp});});}).catch(function(){sig({e:'_sdp',k:'x'});});
    }catch(x){sig({e:'_sdp',k:'x'});}}
  function sdp(m){
    if(m.k==='x'){if(anchor())peers[m.p]=1;return;}
    if(m.k==='o'&&anchor()&&typeof m.s==='string'){peers[m.p]=1;if(typeof RTCPeerConnection==='undefined')return;
      try{if(pcs[m.p])pcs[m.p].close();var pc=pcs[m.p]=new RTCPeerConnection(iceCfg());pc.ondatachannel=function(ev){wire(m.p,ev.channel);};
        pc.setRemoteDescription({type:'offer',sdp:m.s}).then(function(){return pc.createAnswer();}).then(function(a){return pc.setLocalDescription(a);})
          .then(function(){gathered(pc,function(){if(!closed&&pc.localDescription)sig({e:'_sdp',k:'a',to:m.p,s:pc.localDescription.sdp});});}).catch(function(){});
      }catch(x){}}
    else if(m.k==='a'&&pcs['@']&&typeof m.s==='string'){try{pcs['@'].setRemoteDescription({type:'answer',sdp:m.s}).catch(function(){});}catch(x){}}}
  function role(){if(closed)return;clearTimeout(rT);rT=setTimeout(function(){if(closed||!hall)return;if(anchor())sig({e:'_hi'});else offer();},900);}
  try{es=new EventSource(url+'/sse');es.onopen=function(){ok=true;stat();};es.onmessage=function(ev){var o=parse(ev.data);if(o&&o.event==='message')got(parse(o.message));};
    es.onerror=function(){ok=false;if(!closed&&!direct())hallSt('Releul nu răspunde');};}catch(x){hallSt('Releul nu răspunde');}
  try{if(typeof BroadcastChannel!=='undefined'){bc=new BroadcastChannel('vertij-'+code);bc.onmessage=function(ev){got(parse(ev.data));};}}catch(x){}
  return {std:true,code:code,relay:relay,on:function(e,f){H[e]=f;},emit:emit,role:role,direct:direct,
    close:function(){closed=true;clearTimeout(rT);clearTimeout(qT);try{if(es)es.close();}catch(x){}try{if(bc)bc.close();}catch(x){}for(var k in pcs)try{pcs[k].close();}catch(x){}}};}
function iceCfg(){var v=(el('hallStun').value||'').trim().replace(/^STUN:\s*/i,'');return {iceServers:/^stuns?:[^\s\/]+$/.test(v)?[{urls:v}]:[]};}
function hallCodeV(){var v=el('hallCode').value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,12);if(v!==el('hallCode').value)el('hallCode').value=v;return v;}
function hallRelayV(){return (el('hallRelay').value||'').trim().replace(/\/+$/,'')||'https://ntfy.sh';}
function hallJoin(){if(!alone)return false;
  if(!hall){if(room&&room.std){room.close();room=null;}hallSt('');return false;}
  var c=hallCodeV(),rl=hallRelayV();
  if(!c){if(hall===1||hall===3){c=rid(6);el('hallCode').value=c;}else{if(room&&room.std){room.close();room=null;}hallSt('Scrie codul sălii primit de la gazdă sau apasă „Cod nou”.');return false;}}
  if(!/^https:\/\/[^\s\/]+/.test(rl)){hallSt('Releul trebuie să înceapă cu https://');return false;}
  if(room&&room.std&&room.code===c&&room.relay===rl){room.role();return true;}
  if(room&&room.std)room.close();
  hallSt('Sală: se conectează…');room=mkRoom(c,rl);roomBind(room);room.role();return true;}
function hallLink(rol){var u=(location.protocol==='file:'?'https://vertij.chiuta.ro/vertij.html':location.href.split(/[?#]/)[0])+'?sala='+hallCodeV()+'&rol='+rol,rl=hallRelayV();if(rl!=='https://ntfy.sh')u+='&releu='+encodeURIComponent(rl);var sv=iceCfg().iceServers;if(sv.length)u+='&stun='+encodeURIComponent(sv[0].urls);if(lang!=='ro')u+='&l='+lang;return u;}
/* cod QR: mod octet, nivel L, versiunile 1–5 (un singur bloc), masca 0 */
function qrMake(text){var bytes=[],i,j,u=unescape(encodeURIComponent(text));for(i=0;i<u.length;i++)bytes.push(u.charCodeAt(i));
  var CAP=[0,17,32,53,78,106],DC=[0,19,34,55,80,108],EC=[0,7,10,15,20,26],v=0;for(i=1;i<=5;i++)if(bytes.length<=CAP[i]){v=i;break;}if(!v)return null;
  var bits=[];function put(val,n){for(var b=n-1;b>=0;b--)bits.push((val>>>b)&1);}
  put(4,4);put(bytes.length,8);for(i=0;i<bytes.length;i++)put(bytes[i],8);put(0,Math.min(4,DC[v]*8-bits.length));while(bits.length%8)bits.push(0);
  var data=[];for(i=0;i<bits.length;i+=8){var x=0;for(j=0;j<8;j++)x=(x<<1)|bits[i+j];data.push(x);}
  for(var pad=0xEC;data.length<DC[v];pad^=0xFD)data.push(pad);
  var ex=[],lg=[],x1=1;for(i=0;i<255;i++){ex[i]=x1;lg[x1]=i;x1<<=1;if(x1&256)x1^=0x11D;}
  function mul(a,b){return a&&b?ex[(lg[a]+lg[b])%255]:0;}
  var n=EC[v],div=[],root=1;for(i=0;i<n;i++)div[i]=0;div[n-1]=1;for(i=0;i<n;i++){for(j=0;j<n;j++){div[j]=mul(div[j],root);if(j+1<n)div[j]^=div[j+1];}root=mul(root,2);}
  var rem=[];for(i=0;i<n;i++)rem[i]=0;for(i=0;i<data.length;i++){var f=data[i]^rem.shift();rem.push(0);for(j=0;j<n;j++)rem[j]^=mul(div[j],f);}
  var cw=data.concat(rem),N=17+4*v,M=[],F=[],r,c;for(r=0;r<N;r++){M[r]=[];F[r]=[];for(c=0;c<N;c++){M[r][c]=0;F[r][c]=0;}}
  function fn(x,y,d){if(x<0||y<0||x>=N||y>=N)return;M[y][x]=d?1:0;F[y][x]=1;}
  function finder(cx,cy){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var d=Math.max(Math.abs(dx),Math.abs(dy));fn(cx+dx,cy+dy,d!==2&&d!==4);}}
  for(i=0;i<N;i++){fn(6,i,i%2===0);fn(i,6,i%2===0);}
  finder(3,3);finder(N-4,3);finder(3,N-4);
  if(v>1){var ac=N-7;for(var ay=-2;ay<=2;ay++)for(var ax=-2;ax<=2;ax++)fn(ac+ax,ac+ay,Math.max(Math.abs(ax),Math.abs(ay))!==1);}
  var fd=8,fr=fd;for(i=0;i<10;i++)fr=(fr<<1)^((fr>>>9)*0x537);var fb=((fd<<10)|fr)^0x5412;function gb(k){return (fb>>>k)&1;}
  for(i=0;i<=5;i++)fn(8,i,gb(i));fn(8,7,gb(6));fn(8,8,gb(7));fn(7,8,gb(8));for(i=9;i<15;i++)fn(14-i,8,gb(i));
  for(i=0;i<8;i++)fn(N-1-i,8,gb(i));for(i=8;i<15;i++)fn(8,N-15+i,gb(i));fn(8,N-8,1);
  var k=0;for(var right=N-1;right>=1;right-=2){if(right===6)right=5;for(var vert=0;vert<N;vert++)for(j=0;j<2;j++){var xx=right-j,up=((right+1)&2)===0,yy=up?N-1-vert:vert;
    if(!F[yy][xx]){var bit=k<cw.length*8?(cw[k>>>3]>>>(7-(k&7)))&1:0;k++;M[yy][xx]=bit^((xx+yy)%2===0?1:0);}}}
  return M;}
var qrRol=2;
function qrShow(){var u=hallLink(qrRol),M=qrMake(u),cv2=el('qrC'),g=cv2.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv2.width,cv2.height);
  if(M){var N=M.length,cs=Math.floor(cv2.width/(N+8)),o=Math.floor((cv2.width-cs*N)/2);g.fillStyle='#000';for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(M[r][c])g.fillRect(o+c*cs,o+r*cs,cs,cs);}
  cv2.style.display=M?'':'none';el('qrL').textContent=u;el('bQrSp').setAttribute('aria-pressed',qrRol===2);el('bQrNav').setAttribute('aria-pressed',qrRol===4);}
function hallAlone(){if(alone)return;alone=true;el('hallBox').hidden=false;
  el('hallCode').addEventListener('change',function(){if(!hall)return;if(hallJoin()){if(hall===2){closeSheets();el('vote').classList.add('open');}if(hall===4){closeSheets();el('nav').classList.add('open');}}});
  el('hallRelay').addEventListener('change',function(){if(hall)hallJoin();});
  el('hallStun').addEventListener('change',function(){if(room&&room.std){room.close();room=null;}if(hall)hallJoin();});
  el('bHallNew').onclick=function(){el('hallCode').value=rid(6);if(hall)hallJoin();else hallSt('');};
  el('bHallQR').onclick=function(){if(!hallCodeV())el('hallCode').value=rid(6);if(hall)hallJoin();qrRol=hall===3?4:2;qrShow();el('qrS').classList.add('open');};
  el('bQrSp').onclick=function(){qrRol=2;qrShow();};el('bQrNav').onclick=function(){qrRol=4;qrShow();};
  el('bQrClose').onclick=function(){el('qrS').classList.remove('open');};
  el('bQrCopy').onclick=function(){var b=this,t=el('qrL').textContent;try{navigator.clipboard.writeText(t).then(function(){b.textContent='Legătură copiată';},sel);}catch(e){sel();}function sel(){try{var rg=document.createRange();rg.selectNodeContents(el('qrL'));var sl=window.getSelection();sl.removeAllRanges();sl.addRange(rg);}catch(x){}b.textContent='Selectat: copiază manual';}};
  var qs=location.search,mc=qs.match(/[?&]sala=([A-Za-z0-9]{1,12})/),mr=qs.match(/[?&]rol=([1-4])/),ml=qs.match(/[?&]releu=([^&]+)/),ms=qs.match(/[?&]stun=([^&]+)/);
  if(ms)try{var sv2=decodeURIComponent(ms[1]);if(/^stuns?:[^\s\/]+$/.test(sv2))el('hallStun').value=sv2;}catch(e){}
  if(ml)try{var rv=decodeURIComponent(ml[1]);if(/^https:\/\//.test(rv))el('hallRelay').value=rv;}catch(e){}
  if(mc){el('hallCode').value=mc[1].toUpperCase();if(mr){var want=+mr[1],tries=0,iv=setInterval(function(){if(++tries>600){clearInterval(iv);return;}if(el('intro').classList.contains('open'))return;clearInterval(iv);hall=want-1;el('bHall').click();},300);}}}

function tally(){var u=0,d=0;for(var k in votes){if(votes[k]<0)u++;else d++;}return [u,d];}
try{if(window.claude&&window.claude.use){
  window.claude.use('room').then(function(r){if(!r){hallAlone();return;}room=r;roomBind(r);},function(){hallAlone();});
  window.claude.use('tts').then(function(t){tts=t;},function(){});
  window.claude.use('downloads').then(function(d){dl=d;if(d)el('bSave').hidden=false;},function(){});}else{hallAlone();el('bSave').hidden=false;if(location.protocol==='https:'&&navigator.serviceWorker)navigator.serviceWorker.register('sw.js').catch(function(){});}}catch(e){}
el('bHall').onclick=function(){hall=(hall+1)%5;shownRoom='';navBr=0;this.textContent='Sală: '+halls[hall];votes={};
  var hok=alone?hallJoin():!!room;
  if(hall&&!room&&!alone){toast('Modul sală nu e disponibil în această vizualizare');}
  if(hall===2&&(hok||!alone)){closeSheets();el('vote').classList.add('open');}
  if(hall===4&&(hok||!alone)){closeSheets();el('nav').classList.add('open');}
  if(hall===3)toast('Pilot: numerele le vede doar navigatorul');};
function vote(vv){myVote=vv;el('voteP').textContent='Ai votat: '+(vv<0?'sus':'jos')+'. Poți schimba până la macaz.';
  if(room)room.emit('vote',{v:vv}).catch(function(e){el('voteP').textContent=e&&e.code==='not_permitted'?'Nu ai drept de vot pe această pagină: cere rol de colaborator.':'Votul nu a plecat. Încearcă din nou.';});
  else el('voteP').textContent='Votul nu poate fi trimis din această vizualizare.';}
el('bVoteUp').onclick=function(){vote(-1);};el('bVoteDown').onclick=function(){vote(1);};
el('bVoteClose').onclick=function(){el('vote').classList.remove('open');hall=0;el('bHall').textContent='Sală: oprit';hallJoin();};

/* file de meniu */
Array.prototype.forEach.call(document.querySelectorAll('.tab'),function(t){t.onclick=function(){
  Array.prototype.forEach.call(document.querySelectorAll('.tab'),function(x){x.classList.toggle('on',x===t);});
  Array.prototype.forEach.call(document.querySelectorAll('.pg'),function(x){x.classList.toggle('on',x.getAttribute('data-p')===t.getAttribute('data-t'));});};});
function tog(id,get,set,msgOn,msgOff){el(id).onclick=function(){var v2=!get();set(v2);this.setAttribute('aria-pressed',v2);if(msgOn)toast(v2?msgOn:msgOff);};}
tog('bSched',function(){return sched;},function(x){sched=x;el('sched').classList.toggle('on',x);shownRoom='';el('sub').style.display=(theo||sched)?'none':'';},'Orar: capcanele se mută la fiecare 8 secunde','Orarul s-a oprit');
tog('bTheo',function(){return theo;},function(x){theo=x;mDone={};buildGems();shownRoom='';},'Teoreme: ciur, Collatz și Fibonacci, pe rând, în zone','Teoremele s-au oprit');
tog('bBeat',function(){return beatOn;},function(x){beatOn=x;},'Cristalele cad pe bătaie când muzica e pornită','Viteza nu mai urmează ritmul');
tog('bDuet',function(){return duet;},function(x){duet=x;buildGems();if(x&&!ghostG)toast('Duetul începe după primul tur complet');},'Duet: cristalele culese de fantomă lipsesc','Duetul s-a oprit');
tog('bDome',function(){return domeOn;},function(x){domeOn=x;},'Proiecție pentru cupolă, 180 de grade','Imagine obișnuită');
tog('bTrail',function(){return trailOn;},function(x){trailOn=x;});
tog('bAudio',function(){return audioMode;},function(x){audioMode=x;document.body.classList.toggle('audio',x);if(x)soundOn();cueG=null;},'Cursa pe auz: ascultă din ce parte vine cristalul','Imaginea a revenit');
el('bInCalm').onclick=function(){el('bCalm').click();this.setAttribute('aria-pressed',calm);};
function cue(g){if(isTrap(g)&&mode!==1){var ty=trapTy(g),ln=gLane(g);
    if(ty===2){note(880,.15,.12,'sine',0,ln*.8);note(1320,.15,.12,'sine',.12,ln*.8);}
    else note(90,.3,.35,'sawtooth',0,(ty===0?ln:(Math.sin((time+1)*1.5+g)>0?1:-1))*.8);}
  else if(!hid[g])note([392,523.25,659.25][(g+Math.floor(g/4))%3],.2,.25,'triangle',0,gLane(g)*.8);}
/* poveste și atlas */
function showStory(){el('storyT').textContent=story.length>1?story.join('\n\n'):(lastStory||'Povestea se scrie din camerele prin care treci. Ia un macaz ca să înceapă.');openSheet('story');}
el('bStory').onclick=showStory;
var fr0=load('vertij.frag');function setFrag(a){if(a&&a.length===27){SX=a.slice(0,9);SY=a.slice(9,18);SZ=a.slice(18,27);return true;}return false;}setFrag(fr0);
el('bFrag').onclick=function(){var t=el('fragT');t.hidden=!t.hidden;el('bFragSave').hidden=t.hidden;if(!t.hidden)t.value=SX.concat(SY,SZ).join('\n');};
el('bFragSave').onclick=function(){var a=el('fragT').value.split('\n').map(function(s){return s.trim().slice(0,200);}).filter(function(s){return s;});
  if(setFrag(a)){save('vertij.frag',a);toast('Fragmentele tale sunt salvate');}else toast('Am nevoie de 27 de rânduri: 9 de loc, 9 de întâmplare, 9 de urmare');};el('bStoryClose').onclick=closeSheets;
el('bStoryCopy').onclick=function(){var b=this;try{navigator.clipboard.writeText(el('storyT').textContent).then(function(){b.textContent='Copiat';},function(){b.textContent='Copierea e blocată aici';});}catch(e){b.textContent='Copierea e blocată aici';}};
function atlas(){var D=visited.length>1||!atlasData?{visited:visited,snaps:snaps,score:score,scale:el('scale').textContent,exit:false,t:lapT,nr:newRm}:atlasData;
  var c=document.createElement('canvas');c.width=1080;c.height=1350;var x=c.getContext('2d');x.fillStyle='#07050d';x.fillRect(0,0,1080,1350);
  x.fillStyle='#f3efe6';x.font='700 64px system-ui,sans-serif';x.fillText('VERTIJ',60,110);
  x.font='28px system-ui,sans-serif';x.fillStyle='#b9b3c4';var d=new Date();
  x.fillText(d.toLocaleDateString(bcp())+' · '+D.score+' '+trS('p')+' · '+fmtT(D.t)+(D.exit?' · '+trS('ieșit din cub'):''),60,160);x.fillText(D.scale,60,200);x.fillText(trS('Camere noi: ')+(D.nr||0),60,236);
  function pr(p){var X=p[0]-14,Y=p[1]-14,Z=p[2]-14;return [540+(X-Z)*44,470+(X+Z)*22-Y*44];}
  x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=2;var cs=[10,18],i,k,m;
  for(i=0;i<2;i++)for(k=0;k<2;k++){var a=[[cs[0],cs[i],cs[k]],[cs[1],cs[i],cs[k]],[cs[i],cs[0],cs[k]],[cs[i],cs[1],cs[k]],[cs[i],cs[k],cs[0]],[cs[i],cs[k],cs[1]]];
    for(m=0;m<6;m+=2){var p0=pr(a[m]),p1=pr(a[m+1]);x.beginPath();x.moveTo(p0[0],p0[1]);x.lineTo(p1[0],p1[1]);x.stroke();}}
  x.strokeStyle='#ffb347';x.lineWidth=5;x.beginPath();D.visited.forEach(function(p,n){var q=pr(p);if(n)x.lineTo(q[0],q[1]);else x.moveTo(q[0],q[1]);});x.stroke();
  D.visited.forEach(function(p,n){var q=pr(p);x.fillStyle=n===0?'#1ae6ff':(n===D.visited.length-1?'#ff33cc':'#ffb347');x.beginPath();x.arc(q[0],q[1],9,0,7);x.fill();});
  x.fillStyle='#b9b3c4';x.font='24px ui-monospace,monospace';x.fillText(trS('Drumul prin cub: ')+D.visited.map(function(p){return p.join('·');}).join(' → ').slice(0,70),60,820);
  D.snaps.forEach(function(s,n){var X=60+(n%3)*330,Y=870+Math.floor(n/3)*235;x.drawImage(s.c,X,Y,300,188);x.fillStyle='#f3efe6';x.font='20px system-ui,sans-serif';x.fillText(s.l,X,Y+212);});
  return c;}
el('bAtlas').onclick=function(){try{var c=atlas();el('shotImg').src=c.toDataURL('image/jpeg',.92);c.toBlob(function(b){shotBlob=b;},'image/png');
  el('bCopy').textContent='Copiază imaginea';el('bSave').textContent='Salvează imaginea';closeSheets();el('shot').classList.add('open');}catch(e){toast('Atlasul nu a putut fi făcut');}};
/* semnătura */
var sig=[];(function(){var c=el('eS'),down=false;
  function dr(){var w=c.clientWidth||300,h=c.clientHeight||96;if(c.width!==w){c.width=w;c.height=h;}var x=c.getContext('2d');x.clearRect(0,0,w,h);x.strokeStyle='#ffb347';x.lineWidth=2;x.beginPath();
    sig.forEach(function(p,n){if(n)x.lineTo(p[0]*w,p[1]*h);else x.moveTo(p[0]*w,p[1]*h);});x.stroke();}
  function at(e){var r=c.getBoundingClientRect();sig.push([(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]);dr();}
  c.addEventListener('pointerdown',function(e){down=true;sig=[];try{c.setPointerCapture(e.pointerId);}catch(x){}at(e);});
  c.addEventListener('pointermove',function(e){if(down)at(e);});
  ['pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,function(){down=false;});});})();
el('bSign').onclick=function(){if(sig.length<8){toast('Scrie întâi ceva în caseta de semnătură');return;}
  var len=[0],i;for(i=1;i<sig.length;i++)len.push(len[i-1]+Math.hypot(sig[i][0]-sig[i-1][0],(sig[i][1]-sig[i-1][1])*.32));
  var tot=len[len.length-1]||1,k=0,mnx=1,mxx=0,mny=1,mxy=0;sig.forEach(function(p){mnx=Math.min(mnx,p[0]);mxx=Math.max(mxx,p[0]);mny=Math.min(mny,p[1]);mxy=Math.max(mxy,p[1]);});
  for(i=0;i<EN;i++){var t=i/(EN-1)*tot;while(k<len.length-2&&len[k+1]<t)k++;var u=(t-len[k])/((len[k+1]-len[k])||1),px=sig[k][0]+(sig[k+1][0]-sig[k][0])*u,py=sig[k][1]+(sig[k+1][1]-sig[k][1])*u;
    eX[i]=((px-mnx)/((mxx-mnx)||1)*2-1)*.9;eY[i]=-((py-mny)/((mxy-mny)||1)*2-1)*.9;}
  mooreOn=false;eRedraw();applyTrack(true);closeSheets();toast('Șina are acum forma scrisului tău');};
/* navigator */
var navT=0;function navSend(o){if(room)room.emit('nav',o).catch(function(e){el('navZ').textContent=e&&e.code==='not_permitted'?'Nu ai drept de navigator: cere rol de colaborator.':'Mesajul nu a plecat.';});else el('navZ').textContent='Legătura nu e disponibilă în această vizualizare.';}
el('bNavUp').onclick=function(){navSend({br:-1});};el('bNavDown').onclick=function(){navSend({br:1});};el('bNavWarn').onclick=function(){navSend({warn:1});};
el('navW').addEventListener('input',function(){var n=performance.now();if(n-navT>160){navT=n;navSend({w:parseFloat(this.value)});}});
el('bNavClose').onclick=function(){el('nav').classList.remove('open');hall=0;el('bHall').textContent='Sală: oprit';hallJoin();};

window.addEventListener('pointerdown',function(){lastInput=performance.now();},true);window.addEventListener('keydown',function(){lastInput=performance.now();},true);
el('bEc').onclick=function(){closeSheets();if(ec>=0){ecStop();toast(ecX('Ecoul Stringurilor s-a oprit: joc liber'));}else{var s=load('vertij.ec');ecSet(typeof s==='number'&&s>0&&s<DIM.length?s:0);}};
el('bEcGo').onclick=function(){closeSheets();ecFinEnd();setPause(false);};
el('bEcPrev').onclick=function(){if(ec>0&&ecFin<0)ecSet(ec-1);};el('bEcNext').onclick=function(){if(ec>=0&&ec<ecMax()&&ecFin<0)ecSet(ec+1);};
el('bCamp').onclick=function(){if(camp>=0){campSet(-1);toast('Campania s-a oprit: joc liber');}else{var s=load('vertij.camp');campSet(typeof s==='number'&&s>0&&s<CH.length?s:0);}closeSheets();};
tog('bDirector',function(){return director;},function(x){director=x;},'Regizorul potrivește cursa după cum joci','Regizorul s-a oprit');
el('bRew').onclick=function(){var s=hist[0];if(!s||s.z>z){toast('Nu pot derula peste linia de start');return;}
  z=s.z;v=s.v;score=s.score;lane=s.lane;lean=s.lean;coords=s.co.slice();forkN=s.fn;br=s.br;chain=s.ch.slice();lives=s.lives;exiting=s.ex;lapT=s.lapT;
  hist=[];rewUsed++;rewT=0;glide=null;hil=null;loopTh=-1;jumpT=0;prevZZ=null;lastC=null;lastB=null;shownRoom='';drawScale();drawChain();drawLives();el('score').textContent=score;toast('Înapoi cinci secunde');};
function showText(title,txt){el('logH').textContent=title;el('logT').value=txt;openSheet('logS');}
el('bLog').onclick=function(){var t='eveniment\tîncercări\treușite\t%\tviteză medie km/h\n';Object.keys(LG).sort().forEach(function(k){var e=LG[k];t+=k+'\t'+e.n+'\t'+e.ok+'\t'+Math.round(e.ok/e.n*100)+'\t'+Math.round(e.v/e.n*3.6)+'\n';});
  showText('Jurnal de reglaj',Object.keys(LG).length?t:'Încă nu s-a întâmplat nimic de notat. Joacă o cursă și revino.');};
el('bLogCopy').onclick=function(){var b=this,t=el('logT');try{navigator.clipboard.writeText(t.value).then(function(){b.textContent='Copiat';},function(){t.select();b.textContent='Selectat: copiază manual';});}catch(e){t.select();b.textContent='Selectat: copiază manual';}};
el('bLogClose').onclick=closeSheets;
var NN=['do','do#','re','re#','mi','fa','fa#','sol','sol#','la','la#','si'];
function nName(f){var n=Math.round(12*Math.log(f/440)/Math.LN2)+57;return NN[((n%12)+12)%12]+Math.floor(n/12);}
var PAU={uk:' кола',ru:' круга',cs:' kola',sk:' kolá',sr:' круга',hr:' kruga',pl:' okrążenia',rue:' кола'};
function lapW(i){return (i>=2&&i<=4&&PAU[lang])?PAU[lang]:trS(i===1?' tur':' tururi');}
el('bEcho').onclick=function(){var t='';[echoRec].concat(echoLay).forEach(function(Ly,i){t+=(i===0?trS('Turul de acum'):trS('Acum ')+i+lapW(i))+' ('+Ly.length+'):\n'+Ly.map(function(e){return nName(e.f);}).join(' ')+'\n\n';});
  showText('Partitura ecourilor',t+'Notele culese într-un tur se aud din nou, la același loc, în următoarele trei.');};
function drawMap(){var c=el('mapC'),x=c.getContext('2d'),n=0,k;x.clearRect(0,0,600,600);x.font='14px system-ui,sans-serif';
  for(var Z=0;Z<9;Z++){var ox=10+(Z%3)*198,oy=24+Math.floor(Z/3)*196;x.fillStyle='#b9b3c4';x.fillText('Z = '+(Z+10),ox,oy-6);
    for(var Y=0;Y<9;Y++)for(var X=0;X<9;X++){var v2=rooms[(X+10)+'.'+(Y+10)+'.'+(Z+10)];if(v2)n++;var edge=X===0||X===8||Y===0||Y===8||Z===0||Z===8;
      x.fillStyle=v2?'#ffb347':(edge?'rgba(26,230,255,.22)':'rgba(255,255,255,.1)');x.fillRect(ox+X*20,oy+(8-Y)*19,18,17);}
    if(coords[2]===Z+10){x.strokeStyle='#ff33cc';x.lineWidth=2;x.strokeRect(ox+(coords[0]-10)*20-1,oy+(18-coords[1])*19-1,20,19);}}
  el('mapP').textContent='Ai văzut '+n+' din 729 de camere. Marginile, cu albastru, sunt ieșirile. Fiecare felie e un nivel Z; X merge spre dreapta, Y în sus.';}
el('bMap').onclick=function(){openSheet('mapS');drawMap();};el('bMapClose').onclick=closeSheets;
el('bEng').onclick=function(){applyTrack(true);var mx=0,tt=0,at=0;for(var q=0;q<1200;q+=4){var y=pathXY(q)[1],vv=Math.sqrt(90+17*Math.max(0,31-y)),g=gAt(q,vv);if(g>mx){mx=g;at=q;}tt+=4/vv;}
  el('engT').textContent='Proba inginerului: apăsare maximă '+mx.toFixed(1).replace('.',',')+' g la metrul '+at+', zonă parcursă în '+tt.toFixed(1).replace('.',',')+' s. '+(mx<=4?'Trece limita de 4 g: încearcă să scazi timpul.':'Depășește limita de 4 g: îndulcește dealul sau virajul de acolo.');};
function curId(){var o=parseCode(worldCode());return o?o.id:'????';}
el('bCross').onclick=function(){var B=parseCode(el('code').value);if(!B||!Array.isArray(B.P)||!Array.isArray(B.o)||B.o.length!==NZ){toast('Lipește întâi codul celeilalte lumi');return;}
  var idA=curId(),gpA=lineage.pa.slice(),child=order.slice(0,5);B.o.forEach(function(n){if(child.indexOf(n)<0&&typeof n==='number'&&n>=0&&n<NZ&&n%1===0)child.push(n);});
  for(var q=0;q<NZ;q++)if(child.indexOf(q)<0)child.push(q);order=child.slice(0,NZ);
  P=B.P.map(function(x){return Math.max(-1,Math.min(1,(+x||0)+(Math.random()-.5)*.2));});syncP();if(syms.indexOf(B.s)>=0)symN=B.s;
  lineage={pa:[idA,String(B.id||'????').slice(0,4)],gp:gpA.concat(Array.isArray(B.pa)?B.pa:[]).slice(0,4).map(String)};el('code').value=worldCode();linShow();jumpTo(60);lapT=0;toast('S-a născut o lume cu doi părinți');};
el('bPhotoW').onclick=function(){el('imgF').click();};
el('imgF').addEventListener('change',function(){var f=this.files&&this.files[0];if(!f)return;var im=new Image();
  im.onload=function(){try{var c=document.createElement('canvas');c.width=64;c.height=32;var x=c.getContext('2d');x.drawImage(im,0,0,64,32);var d=x.getImageData(0,0,64,32).data,L2=[],D2=[],r=0,g=0,b=0,s1=0,s2=0;
      for(var X=0;X<64;X++){var l=0,dd=0;for(var Y=0;Y<32;Y++){var o=(Y*64+X)*4,lu=(d[o]*.3+d[o+1]*.59+d[o+2]*.11)/255;l+=lu;dd+=(d[o]-d[o+2])/255;r+=d[o];g+=d[o+1];b+=d[o+2];s1+=lu;s2+=lu*lu;}L2.push(l/32);D2.push(dd/32);}
      function nr(a){var mn=Math.min.apply(null,a),mx=Math.max.apply(null,a);return a.map(function(q){return ((q-mn)/((mx-mn)||1)*2-1)*.85;});}
      var ny=nr(L2),nx=nr(D2);for(var i=0;i<EN;i++){eY[i]=ny[i];eX[i]=nx[i];}
      var mxc=Math.max(r,g,b),mnc=Math.min(r,g,b),hue=mxc===mnc?0:(mxc===r?((g-b)/(mxc-mnc)+6)%6:(mxc===g?(b-r)/(mxc-mnc)+2:(r-g)/(mxc-mnc)+4))/6;palAdd=hue;
      var m1=s1/2048,sd=Math.sqrt(Math.max(0,s2/2048-m1*m1));P[0]=Math.max(-1,Math.min(1,sd*5-1));syncP();mooreOn=false;applyTrack(true);jumpTo(60);lapT=0;closeSheets();toast('Lumea din fotografie: culorile și relieful vin din ea');
    }catch(e){toast('Fotografia nu a putut fi citită');}};
  im.onerror=function(){toast('Fotografia nu a putut fi citită');};im.src=URL.createObjectURL(f);});
try{el('stName').value=load('vertij.stname')||'';}catch(e){}el('stName').addEventListener('change',function(){save('vertij.stname',this.value.slice(0,30));});
Array.prototype.forEach.call(document.querySelectorAll('.orch'),function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);
  var l=Array.prototype.map.call(document.querySelectorAll('.orch'),function(x){return x.getAttribute('aria-pressed')==='true'?1:0;});
  if(room)room.emit('orch',{l:l}).catch(function(e){el('voteP').textContent=e&&e.code==='not_permitted'?'Nu ai drept să cânți pe această pagină: cere rol de colaborator.':'Mesajul nu a plecat.';});};});
/* cartea pe șină */
var book=null;
function speakP(t){return new Promise(function(res){try{var ss=window.speechSynthesis;
    if(ss&&ss.getVoices&&ss.getVoices().length&&!hasVoice(ss)){setTimeout(res,Math.max(1200,t.length*65));}
    else if(ss&&ss.getVoices&&ss.getVoices().length){var u=new SpeechSynthesisUtterance(t);u.lang=bcp();u.onend=res;u.onerror=res;ss.speak(u);setTimeout(res,Math.max(4000,t.length*120));}
    else if(tts){tts.speak(t,{language:bcp().slice(0,2)}).then(res,res);}
    else setTimeout(res,Math.max(1200,t.length*65));}catch(e){setTimeout(res,1500);}});}
function bookNext(){if(!book)return;if(paused){setTimeout(bookNext,400);return;}if(book.i>=book.s.length){bookStop();toast('Sfârșitul lecturii');return;}
  var s=book.s[book.i++];if(s.charAt(0)==='\u0001'){s=s.slice(1);if(book.i>1)el('bNext').click();}el('subt').textContent=s;
  bookMul=s.length<45?1.3:(s.length>150?.8:1);if(/^[„"—–-]/.test(s))bookBr=-1;
  var me=book;speakP(s).then(function(){if(book===me)setTimeout(bookNext,150);});}
function bookStop(){book=null;bookMul=1;el('subt').textContent='';try{if(window.speechSynthesis)speechSynthesis.cancel();if(tts)tts.stop();}catch(e){}}
el('bBook').onclick=function(){openSheet('bookS');};el('bBookClose').onclick=closeSheets;el('bBookFile').onclick=function(){el('bookF').click();};
el('bookF').addEventListener('change',function(){var f=this.files&&this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){el('bookT').value=String(r.result).slice(0,200000);};r.readAsText(f);});
el('bBookStart').onclick=function(){var t=el('bookT').value;var s=[];t.split(/\n+/).forEach(function(ln){ln=ln.trim();if(!ln)return;
    if(ln.length<50&&!/[.!?…:,;]$/.test(ln)&&(/^(capitolul|chapter|partea|prolog|epilog|#|\*\*\*|[IVXLC]+\.?$|\d+\.?$)/i.test(ln)||ln===ln.toUpperCase())){s.push('\u0001'+ln.replace(/^#+\s*/,''));return;}
    (ln.match(/[^.!?…]+[.!?…]*/g)||[]).forEach(function(x){x=x.trim();if(x.length>1)s.push(x);});});
  if(!s.length){toast('Lipește întâi un text');return;}bookStop();book={s:s,i:0};closeSheets();setPause(false);toast('Lectura începe: '+s.length+' propoziții');setTimeout(bookNext,2400);};
el('bBookStop').onclick=function(){bookStop();toast('Lectura s-a oprit');};

/* curba Hilbert în trei dimensiuni */
function hilbert3(order){var out=[];
  function h(s,x,y,z,dx,dy,dz,dx2,dy2,dz2,dx3,dy3,dz3){
    if(s===1){out.push([x,y,z]);return;}
    s/=2;
    if(dx<0)x-=s*dx;if(dy<0)y-=s*dy;if(dz<0)z-=s*dz;
    if(dx2<0)x-=s*dx2;if(dy2<0)y-=s*dy2;if(dz2<0)z-=s*dz2;
    if(dx3<0)x-=s*dx3;if(dy3<0)y-=s*dy3;if(dz3<0)z-=s*dz3;
    h(s,x,y,z,dx2,dy2,dz2,dx3,dy3,dz3,dx,dy,dz);
    h(s,x+s*dx,y+s*dy,z+s*dz,dx3,dy3,dz3,dx,dy,dz,dx2,dy2,dz2);
    h(s,x+s*dx+s*dx2,y+s*dy+s*dy2,z+s*dz+s*dz2,dx3,dy3,dz3,dx,dy,dz,dx2,dy2,dz2);
    h(s,x+s*dx2,y+s*dy2,z+s*dz2,-dx,-dy,-dz,-dx2,-dy2,-dz2,dx3,dy3,dz3);
    h(s,x+s*dx2+s*dx3,y+s*dy2+s*dy3,z+s*dz2+s*dz3,-dx,-dy,-dz,-dx2,-dy2,-dz2,dx3,dy3,dz3);
    h(s,x+s*dx+s*dx2+s*dx3,y+s*dy+s*dy2+s*dy3,z+s*dz+s*dz2+s*dz3,-dx3,-dy3,-dz3,dx,dy,dz,-dx2,-dy2,-dz2);
    h(s,x+s*dx+s*dx3,y+s*dy+s*dy3,z+s*dz+s*dz3,-dx3,-dy3,-dz3,dx,dy,dz,-dx2,-dy2,-dz2);
    h(s,x+s*dx3,y+s*dy3,z+s*dz3,dx2,dy2,dz2,-dx3,-dy3,-dz3,-dx,-dy,-dz);}
  h(1<<order,0,0,0,1,0,0,0,1,0,0,0,1);return out;}
var hil=null,hpArr=new Float32Array(192);
function startHil(){snap('Curba Hilbert');var fr=frameAt(z,br),order=lap===0?1:2,g=hilbert3(order),cell=order===1?16:9;
  var ia=0;for(var a=0;a<3;a++)if(g[1][a]!==g[0][a])ia=a;var ib=(ia+1)%3,ic=(ia+2)%3,pts2=[];
  for(var i=0;i<g.length;i++){var p=add(add(add(fr.P,fr.F,g[i][ia]*cell),fr.U,g[i][ib]*cell),fr.R,g[i][ic]*cell);pts2.push(p);hpArr[i*3]=p[0];hpArr[i*3+1]=p[1];hpArr[i*3+2]=p[2];}
  hil={pts:pts2,cell:cell,s:0,len:(g.length-1)*cell,up:fr.U.slice(),fwd:fr.F.slice(),order:order};
  el('zone').textContent='Curba Hilbert, ordin '+order;lastZone=-1;}
function polyAt(s){var h=hil,f=Math.max(0,Math.min(h.len-.001,s))/h.cell,i=Math.floor(f),u=f-i,a=h.pts[i],b=h.pts[i+1];return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];}
function hilCam(dt){var h=hil,s=h.s,p0=polyAt(s-2),p1=polyAt(s),p2=polyAt(s+2);
  var pos=[(p0[0]+2*p1[0]+p2[0])/4,(p0[1]+2*p1[1]+p2[1])/4,(p0[2]+2*p1[2]+p2[2])/4];
  var tg=norm(sub(polyAt(s+2.5),polyAt(s-2.5))),k=Math.min(1,dt*5);
  h.fwd=norm([h.fwd[0]+(tg[0]-h.fwd[0])*k,h.fwd[1]+(tg[1]-h.fwd[1])*k,h.fwd[2]+(tg[2]-h.fwd[2])*k]);
  var d=h.up[0]*h.fwd[0]+h.up[1]*h.fwd[1]+h.up[2]*h.fwd[2];var up=[h.up[0]-h.fwd[0]*d,h.up[1]-h.fwd[1]*d,h.up[2]-h.fwd[2]*d];
  if(Math.hypot(up[0],up[1],up[2])<.05)up=cross(h.fwd,[.3,.5,.8]);h.up=norm(up);
  var R=norm(cross(h.up,h.fwd)),U=cross(h.fwd,R);
  return {R:R,U:U,F:h.fwd,cart:add(pos,U,.15),eye:add(pos,U,.7)};}
function ghostZ(t){if(!ghost)return null;var i=t/ghostStep,i0=Math.floor(i);if(i0>=ghost.length-1)return null;return ghost[i0]+(ghost[i0+1]-ghost[i0])*(i-i0);}
function ghostDelta(){if(!ghost)return null;var lo=0,hi2=ghost.length-1;if(z>ghost[hi2])return null;
  while(hi2-lo>1){var m=(lo+hi2)>>1;if(ghost[m]<z)lo=m;else hi2=m;}
  var f=(z-ghost[lo])/Math.max(1e-3,ghost[hi2]-ghost[lo]);return lapT-(lo+f)*ghostStep;}
function beatV(ve){if(!(beatOn&&mus===0&&sound&&ac&&musT0!==null)||glide||(audioEl&&!audioEl.paused))return ve;
  var Pd=SPB/2,n=Math.max(1,Math.round(40/ve/Pd)),vq=40/(n*Pd),dist=40-((((z-20)%40)+40)%40),ph=(((ac.currentTime+dist/vq-musT0)/Pd)%1+1)%1;if(ph>.5)ph-=1;
  return vq*(1+Math.max(-.2,Math.min(.2,ph*.8)));}
function crossed(a,b,x){return a!==null&&a<x&&b>=x;}
function u3(l,a){gl.uniform3f(l,a[0],a[1],a[2]);}
var AX=['X','Y','Z'];
function finishLap(full){
  if(!full){story.push('Apoi peretele s-a deschis și cubul a rămas în urmă.');lastStory=story.join('\n\n');}
  atlasData={visited:visited.slice(),snaps:snaps.slice(),score:score,scale:el('scale').textContent,exit:!full,t:lapT,nr:newRm};
  if(daily){el('code').value=trS('VERTIJ · cubul zilei ')+daily+' · '+score+' p · '+fmtT(lapT)+(full?'':' · ieșit din cub');daily=null;}
  save('vertij.garden',gst);save('vertij.rooms',rooms);save('vertij.stars',Array.prototype.join.call(stars,''));
  echoLay.unshift(echoRec);if(echoLay.length>3)echoLay.length=3;echoRec=[];echoP=[0,0,0];hist=[];
  try{var tb='';for(var ti=1024*4;ti<1024*16;ti+=4)tb+=String.fromCharCode(GT[ti],GT[ti+1],GT[ti+3]);save('vertij.trail',btoa(tb));}catch(e){}
  var newBest=!demo&&lapT>30&&(!best.lap||lapT<best.lap);if(newBest){ghostG=recG.slice();save('vertij.ghostg.'+trackId,ghostG);}
  recG=[];snaps=[];
  lap++;depth++;
  var row=(1+lap%3)*1024*4;for(var ci=row;ci<row+4096;ci++)GT[ci]=0;gtDirty=true;
  if(!demo&&lapT>30&&(!best.lap||lapT<best.lap)){best.lap=lapT;best.laps[trackId]=lapT;save('vertij.best',best);drawRec();rec.push(Math.round(z));ghost=rec.slice();ghostStep=.5;save('vertij.ghost.'+trackId,ghost);}
  z=0;lapT=0;rec=[];recT=0;
  for(var i=NZ-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=order[i];order[i]=order[j];order[j]=tmp;}
  if(mooreOn&&moore<3){moore++;mooreCurve(moore);applyTrack(true);el('bMoore').textContent='Curbă Moore: ordin '+moore;}
  newCube();buildGems();prevZZ=null;lastC=null;lastB=null;glide=null;
  toast((full?'Turul '+(lap+1):'Cub nou')+': ai coborât la scara '+el('scale').textContent.split(' ')[1]);}
var HAL=[.5,.25,.75,.125,.625,.375,.875,.0625],HAL3=[.333,.667,.111,.444,.778,.222,.556,.889];
var lastSlotS=-1,trailT=0,stT=0,rnReal='',navBr=0,domeOn=false,trailOn=false,fcount=0,last=performance.now(),lastZone=-1,hudT=0,slideT=0,beadArr=new Float32Array(8);
function frame(now){
  if(!lastPS&&!psFor(order[slotOf(z)])){last=now;if(!el('toast').textContent||toastT<=0)toast('Se pregătește imaginea…');requestAnimationFrame(frame);return;}
  if(lite>0&&!noUp&&ft<21&&scale>.4&&(fcount&31)===0){var nx=psFor(zCur,lite-1);if(nx){lite--;lastPS=nx;upW=fcount+120;}}
  if(upW){if(ft>48&&lite>=2)upW=0;else if(ft>48){lite++;noUp=true;upW=0;lastPS=null;try{localStorage.removeItem('vertij.tier0');}catch(e){}}else if(fcount>upW){upW=0;if(lite===0)try{localStorage.setItem('vertij.tier0','1');}catch(e){}}}
  var dt=Math.min(.05,(now-last)/1000);ft=ft*.95+Math.min(100,now-last)*.05;last=now;
  if(warm>0){warm--;if(!warm){scale=Math.min(scale,.35);resize();}}
  /* rezoluția automată: se judecă o dată la 24 de cadre, coboară doar sub ~28 de cadre pe secundă și urcă la loc peste ~42; nu mai coboară sub 0,3 */
  if(qi===0&&!paused&&!warm){var sCap=Math.min(window.devicePixelRatio||1,1.25);if(ft>90&&scale>.3){scale=Math.max(.3,scale*.8);ft=45;adT=0;resize();}else if(++adT>=24){adT=0;if(ft>36&&scale>.3){scale=Math.max(.3,scale*.92);resize();}else if(ft<24&&scale<sCap){scale=Math.min(sCap,scale*(ft<18?1.12:1.06));resize();adT=-24;}}}
  var zzN=z%ZL,slot=slotOf(z),z0=slot*ZL+1040;
  if(!paused){
    time+=dt;lapT+=dt;
    if(demo){demoT+=dt;autopilot(zzN,slot);}else{gamepad();if(ctl===2&&tiltSeen){var tx=Math.max(-1,Math.min(1,tiltG/22));if(glide)glide.tx=tx*1.5;else lane=tx;}}
    var y=rawPt(z,br)[1];
    var target=Math.sqrt(90+2*8.5*Math.max(0,31-y))*thr;if(loopTh>=0)target=Math.max(target,16);
    v+=(target-v)*Math.min(1,dt*1.6);
    if(hil){hil.s+=Math.min(v*mult,13)*dt;if(hil.s>=hil.len){var ho=hil.order;hil=null;lastZone=-1;z=z0+.01;setScore(score+500);logE('hilbert',1);toast('Curba Hilbert parcursă: '+Math.pow(8,ho)+' celule +500');}}
    else if(loopTh>=0){loopTh+=v*mult*dt/LR;if(loopTh>=TAU){loopTh=-1;z=z0+.01;setScore(score+200);logE('buclă',1);}}
    else{paceMul+=((director&&camp<0?paceT:1)-paceMul)*Math.min(1,dt*.5);z+=beatV(v*mult*bookMul*paceMul)*dt;}
    if(z>=L){finishLap(true);}
    recT+=dt;while(recT>=.5){recT-=.5;rec.push(Math.round(z*10)/10);}
    if(jumpT>0)jumpT-=dt;
    zzN=z%ZL;slot=slotOf(z);z0=slot*ZL+1040;
    var fs=forkSh(slot),gp=gapPos(slot),gLen=gapLen(slot);
    if(exiting&&prevZZ!==null&&zzN<prevZZ){setScore(score+2000);logE('ieșire',1);finishLap(false);toast('Ai ieșit din cub! +2000');zzN=z%ZL;slot=0;}
    if(forkOn(slot)&&crossed(prevZZ,zzN,120+fs))toast('Macaz pe axa '+AX[forkN%3]+': sus +1, jos −1');
    if(forkOn(slot)&&crossed(prevZZ,zzN,195+fs)){
      var tl=tally(),nv=tl[0]+tl[1];
      if(hall===1&&nv>0&&tl[0]!==tl[1]){br=tl[0]>tl[1]?-1:1;toast('Sala a ales '+(br<0?'sus':'jos')+' ('+tl[0]+'–'+tl[1]+')');}
      else br=lane<-.33?-1:lane>.33?1:(bookBr||(Math.random()<.5?-1:1));
      bookBr=0;logE(br<0?'macaz-sus':'macaz-jos',1);
      if(hall===3&&navBr){br=navBr;toast('Navigatorul a ales '+(br<0?'sus':'jos'));}
      votes={};var ax=forkN%3,was=coords[ax];coords[ax]=Math.max(10,Math.min(18,was+(br<0?1:-1)));forkN++;drawScale();shownRoom='';var moved=coords[ax]!==was;if(moved&&!rooms[coords.join('.')]){setScore(score+150);newRm++;toast('Cameră nouă +150');}if(moved&&(coords[ax]===11||coords[ax]===17))toast('Aproape de marginea cubului');if(moved){addStory();snap('Macaz pe axa '+AX[ax]);}
      if(!(hall===1&&nv>0))toast('Axa '+AX[ax]+': '+was+' → '+coords[ax]);
      if(coords[ax]===10||coords[ax]===18){if(!exiting&&moved)snap('Marginea cubului');exiting=true;}
      else if(!trapOK())toast('Camere sigure: niciun număr de aici nu poate fi prim');}
    if(gLen&&mode!==1&&crossed(prevZZ,zzN,gp-(easyJump?110:60)))toast(gLen>12?'Șina se termină: zbori liber și revino pe mijloc!':'Gol în șină: sari!');
    if(gLen===12&&mode!==1&&crossed(prevZZ,zzN,gp+4)){var jok=jumpT>0||(easyJump&&performance.now()-lastJumpAt<700);logE('salt',jok);if(jok){setScore(score+300);toast('Salt reușit +300');}else penalty('Ai ratat saltul');}
    if(gLen>12&&!glide&&crossed(prevZZ,zzN,gp)){glide={x:lean*.85,y:0,tx:lean*.85,ty:.15};snap('Zbor liber');}
    if(glide){
      glide.ty-=.45*dt;glide.x+=(glide.tx-glide.x)*Math.min(1,dt*4);glide.y+=(glide.ty-glide.y)*Math.min(1,dt*4);
      glide.touch=false;glide.tx=Math.max(-1.05,Math.min(1.05,glide.tx));
      if(probe&&probe.d<.35){var pen=.35-probe.d,nl=Math.hypot(probe.nx,probe.ny)||1;
        glide.x+=probe.nx/nl*pen;glide.y+=probe.ny/nl*pen;glide.tx+=(glide.x-glide.tx)*.5;glide.ty+=(glide.y-glide.ty)*.5;
        glide.touch=true;v*=1-dt*.5;slideT+=dt;if(slideT>.25){slideT=0;if(mode!==1){setScore(score+20);if(!glide.said){glide.said=true;toast('Aluneci pe fractal +20');}}}}
      glide.x=Math.max(-1.05,Math.min(1.05,glide.x));
      var endD=gp+gLen-zzN;if(endD<25){var pull=1-endD/25;glide.tx+=(Math.max(-.85,Math.min(.85,glide.tx))-glide.tx)*pull*dt*4;glide.ty+=(0-glide.ty)*pull*dt*4;}
      lean=glide.x/.85;
      if(zzN>=gp+gLen||zzN<gp-1){var okL=Math.abs(glide.y)<.55&&Math.abs(glide.x)<1.2;lane=Math.max(-1,Math.min(1,Math.round(glide.x/.85)));lean=lane;glide=null;
        logE('aterizare',okL);
        if(mode!==1){if(okL){setScore(score+400);toast('Aterizare reușită +400');}else penalty('Aterizare ratată');}}}
    else lean+=(lane-lean)*Math.min(1,dt*7);
    if(hasLoop(z)&&crossed(prevZZ,zzN,985))toast('Buclă verticală!');
    var hilSlot=!loopOn(slot)&&!calm&&lite===0&&!noLoop();
    if(hilSlot&&crossed(prevZZ,zzN,975))toast('Curba Hilbert în față');
    if(hilSlot&&!hil&&crossed(prevZZ,zzN,1040)){z=Math.floor(z/ZL)*ZL+1040;zzN=1040;startHil();}
    if(hasLoop(z)&&loopTh<0&&crossed(prevZZ,zzN,1040)){snap('Bucla');loopTh=0;z=Math.floor(z/ZL)*ZL+1040;zzN=1040;}
    prevZZ=zzN;
    if(slot!==lastSlotS){if(theo&&lastSlotS>=0&&(mDone[lastSlotS]||0)>=10){toast('Teoremă trecută: '+['ciurul lui Eratostene','șirul Collatz','șirul Fibonacci'][lastSlotS%3]);}mDone[lastSlotS]=0;lastSlotS=slot;fibK=0;}
    if(audioMode||trapCue){var la=Math.floor((z+v*mult*1.0-20)/40);if(la!==cueG){cueG=la;var gq=((la%NG)+NG)%NG;if(audioMode||isTrap(gq))cue(gq);}if(audioMode&&glide){glide.tx=Math.round(lane)*.85;glide.ty=.1;}}
    if(thr<1)bank+=dt;if(rewT>0)rewT-=dt;histT+=dt;
    if(histT>=.5){histT=0;if(!glide&&!hil&&loopTh<0)hist.push({z:z,v:v,score:score,lane:lane,lean:lean,co:coords.slice(),fn:forkN,br:br,ch:chain.slice(),lives:lives,ex:exiting,lapT:lapT});if(hist.length>11)hist.shift();}
    for(var ei=0;ei<echoLay.length;ei++){var Ly=echoLay[ei];while(echoP[ei]<Ly.length&&Ly[echoP[ei]].z<=z){var en=Ly[echoP[ei]++];if(en.z>z-30)note(en.f*(ei===1?.5:1),.07,.35,'sine',0,en.p);}}
    if(director&&camp<0&&!demo&&performance.now()-lastInput>60000&&!audioMode&&!book){lastInput=performance.now();el('bDemo').click();}
    if(ft>45&&(qi===1||scale<=.26)){slowT+=dt;if(slowT>3){slowT=0;
        if(qi===0){qi=1;el('bQual').textContent='Calitate: eco';resize();toast('Telefonul nu ține pasul: am trecut pe calitatea eco');}
        else if(qi===1&&lite<2){lite++;noUp=true;trailOn=false;{toast('Am trecut pe o variantă mai simplă a imaginii');}}}}else slowT=0;
    if(kSnapAt>0&&time>kSnapAt){kSnapAt=-1;snap('Caleidoscop');}
    if(!hil&&loopTh<0){var ti2=((1+lap%3)*1024+Math.floor(z/L*1024)%1024)*4,hh=glide?glide.y:jumpH()*.25;
      GT[ti2]=Math.max(1,Math.min(255,Math.round((lean*.85/1.6*.5+.5)*255)));GT[ti2+1]=Math.max(0,Math.min(255,Math.round((hh/1.6*.5+.5)*255)));GT[ti2+3]=255;
      trailT+=dt;if(trailT>.3){trailT=0;gtDirty=true;}}
    if(hall===3&&room){stT+=dt;stH+=dt;if(stT>(room.std&&!room.direct()?3:1)){var so={n:rnReal,z:zones[curZone()].n,ax:AX[forkN%3]},sk=so.n+'|'+so.z+'|'+so.ax;if(sk!==stK||stH>15){stT=0;stH=0;stK=sk;room.emit('st',so).catch(function(){});}}}
    var c=Math.floor((z-20)/40);if(lastC!==null&&c!==lastC&&c>=0)gemPass(c);lastC=c;
    var eb=Math.floor((z-80)/160);if(lastE!==null&&eb===lastE+1&&eb>=0&&ec>=0)entPass(eb);lastE=eb;var ew=Math.floor((z-25)/160);if(lastW!==null&&ew===lastW+1&&ew>=0&&ec>=0)entWarn(ew);lastW=ew;
    var cb=Math.floor(z/120);if(lastB!==null&&cb!==lastB&&curZone()===8&&mode!==1&&loopTh<0){
      var gok=Math.cos(wAng-cb*Math.PI/2)>=.85;logE('poartă4D',gok);if(!gok)penalty('Poartă 4D închisă: rotește lumea');else setScore(score+100);}lastB=cb;
    if(mus===0&&!(audioEl&&!audioEl.paused))musRun(v*mult>32);
    if(mus===1&&sound&&ac&&!(audioEl&&!audioEl.paused)){beatAcc+=dt*Math.max(1.5,v*mult/7);
      if(beatAcc>=1){beatAcc=0;stepN++;var rt=zones[curZone()].root;
        note(rt*hNote(-y/31)*(stepN%8===0?.5:1),.05,.35,'sine',0,lean*.6);genBeat=stepN%4===0?.45:.2;}}
    if(demo){yaw=Math.sin(time*.21)*.7;pitch=Math.sin(time*.13)*.22;}
    else if(!np){var k=Math.min(1,dt*1.5);yaw-=yaw*k;pitch-=pitch*k;}
  }
  brakeV+=(((thr<1||(glide&&glide.touch))&&!paused?1:0)-brakeV)*Math.min(1,dt*10);caV+=((thr>1&&!paused&&!calm?1:0)-caV)*Math.min(1,dt*5);
  var b=0;if(analyser&&audioEl&&!audioEl.paused){analyser.getByteFrequencyData(fbuf);for(var q=0;q<8;q++)b+=fbuf[q];b=Math.max(0,b/8/255-.45)*1.8;}
  genBeat*=Math.max(0,1-dt*5);b=Math.max(b,genBeat);
  if(mus===0&&ac&&sound&&!paused){var kp=ac.currentTime-lastKick;if(kp>=0&&kp<1)b=Math.max(b,.55*Math.exp(-kp*7));}beat+=(b-beat)*Math.min(1,dt*(b>beat?30:6));if(calm)beat=0;

  /* cameră */
  slot=slotOf(z);z0=slot*ZL+1040;
  var loopHere=hasLoop(z),lf=loopHere?loopFrame(z0):null,LC=loopHere?add(lf.P,lf.U,LR):[0,1e5,0],cam;
  var hOff=glide?glide.y:jumpH()*.25;
  if(loopTh>=0&&lf){var ct=Math.cos(loopTh),st=Math.sin(loopTh);
    var out=[-lf.U[0]*ct+lf.F[0]*st,-lf.U[1]*ct+lf.F[1]*st,-lf.U[2]*ct+lf.F[2]*st];
    cam={R:lf.R,F:[lf.F[0]*ct+lf.U[0]*st,lf.F[1]*ct+lf.U[1]*st,lf.F[2]*ct+lf.U[2]*st],U:[-out[0],-out[1],-out[2]]};
    cam.cart=add(add(LC,out,LR-.15),lf.R,lean*.85+1.5*(loopTh/TAU-.5));}
  else{var fr=frameAt(z,br);cam={R:fr.R,U:fr.U,F:fr.F};cam.cart=add(add(fr.P,fr.U,.15+hOff),fr.R,lean*.85);}
  var dPhase=demo?Math.floor(demoT/14)%3:0,orbit=photo||(demo&&dPhase===2);
  cam.eye=add(cam.cart,cam.U,.55);
  if(hil)cam=hilCam(paused?0:dt);
  if(demo&&dPhase===1){cam.eye=add(add(cam.cart,cam.U,.85),cam.F,-1.9);}
  var yawU=demo&&dPhase===2?time*.35:(demo&&dPhase===1?yaw*.3:yaw);
  var gOn=0,gf=null;
  if(ghost&&!demo&&loopTh<0&&!hil){var gz=ghostZ(lapT);if(gz!==null&&gz<L&&Math.abs(gz-z)<140&&Math.abs(gz-z)>1.5){gf=frameAt(gz,br);gOn=1;}}

  var zi=order[slot],Zc=zones[zi],zz=z%ZL;zCur=zi;if(zi!==zWarm){zWarm=zi;var nz=order[(slot+1)%order.length];setTimeout(function(){psFor(nz);},3000);}
  var fade=sstep(0,55,zz)*(1-sstep(ZL-55,ZL,zz));
  if(hil)fade*=Math.min(sstep(0,12,hil.s),1-sstep(hil.len-20,hil.len,hil.s));
  else if(!loopOn(slot)&&!calm&&lite===0&&!noLoop())fade*=zz<1040?1-sstep(1012,1040,zz):sstep(1040,1068,zz);
  var lastSlot=slot===NZ-1||exiting,fovE=(calm?Math.max(fov,1.5):fov)*(lastSlot?1+2.5*sstep(ZL-70,ZL,zz):1);
  if(zi!==lastZone&&!hil){lastZone=zi;el('zone').textContent=ec>=0&&ec<4?ecX(DIM[ec][1],DIM[ec][4]):Zc.n;document.body.classList.toggle('eclow',ec>=0&&ec<3);el('wBox').classList.toggle('on',zi===8);}
  if(zi===8&&wShown!==wAng&&document.activeElement!==el('wSl')){el('wSl').value=wAng;wShown=wAng;}
  var ng=(Math.floor((z-20)/40)+1+NG)%NG,rk=ng+'|'+coords.join()+'|'+mode+'|'+lap;
  rk+='|'+shiftNow()+'|'+hall;
  if(rk!==shownRoom){shownRoom=rk;rnReal=roomNums(ng).a.join(' ');el('rn').textContent=hall===3?'— — —':rnReal;
    var Mi=mis[ng];el('mis').textContent=!Mi?'':Mi.t===0?'Ciur: '+Mi.n+' (culege doar numerele prime)':Mi.t===1?'Collatz: '+Mi.n+' (par la stânga, impar la dreapta)':'Fibonacci: '+Mi.n;
    if(sched){var sd=el('sched').children;for(var si=0;si<6;si++)sd[si].className=isTrap((ng+si)%NG)?'t':'';}}
  if(sched&&hudT===0)el('schedT').textContent=' mutare în '+Math.ceil(8-time%8)+' s';
  if(toastT>0){toastT-=dt;if(toastT<=0)el('toast').style.opacity=0;}
  hudT+=dt;if(hudT>.15){hudT=0;el('kmh').textContent=Math.round(v*mult*3.6);
    el('gf').textContent='G '+gAt(z,v*mult).toFixed(1).replace('.',',');var chg=Math.floor(bank/10)-rewUsed;el('bRew').hidden=!(chg>0&&rewT>0&&hist.length>0);if(!el('bRew').hidden)el('bRew').textContent='Înapoi 5 s ('+chg+')';el('prog').style.width=(z/L*100).toFixed(1)+'%';
    var gd=ghostDelta(),tl2=hall===1?tally():null;
    el('gh').textContent=tl2?'Voturi: '+tl2[0]+' sus · '+tl2[1]+' jos':(gd===null?'':'Fantomă '+(gd>0?'+':'−')+Math.abs(gd).toFixed(1).replace('.',',')+' s');}
  if(gain&&now-audT>100){audT=now;var g=sound&&!paused?Math.min(.3,v*mult/130):0;gain.gain.setTargetAtTime(g,ac.currentTime,.15);filt.frequency.setTargetAtTime(300+v*mult*28,ac.currentTime,.15);}
  var km=kModes[ki],bonus=km==='joc'&&time<kUntil,kv=calm?0:(km==='joc'?(bonus?symN:0):(km==='oprit'?0:km));
  if(demo&&Math.floor(demoT/21)%4===3&&!calm)kv=8;
  for(var i2=0;i2<8;i2++)beadArr[i2]=i2<beads.length?beads[i2]:-1;
  var Q=qLv[qi][1];

  var still=paused&&!np;var sg=[yaw,pitch,fov,P[0],P[1],P[2],kv,kUser,stereo,photo,qi,cv.width,z,loopTh,itMax,wAng,calm].join();
  if(!still||sg!==rsig){accN=0;rsig=sg;}
  else if(accN>=40&&!snapReq&&!capReq){requestAnimationFrame(frame);return;}
  var jx=0,jy=0,tmp2=Q>=2&&!still;fcount++;if(still){jx=HAL[accN%8]-.5;jy=HAL3[accN%8]-.5;}else if(tmp2){jx=HAL[fcount%8]-.5;jy=HAL3[fcount%8]-.5;}
  var w=cv.width,h=cv.height;

  var PX=psFor(zi)||lastPS;if(!PX){requestAnimationFrame(frame);return;}lastPS=PX;pass(PX,TS.f,w,h);var U=PX.U;
  gl.uniform2f(U.uRes,w,h);gl.uniform2f(U.uJit,jx,jy);gl.uniform1f(U.uTime,time);gl.uniform1f(U.uFade,fade);
  gl.uniform1f(U.uYaw,yawU);gl.uniform1f(U.uPitch,pitch+(kv&&!orbit?.3:0)+(domeOn?.45:0));gl.uniform1i(U.uZone,zi);
  var pl=Zc.pal;if(zi===10){var dm=gst.c[1]>gst.c[0]?(gst.c[2]>gst.c[1]?2:1):(gst.c[2]>gst.c[0]?2:0);pl=[[.08,.2,.35],[.5,.6,.7],[.8,.3,.55]][dm];
    gl.uniform3f(U.uG,symN,.45+.2*(dm-1),Math.min(8,3+Math.floor(Math.log(1+gst.ch)/Math.LN2)));}
  gl.uniform3f(U.uPal,pl[0]+depth*.07+palAdd,pl[1]+depth*.07+palAdd,pl[2]+depth*.07+palAdd);
  if(gtDirty)gtUp();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,gtTex);gl.uniform1i(U.uGT,2);
  gl.uniform2f(U.uFeat,noFork()?1:0,noGap()?1:0);ecUni(U);
  gl.uniform1f(U.uDome,domeOn?1:0);gl.uniform1f(U.uShift,shiftNow());gl.uniform1f(U.uTrail,trailOn?3:0);gl.uniform3fv(U.uFog,Zc.fog);gl.uniform3fv(U.uSky,Zc.sky);gl.uniform3fv(U.uP,P);
  u3(U.uCamP,cam.eye);u3(U.uCartP,cam.cart);u3(U.uCR,cam.R);u3(U.uCU,cam.U);u3(U.uCF,cam.F);
  gl.uniform1f(U.uLZ,loopHere?z0:-1e6);u3(U.uLC,LC);u3(U.uLF,lf?lf.F:[0,0,1]);u3(U.uLU,lf?lf.U:[0,1,0]);
  if(gOn){u3(U.uGhP,add(gf.P,gf.U,.15));u3(U.uGhR,gf.R);u3(U.uGhU,gf.U);u3(U.uGhF,gf.F);}
  gl.uniform1f(U.uGhost,gOn);
  gl.uniform1f(U.uK,kv);gl.uniform1f(U.uKRot,time*.12+kUser);gl.uniform1f(U.uFov,fovE);
  gl.uniform1f(U.uPhoto,orbit?1:0);gl.uniform1f(U.uStereo,stereo?1:0);gl.uniform1f(U.uRelax,mode===1||mode===3||!trapOK()||(ec>=0&&ec<3)?1:0);gl.uniform1f(U.uBeat,beat);
  gl.uniform1f(U.uQ,Q);gl.uniform1f(U.uCus,cus?1:0);gl.uniform1f(U.uBrake,brakeV);
  gl.uniform1f(U.uCalm,calm?1:0);gl.uniform1f(U.uIt,itMax);gl.uniform1f(U.uW,wAng);gl.uniform1f(U.uDepth,depth%7);gl.uniform1f(U.uProbe,0);
  gl.uniform1f(U.uTrueW,bonus&&kv?trueW:-1);gl.uniform1f(U.uBar,zi===8&&mode!==1?1:0);
  gl.uniform1fv(U.uBeads,beadArr);gl.uniform1fv(U.uHA,HA);
  gl.uniform1f(U.uHil,hil?1:0);if(hil){gl.uniform1f(U.uHN,hil.pts.length);gl.uniform3fv(U.uHP,hpArr);}
  if(glide&&!paused&&((fcount&1)||!probe)){gl.bindFramebuffer(gl.FRAMEBUFFER,TP.f);gl.viewport(0,0,4,1);gl.uniform1f(U.uProbe,1);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.readPixels(0,0,4,1,gl.RGBA,gl.UNSIGNED_BYTE,pbuf);gl.uniform1f(U.uProbe,0);gl.bindFramebuffer(gl.FRAMEBUFFER,TS.f);gl.viewport(0,0,w,h);
    var pd=function(i){return ((pbuf[i*4]+pbuf[i*4+1]/255)/255-.5)*8;},d0p=pd(0);probe={d:d0p,nx:pd(1)-d0p,ny:pd(2)-d0p};}
  else if(!(glide&&!paused))probe=null;
  gl.drawArrays(gl.TRIANGLES,0,3);

  var hn=1-hi;pass(PA,TH[hn].f,w,h);tex(0,TS.t,PA.U.uA);tex(1,TH[hi].t,PA.U.uB);gl.uniform2f(PA.U.uRes,w,h);
  gl.uniform1f(PA.U.uMix,still?1/(accN+1):(tmp2?.6:1));gl.drawArrays(gl.TRIANGLES,0,3);hi=hn;if(still&&accN<40)accN++;

  var bloom=Q>=1?.55:0;
  if(bloom){var bw=TB[0].w,bh=TB[0].h;
    pass(PB,TB[0].f,bw,bh);tex(0,TH[hi].t,PB.U.uT);gl.uniform2f(PB.U.uRes,bw,bh);gl.uniform2f(PB.U.uDir,1.6/bw,0);gl.uniform1f(PB.U.uThr,1);gl.drawArrays(gl.TRIANGLES,0,3);
    pass(PB,TB[1].f,bw,bh);tex(0,TB[0].t,PB.U.uT);gl.uniform2f(PB.U.uDir,0,1.6/bh);gl.uniform1f(PB.U.uThr,0);gl.drawArrays(gl.TRIANGLES,0,3);}
  pass(PC,null,w,h);tex(0,TH[hi].t,PC.U.uS);tex(1,TB[1].t,PC.U.uB);gl.uniform2f(PC.U.uRes,w,h);
  gl.uniform1f(PC.U.uBloom,bloom);
  var moving=!paused&&!kv&&Q>=1&&!calm;
  gl.uniform1f(PC.U.uMB,moving?Math.max(0,Math.min(.012,(v*mult-24)/2500)):0);
  gl.uniform1f(PC.U.uCA,moving?caV*.012:0);
  gl.uniform1f(PC.U.uDof,photo&&Q>=2&&!kv?1:0);gl.uniform1f(PC.U.uStereo,stereo?1:0);gl.uniform1f(PC.U.uAA,Q>=1?1:0);
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(snapReq){try{var sc2=document.createElement('canvas');sc2.width=320;sc2.height=200;sc2.getContext('2d').drawImage(cv,0,0,320,200);snaps.push({c:sc2,l:snapReq});if(snaps.length>6)snaps.shift();}catch(x){}snapReq=null;}
  if(capReq){capReq=false;try{cvCopy.width=w;cvCopy.height=h;cvCopy.getContext('2d').drawImage(cv,0,0);
    el('shotImg').src=cvCopy.toDataURL('image/jpeg',.93);cvCopy.toBlob(function(bl){shotBlob=bl;},'image/png');
    el('bCopy').textContent='Copiază imaginea';el('bSave').textContent='Salvează imaginea';el('shot').classList.add('open');}catch(x){toast('Fotografia nu a putut fi făcută');}}
  requestAnimationFrame(frame);
}
try{var tb0=load('vertij.trail');if(tb0){var ts=atob(tb0);for(var q0=0;q0<3072&&q0*3+2<ts.length;q0++){var o0=(1024+q0)*4;GT[o0]=ts.charCodeAt(q0*3);GT[o0+1]=ts.charCodeAt(q0*3+1);GT[o0+3]=ts.charCodeAt(q0*3+2);}}}catch(e){}
gemsReady=true;newCube();buildGems();campShow();
resize();requestAnimationFrame(frame);
/* ?ec=1 (butonul din prezentare): pornește direct Ecoul Stringurilor, după introducere și după încărcarea limbii */
var wantEc=/[?&]ec=1/.test(location.search),ecRdy=false;
function ecAuto(){if(wantEc&&ecRdy&&ec<0&&!el('intro').classList.contains('open')){wantEc=false;el('bEc').click();}}
(function(){var q=(location.search.match(/[?&]l=([a-z]+)/)||[])[1],c=q||load('vertij.lang');if(c&&c!=='ro'&&VLANGS.some(function(v){return v[0]===c;}))applyLang(c,function(){ecRdy=true;ecAuto();});else ecRdy=true;})();
setTimeout(function(){ecRdy=true;ecAuto();},4000);
if(!load('vertij.intro')&&!/[?&]t=1/.test(location.search))showIntro(0);
ecAuto();
window.__t=function(o){if(o.gaps){var gr=[];for(var gs=0;gs<NZ;gs++)gr.push([gapLen(gs),gapPos(gs)]);return gr;}if(o.ecFin){ecFinale();return ecFin>=0;}if(o.ent!==undefined){lean=o.lean||0;var s0=score;entPass(o.ent);return [s0,score,el('toast').textContent];}if(o.hallGet)return {hall:hall,room:!!room,direct:!!(room&&room.direct&&room.direct()),st:el('hallSt').textContent,tally:tally(),orch:JSON.stringify(orchV),navBr:navBr,wAng:wAng,link:hallLink(2)};if(o.hallSet!==undefined){hall=o.hallSet-1;el('bHall').click();return;}if(o.z!==undefined)jumpTo(o.z);if(o.k!==undefined)ki=o.k;if(o.beads)beads=o.beads;
  if(o.photo!==undefined){photo=o.photo;paused=o.photo;yaw=o.yaw||0;}
  if(o.zone!==undefined){var s=slotOf(z),i=order.indexOf(o.zone);order[i]=order[s];order[s]=o.zone;}
  if(o.q!==undefined){qi=o.q;resize();}if(o.loop!==undefined){loopTh=o.loop;z=Math.floor(z/ZL)*ZL+1040;paused=true;}
  if(o.pause!==undefined)paused=o.pause;if(o.custom)applyTrack(true);if(o.moore){moore=o.moore;mooreCurve(moore);applyTrack(true);}
  if(o.calm!==undefined)calm=o.calm;if(o.mode!==undefined)mode=o.mode;if(o.w!==undefined)wAng=o.w;if(o.depth!==undefined)depth=o.depth;if(o.it!==undefined)itMax=o.it;
  if(o.bonus){kUntil=time+60;trueW=o.bonus;}if(o.code)return applyCode(worldCode());if(o.intro)showIntro(0);if(o.lap)finishLap(true);
  if(o.stereo!==undefined)stereo=o.stereo;if(o.P)P=o.P;if(o.pass!==undefined)gemPass(o.pass);
  if(o.lite!==undefined){lite=o.lite;noUp=true;}if(o.ev)logE(o.ev[0],o.ev[1]);if(o.set){if(o.set.bank!==undefined)bank=o.set.bank;if(o.set.rewT!==undefined)rewT=o.set.rewT;}if(o.click)el(o.click).click();if(o.tab)document.querySelector('.tab[data-t='+o.tab+']').click();if(o.gst)gst=o.gst;if(o.fork){coords[0]++;addStory();snap('test');}
  if(o.en)applyLang('en');if(o.menu)el('bMenu').click();if(o.unhide)document.body.classList.remove('hide');
  if(o.hil!==undefined){lap=o.hil;z=Math.floor(z/ZL)*ZL+1040;startHil();hil.s=o.hs||0;}
  if(o.gl){glide={x:o.gl[0],y:o.gl[1],tx:o.gl[0],ty:o.gl[1]};}
  return {lite:lite,camp:camp,campN:campN,LG:Object.keys(LG).length,ok:trapOK(),score:score,z:z,loop:loopTh,glide:glide,probe:probe,coords:coords.slice(),room:el('rn').textContent,scale:el('scale').textContent,slot:slotOf(z)};};
if(/[?&]audit=1/.test(location.search))window.__vt={ecSet:ecSet,ecStop:ecStop,logE:logE,ecSpec:ecSpec,ecObj:ecObj,DIM:DIM,CH:CH,state:function(){return {ec:ec,camp:camp,cus:cus,HA:Array.from(HA),eX:Array.from(eX),eY:Array.from(eY)};}};
})();
