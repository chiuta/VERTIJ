(function(){
var cv=document.getElementById('c');
var el=function(i){return document.getElementById(i);};
var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});
if(!gl){el('err').style.display='grid';return;}
function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));}return s;}
var VS=sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
function prog(id,names,pre){var pr=gl.createProgram();gl.attachShader(pr,VS);gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,(pre||'')+el(id).textContent));
  gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(id,gl.getProgramInfoLog(pr));return null;}
  var U={};names.forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});return {p:pr,U:U};}
var SN=['uRes','uJit','uTime','uFade','uYaw','uPitch','uZone','uPal','uFog','uSky','uP','uCamP','uCartP','uCR','uCU','uCF','uLC','uLF','uLU','uGhP','uGhR','uGhU','uGhF','uK','uKRot','uFov','uPhoto','uStereo','uRelax','uBeat','uQ','uCus','uGhost','uBrake','uBeads','uHA','uLZ','uCalm','uIt','uW','uDepth','uTrueW','uBar','uProbe','uHP','uHil','uHN','uDome','uShift','uTrail','uGT','uG','uFeat'],DEFS=['','#define LITE\n','#define LITE\n#define STEPS 56\n'],lite=0,PS=null;
for(;lite<3&&!PS;lite++)PS=prog('fs',SN,DEFS[lite]);lite--;
var PA=prog('fsAcc',['uA','uB','uRes','uMix']),PB=prog('fsBlur',['uT','uRes','uDir','uThr']),PC=prog('fsComp',['uS','uB','uRes','uBloom','uMB','uCA','uDof','uStereo','uAA']);
if(!PS||!PA||!PB||!PC){el('err').style.display='grid';return;}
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
function gtUp(){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,gtTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,4,0,gl.RGBA,gl.UNSIGNED_BYTE,GT);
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
var qLv=[['auto',1,1],['eco',0,.55],['ultra',1,1.5],['cinema',2,1]],qi=0,scale=.7,ft=20,sig='';
var best={score:0,lap:0,laps:{}},ghost=null,ghostStep=.5,rec=[],recT=0,trackId='orig';
function load(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var sv=load('vertij.best');if(sv&&typeof sv.score==='number'){best.score=sv.score;best.laps=sv.laps||(sv.lap?{orig:sv.lap}:{});}
function loadTrackRec(){ghostG=load('vertij.ghostg.'+trackId)||null;if(gemsReady)buildGems();best.lap=best.laps[trackId]||0;var g=load('vertij.ghost.'+trackId)||(trackId==='orig'?load('vertij.ghost'):null);ghost=g&&g.length>10?g:null;ghostStep=.5;rec=[];recT=0;}
loadTrackRec();
function fmtT(s){s=Math.round(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function drawRec(){el('rec').textContent=(best.score?'Record '+best.score+' p':'')+(best.lap?(best.score?' · ':'')+'tur '+fmtT(best.lap):'');}
function drawLives(){el('lives').textContent=mode===2?'♦♦♦'.slice(0,lives):'';}
function drawScale(){el('scale').textContent='Scara '+(depth===0?'1:1':depth===1?'1:1.000':depth===2?'1:1.000.000':'1:10^'+3*depth)+' · cub '+coords.join(' ');}
var SX=['Într-o cameră fără umbre','Sub un tavan care respira','Lângă o trapă încă rece','Pe o podea de sticlă neagră','Între patru pereți identici','Într-un coridor care se închidea în urmă','Acolo unde lumina venea de jos','Într-o cameră care tocmai sosise','La marginea unde pereții se subțiau'],
 SY=['am numărat cifrele până au ieșit egale','am auzit șina cântând singură','cineva lăsase un cristal neatins','numerele s-au schimbat cât am clipit','am ales fără să știu de ce','am recunoscut drumul dintr-un tur mai vechi','oglinzile au arătat șase dintre mine','un număr prim aștepta pe ușă','am rotit lumea până s-a deschis'],
 SZ=['și am înțeles că cubul nu doarme','iar cineva, undeva, a notat asta','și camera următoare era deja altundeva','așa că am mers mai departe','și frica a rămas cu o cameră în urmă','iar suma a ieșit, în sfârșit, altfel','și pentru o clipă am știut unde sunt','iar liniștea a ținut exact trei bătăi','și ieșirea a părut mai aproape'];
var story=[],lastStory='',visited=[],snaps=[],snapReq=null,atlasData=null,daily=null;
function addStory(){rooms[coords.join('.')]=1;story.push(SX[coords[0]-10]+' '+SY[coords[1]-10]+', '+SZ[coords[2]-10]+'.');visited.push(coords.slice());}
function snap(l){snapReq=l;}
function newCube(){for(var i=0;i<3;i++)coords[i]=12+Math.floor(Math.random()*5);forkN=0;exiting=false;story=[];visited=[];addStory();drawScale();}
drawRec();

function resize(){var dpr=Math.min(window.devicePixelRatio||1,2);var q=qLv[qi];
  var s=qi===0?scale:Math.min(q[2],dpr);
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
function speak(t){try{var ss=window.speechSynthesis;if(!ss||!ss.getVoices||!ss.getVoices().length){if(tts)tts.speak(t,{language:lang==='en'?'en':'ro',rate:1.2}).catch(function(){});return;}var u=new SpeechSynthesisUtterance(t);u.lang=lang==='en'?'en-US':'ro-RO';u.rate=1.15;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){}}
var gst=load('vertij.garden');if(!gst||!gst.c||gst.c.length!==3)gst={c:[0,0,0],ch:0};
function toast(t){if(demo)return;if(audioMode)speak(t);el('toast').textContent=t;el('toast').style.opacity=1;toastT=2.2;}
function drawChain(){var d=el('chain').children;for(var i=0;i<3;i++)d[i].style.background=i<chain.length?GC[chain[0]]:'transparent';}
function setScore(n){score=Math.max(0,n);el('score').textContent=score;if(score>best.score&&!demo){best.score=score;save('vertij.best',best);drawRec();}}
function kMul(){return time<kUntil?symN/3:1;}
function penalty(msg){
  rewT=4;var m=kMul();chain=[];kUntil=-1;drawChain();note(110,.25,.4,'sawtooth');
  if(!demo){el('flash').style.opacity=.55;setTimeout(function(){el('flash').style.opacity=0;},180);}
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
function campShow(){var sv2=load('vertij.camp');if(camp>=0)el('sub').style.display='none';el('obj').textContent=camp<0?'':'Capitolul '+(camp+1)+': '+CH[camp].t+' · '+CH[camp].o+' · '+Math.min(campN,CH[camp].n)+'/'+CH[camp].n;
  el('bCamp').textContent=camp<0?(typeof sv2==='number'&&sv2>0?'Campanie: continuă capitolul '+(sv2+1):'Campanie: pornește'):'Campanie: capitolul '+(camp+1)+' (oprește)';}
function want(id,cur,val){if(cur!==val)el(id).click();}
var LOCK=['bMode','bSched','bTheo','bSym','bDuet','bKal','bDirector','bDaily','bAudio','bDemo','bHall'];
function lockMenu(on){LOCK.forEach(function(id){el(id).disabled=on;});}
function campSet(i){lockMenu(false);camp=i;campN=0;campDone=false;if(i<0){campShow();return;}var c=CH[i],g=0;
  while(mode!==(c.m||0)&&g++<5)el('bMode').click();
  want('bSched',sched,!!c.sched);want('bTheo',theo,!!c.theo);
  if(c.sym){g=0;while(symN!==c.sym&&g++<5)el('bSym').click();}
  if(c.setup)c.setup();save('vertij.camp',i);campShow();lockMenu(true);toast('Capitolul '+(i+1)+': '+c.t);}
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
  if(camp>=0){var c=CH[camp];if(!campDone&&c.ev(n,ok)){campN++;campShow();
      if(campN>=c.n){campDone=true;if(camp+1<CH.length){var nx=camp+1;setTimeout(function(){toast('Capitol trecut');},100);setTimeout(function(){if(camp>=0)campSet(nx);},2600);}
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
function isTrap(gi){var g=gi+shiftNow();return (g*5+Math.floor(g/7)+2*Math.floor(g/3))%6===5&&trapOK();}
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
var sheets=['menu','editor','worlds','lesson','story','logS','mapS','bookS'];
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
function setPause(p){paused=p;el('bPause').setAttribute('aria-pressed',p);el('bPause').textContent=p?'Continuă':'Pauză';if(!p){photo=false;document.body.classList.remove('photo');}}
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
el('bPhoto').onclick=function(){photo=true;paused=true;el('bPause').setAttribute('aria-pressed',true);el('bPause').textContent='Continuă';closeSheets();document.body.classList.add('hide','photo');};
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
  if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;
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
  save('vertij.track',{x:Array.from(eX),y:Array.from(eY)});loadTrackRec();drawRec();if(!quiet)toast('Traseul tău e activ');}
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
var tk=load('vertij.track');if(tk&&tk.x&&tk.x.length===EN){for(var ti=0;ti<EN;ti++){eX[ti]=tk.x[ti];eY[ti]=tk.y[ti];}applyTrack(true);}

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
  if(Array.isArray(o.g)&&o.g.length>5){ghost=o.g.map(function(x){return +x||0;});ghostStep=2;}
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
el('bSaveApply').onclick=function(){var o;try{o=JSON.parse(atob(el('code').value.trim()));}catch(e){o=null;}
  if(!o||o.v!==2||!o.best||typeof o.best.score!=='number'){toast('Codul nu e o salvare validă');return;}
  best.score=Math.max(best.score,o.best.score);var lp=o.best.laps||{};for(var k in lp){if(typeof lp[k]==='number'&&(!best.laps[k]||lp[k]<best.laps[k]))best.laps[k]=lp[k];}
  save('vertij.best',best);if(o.gh)for(var g in o.gh){if(Array.isArray(o.gh[g]))save('vertij.ghost.'+g,o.gh[g]);}
  if(o.track&&o.track.x&&o.track.x.length===EN){save('vertij.track',o.track);for(var i=0;i<EN;i++){eX[i]=+o.track.x[i]||0;eY[i]=+o.track.y[i]||0;}applyTrack(true);}
  loadTrackRec();drawRec();closeSheets();toast('Salvarea a fost adusă');};

/* limbă: traducere în engleză a comenzilor și mesajelor */
var lang='ro',EXT={'Frână':'Brake','Salt':'Jump','Pauză':'Pause','Continuă':'Resume','Meniu':'Menu','Joc':'Game','Fractal':'Fractal','Imagine și sunet':'Picture and sound',
 'Zona următoare':'Next zone','Tur de prezentare':'Demo tour','Editor de traseu':'Track editor','Fără amețeală':'No dizziness','Lumi și coduri':'Worlds and codes','Lecția zonei':'Zone lesson',
 'Introducere':'Intro','Scară':'Scale','Undă':'Wave','Răsucire':'Twist','Fractal inițial':'Reset fractal','Mod foto':'Photo mode','Vedere VR alăturată':'Side-by-side VR','Sunet și muzică':'Sound and music',
 'Muzica ta din fișier':'Your music from a file','Altă piesă din fișier':'Another track from a file','Ecran complet':'Full screen','Ascunde comenzile':'Hide controls','Aplică traseul':'Apply track',
 'Ascultă traseul':'Listen to the track','Aliniază la note':'Snap to notes','Traseu din piesa ta':'Track from your song','Traseul inițial':'Original track','Închide':'Close','Fotografiază':'Take photo',
 'Ieși din foto':'Leave photo mode','Salvează imaginea':'Save image','Copiază imaginea':'Copy image','Scrie codul lumii mele':'Write my world code','Copiază':'Copy','Aplică codul':'Apply code',
 'Creează lumea cuvântului':'Create the word world','Scrie codul salvării':'Write save code','Aplică salvarea':'Apply save','Închide și continuă':'Close and resume','Înainte':'Next','Pornește':'Start',
 'Sari peste':'Skip','Sus':'Up','Jos':'Down','Ieși din vot':'Leave vote','Sala alege macazul':'The hall picks the switch','Trei benzi':'Three lanes','Salt, frână, turbo':'Jump, brake, turbo',
 'Numerele camerei':'The room numbers','Rotire 4D':'4D rotation','Iterații':'Iterations','Codul lumii':'World code','Lume dintr-un cuvânt':'World from a word','Dealuri (sus, jos)':'Hills (up, down)',
 'Viraje (stânga jos, dreapta sus)':'Turns (left low, right high)',
 'Catedrala Apollonian':'Apollonian Cathedral','Orașul Menger':'Menger City','Flota Mandelbox':'Mandelbox Fleet','Templele Sierpinski':'Sierpinski Temples','Reciful giroid':'Gyroid Reef',
 'Labirintul de cuburi':'Cube Maze','Grădina Mandelbulb':'Mandelbulb Garden','Julia cuaternionic':'Quaternion Julia','Hipercubul 4D':'4D Hypercube','Orizontul etern':'Eternal Horizon',
 'Atinge stânga sau dreapta ca să schimbi banda. Trage ca să privești în jur.':'Tap left or right to change lane. Drag to look around.',
 'Atinge jumătatea stângă sau dreaptă a ecranului ca să schimbi banda. Culege cristalele: trei de aceeași culoare pornesc caleidoscopul.':'Tap the left or right half of the screen to change lane. Collect crystals: three of one colour start the kaleidoscope.',
 'Butoanele de jos. Sari când șina se întrerupe. Acolo unde șina lipsește mult, zbori liber: tragi cu degetul, poți aluneca pe fractal, dar revino pe mijloc până la capăt.':'The buttons below. Jump where the rail breaks. Where a long stretch is missing you fly free: drag to steer, slide on the fractal if you like, but be back on the centre line by the end.',
 'Dacă unul dintre cele trei numere e prim, camera ascunde o capcană. Suma cifrelor fiecărui număr îți spune unde ești în cub; la macaz alegi ramura care te duce spre margine.':'If one of the three numbers is prime, the room hides a trap. Each number\'s digit sum tells you where you are in the cube; at a switch, pick the branch that takes you to the edge.',
 'Votează ramura pe care o va lua cursa de pe ecranul mare.':'Vote for the branch the ride on the big screen will take.',
 'Regizor':'Director','Harta cubului':'Cube map','Partitura ecourilor':'Echo score','Cartea pe șină':'Book on rails','Jurnal de reglaj':'Tuning log','Încrucișează cu codul lipit':'Cross with the pasted code','Lume din fotografie':'World from a photo',
 'Proba inginerului':'Engineer\'s test','Pornește lectura':'Start reading','Oprește':'Stop','Încarcă .txt':'Load .txt','Numele constelației tale':'Your constellation\'s name','Arpegiu':'Arpeggio','Tobe':'Drums','Bas':'Bass',
 'Creație':'Create','Reglaje':'Settings','Reguli':'Rules','Feluri de a juca':'Ways to play','Sunet':'Sound','Orarul cubului':'Cube timetable','Teoreme pe șină':'Theorems on rails','Totul pe bătaie':'Everything on the beat',
 'Duet cu fantoma':'Duet with the ghost','Cubul zilei':'Cube of the day','Cursa pe auz':'Ride by ear','Atlasul cursei':'Ride atlas','Povestea drumului':'Story of the route','Urma turelor':'Lap trails','Cupolă 180°':'180° dome',
 'Aplică semnătura':'Apply signature','Fragmentele mele':'My fragments','Salvează fragmentele':'Save fragments','Sus +1':'Up +1','Jos −1':'Down −1','Capcană!':'Trap!','Ieși':'Leave','Lumi și coduri':'Worlds and codes'},
FRG=[['Campanie: pornește','Campaign: start'],['Campanie: continuă capitolul ','Campaign: continue chapter '],['Campanie: capitolul ','Campaign: chapter '],[' (oprește)',' (stop)'],['Capitol trecut','Chapter passed'],
 ['Campanie încheiată: de acum e joc liber','Campaign finished: free play from now on'],['Campania s-a oprit: joc liber','Campaign stopped: free play'],['Capitolul ','Chapter '],
 [': Benzile',': Lanes'],[': Lanțul',': The chain'],[': Saltul și zborul',': Jump and flight'],[': Macazul',': The switch'],[': Numerele',': The numbers'],[': Ieșirea',': The exit'],[': Orarul',': The timetable'],[': Teorema',': The theorem'],[': A patra dimensiune',': The fourth dimension'],[': Simetria',': Symmetry'],
 ['culege 12 cristale','collect 12 crystals'],['fă două lanțuri de trei cristale de aceeași culoare','make two chains of three same-colour crystals'],['reușește două salturi sau aterizări','land two jumps or flights'],['ia ramura de sus la un macaz (banda stângă)','take the upper branch at a switch (left lane)'],
 ['treci de 4 camere cu număr prim fără să fii lovit','pass 4 prime-number rooms without being hit'],['ieși din cub: du o coordonată la 18','leave the cube: bring a coordinate to 18'],['treci de 6 capcane cu orarul pornit','pass 6 traps with the timetable on'],
 ['prinde 10 cristale corecte într-o teoremă','catch 10 correct crystals in a theorem'],['deschide 3 porți 4D în Hipercub','open 3 4D gates in the Hypercube'],['culege 4 cristale într-un caleidoscop cu 12 oglinzi','collect 4 crystals in a 12-mirror kaleidoscope'],['sari peste 3 capcane invizibile','jump over 3 invisible traps'],
 ['Regizorul: te avertizez mai devreme la salturi','Director: I will warn you earlier before jumps'],['Regizorul: pornesc orarul cubului','Director: starting the cube timetable'],['Regizorul: opresc orarul','Director: stopping the timetable'],['Regizorul: capcanele sună înainte să ajungi','Director: traps now sound before you reach them'],
 ['Regizorul: pornesc teoremele','Director: starting the theorems'],['Regizorul: măresc ritmul','Director: picking up the pace'],['Regizorul: încetinesc puțin','Director: slowing down a little'],['Regizorul: ritm obișnuit','Director: normal pace'],
 ['Regizorul potrivește cursa după cum joci','The director fits the ride to how you play'],['Regizorul s-a oprit','Director off'],['Înapoi cinci secunde','Back five seconds'],['Înapoi 5 s','Back 5 s'],['Nu pot derula peste linia de start','Cannot rewind across the start line'],
 ['Telefonul nu ține pasul: am trecut pe calitatea eco','The phone cannot keep up: switched to eco quality'],['Am trecut pe o variantă mai simplă a imaginii','Switched to a simpler picture'],['S-a născut o lume cu doi părinți','A world with two parents was born'],['Lipește întâi codul celeilalte lumi','Paste the other world\'s code first'],
 ['Lumea din fotografie: culorile și relieful vin din ea','World from the photo: its colours and relief come from it'],['Fotografia nu a putut fi citită','The photo could not be read'],['Pe cer: constelația „','In the sky: the constellation “'],['Lectura începe: ','Reading starts: '],[' propoziții',' sentences'],['Sfârșitul lecturii','End of the reading'],['Lectura s-a oprit','Reading stopped'],['Lipește întâi un text','Paste a text first'],
 ['Părinți: ','Parents: '],[' · bunici: ',' · grandparents: '],['Sală: pilot','Hall: pilot'],['Sală: navigator','Hall: navigator'],['Orar: capcanele se mută la fiecare 8 secunde','Timetable: traps move every 8 seconds'],['Orarul s-a oprit','Timetable stopped'],
 ['Teoreme: ciur, Collatz și Fibonacci, pe rând, în zone','Theorems: sieve, Collatz and Fibonacci, zone by zone'],['Teoremele s-au oprit','Theorems stopped'],['Teoremă trecută: ','Theorem passed: '],
 ['ciurul lui Eratostene','the sieve of Eratosthenes'],['șirul Collatz','the Collatz sequence'],['șirul Fibonacci','the Fibonacci sequence'],['Ciur: ','Sieve: '],[' (culege doar numerele prime)',' (collect primes only)'],
 [' (par la stânga, impar la dreapta)',' (even left, odd right)'],[' nu e prim: ',' is not prime: '],['Cristalele cad pe bătaie când muzica e pornită','Crystals land on the beat when music is on'],['Viteza nu mai urmează ritmul','Speed no longer follows the beat'],
 ['Duet: cristalele culese de fantomă lipsesc','Duet: crystals the ghost took are gone'],['Duetul începe după primul tur complet','The duet starts after your first full lap'],['Duetul s-a oprit','Duet stopped'],
 ['Proiecție pentru cupolă, 180 de grade','Dome projection, 180 degrees'],['Imagine obișnuită','Normal picture'],['Cursa pe auz: ascultă din ce parte vine cristalul','Ride by ear: listen for the side the crystal comes from'],['Imaginea a revenit','The picture is back'],
 ['Cubul zilei ','Cube of the day '],[': aceeași lume pentru toți',': the same world for everyone'],['Pilot: numerele le vede doar navigatorul','Pilot: only the navigator sees the numbers'],['Navigatorul a ales sus','The navigator chose up'],['Navigatorul a ales jos','The navigator chose down'],
 ['Navigatorul: capcană!','Navigator: trap!'],['Șina are acum forma scrisului tău','The rail now has the shape of your handwriting'],['Scrie întâi ceva în caseta de semnătură','Write something in the signature box first'],[' mutare în ',' shift in '],
 ['Zbor liber','Free flight'],['Fragmentele tale sunt salvate','Your fragments are saved'],['Am nevoie de 27 de rânduri','I need 27 lines'],['Urma prietenului e pe traseu','Your friend\'s trail is on the track'],
 ['Mod: relaxare','Mode: relaxed'],['Mod: provocare','Mode: challenge'],['Mod: ','Mode: '],['Viteză ','Speed '],['Caleidoscop: joc','Kaleidoscope: game'],['Caleidoscop: oprit','Kaleidoscope: off'],['Caleidoscop: ','Kaleidoscope: '],
 ['Control: atingeri','Control: taps'],['Control: volan','Control: wheel'],['Control: înclinare','Control: tilt'],['Simetrie bonus: ','Bonus symmetry: '],['Sală: oprit','Hall: off'],['Sală: gazdă','Hall: host'],['Sală: spectator','Hall: audience'],
 ['Calitate: ','Quality: '],['Muzică: Orizont etern','Music: Eternal Horizon'],['Muzică: după dealuri','Music: follows the hills'],['Curbă Moore: ordin ','Moore curve: order '],['Limbă: română','Language: Romanian'],
 ['Curba Hilbert, ordin ','Hilbert curve, order '],['Curba Hilbert în față','Hilbert curve ahead'],['Curba Hilbert parcursă: ','Hilbert curve done: '],[' celule',' cells'],['Camera ','Room '],['Scara ','Scale '],[' · cub ',' · cube '],
 ['Record ','Best '],[' · tur ',' · lap '],['Fantomă ','Ghost '],['Voturi: ','Votes: '],[' sus · ',' up · '],[' jos',' down'],['Macaz în față: alege banda','Switch ahead: pick a lane'],['Macaz pe axa ','Switch on axis '],[': sus +1, jos −1',': up +1, down −1'],
 ['Axa ','Axis '],['Sala a ales sus','The hall chose up'],['Sala a ales jos','The hall chose down'],['Gol în șină: sari!','Gap in the rail: jump!'],['Șina se termină: zbori liber și revino pe mijloc!','The rail ends: fly free and come back to the centre!'],
 ['Salt reușit','Clean jump'],['Ai ratat saltul','You missed the jump'],['Aterizare reușită','Clean landing'],['Aterizare ratată','Missed landing'],['Aluneci pe fractal','Sliding on the fractal'],['Buclă verticală!','Vertical loop!'],
 ['Capcană: ','Trap: '],[' e putere de număr prim',' is a prime power'],[' e număr prim',' is prime'],[': capcană evitată',': trap avoided'],['Poartă 4D închisă: rotește lumea','4D gate closed: rotate the world'],
 [': o singură felie e adevărată',': only one slice is real'],['Caleidoscop ×','Kaleidoscope ×'],['Joc terminat: ','Game over: '],['Ai ieșit din cub!','You left the cube!'],['Camere sigure: niciun număr de aici nu poate fi prim','Safe rooms: no number here can be prime'],
 ['Cub nou','New cube'],['Turul ','Lap '],[': ai coborât la scara ',': you descended to scale '],['Relaxare: fără capcane','Relaxed: no traps'],['Provocare: trei vieți','Challenge: three lives'],['Expert: capcanele nu se văd, sari peste ele','Expert: traps are invisible, jump over them'],
 ['Mod normal','Normal mode'],['Fără rotiri, bucle și caleidoscop','No rolls, loops or kaleidoscope'],['Rotirile au revenit','Rolls are back'],['Traseul tău e activ','Your track is active'],['Traseul inițial','Original track'],
 ['Lumea din cod e activă','The coded world is active'],['Codul nu e valid','The code is not valid'],['Codul nu e o salvare validă','The code is not a valid save'],['Salvarea a fost adusă','Save imported'],['Scrie întâi un cuvânt','Type a word first'],
 ['Fractalii pulsează pe muzica ta','The fractals pulse to your music'],['Fișierul nu a putut fi redat','The file could not be played'],['Traseul urmează piesa: pasajele tari sunt văile rapide','The track follows the song: loud parts are the fast valleys'],
 ['Senzorul de înclinare nu răspunde aici: am trecut pe volan','The tilt sensor does not respond here: switched to wheel'],['Modul sală nu e disponibil în această vizualizare','Hall mode is not available in this view'],
 ['Ai votat: sus','You voted: up'],['Ai votat: jos','You voted: down'],['. Poți schimba până la macaz.','. You can change it until the switch.'],['Lumea „','World “'],['Curbă Moore de ordin ','Moore curve of order '],[' colțuri pe zonă',' corners per zone'],
 ['Copiată','Copied'],['Copiat','Copied'],['Salvată','Saved'],['Selectat: copiază manual','Selected: copy by hand'],['Copierea e blocată aici','Copying is blocked here'],['Salvarea nu merge aici','Saving does not work here']];
function trS(t){var k=t.trim();if(!k)return t;if(EXT[k])return t.replace(k,EXT[k]);var o=t;for(var i=0;i<FRG.length;i++)if(o.indexOf(FRG[i][0])>=0)o=o.split(FRG[i][0]).join(FRG[i][1]);return o;}
function trNode(n){if(lang==='ro')return;if(n.__tr===n.data)return;n.__ro=n.data;var t=trS(n.data);n.__tr=t;if(t!==n.data)n.data=t;}
function walk(root,fn){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;while((n=w.nextNode())){var pn=n.parentNode&&n.parentNode.nodeName;if(pn!=='SCRIPT'&&pn!=='STYLE'&&pn!=='TEXTAREA')fn(n);}}
try{new MutationObserver(function(ms){if(lang==='ro')return;ms.forEach(function(m){if(m.type==='characterData')trNode(m.target);else for(var i=0;i<m.addedNodes.length;i++){var a=m.addedNodes[i];if(a.nodeType===3)trNode(a);else if(a.nodeType===1)walk(a,trNode);}});}).observe(document.body,{subtree:true,childList:true,characterData:true});}catch(e){}
el('bLang').onclick=function(){if(lang==='ro'){lang='en';walk(document.body,trNode);this.textContent='Language: English';document.documentElement.lang='en';}
  else{lang='ro';walk(document.body,function(n){if(n.__ro!==undefined&&n.__tr===n.data)n.data=n.__ro;n.__ro=undefined;n.__tr=undefined;});this.textContent='Limbă: română';document.documentElement.lang='ro';}save('vertij.lang',lang);};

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
function endIntro(){el('intro').classList.remove('open');save('vertij.intro',1);setPause(false);}
el('bInNext').onclick=function(){if(inI<2)showIntro(inI+1);else endIntro();};
el('bInSkip').onclick=endIntro;
el('bIntro').onclick=function(){closeSheets();showIntro(0);};

/* sala alege macazul */
var room=null,hall=0,votes={},halls=['oprit','gazdă','spectator','pilot','navigator'],myVote=0;
function tally(){var u=0,d=0;for(var k in votes){if(votes[k]<0)u++;else d++;}return [u,d];}
try{if(window.claude&&window.claude.use){
  window.claude.use('room').then(function(r){room=r;if(!r)return;
    r.on('nav',function(m){var d=m&&m.data;if(hall!==3||!d)return;if(typeof d.w==='number'&&d.w>=0&&d.w<=6.3)wAng=d.w;if(d.br===1||d.br===-1)navBr=d.br;
      if(d.warn===1){el('flash').style.opacity=.4;setTimeout(function(){el('flash').style.opacity=0;},200);toast('Navigatorul: capcană!');}},function(){});
    r.on('st',function(m){var d=m&&m.data;if(hall!==4||!d)return;el('navN').textContent=String(d.n).slice(0,20);el('navZ').textContent=String(d.z).slice(0,40)+' · următorul macaz: axa '+String(d.ax).slice(0,1);},function(){});
    r.on('orch',function(m){var d=m&&m.data;if(hall===1&&d&&Array.isArray(d.l)&&d.l.length===4&&typeof m.peer==='string')orchV[m.peer]=d.l.map(function(x){return x?1:0;});},function(){});
    r.on('vote',function(m){var vv=m&&m.data&&m.data.v;if(hall===1&&(vv===1||vv===-1)&&typeof m.peer==='string'){votes[m.peer]=vv;}},function(){});},function(){});
  window.claude.use('tts').then(function(t){tts=t;},function(){});
  window.claude.use('downloads').then(function(d){dl=d;if(d)el('bSave').hidden=false;},function(){});}else{el('bSave').hidden=false;if(location.protocol==='https:'&&navigator.serviceWorker)navigator.serviceWorker.register('sw.js').catch(function(){});}}catch(e){}
el('bHall').onclick=function(){hall=(hall+1)%5;shownRoom='';navBr=0;this.textContent='Sală: '+halls[hall];votes={};
  if(hall&&!room){toast('Modul sală nu e disponibil în această vizualizare');}
  if(hall===2){closeSheets();el('vote').classList.add('open');}
  if(hall===4){closeSheets();el('nav').classList.add('open');}
  if(hall===3)toast('Pilot: numerele le vede doar navigatorul');};
function vote(vv){myVote=vv;el('voteP').textContent='Ai votat: '+(vv<0?'sus':'jos')+'. Poți schimba până la macaz.';
  if(room)room.emit('vote',{v:vv}).catch(function(e){el('voteP').textContent=e&&e.code==='not_permitted'?'Nu ai drept de vot pe această pagină: cere rol de colaborator.':'Votul nu a plecat. Încearcă din nou.';});
  else el('voteP').textContent='Votul nu poate fi trimis din această vizualizare.';}
el('bVoteUp').onclick=function(){vote(-1);};el('bVoteDown').onclick=function(){vote(1);};
el('bVoteClose').onclick=function(){el('vote').classList.remove('open');hall=0;el('bHall').textContent='Sală: oprit';};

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
function atlas(){var D=visited.length>1||!atlasData?{visited:visited,snaps:snaps,score:score,scale:el('scale').textContent,exit:false,t:lapT}:atlasData;
  var c=document.createElement('canvas');c.width=1080;c.height=1350;var x=c.getContext('2d');x.fillStyle='#07050d';x.fillRect(0,0,1080,1350);
  x.fillStyle='#f3efe6';x.font='700 64px system-ui,sans-serif';x.fillText('VERTIJ',60,110);
  x.font='28px system-ui,sans-serif';x.fillStyle='#b9b3c4';var d=new Date();
  x.fillText(d.toLocaleDateString('ro-RO')+' · '+D.score+' p · '+fmtT(D.t)+(D.exit?' · ieșit din cub':''),60,160);x.fillText(D.scale,60,200);
  function pr(p){var X=p[0]-14,Y=p[1]-14,Z=p[2]-14;return [540+(X-Z)*44,470+(X+Z)*22-Y*44];}
  x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=2;var cs=[10,18],i,k,m;
  for(i=0;i<2;i++)for(k=0;k<2;k++){var a=[[cs[0],cs[i],cs[k]],[cs[1],cs[i],cs[k]],[cs[i],cs[0],cs[k]],[cs[i],cs[1],cs[k]],[cs[i],cs[k],cs[0]],[cs[i],cs[k],cs[1]]];
    for(m=0;m<6;m+=2){var p0=pr(a[m]),p1=pr(a[m+1]);x.beginPath();x.moveTo(p0[0],p0[1]);x.lineTo(p1[0],p1[1]);x.stroke();}}
  x.strokeStyle='#ffb347';x.lineWidth=5;x.beginPath();D.visited.forEach(function(p,n){var q=pr(p);if(n)x.lineTo(q[0],q[1]);else x.moveTo(q[0],q[1]);});x.stroke();
  D.visited.forEach(function(p,n){var q=pr(p);x.fillStyle=n===0?'#1ae6ff':(n===D.visited.length-1?'#ff33cc':'#ffb347');x.beginPath();x.arc(q[0],q[1],9,0,7);x.fill();});
  x.fillStyle='#b9b3c4';x.font='24px ui-monospace,monospace';x.fillText('Drumul prin cub: '+D.visited.map(function(p){return p.join('·');}).join(' → ').slice(0,70),60,820);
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
el('bNavClose').onclick=function(){el('nav').classList.remove('open');hall=0;el('bHall').textContent='Sală: oprit';};

window.addEventListener('pointerdown',function(){lastInput=performance.now();},true);window.addEventListener('keydown',function(){lastInput=performance.now();},true);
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
el('bEcho').onclick=function(){var t='';[echoRec].concat(echoLay).forEach(function(Ly,i){t+=(i===0?'Turul de acum':'Acum '+i+(i===1?' tur':' tururi'))+' ('+Ly.length+' note):\n'+Ly.map(function(e){return nName(e.f);}).join(' ')+'\n\n';});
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
    if(ss&&ss.getVoices&&ss.getVoices().length){var u=new SpeechSynthesisUtterance(t);u.lang=lang==='en'?'en-US':'ro-RO';u.onend=res;u.onerror=res;ss.speak(u);}
    else if(tts){tts.speak(t,{language:lang==='en'?'en':'ro'}).then(res,res);}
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
  atlasData={visited:visited.slice(),snaps:snaps.slice(),score:score,scale:el('scale').textContent,exit:!full,t:lapT};
  if(daily){el('code').value='VERTIJ · cubul zilei '+daily+' · '+score+' p · '+fmtT(lapT)+(full?'':' · ieșit din cub');daily=null;}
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
var lastSlotS=-1,trailT=0,stT=0,rnReal='',navBr=0,domeOn=false,trailOn=true,fcount=0,last=performance.now(),lastZone=-1,hudT=0,slideT=0,beadArr=new Float32Array(8);
function frame(now){
  var dt=Math.min(.05,(now-last)/1000);ft=ft*.95+(now-last)*.05;last=now;
  if(qi===0&&!paused){if(ft>34&&scale>.3){scale*=.97;resize();}else if(ft<19&&scale<Math.min(window.devicePixelRatio||1,1.25)){scale*=1.01;resize();}}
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
      votes={};var ax=forkN%3,was=coords[ax];coords[ax]=Math.max(10,Math.min(18,was+(br<0?1:-1)));forkN++;drawScale();shownRoom='';addStory();snap('Macaz pe axa '+AX[ax]);
      if(!(hall===1&&nv>0))toast('Axa '+AX[ax]+': '+was+' → '+coords[ax]);
      if(coords[ax]===10||coords[ax]===18){exiting=true;snap('Marginea cubului');}
      else if(!trapOK())toast('Camere sigure: niciun număr de aici nu poate fi prim');}
    if(gLen&&mode!==1&&crossed(prevZZ,zzN,gp-(easyJump?110:60)))toast(gLen>12?'Șina se termină: zbori liber și revino pe mijloc!':'Gol în șină: sari!');
    if(gLen===12&&mode!==1&&crossed(prevZZ,zzN,gp+4)){var jok=jumpT>0||(easyJump&&performance.now()-lastJumpAt<700);logE('salt',jok);if(jok){setScore(score+300);toast('Salt reușit +300');}else penalty('Ai ratat saltul');}
    if(gLen>12&&!glide&&crossed(prevZZ,zzN,gp)){glide={x:lean*.85,y:0,tx:lean*.85,ty:.15};snap('Zbor liber');}
    if(glide){
      glide.ty-=.45*dt;glide.x+=(glide.tx-glide.x)*Math.min(1,dt*4);glide.y+=(glide.ty-glide.y)*Math.min(1,dt*4);
      glide.touch=false;
      if(probe&&probe.d<.35){var pen=.35-probe.d,nl=Math.hypot(probe.nx,probe.ny)||1;
        glide.x+=probe.nx/nl*pen;glide.y+=probe.ny/nl*pen;glide.tx+=(glide.x-glide.tx)*.5;glide.ty+=(glide.y-glide.ty)*.5;
        glide.touch=true;v*=1-dt*.5;slideT+=dt;if(slideT>.25){slideT=0;if(mode!==1){setScore(score+20);if(!glide.said){glide.said=true;toast('Aluneci pe fractal +20');}}}}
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
    if(ft>45&&(qi===1||scale<=.31)){slowT+=dt;if(slowT>3){slowT=0;
        if(qi===0){qi=1;el('bQual').textContent='Calitate: eco';resize();toast('Telefonul nu ține pasul: am trecut pe calitatea eco');}
        else if(qi===1&&lite<2){var np2=prog('fs',SN,DEFS[lite+1]);if(np2){PS=np2;lite++;trailOn=false;toast('Am trecut pe o variantă mai simplă a imaginii');}}}}else slowT=0;
    if(kSnapAt>0&&time>kSnapAt){kSnapAt=-1;snap('Caleidoscop');}
    if(!hil&&loopTh<0){var ti2=((1+lap%3)*1024+Math.floor(z/L*1024)%1024)*4,hh=glide?glide.y:jumpH()*.25;
      GT[ti2]=Math.max(1,Math.min(255,Math.round((lean*.85/1.6*.5+.5)*255)));GT[ti2+1]=Math.max(0,Math.min(255,Math.round((hh/1.6*.5+.5)*255)));GT[ti2+3]=255;
      trailT+=dt;if(trailT>.3){trailT=0;gtDirty=true;}}
    if(hall===3&&room){stT+=dt;if(stT>1){stT=0;room.emit('st',{n:rnReal,z:zones[curZone()].n,ax:AX[forkN%3]}).catch(function(){});}}
    var c=Math.floor((z-20)/40);if(lastC!==null&&c!==lastC&&c>=0)gemPass(c);lastC=c;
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
  if(mus===0&&ac&&sound&&!paused){var kp=ac.currentTime-lastKick;if(kp>=0&&kp<1)b=Math.max(b,.55*Math.exp(-kp*7));}beat+=(b-beat)*Math.min(1,dt*(b>beat?30:6));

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

  var zi=order[slot],Zc=zones[zi],zz=z%ZL;
  var fade=sstep(0,55,zz)*(1-sstep(ZL-55,ZL,zz));
  if(hil)fade*=Math.min(sstep(0,12,hil.s),1-sstep(hil.len-20,hil.len,hil.s));
  else if(!loopOn(slot)&&!calm&&lite===0&&!noLoop())fade*=zz<1040?1-sstep(1012,1040,zz):sstep(1040,1068,zz);
  var lastSlot=slot===NZ-1||exiting,fovE=(calm?Math.max(fov,1.5):fov)*(lastSlot?1+2.5*sstep(ZL-70,ZL,zz):1);
  if(zi!==lastZone&&!hil){lastZone=zi;el('zone').textContent=Zc.n;el('wBox').classList.toggle('on',zi===8);}
  if(zi===8&&document.activeElement!==el('wSl'))el('wSl').value=wAng;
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
  if(gain){var g=sound&&!paused?Math.min(.3,v*mult/130):0;gain.gain.setTargetAtTime(g,ac.currentTime,.15);filt.frequency.setTargetAtTime(300+v*mult*28,ac.currentTime,.15);}
  var km=kModes[ki],bonus=km==='joc'&&time<kUntil,kv=calm?0:(km==='joc'?(bonus?symN:0):(km==='oprit'?0:km));
  if(demo&&Math.floor(demoT/21)%4===3&&!calm)kv=8;
  for(var i2=0;i2<8;i2++)beadArr[i2]=i2<beads.length?beads[i2]:-1;
  var Q=qLv[qi][1];

  var still=paused&&!np;var sg=[yaw,pitch,fov,P[0],P[1],P[2],kv,kUser,stereo,photo,qi,cv.width,z,loopTh,itMax,wAng,calm].join();
  if(!still||sg!==sig){accN=0;sig=sg;}
  var jx=0,jy=0,tmp2=Q>=2&&!still;fcount++;if(still){jx=HAL[accN%8]-.5;jy=HAL3[accN%8]-.5;}else if(tmp2){jx=HAL[fcount%8]-.5;jy=HAL3[fcount%8]-.5;}
  var w=cv.width,h=cv.height;

  pass(PS,TS.f,w,h);var U=PS.U;
  gl.uniform2f(U.uRes,w,h);gl.uniform2f(U.uJit,jx,jy);gl.uniform1f(U.uTime,time);gl.uniform1f(U.uFade,fade);
  gl.uniform1f(U.uYaw,yawU);gl.uniform1f(U.uPitch,pitch+(kv&&!orbit?.3:0)+(domeOn?.45:0));gl.uniform1i(U.uZone,zi);
  var pl=Zc.pal;if(zi===10){var dm=gst.c[1]>gst.c[0]?(gst.c[2]>gst.c[1]?2:1):(gst.c[2]>gst.c[0]?2:0);pl=[[.08,.2,.35],[.5,.6,.7],[.8,.3,.55]][dm];
    gl.uniform3f(U.uG,symN,.45+.2*(dm-1),Math.min(8,3+Math.floor(Math.log(1+gst.ch)/Math.LN2)));}
  gl.uniform3f(U.uPal,pl[0]+depth*.07+palAdd,pl[1]+depth*.07+palAdd,pl[2]+depth*.07+palAdd);
  if(gtDirty)gtUp();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,gtTex);gl.uniform1i(U.uGT,2);
  gl.uniform2f(U.uFeat,noFork()?1:0,noGap()?1:0);
  gl.uniform1f(U.uDome,domeOn?1:0);gl.uniform1f(U.uShift,shiftNow());gl.uniform1f(U.uTrail,trailOn?3:0);gl.uniform3fv(U.uFog,Zc.fog);gl.uniform3fv(U.uSky,Zc.sky);gl.uniform3fv(U.uP,P);
  u3(U.uCamP,cam.eye);u3(U.uCartP,cam.cart);u3(U.uCR,cam.R);u3(U.uCU,cam.U);u3(U.uCF,cam.F);
  gl.uniform1f(U.uLZ,loopHere?z0:-1e6);u3(U.uLC,LC);u3(U.uLF,lf?lf.F:[0,0,1]);u3(U.uLU,lf?lf.U:[0,1,0]);
  if(gOn){u3(U.uGhP,add(gf.P,gf.U,.15));u3(U.uGhR,gf.R);u3(U.uGhU,gf.U);u3(U.uGhF,gf.F);}
  gl.uniform1f(U.uGhost,gOn);
  gl.uniform1f(U.uK,kv);gl.uniform1f(U.uKRot,time*.12+kUser);gl.uniform1f(U.uFov,fovE);
  gl.uniform1f(U.uPhoto,orbit?1:0);gl.uniform1f(U.uStereo,stereo?1:0);gl.uniform1f(U.uRelax,mode===1||mode===3||!trapOK()?1:0);gl.uniform1f(U.uBeat,beat);
  gl.uniform1f(U.uQ,Q);gl.uniform1f(U.uCus,cus?1:0);gl.uniform1f(U.uBrake,brakeV);
  gl.uniform1f(U.uCalm,calm?1:0);gl.uniform1f(U.uIt,itMax);gl.uniform1f(U.uW,wAng);gl.uniform1f(U.uDepth,depth%7);gl.uniform1f(U.uProbe,0);
  gl.uniform1f(U.uTrueW,bonus&&kv?trueW:-1);gl.uniform1f(U.uBar,zi===8&&mode!==1?1:0);
  gl.uniform1fv(U.uBeads,beadArr);gl.uniform1fv(U.uHA,HA);
  gl.uniform1f(U.uHil,hil?1:0);if(hil){gl.uniform1f(U.uHN,hil.pts.length);gl.uniform3fv(U.uHP,hpArr);}
  gl.drawArrays(gl.TRIANGLES,0,3);
  if(glide&&!paused){gl.bindFramebuffer(gl.FRAMEBUFFER,TP.f);gl.viewport(0,0,4,1);gl.uniform1f(U.uProbe,1);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.readPixels(0,0,4,1,gl.RGBA,gl.UNSIGNED_BYTE,pbuf);gl.uniform1f(U.uProbe,0);
    var pd=function(i){return ((pbuf[i*4]+pbuf[i*4+1]/255)/255-.5)*8;},d0p=pd(0);probe={d:d0p,nx:pd(1)-d0p,ny:pd(2)-d0p};}
  else probe=null;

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
if(load('vertij.lang')==='en')el('bLang').click();
if(!load('vertij.intro')&&!/[?&]t=1/.test(location.search))showIntro(0);
window.__t=function(o){if(o.z!==undefined)jumpTo(o.z);if(o.k!==undefined)ki=o.k;if(o.beads)beads=o.beads;
  if(o.photo!==undefined){photo=o.photo;paused=o.photo;yaw=o.yaw||0;}
  if(o.zone!==undefined){var s=slotOf(z),i=order.indexOf(o.zone);order[i]=order[s];order[s]=o.zone;}
  if(o.q!==undefined){qi=o.q;resize();}if(o.loop!==undefined){loopTh=o.loop;z=Math.floor(z/ZL)*ZL+1040;paused=true;}
  if(o.pause!==undefined)paused=o.pause;if(o.custom)applyTrack(true);if(o.moore){moore=o.moore;mooreCurve(moore);applyTrack(true);}
  if(o.calm!==undefined)calm=o.calm;if(o.mode!==undefined)mode=o.mode;if(o.w!==undefined)wAng=o.w;if(o.depth!==undefined)depth=o.depth;if(o.it!==undefined)itMax=o.it;
  if(o.bonus){kUntil=time+60;trueW=o.bonus;}if(o.code)return applyCode(worldCode());if(o.intro)showIntro(0);if(o.lap)finishLap(true);
  if(o.stereo!==undefined)stereo=o.stereo;if(o.P)P=o.P;if(o.pass!==undefined)gemPass(o.pass);
  if(o.lite!==undefined){var np3=prog('fs',SN,DEFS[o.lite]);if(np3){PS=np3;lite=o.lite;}}if(o.ev)logE(o.ev[0],o.ev[1]);if(o.set){if(o.set.bank!==undefined)bank=o.set.bank;if(o.set.rewT!==undefined)rewT=o.set.rewT;}if(o.click)el(o.click).click();if(o.tab)document.querySelector('.tab[data-t='+o.tab+']').click();if(o.gst)gst=o.gst;if(o.fork){coords[0]++;addStory();snap('test');}
  if(o.en)el('bLang').click();if(o.menu)el('bMenu').click();if(o.unhide)document.body.classList.remove('hide');
  if(o.hil!==undefined){lap=o.hil;z=Math.floor(z/ZL)*ZL+1040;startHil();hil.s=o.hs||0;}
  if(o.gl){glide={x:o.gl[0],y:o.gl[1],tx:o.gl[0],ty:o.gl[1]};}
  return {lite:lite,camp:camp,campN:campN,LG:Object.keys(LG).length,ok:trapOK(),score:score,z:z,loop:loopTh,glide:glide,probe:probe,coords:coords.slice(),room:el('rn').textContent,scale:el('scale').textContent,slot:slotOf(z)};};
})();
