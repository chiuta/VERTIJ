#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#ifndef STEPS
#define STEPS 96
#endif
uniform vec2 uRes,uJit; uniform float uTime,uFade,uYaw,uPitch; uniform int uZone;
uniform vec3 uPal,uFog,uSky,uP,uCamP,uCartP,uCR,uCU,uCF,uLC,uLF,uLU,uGhP,uGhR,uGhU,uGhF;
uniform float uK,uKRot,uFov,uPhoto,uStereo,uRelax,uBeat,uQ,uCus,uGhost,uBrake;
uniform float uLZ,uCalm,uIt,uW,uDepth,uTrueW,uBar,uProbe,uDome,uShift,uTrail;
uniform sampler2D uGT; uniform vec3 uG; uniform vec2 uFeat;
uniform float uEc,uEcN,uEcT,uEcS,uEcW; uniform vec3 uEt[2]; uniform vec4 uEcA,uEcB; uniform vec3 uEcC; uniform vec2 uEcD; uniform vec3 uEn[2];
uniform float uBeads[8]; uniform float uHA[48]; uniform float uHil,uHN;
#ifndef LITE
uniform vec3 uHP[64];
#endif
const float W=0.00047599889; const float W1=0.0052359878; const float LR=7.;
const vec3 SUN=vec3(.4472,.7454,.4948); const vec3 SUN2=vec3(-.6,.3,-.742); const vec3 BH=vec3(-.4767,.3337,.8131);
vec3 trap; float mat; float gcol; float gDecoy;
float sq(float x){return x*x;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec2 path(float z){
  if(uCus>.5){float th=z*W1;float c=cos(th),s=sin(th);float s0=0.,c0=1.,s1=s,c1=c;vec2 r=vec2(0.);
    for(int n=0;n<12;n++){r+=vec2(uHA[n]*s1+uHA[n+12]*c1,uHA[n+24]*s1+uHA[n+36]*c1);float s2=2.*c*s1-s0,c2=2.*c*c1-c0;s0=s1;c0=c1;s1=s2;c1=c2;}
    return r;}
  return vec2(14.*sin(44.*W*z)+6.*sin(99.*W*z+1.),20.*sin(47.*W*z)+6.*cos(111.*W*z));}
vec2 fork(float z){float sl=floor(z/1200.);if(uFeat.x>.5||abs(mod(sl,4.)-1.)<.5)return vec2(0.);float zz=mod(z,1200.)-(30.*mod(sl*3.,4.)-45.);return vec2(9.,-5.)*smoothstep(200.,260.,zz)*(1.-smoothstep(380.,440.,zz));}
float roll(float z){if(uCalm>.5)return 0.;float xdd=0.;
  if(uCus>.5){float th=z*W1;float c=cos(th),s=sin(th);float s0=0.,c0=1.,s1=s,c1=c;
    for(int n=0;n<12;n++){float w=float(n+1)*W1;xdd-=w*w*(uHA[n]*s1+uHA[n+12]*c1);float s2=2.*c*s1-s0,c2=2.*c*c1-c0;s0=s1;c0=c1;s1=s2;c1=c2;}}
  else{float a=44.*W,b=99.*W;xdd=-14.*a*a*sin(a*z)-6.*b*b*sin(b*z+1.);}
  float zz=mod(z,1200.);
  float sg=mod(floor(z/1200.),2.)<.5?1.:-1.;
  return clamp(-35.*xdd,-.9,.9)+6.2831853*sg*(smoothstep(480.,560.,zz)-smoothstep(880.,950.,zz));}

float lo(float z){float d=z-uLZ;return d<0.?-.75*smoothstep(-40.,-5.,d):.75*(1.-smoothstep(5.,40.,d));}
float apo(vec3 p,float s){p/=7.;float sc=1.;vec4 orb=vec4(1e3);
  for(int i=0;i<6;i++){if(float(i)>=uIt)break;p=-1.+2.*fract(.5*p+.5);float r2=dot(p,p);orb=min(orb,vec4(abs(p),r2));float k=(1.22+.12*s)/r2;p*=k;sc*=k;}
  trap=vec3(orb.w,orb.x,orb.y);return .25*abs(p.y)/sc*7.;}
float menger(vec3 p,float s){p/=13.;p+=vec3(1.,1.,0.);float d=-1e3;float sc=1.;vec3 tr=vec3(0.);
  for(int m=0;m<4;m++){if(float(m)>=uIt)break;vec3 a=mod(p*sc,2.)-1.;sc*=3.;vec3 r=abs(1.+.25*s-3.*abs(a));
    float c=(min(max(r.x,r.y),min(max(r.y,r.z),max(r.z,r.x)))-1.)/sc;if(c>d){d=c;tr=vec3(float(m)*.25,r.x*.3,r.y*.3);}}
  trap=tr;return d*13.;}
float mbox(vec3 p,float s){p/=1.7;float S=2.6+.4*s;vec3 c=mod(p+5.5,11.)-5.5;vec4 z=vec4(c,1.),z0=z;float tr=1e3;
  for(int i=0;i<8;i++){if(float(i)>=uIt)break;z.xyz=clamp(z.xyz,-1.,1.)*2.-z.xyz;float r2=dot(z.xyz,z.xyz);tr=min(tr,r2);
    z*=clamp(max(.25/r2,.25),0.,1.);z=z*vec4(S)/.25+z0;}
  trap=vec3(sqrt(tr)*.5,length(c)*.15,0.);return ((length(z.xyz)-(S-1.))/z.w-pow(S,-7.))*1.7;}
float sier(vec3 p,float s){vec3 c=mod(p+10.,20.)-10.;c/=6.5;float sc=1.;float tr=1e3;
  for(int i=0;i<8;i++){if(float(i)>=uIt)break;c=abs(c);if(c.x<c.y)c.xy=c.yx;if(c.x<c.z)c.xz=c.zx;if(c.y<c.z)c.yz=c.zy;
    c=c*2.-vec3(1.+.3*s,0.,0.);sc*=2.;c.xy=rot(.35)*c.xy;c.yz=rot(.2)*c.yz;tr=min(tr,dot(c,c));}
  trap=vec3(tr*.4,0.,0.);return (abs(c.x)+abs(c.y)+abs(c.z)-1.)*.577/sc*6.5;}
float coral(vec3 p,float s){float g1=dot(sin(p*.17),cos(p.yzx*.17));float d=(abs(g1)-.3-.12*s)/.17*.5;
  float g2=dot(sin(p*.8),cos(p.yzx*.8));d=max(d,(.35-abs(g2))/.8*.5);
  float g3=dot(sin(p*3.3),cos(p.yzx*3.3));d=max(d,(.3-abs(g3))/3.3*.5);
  trap=vec3(g1*.4+g2*.2,g2,g3);return d;}
float cubes(vec3 p,float s){vec3 id=floor((p+7.)/14.);vec3 c=abs(mod(p+7.,14.)-7.);
  float wall=6.4-max(c.x,max(c.y,c.z));
  float cr=min(max(c.x,c.y),min(max(c.y,c.z),max(c.z,c.x)))-1.7-.8*s;
  vec3 g=abs(mod(c,1.6)-.8);float gr=smoothstep(.1,.0,min(g.x,min(g.y,g.z)));
  float h=fract(sin(dot(id,vec3(12.9,78.2,37.7)))*43758.5);
  trap=vec3(floor(h*6.)*.37,gr,0.);
  return max(wall,-cr)+gr*.05;}
float bulb(vec3 p,float s){vec3 c=mod(p+7.,14.)-7.;c/=4.6;vec3 w=c;float dr=1.,r=0.;float pw=8.+2.*s;float tr=1e3;
  for(int i=0;i<5;i++){r=max(length(w),1e-4);if(float(i)>=uIt)break;tr=min(tr,r);if(r>2.)break;
    float th=acos(clamp(w.z/r,-1.,1.))*pw,ph=atan(w.y,w.x)*pw;dr=pow(r,pw-1.)*pw*dr+1.;
    w=pow(r,pw)*vec3(sin(th)*cos(ph),sin(th)*sin(ph),cos(th))+c;}
  trap=vec3(tr,length(c)*.4,0.);return .5*log(r)*r/dr*4.6*.9;}
float julia(vec3 p,float s){vec3 c=mod(p+6.,12.)-6.;c/=3.6;vec4 z=vec4(c,0.);
  vec4 cc=vec4(-.45+.25*sin(uTime*.23)+.1*s,.55*cos(uTime*.17),.2*sin(uTime*.31),-.15);
  float md2=1.,mz2=dot(z,z);float tr=1e3;
  for(int i=0;i<9;i++){if(float(i)>=uIt)break;md2*=4.*mz2;z=vec4(z.x*z.x-dot(z.yzw,z.yzw),2.*z.x*z.yzw)+cc;mz2=dot(z,z);tr=min(tr,mz2);if(mz2>4.)break;}
  trap=vec3(sqrt(tr)*.7,length(c)*.3,0.);return .25*sqrt(mz2/md2)*log(mz2)*3.6*.85;}
float tess(vec3 p,float s){vec3 c=mod(p+7.,14.)-7.;vec4 v=vec4(c,1.2*sin(uTime*.3));
  v.xw=rot(uW)*v.xw;v.yz=rot(uTime*.27)*v.yz;v.zw=rot(uTime*.19)*v.zw;
  float b=3.+.6*s;vec4 av=abs(v);vec4 f2=(av-b)*(av-b);vec4 r2=max(av-b,0.);r2*=r2;
  float d=min(min(f2.x+f2.y+r2.z+r2.w,f2.x+f2.z+r2.y+r2.w),min(f2.x+f2.w+r2.y+r2.z,f2.y+f2.z+r2.x+r2.w));
  d=min(d,min(f2.y+f2.w+r2.x+r2.z,f2.z+f2.w+r2.x+r2.y));
  trap=vec3(v.w*.15+length(c)*.05,0.,0.);return (sqrt(d)-.14)*.8;}

float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float horizon(vec3 p,float s){
  float h=-40.+.35*sin(p.x*.25+uTime*.8)*sin(p.z*.21-uTime*.6)+.12*sin(p.x*1.3+p.z*1.1+uTime*1.7);
  float d=(p.y-h)*.7;trap=vec3(0.,0.,0.);
  vec2 id=floor((p.xz+40.)/80.);vec2 c=mod(p.xz+40.,80.)-40.;float top=-40.+8.+h2(id)*(42.+10.*s);
  float r=length(c);float rad=max(top-p.y,0.)*.11;float d2=p.y<top?(r-rad)*.85:length(vec2(r,p.y-top));
  if(d2<d){d=d2;trap=vec3(1.,p.y,h2(id));}
  return d;}
float garden(vec3 p,float s){vec3 c=mod(p+13.,26.)-13.;c.y+=9.;float sc=1.;float d=1e9;float tr=0.;float N=max(uG.x,2.);float seg=6.2831853/N;
  for(int i=0;i<8;i++){if(float(i)>=min(uG.z,uIt))break;
    float h=clamp(c.y,0.,4.);float dc=(length(c-vec3(0.,h,0.))-.42+.04*float(i))/sc;if(dc<d){d=dc;tr=float(i);}
    c.y-=4.;float a=atan(c.z,c.x);a=mod(a+seg*.5,seg)-seg*.5;c.xz=length(c.xz)*vec2(cos(a),sin(a));
    c.xy=rot(-uG.y-.1*s)*c.xy;c*=1.45;sc*=1.45;}
  float lf=(length(c)-1.6)/sc;if(lf<d){d=lf;tr=9.;}
  trap=vec3(tr*.09,c.y*.02,tr);return d*.8;}
float ent(vec3 q){
  float bs=length(q)-4.9;q/=4.;
  if(uEcB.w<1.5){float dash=(abs(fract(q.y*2.5-uTime*.4)-.5)-.32)*.4;return max(max(length(q.xz)-.03,abs(q.y)-1.1),dash)*4.;}
  float th=0.;if(uEcB.w<2.5){th=abs(q.z);q.z=0.;}
  float sc=1.,an=uEcA.x+.25*sin(uTime*uEcB.z);
  for(int i=0;i<5;i++){if(float(i)>=uEcA.w)break;q=abs(q);q.xy=rot(an)*q.xy;if(uEcB.w>2.5)q.yz=rot(uEcA.y)*q.yz;q=q*uEcA.z-vec3(.9,.7,uEcB.w>2.5?.5:0.)*(uEcA.z-1.);sc*=uEcA.z;}
  float d;
  if(uEcB.x<.5)d=length(q)-uEcB.y;
  else if(uEcB.x<1.5)d=(abs(q.x)+abs(q.y)+abs(q.z)-uEcB.y)*.577;
  else if(uEcB.x<2.5){vec3 b=abs(q)-uEcB.y*.75;d=length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.);}
  else d=length(vec2(length(q.xy)-uEcB.y,q.z))-uEcB.y*.28;
  d/=sc;if(uEcB.w<2.5)d=max(d,th-.02);
  return max(d*4.*.8,bs);}
float map(vec3 p){
  vec3 w=p;float lf=.8;float dm=0.;bool eLow=uEc>-.5&&uEc<3.5;
  if(abs(uP.z)>.005){w.xy=rot(uP.z*.015*p.z)*w.xy;lf/=1.+.6*abs(uP.z);}
  if(abs(uP.y)>.005){w+=uP.y*1.5*sin(w.yzx*.25);lf/=1.+.4*abs(uP.y);}
  if(uDepth>.5){float sc=pow(.7,uDepth);w.xz=rot(uDepth*.7)*w.xz;w=w*sc+uDepth*vec3(3.1,1.7,0.);lf/=sc;}
  float s=uP.x+uBeat*.25;float d;
  if(eLow){d=1e3;trap=vec3(0.);
    if(uEc>2.5){vec3 v=14.-abs(mod(p+14.,28.)-14.);d=sqrt(max(dot(v,v)-pow(max(v.x,max(v.y,v.z)),2.),0.))-.04;dm=9.;}
    else if(uEc>1.5){d=p.y-uCartP.y+1.6;dm=8.;}}
  else{
#ifdef ZONE
  d=ZMAP(w,s);
#else
  if(uZone==0)d=apo(w,s);else if(uZone==1)d=menger(w,s);else if(uZone==2)d=mbox(w,s);else if(uZone==3)d=sier(w,s);
  else if(uZone==4)d=coral(w,s);else if(uZone==5)d=cubes(w,s);else if(uZone==6)d=bulb(w,s);else if(uZone==7)d=julia(w,s);else if(uZone==8)d=tess(w,s);else if(uZone==9)d=horizon(w,s);else d=garden(w,s);
#endif
  d*=lf;}
#ifndef LITE
  if(uHil>.5){float pd=1e9;vec3 a=uHP[0];
    for(int i=1;i<64;i++){if(float(i)>=uHN)break;vec3 b=uHP[i];vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);vec3 q=pa-ba*h;pd=min(pd,dot(q,q));a=b;}
    pd=sqrt(pd);d=max(d,2.-pd);float rl=pd-.07;
    if(uProbe>.5){mat=0.;return d;}
    if(rl<d){mat=1.;return rl;}
    mat=0.;return d;}
#endif
  vec3 LS=cross(uLU,uLF);
  vec2 q=p.xy-path(p.z)-LS.xy*lo(p.z);vec2 fk=fork(p.z);
  if(dot(fk,fk)>.0001){vec2 qa=q-fk,qb=q+fk;q=dot(qa,qa)<dot(qb,qb)?qa:qb;}
  float l=length(q);
  vec3 lc=p-uLC;float lx=dot(lc,LS),ly=dot(lc,uLU),lz=dot(lc,uLF);float rho=length(vec2(ly,lz));float lth=0.;
  if(abs(LR-rho)<3.&&abs(lx)<4.){lth=mod(atan(lz,-ly+1e-6),6.2831853);lx-=1.5*(lth/6.2831853-.5);}
  vec2 kl=vec2(lx,LR-rho);float ll=length(kl);bool lp=ll<l;if(lp)l=ll;
  if(!(eLow&&uEc<2.5))d=max(d,2.2-l);
  if(uProbe>.5){mat=0.;return d;}
  if(uEcB.w>.5){for(int ei=0;ei<2;ei++){vec3 eq=p-uEn[ei];float bl=length(eq)-5.1;
    if(!eLow)d=max(d,7.4-length(eq*vec3(1.,1.,.22)));
    if(bl<.7){float e=ent(eq);if(e<d){d=e;dm=10.;}}else d=min(d,bl);
    if(uEcT>.5){vec3 ba=uEt[ei]-uEn[ei];float th=clamp(dot(eq,ba)/dot(ba,ba),0.,1.);float td=length(eq-ba*th)-mix(.4,.13,th)-.05*sin(th*18.-uTime*5.);if(td<d){d=td;dm=10.;}}}}
  float r=l-1.75;float mm=1.;
  if(l<2.05){
    vec2 k;float along;bool rails=true;r=1e3;
    if(lp){k=kl;along=lth*LR;}
    else{float a=roll(p.z);float c=cos(a),sn=sin(a);k=vec2(c*q.x+sn*q.y,-sn*q.x+c*q.y);along=p.z;float zm=mod(p.z,1200.);float sl=floor(p.z/1200.);float gp=660.+20.*mod(sl*7.+3.,5.);float m3=mod(sl,3.);float gl=m3<.5?130.:(m3<1.5?12.:0.);rails=uFeat.y>.5||zm<gp||zm>gp+gl;}
    if(rails&&eLow&&uEc<2.5){if(uEc>.5){r=length(vec2(k.x,k.y+.78))-.04;mm=11.;}}
    else if(rails){
      r=length(vec2(abs(k.x)-.34,k.y+.45))-.035;
      r=min(r,length(vec2(k.x,k.y+.78))-.08);
      float zz=mod(along,1.)-.5;
      r=min(r,max(abs(zz)-.04,max(abs(k.x)-.36,abs(k.y+.52)-.025)));
      r=min(r,max(abs(zz)-.03,max(abs(k.x)-.03,abs(k.y+.65)-.13)));
      r*=.75;}
    if(!lp){
      float gz=mod(p.z,40.)-20.;float gi=floor(p.z/40.);float ln=mod(gi*2.+floor(gi/3.),3.)-1.;float gs=gi+uShift;
      bool tp=mod(gs*5.+floor(gs/7.)+2.*floor(gs/3.),6.)>4.5;float ty=mod(floor(gs/7.),3.);
      float gv=texture2D(uGT,vec2((gi+.5)/1024.,.125)).r;if(gv>.35)ln=floor(gv*5.+.5)-3.;bool ghid=gv>.1&&gv<.3;
      if(gDecoy>.5&&!tp)ln=mod(ln+2.,3.)-1.;
      vec3 g=vec3(k.x-ln*.85,k.y-.6,gz);g.xz=rot(uTime*(gDecoy>.5?-2.:2.))*g.xz;float gd;
      if(!tp)gd=ghid?1e3:(abs(g.x)+abs(g.y)+abs(g.z)-.3)*.577;
      else if(uRelax>.5)gd=1e3;
      else if(ty<.5)gd=max(abs(g.x),max(abs(g.y),abs(g.z)))-.27;
      else if(ty<1.5)gd=max(length(vec2(k.x-.85*sin(uTime*1.5+gi),gz))-.05,abs(k.y-.5)-.9);
      else gd=max(max(abs(gz)-.06,.42-abs(k.x-ln*.85)),max(abs(k.x)-1.25,abs(k.y-.5)-.7));
      if(gd<r){r=gd;mm=2.;gcol=tp?3.:mod(gi+floor(gi/4.),3.);}
#ifndef LITE
      for(int ti=0;ti<3;ti++){if(float(ti)>=uTrail||(eLow&&uEc<2.5))break;vec4 tv=texture2D(uGT,vec2(p.z/13200.,(float(ti)+1.5)/4.));
        if(tv.a>.6){float td=length(vec2(k.x-(tv.r*2.-1.)*1.6,k.y-.15-(tv.g*2.-1.)*1.6))-.02;if(td<r){r=td;mm=7.;gcol=float(ti);}}}
#endif
      if(uBar>.5){float zb=mod(p.z+60.,120.)-60.;float bi=floor((p.z+60.)/120.);
        if(cos(uW-bi*1.5707963)<.85){float bd=max(max(abs(zb)-.03,min(abs(mod(k.x,.5)-.25),abs(mod(k.y,.5)-.25))-.035),l-2.);if(bd<r){r=bd;mm=6.;}}}}
    vec3 cc=p-uCartP;
    if(eLow&&uEc<2.5){if(uEc>.5&&uK<.5){float cd=length(cc+uCU*.6)-.1;if(cd<r){r=cd;mm=4.;}}}
    else if(dot(cc,cc)<4.&&uK<.5){vec3 c3=vec3(dot(cc,uCR),dot(cc,uCU),dot(cc,uCF));
      float cd=length(max(abs(c3)-vec3(.3-.14*smoothstep(.05,.5,c3.z),.09-.03*smoothstep(.2,.5,c3.z),.5),0.))-.07;
      cd=min(cd,length(max(abs(vec3(abs(c3.x)-.36,c3.y+.02,c3.z+.1))-vec3(.015,.05,.32),0.))-.02);
      cd=min(cd,length(max(abs(c3-vec3(0.,.22,-.5))-vec3(.26,.3,.05),0.))-.04);
      if(cd<r){r=cd;mm=3.;}
      vec3 wq=vec3(abs(c3.x)-.34,c3.y+.5,abs(c3.z)-.34);float wh=max(length(wq.yz)-.09,abs(wq.x)-.035);
      wh=min(wh,length(vec3(wq.x,max(abs(c3.y+.3)-.2,0.),wq.z))-.025);if(wh<r){r=wh;mm=1.;}
      float bar=length(vec3(max(abs(c3.x)-.3,0.),c3.y-.24,c3.z-.36))-.025;
      bar=min(bar,length(vec3(abs(c3.x)-.3,max(abs(c3.y-.16)-.08,0.),c3.z-.36))-.025);
      if(bar<r){r=bar;mm=1.;}
      float li=length(vec3(abs(c3.x)-.2,c3.y-.02,c3.z-.56))-.06;if(li<r){r=li;mm=4.;}}
    if(uGhost>.5){vec3 g2=p-uGhP;if(dot(g2,g2)<4.){vec3 c3=vec3(dot(g2,uGhR),dot(g2,uGhU),dot(g2,uGhF));
      float gd2=length(max(abs(c3-vec3(0.,.1,.2))-vec3(.3,.2,.7),0.))-.07;if(gd2<r){r=gd2;mm=5.;}}}
  }
  if(uEcN>4.5&&!lp){float gz=mod(p.z+40.,80.)-40.;float gb=max(abs(gz)-.06,l-2.3);bool gn=gb<.35;
#ifndef LITE
    bool sn=uEcS>.5&&l>1.6&&l<2.3;
#else
    bool sn=false;
#endif
    if(gn||sn){float a2=roll(p.z),c2=cos(a2),s2=sin(a2);vec2 kk=vec2(c2*q.x+s2*q.y,-s2*q.x+c2*q.y);float ang=atan(kk.y,kk.x),rr=length(kk);
      if(gn){float sg=6.2831853/uEcN;float aa=mod(ang+1.5708+sg*.5,sg)-sg*.5;float gd=length(vec2(cos(aa)*rr-2.12*cos(sg*.5),gz))-.035;if(gd<r){r=gd;mm=12.;}
        float pk=uEcN*.5*ang,pin=.3+.5*fract(uEcW*9.7),prs=1.45*(pin+(1.-pin)*abs(cos(pk)));float pg=sqrt(1.+sq(1.45*(1.-pin)*uEcN*.5*sin(pk)/max(rr,.3)));float ps=length(vec2((rr-prs)/pg,gz))-.018;if(ps<r){r=ps;mm=12.;}}
      if(sn){float ss=6.2831853/uEcS;float ai=floor((ang+3.14159265)/ss);float al=ang+3.14159265-(ai+.5)*ss;
        float am=.09*sin(p.z*uEcW+ai*2.4)*sin(uTime*3.+ai*1.7);float sd=(length(vec2(rr*cos(al)-(1.98+am),rr*sin(al)))-.012)*.8;if(sd<r){r=sd;mm=13.;}}}
    if(!gn)r=min(r,gb);
#ifndef LITE
    if(uEcS>.5&&!sn)r=min(r,max(abs(l-1.98)-.12,.02));
#endif
  }
  if(r<d){mat=mm;return r;}
  mat=dm;return d;
}
vec3 pal(float t){return .5+.5*cos(6.2831853*(t+uPal));}
vec3 gemc(float c){return c<.5?vec3(1.,.6,.1):c<1.5?vec3(.1,.9,1.):c<2.5?vec3(1.,.2,.8):vec3(1.,.03,.02);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float h1(float n){return fract(sin(n)*43758.5453);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);float n=dot(i,vec3(1.,57.,113.));
  return mix(mix(mix(h1(n),h1(n+1.),f.x),mix(h1(n+57.),h1(n+58.),f.x),f.y),mix(mix(h1(n+113.),h1(n+114.),f.x),mix(h1(n+170.),h1(n+171.),f.x),f.y),f.z);}
vec3 skyc(vec3 rd,bool full){
  if(uEc>-.5&&uEc<3.5){if(uEc<2.5||!full)return vec3(0.);vec3 g0=floor(rd*110.);float s0=h1(dot(g0,vec3(1.,57.,113.)));return step(.9965,s0)*(.5+.5*h1(s0*91.))*vec3(.9,.95,1.);}
  vec3 add=vec3(0.);
  if(full&&uZone!=9){float ca=clamp(dot(rd,BH),-1.,1.);float a=acos(ca);float rs=.075;
    if(a<rs)return vec3(0.);
    vec3 perp=normalize(rd-BH*ca+1e-5);
    add=exp(-sq((a-rs*1.45)/(rs*.22)))*(1.+.7*perp.x)*vec3(1.,.55,.2)*2.2;
    add+=exp(-sq((a-rs*1.05)/(rs*.05)))*vec3(1.,.9,.7);
    float a2=a-rs*rs*2.2/a;rd=normalize(BH*cos(a2)+perp*sin(a2));}
  vec3 c=mix(uFog,uSky,clamp(rd.y*.6+.5,0.,1.));
  if(uQ>.5){float nb=n3(rd*2.3+3.)*.55+n3(rd*4.9)*.3+(full?n3(rd*11.)*.15:.07);
    c+=pal(nb*.9+.2)*smoothstep(.45,.85,nb)*.55;c+=uSky*smoothstep(.3,.7,n3(rd.zxy*1.7+9.))*.35;}
  if(full){vec3 g=floor(rd*110.);float st=h1(dot(g,vec3(1.,57.,113.)));c+=step(.9965,st)*(.5+.5*h1(st*91.))*vec3(.9,.95,1.);}
  if(uZone==9){vec3 sd=normalize(vec3(0.,.07,1.));float sr=.24*(1.+uBeat*.12);
    c+=vec3(1.,.32,.5)*exp(-abs(rd.y)*10.)*(.5+uBeat*.4)+vec3(.35,.1,.5)*exp(-abs(rd.y)*3.)*.22;
    float a=acos(clamp(dot(rd,sd),-1.,1.));
    if(a<sr){float yy=(rd.y-sd.y)/sr;float band=yy<.1?step(.38-.25*yy,fract(yy*6.-uTime*.15)):1.;
      c=mix(c,mix(vec3(1.,.22,.55),vec3(1.,.88,.35),clamp(yy*.6+.5,0.,1.))*1.7,band*smoothstep(sr,sr*.97,a));}
    c+=vec3(1.,.4,.5)*.12*exp(-a*4.);
    if(full&&rd.y>0.){vec2 sc=vec2(atan(rd.x,rd.z)/6.2831853+.5,clamp(rd.y*1.15,0.,.999));vec2 cg=sc*vec2(30.,11.);vec2 cell=floor(cg);float gi=cell.x+cell.y*30.;
      float lit=texture2D(uGT,vec2((gi+.5)/1024.,.125)).g;vec2 jf=fract(cg)-.5-vec2(h1(gi)-.5,h1(gi*1.7)-.5)*.5;
      c+=lit*vec3(1.,.95,.8)*(smoothstep(.16,0.,length(jf))*2.5+smoothstep(.5,0.,length(jf))*.15);}
    return c+add;}
  float s1=max(dot(rd,SUN),0.),s2=max(dot(rd,SUN2),0.);
  c+=vec3(1.,.8,.55)*(pow(s1,900.)*8.+pow(s1,30.)*.45);
  c+=vec3(.45,.65,1.)*(pow(s2,1400.)*6.+pow(s2,40.)*.3);
  return c+add;}
void surf(float m,vec3 tr,float gcv,vec3 p,vec3 n,vec3 rd,out vec3 alb,out float glo,out float met,out vec3 emi){
  emi=vec3(0.);glo=.5;met=0.;
  if(m>12.5){alb=vec3(0.);emi=mix(uEcC,vec3(1.),.2)*1.6;glo=0.;}
  else if(m>11.5){alb=vec3(0.);emi=mix(uEcC,vec3(1.),.35)*1.8;glo=0.;}
  else if(m>10.5){alb=vec3(0.);emi=vec3(.41,.6,.9)*2.4;glo=0.;}
  else if(m>9.5){float rim=pow(1.-abs(dot(n,rd)),2.);alb=mix(uEcC*.55,vec3(.004),uEcD.x);emi=uEcC*uEcD.y*mix(.45+1.2*rim,.22+3.2*rim,uEcD.x);glo=.8;met=.4;}
  else if(m>8.5){alb=vec3(0.);emi=vec3(.3,.75,1.)*1.4/(1.+.0005*dot(p-uCamP,p-uCamP));glo=0.;}
  else if(m>7.5){alb=vec3(0.);glo=0.;float gw=.03+.004*distance(p,uCamP);vec2 gg=abs(fract(p.xz*.5)-.5)*2.;emi=vec3(.41,.6,.9)*smoothstep(gw,0.,min(gg.x,gg.y))*1.5/(1.+.0004*dot(p-uCamP,p-uCamP));}
  else if(m>6.5){alb=vec3(0.);emi=(gcv<.5?vec3(1.,.8,.3):gcv<1.5?vec3(.3,1.,.9):vec3(1.,.4,.9))*1.5;}
  else if(m>5.5){alb=vec3(.02);emi=vec3(1.,.15,.9)*1.6;}
  else if(m>4.5){alb=vec3(0.);emi=vec3(.15,.85,1.)*(.5+.9*pow(1.-abs(dot(n,rd)),2.));}
  else if(m>3.5){alb=vec3(1.);emi=vec3(1.,.95,.8)*3.;}
  else if(m>2.5){alb=vec3(.04,.42,.48);glo=.85;met=.7;}
  else if(m>1.5){alb=gemc(gcv);emi=alb*1.1;glo=1.;met=.3;}
  else if(m>.5){alb=vec3(1.,.78,.42);glo=.9;met=1.;}
  else if(uZone==0){alb=pal(tr.x*.45+tr.y*.15+dot(n,rd)*.55+p.z*.002);glo=.7;met=.55;}
  else if(uZone==1){float g=step(.45,tr.x);alb=mix(vec3(.30,.31,.35),vec3(1.,.7,.25),g);glo=mix(.35,.9,g);met=g;}
  else if(uZone==2){alb=vec3(.02,.02,.035)+.12*pal(tr.x);glo=.97;met=.92;}
  else if(uZone==3){alb=mix(vec3(.06,.42,.3),vec3(.88,.95,.84),smoothstep(.25,.75,fract(tr.x*2.3+p.y*.05)));glo=.75;met=.1;}
  else if(uZone==4){alb=pal(tr.x*.6+.1)*.9;glo=.3;emi=pal(tr.y*.2+.5)*pow(1.-max(dot(n,-rd),0.),3.)*.7;}
  else if(uZone==5){vec3 rc=pal(tr.x);alb=rc*.3+.03;emi=rc*tr.y*1.7;glo=.85;met=.35;}
  else if(uZone==6){alb=pal(tr.x*.9+tr.y*.3);glo=.55;met=.25;}
  else if(uZone==7){alb=pal(tr.x*.5+uTime*.03)*.6;glo=.92;met=.65;}
  else if(uZone==8){alb=vec3(.04);emi=pal(tr.x+uTime*.08)*1.5;glo=.8;met=.2;}
  else if(uZone==10){if(tr.z>8.5){alb=pal(.3+tr.y)*.9;emi=alb*.5;glo=.4;}else{alb=mix(vec3(.25,.16,.1),pal(tr.x),.35);glo=.35;}}
  else if(tr.x<.5){alb=vec3(.01,.03,.06);glo=.97;met=.95;float gx=abs(fract(p.x*.125)-.5),gz=abs(fract(p.z*.125+uTime*.05)-.5);
    emi=vec3(1.,.2,.7)*smoothstep(.03,.0,min(gx,gz))*.9;}
  else{alb=vec3(.05,.02,.09);glo=.8;met=.5;emi=mix(vec3(.2,.8,1.),vec3(1.,.25,.7),tr.z)*smoothstep(.08,.0,abs(fract(tr.y*.2-uTime*.2)-.5))*1.4;}
  emi*=1.+uBeat;
}
vec3 gateLight(vec3 p){
  vec2 q=p.xy-path(p.z)-cross(uLU,uLF).xy*lo(p.z);vec2 fk=fork(p.z);
  if(dot(fk,fk)>.0001){vec2 qa=q-fk,qb=q+fk;q=dot(qa,qa)<dot(qb,qb)?qa:qb;}
  float a=roll(p.z);float c=cos(a),sn=sin(a);vec2 k=vec2(c*q.x+sn*q.y,-sn*q.x+c*q.y);
  float gz=mod(p.z,40.)-20.;float gi=floor(p.z/40.);float ln=mod(gi*2.+floor(gi/3.),3.)-1.;float gs=gi+uShift;
  bool tp=mod(gs*5.+floor(gs/7.)+2.*floor(gs/3.),6.)>4.5;float ty=mod(floor(gs/7.),3.);
  float gv=texture2D(uGT,vec2((gi+.5)/1024.,.125)).r;if(gv>.35)ln=floor(gv*5.+.5)-3.;
  if((tp&&uRelax>.5)||(!tp&&gv>.1&&gv<.3))return vec3(0.);
  vec3 v=vec3(k.x-ln*.85,k.y-.6,gz);
  if(tp&&ty>.5&&ty<1.5)v=vec3(k.x-.85*sin(uTime*1.5+gi),0.,gz);
  return gemc(tp?3.:mod(gi+floor(gi/4.),3.))*1.8/(1.+dot(v,v)*.45);}
vec3 trace2(vec3 ro,vec3 rd){float t=.05;bool h=false;
  for(int i=0;i<40;i++){float d=map(ro+rd*t);if(d<.004*t+.002){h=true;break;}t+=d;if(t>60.)break;}
  if(!h)return skyc(rd,false);
  float m=mat;vec3 tr=trap;float gcv=gcol;vec3 p=ro+rd*t;vec3 alb,emi;float gl,me;
  surf(m,tr,gcv,p,-rd,rd,alb,gl,me,emi);
  vec3 c=alb*(.5+gateLight(p)*.5)+emi;return mix(c,skyc(rd,false),1.-exp(-t*t*.0004));}
vec3 ktunnel(vec2 uv){float r=length(uv)+1e-3;float seg=6.2831853/8.;float a=abs(mod(atan(uv.y,uv.x)+uTime*.3,seg)-seg*.5);
  vec2 g=vec2(a*3./seg,log(r)*1.6-uTime*2.5)*vec2(2.,1.5);vec2 id=floor(g);vec2 fr=fract(g);float tri=step(fr.x,fr.y);
  float h=hash(id+tri*17.);vec3 c=pal(h+uTime*.05)*(.35+1.1*h);
  float e=min(min(fr.x,fr.y),min(1.-fr.x,min(1.-fr.y,abs(fr.x-fr.y))));
  c*=smoothstep(0.,.07,e);c+=vec3(1.,.9,.7)*.3/(r*5.+.25);return c*1.25;}
void main(){
  if(uProbe>.5){float ix=floor(gl_FragCoord.x);vec3 q=uCartP+(ix<.5?vec3(0.):ix<1.5?uCR*.15:ix<2.5?uCU*.15:uCF*.15);
    float v=clamp(map(q)/8.+.5,0.,1.)*255.;gl_FragColor=vec4(floor(v)/255.,fract(v),0.,1.);return;}
  vec2 fc=gl_FragCoord.xy+uJit;vec2 res=uRes;float eye=0.;
  if(uStereo>.5){res.x*=.5;if(fc.x>res.x){fc.x-=res.x;eye=1.;}else eye=-1.;}
  vec2 uv=(fc*2.-res)/min(res.y,res.x*1.3);vec2 uv0=uv;
  bool kon=uK>.5;float kan=0.,krad=0.,seg=1.;
  if(kon){seg=6.2831853/uK;kan=atan(uv.y,uv.x)+uKRot;krad=length(uv);
    kan=abs(mod(kan,seg)-seg*.5);uv=krad*vec2(sin(kan),-cos(kan)*.9);}
  gDecoy=0.;if(kon&&uTrueW>-.5){float wi=floor((atan(uv0.y,uv0.x)+uKRot)/seg);gDecoy=mod(wi-uTrueW,uK)>.5?1.:0.;}
  vec3 dl=normalize(vec3(uv,uFov));
  bool dome=uDome>.5&&!kon;float dr=0.;
  if(dome){vec2 du=(fc*2.-res)/min(res.x,res.y);dr=length(du);float th=dr*1.5708;dl=vec3(sin(th)*du/max(dr,1e-4),cos(th));}
  dl.yz=rot(uPitch)*dl.yz;dl.xz=rot(-uYaw)*dl.xz;
  vec3 rd=normalize(uCR*dl.x+uCU*dl.y+uCF*dl.z);
  vec3 ro=uCamP+uCR*eye*.035;
  if(uPhoto>.5){vec3 dc=vec3(0.,0.,1.);dc.yz=rot(uPitch)*dc.yz;dc.xz=rot(-uYaw)*dc.xz;
    ro=uCartP+uCU*.45-normalize(uCR*dc.x+uCU*dc.y+uCF*dc.z)*1.3+uCR*eye*.035;}
  float t=.05;float steps=0.;bool hit=false;
  for(int i=0;i<STEPS;i++){float d=map(ro+rd*t);if(d<.0012*t+.0004){hit=true;break;}t+=min(d,4.);steps+=1.;if(t>140.)break;}
  float m=mat;vec3 tr=trap;float gcv=gcol;
  vec3 sky=skyc(rd,true);
  vec3 col=sky;
  if(hit){
    vec3 p=ro+rd*t;
    float e=.0015*t+.0008;vec2 h=vec2(1.,-1.);
    vec3 n=normalize(h.xyy*map(p+h.xyy*e)+h.yyx*map(p+h.yyx*e)+h.yxy*map(p+h.yxy*e)+h.xxx*map(p+h.xxx*e));
    vec3 alb,emi;float glo,met;surf(m,tr,gcv,p,n,rd,alb,glo,met,emi);
    float ao=1.-.6*steps/float(STEPS);
    if(uQ>.5){float occ=0.,sca=1.;for(int i=1;i<=4;i++){float hh=.07*float(i*i);occ+=(hh-map(p+n*hh))*sca;sca*=.6;}ao*=clamp(1.-1.3*occ,0.,1.);}
    float sh=1.;
    if(uQ>1.5){float ts=.12;for(int i=0;i<22;i++){float hh=map(p+n*.03+SUN*ts);sh=min(sh,9.*hh/ts);ts+=clamp(hh,.08,2.5);if(sh<.02||ts>35.)break;}sh=clamp(sh,0.,1.);}
    float dif=clamp(dot(n,SUN),0.,1.)*(.3+.7*sh);float dif2=clamp(dot(n,SUN2),0.,1.)*.3;
    float amb=.5+.5*n.y;
    float head=pow(clamp(dot(n,-rd),0.,1.),2.)*4.5/(1.+t*t*.03);
    vec3 rf=reflect(rd,n);
    float fre=pow(1.-clamp(dot(n,-rd),0.,1.),5.);float F=mix(.04,1.,met)+(1.-mix(.04,1.,met))*fre;
    vec3 env=(uQ>1.5&&m>.5&&m<3.5)?trace2(p+n*.03,rf):skyc(rf,false);
    float spe=pow(clamp(dot(rf,SUN),0.,1.),mix(8.,160.,glo))*glo*2.2*sh;
    vec3 gl=(uQ>.5&&uHil<.5)?gateLight(p):vec3(0.);
    vec3 lit=dif*vec3(1.,.9,.75)*1.1+dif2*vec3(.45,.65,1.)+amb*(uSky*1.4+.18)+head*vec3(1.,.9,.75)+gl;
    if(uEcB.w>.5&&m<9.5){for(int ei=0;ei<2;ei++){vec3 lv=uEn[ei]-p;float l2=dot(lv,lv);lit+=uEcC*uEcD.y*(.25+.75*max(dot(n,lv)*inversesqrt(l2),0.))*9./(1.+.1*l2);}}
    col=alb*(1.-met*.75)*lit*ao+env*F*glo*ao*(m>.5?1.:.6)+spe*vec3(1.,.9,.75)+emi;
    if(uQ>1.5&&m>1.5&&m<2.5&&gcv<2.5){vec3 rr2=refract(rd,n,.75);vec3 thr=trace2(p+rr2*.75,rr2);col=mix(thr*alb*1.5,env,F)+emi*.35+spe;}
    col=mix(col,sky,1.-exp(-t*t*.00016));
  }
  float ev=(uEc>-.5&&uEc<3.5)?0.:1.;
  if(uQ>1.5&&uZone!=9&&ev>.5){float acc=0.;float tm=min(t,45.);float dth=h1(dot(gl_FragCoord.xy,vec2(12.9898,78.233)));
    for(int i=0;i<10;i++){vec3 ps=ro+rd*tm*(float(i)+dth)/10.;acc+=smoothstep(0.,1.5,map(ps+SUN*4.));}
    col+=vec3(1.,.85,.6)*acc*tm*.001*(.4+1.6*pow(max(dot(rd,SUN),0.),4.));}
  col+=uSky*(steps*.002+uBeat*.35)*ev;
  if(kon){for(int i=0;i<8;i++){float b=uBeads[i];if(b>-.5){float ai=seg*.5*fract(float(i)*.37+.2);float ri=.3+.1*float(i);
    float dd=abs((kan-ai)*krad)+abs(krad-ri);col=mix(col,gemc(b)*1.8,smoothstep(.05,.035,dd));}}}
  if(uFade<.999)col=mix(ktunnel(uv0),col,uFade);
  if(uBrake>.01){for(int i=0;i<10;i++){float fi=float(i);float sd=fi<5.?-1.:1.;float tt=fract(uTime*(1.6+h1(fi)*1.2)+h1(fi*7.3));
    vec2 sp=vec2(sd*(.3+tt*(.3+.5*h1(fi*3.1))),-.85+tt*.6-tt*tt*.75);
    col+=vec3(1.,.6,.2)*uBrake*smoothstep(.03,0.,length(uv0-sp))*(1.-tt)*3.;}}
  if(dome){if(dr>1.)col=vec3(0.);}else col*=1.-.11*dot(uv0,uv0);
  col=col/(1.+col*.35);
  gl_FragColor=vec4(pow(max(col,0.),vec3(.4545)),t/(t+8.));
}
