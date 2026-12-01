import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const A='URFDLB';
const V=['30124567000000003012456789ab000000000000','41207563200110028123b56749a0000000000000','15230467120021000923486715ab010001001100','01235674000000000123567489ab000000000000','026341570120021001a34597826b000000000000','0137452600120021012b456a8937000100010011'].map(s=>{const z=[...s].map(y=>parseInt(y,12));return{cp:z.slice(0,8),co:z.slice(8,16),ep:z.slice(16,28),eo:z.slice(28)}});
const K=()=>({cp:[0,1,2,3,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:[0,1,2,3,4,5,6,7,8,9,10,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]});
const C=c=>({cp:c.cp.slice(),co:c.co.slice(),ep:c.ep.slice(),eo:c.eo.slice()});
function t(c,f){const m=V[f],cp=new Array(8),co=new Array(8),ep=new Array(12),eo=new Array(12);for(let i=0;i<8;i++){cp[i]=c.cp[m.cp[i]];co[i]=(c.co[m.cp[i]]+m.co[i])%3}for(let i=0;i<12;i++){ep[i]=c.ep[m.ep[i]];eo[i]=(c.eo[m.ep[i]]+m.eo[i])%2}c.cp=cp;c.co=co;c.ep=ep;c.eo=eo}
function q(c,mv){for(const m of mv){const f=(m/3)|0,n=(m%3)+1;for(let k=0;k<n;k++)t(c,f)}return c}
const f=(x,n)=>9*A.indexOf(x)+n-1;
const G=[[f('U',9),f('R',1),f('F',3)],[f('U',7),f('F',1),f('L',3)],[f('U',1),f('L',1),f('B',3)],[f('U',3),f('B',1),f('R',3)],[f('D',3),f('F',9),f('R',7)],[f('D',1),f('L',9),f('F',7)],[f('D',7),f('B',9),f('L',7)],[f('D',9),f('R',9),f('B',7)]];
const H=[[f('U',6),f('R',2)],[f('U',8),f('F',2)],[f('U',4),f('L',2)],[f('U',2),f('B',2)],[f('D',6),f('R',8)],[f('D',2),f('F',8)],[f('D',4),f('L',8)],[f('D',8),f('B',8)],[f('F',6),f('R',4)],[f('F',4),f('L',6)],[f('B',6),f('L',4)],[f('B',4),f('R',6)]];
const I=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
const J=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
function P(s){const c={cp:new Array(8),co:new Array(8),ep:new Array(12),eo:new Array(12)};for(let i=0;i<8;i++){let o=0;while(o<3&&s[G[i][o]]!=='U'&&s[G[i][o]]!=='D')o++;if(o===3)return null;const k=s[G[i][o]]+s[G[i][(o+1)%3]]+s[G[i][(o+2)%3]],j=I.indexOf(k);if(j<0)return null;c.cp[i]=j;c.co[i]=o}for(let i=0;i<12;i++){const a=s[H[i][0]],b=s[H[i][1]];let j=J.indexOf(a+b),o=0;if(j<0){j=J.indexOf(b+a);o=1}if(j<0)return null;c.ep[i]=j;c.eo[i]=o}return c}
function R(c){const o=new Array(54);for(let i=0;i<6;i++)o[9*i+4]=A[i];for(let i=0;i<8;i++)for(let n=0;n<3;n++)o[G[i][(n+c.co[i])%3]]=I[c.cp[i]][n];for(let i=0;i<12;i++)for(let n=0;n<2;n++)o[H[i][(n+c.eo[i])%2]]=J[c.ep[i]][n];return o.join('')}
function N(c){const v={cp:new Array(8),co:new Array(8),ep:new Array(12),eo:new Array(12)};for(let i=0;i<8;i++){v.cp[c.cp[i]]=i;v.co[c.cp[i]]=(3-c.co[i])%3}for(let i=0;i<12;i++){v.ep[c.ep[i]]=i;v.eo[c.ep[i]]=c.eo[i]}return v}
const S='UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB';
const h=(n,k)=>{if(n<k)return 0;if(k>n/2)k=n-k;let s=1;for(let i=n,j=1;i!==n-k;i--,j++){s*=i;s/=j}return s};
const g=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};
const L=(a,l,r)=>{const t=a[l];for(let i=l;i<r;i++)a[i]=a[i+1];a[r]=t};
const Y=(a,l,r)=>{const t=a[r];for(let i=r;i>l;i--)a[i]=a[i-1];a[l]=t};
function D(C,S,E,F){const n=E-S,M=g(n+1),w=C?7:11,K2=C?'cp':'ep',b=new Array(n+1).fill(0);return{set(c,ix){for(let j=0;j<=n;j++)b[j]=j+S;let B=ix%M,A=(ix/M)|0;const p=c[K2];for(let j=0;j<=w;j++)p[j]=-1;for(let j=1;j<=n;j++){let k=B%(j+1);B=(B/(j+1))|0;while(k>0){Y(b,0,j);k--}}let x=n;if(F){for(let j=0;j<=w;j++){const q=h(w-j,x+1);if(A-q>=0){p[j]=b[n-x];A-=q;x--}}}else{for(let j=w;j>=0;j--){const q=h(j,x+1);if(A-q>=0){p[j]=b[x];A-=q;x--}}}return c},get(c){const p=c[K2];for(let i=0;i<=n;i++)b[i]=-1;let A=0,B=0,x=0;if(F){for(let j=w;j>=0;j--){if(S<=p[j]&&p[j]<=E){A+=h(w-j,x+1);b[n-x]=p[j];x++}}}else{for(let j=0;j<=w;j++){if(S<=p[j]&&p[j]<=E){A+=h(j,x+1);b[x]=p[j];x++}}}for(let j=n;j>=0;j--){let k=0;while(b[j]!==S+j){L(b,0,j);k++}B=(j+1)*B+k}return A*M+B}}}
const O=(K,n,b)=>({set(c,v){let p=0;for(let i=n-1;i>=0;i--){c[K][i]=v%b;p+=v%b;v=(v/b)|0}c[K][n]=(b-p%b)%b;return c},get(c){let v=0;for(let i=0;i<n;i++)v=b*v+c[K][i];return v}});
const E={twist:O('co',7,3),flip:O('eo',11,2),slice:D(false,8,11,true),udCorner:D(true,0,5),udEdge:D(false,0,5),ulEdge:D(false,0,2),ubEdge:D(false,3,5)};
const p=c=>{let s=0;for(let i=7;i>=1;i--)for(let j=i-1;j>=0;j--)if(c.cp[j]>c.cp[i])s++;return s%2};
function B(C,D,S){const r=new Int32Array(S*18),c=K();for(let i=0;i<S;i++){D.set(c,i);for(let f=0;f<6;f++){for(let k=0;k<3;k++){t(c,f);r[i*18+f*3+k]=D.get(c)}t(c,f)}}return r}
const dc=[0,0,0];
function X(n,D,N,R){const t=new Uint8Array(n).fill(255),q=[];for(const r of R)if(t[r]===255){t[r]=0;q.push(r)}for(let h=0;h<q.length;h++){const i=q[h],d=D(i);for(let m=0;m<18;m++){const j=N(d,m);if(t[j]===255){t[j]=t[i]+1;q.push(j)}}}return t}
const w=['101101101101101101','010010010010010010'];
const e=[0,1,2,4,7,9,10,11,13,16];
const W=new Uint8Array(18);for(const m of e)W[m]=1;
const T={};
T.twist=B(true,E.twist,2187);
T.flip=B(false,E.flip,2048);
T.slice=B(false,E.slice,11880);
T.sliceComb=new Int32Array(495*18);
for(let s=0;s<495;s++)for(let m=0;m<18;m++)T.sliceComb[s*18+m]=(T.slice[s*24*18+m]/24)|0;
T.udCorner=B(true,E.udCorner,20160);
T.udEdge=B(false,E.udEdge,20160);
T.ulEdge=B(false,E.ulEdge,1320);
T.ubEdge=B(false,E.ubEdge,1320);
T.merge=new Int32Array(336*336);
{const a=K(),b=K();for(let x=0;x<336;x++)for(let y=0;y<336;y++){E.ulEdge.set(a,x);E.ubEdge.set(b,y);let v=0;for(let i=0;i<8;i++){if(a.ep[i]!==-1){if(b.ep[i]!==-1){v=-1;break}b.ep[i]=a.ep[i]}}T.merge[x*336+y]=v===-1?-1:E.udEdge.get(b)}}
T.sliceFlip=X(2048*495,i=>{dc[0]=(i/495)|0;dc[1]=i%495;return dc},(d,m)=>T.flip[d[0]*18+m]*495+T.sliceComb[d[1]*18+m],[0]);
T.sliceTwist=X(2187*495,i=>{dc[0]=(i/495)|0;dc[1]=i%495;return dc},(d,m)=>T.twist[d[0]*18+m]*495+T.sliceComb[d[1]*18+m],[0]);
T.phase1A=X(20160*24*2,i=>{dc[0]=(i/2/24)|0;dc[1]=((i/2)|0)%24;dc[2]=i%2;return dc},(d,m)=>(T.udCorner[d[0]*18+m]*24+T.slice[d[1]*18+m])*2+(w[d[2]][m]&1),[0]);
T.phase1B=X(20160*24*2,i=>{dc[0]=(i/2/24)|0;dc[1]=((i/2)|0)%24;dc[2]=i%2;return dc},(d,m)=>(T.udEdge[d[0]*18+m]*24+T.slice[d[1]*18+m])*2+(w[d[2]][m]&1),[0]);
function o(F){const a=[],b=[];for(let l=0;l<7;l++){const x=[],y=[];for(const f of F){if(l!==6&&(f===l||f===l-3))continue;for(let p=0;p<3;p++)x.push(f*3+p)}for(const f of F){if(l!==6&&(f===l||f===l-3))continue;for(let p=0;p<3;p++){const m=f*3+p;if(W[m])y.push(m)}}a.push(x);b.push(y)}return[a,b]}
const Q=[o([0,1,2,3,4,5]),o([2,3,0,1,4,5]),o([0,5,1,4,3,2]),o([5,3,2,0,1,4]),o([3,1,2,4,0,5]),o([2,4,5,1,3,0])];
function z(v,L,B,O,S){const a=T.flip,b=T.twist,c=T.sliceComb,d=T.sliceFlip,e=T.sliceTwist,f=O[0],g=O[1],h=T.udEdge,i=T.udCorner,j=T.slice,k=T.merge,l=T.ulEdge,m=T.ubEdge,n=T.phase1A,o=T.phase1B;const[fl0,tw0,sl0,ud0,ul0,ub0,pr0]=v;const ph=new Int8Array(64);let bs=null,bl=L+1,sp=false,sn=0;const h1=(fl,tw,sl)=>Math.max(d[fl*495+sl],e[tw*495+sl]);const h2=(ue,ud,fb,pr)=>Math.max(o[(ue*24+fb)*2+pr],n[(ud*24+fb)*2+pr]);function p2(dp,tg,ue,ud,fb,pr,ls){if(++sn>B){sp=true;return false}if(tg===0)return ue===0&&ud===0&&fb===0&&pr===0;if(h2(ue,ud,fb,pr)>tg)return false;for(const mv of g[ls]){ph[dp]=mv;if(p2(dp+1,tg-1,h[ue*18+mv],i[ud*18+mv],j[fb*18+mv],pr^(mv%3===1?0:1),(mv/3)|0))return true;if(sp)return false}return false}function f2(D2){let ud=ud0,fb=sl0,pr=pr0,ul=ul0,ub=ub0;for(let q=0;q<D2;q++){const mv=ph[q];ud=i[ud*18+mv];fb=j[fb*18+mv];pr^=mv%3===1?0:1;ul=l[ul*18+mv];ub=m[ub*18+mv]}const ue=k[ul*336+ub],fb24=fb%24,ls=D2===0?6:(ph[D2-1]/3)|0,d2=h2(ue,ud,fb24,pr);for(let d=d2;D2+d<bl;d++){if(p2(D2,d,ue,ud,fb24,pr,ls)){bs=Array.from(ph.subarray(0,D2+d));bl=D2+d;sp=true;return}if(sp)return}}function p1(dp,tg,fl,tw,sl,ls){if(++sn>B){sp=true;return}if(tg===0){if(h1(fl,tw,sl)===0&&(dp===0||!W[ph[dp-1]]))f2(dp);return}if(h1(fl,tw,sl)>tg)return;for(const mv of f[ls]){ph[dp]=mv;p1(dp+1,tg-1,a[fl*18+mv],b[tw*18+mv],c[sl*18+mv],(mv/3)|0);if(sp)return}}for(let d=S||0;d<bl&&!sp;d++)p1(0,d,fl0,tw0,(sl0/24)|0,6);return{moves:bs,nodes:sn}}
const l=[{c:[4,0,3,7,5,1,2,6],e:[4,8,0,11,6,9,2,10,5,1,3,7],f:[1,3,2,4,0,5]},{c:[4,5,1,0,7,6,2,3],e:[8,5,9,1,11,7,10,3,4,6,2,0],f:[2,1,3,5,4,0]}];
const m=['132405','213540'];
const r=['402135','510243'];
const j=[8,9,20,6,18,38,0,36,47,2,45,11,29,26,15,27,44,24,33,53,42,35,17,51];
const i=[5,10,7,19,3,37,1,46,32,16,28,25,30,43,34,52,23,12,21,41,50,39,48,14];
function s(R){const W=l[R-1],p=new Array(54).fill(-1),F2=x=>(x/9)|0;for(let a=0;a<8;a++)for(let n=0;n<3;n++){const q=j[3*a+n];for(let k=0;k<3;k++)if(F2(j[3*W.c[a]+k])===W.f[F2(q)]){p[q]=j[3*W.c[a]+k];break}}for(let a=0;a<12;a++)for(let n=0;n<2;n++){const q=i[2*a+n];for(let k=0;k<2;k++)if(F2(i[2*W.e[a]+k])===W.f[F2(q)]){p[q]=i[2*W.e[a]+k];break}}for(let f=0;f<6;f++)p[9*f+4]=9*W.f[f]+4;return p}
const M=[s(1),s(2)];
function y(s2,R){if(!R)return s2;const W=l[R-1],p=M[R-1],o=new Array(54);for(let q=0;q<54;q++)o[p[q]]=A[+W.f[+A.indexOf(s2[q])]];return o.join('')}
const U=ms=>ms.slice().reverse().map(m=>((m/3)|0)*3+(2-m%3)%3);
const u=(ms,fm)=>ms.map(m=>(+fm[(m/3)|0])*3+m%3);
const F=c=>[E.flip.get(c),E.twist.get(c),E.slice.get(c),E.udCorner.get(c),E.ulEdge.get(c),E.ubEdge.get(c),p(c)];
function x(e,ms){const c=P(e);q(c,ms);return R(c)===S?ms:null}
function n(e,a,b,ms){const c=b?U(ms):ms.slice();for(const fm of(a?[r[a-1],m[a-1]]:['012345'])){const d=u(c,fm);if(x(e,d))return d}return null}
function SA(e,r,i,m,bd,od,tt,dd){let v=P(y(e,r));if(!v)return null;if(i)v=N(v);const q2=z(F(v),m,bd,od,dd);tt.n+=Math.min(q2.nodes,bd);if(!q2.moves)return null;return n(e,r,i,q2.moves)}
const L8=760e6,L9=830e6,LT=860e6;
const RC=[{c:9e6,m:18,o:0,s:17,v:[0,5,4,2]},{c:22e6,g:350e6,m:18,o:0,s:17,v:[5]},{c:50e6,g:350e6,m:18,o:0,s:17,v:[4]},{c:4e6,k:L9,d:14,m:18,n:1,o:2,s:18,v:[1]},{c:25e6,k:L8,d:13,m:18,n:1,o:4,s:18,v:[3]},{c:50e6,k:L8,d:13,m:18,n:1,o:0,s:18,v:[5]},{c:95e6,k:L8,d:13,m:18,n:1,o:3,s:18,v:[1]},{c:2e6,k:L9,m:19,b:1,n:1,o:1,s:19,v:[5]},{c:10e6,k:L9,m:19,b:1,n:1,o:1,s:19,v:[3]},{c:30e6,k:L9,m:19,b:1,n:1,o:1,s:19,v:[0]},{c:10e6,k:LT,f:1e6,m:20,n:1,o:0,s:20,v:[0,5,4,2]},{c:10e6,k:LT,f:1e6,m:22,n:1,o:0,s:22,v:[0,5,4,2]}];
function SC(e,tt){let bs=null;for(const st of RC){if(st.g!==undefined&&tt.n>=st.g)continue;if(st.n&&bs)continue;for(const X of st.v){let cp=st.c;if(st.k!==undefined){const rm=st.k-tt.n;if(rm<=0&&!(st.f>0))break;cp=Math.min(st.c,rm);if(st.f>0)cp=Math.max(cp,st.f);if(cp<=0)break}const q2=SA(e,(X/2)|0,X%2,st.m,cp,Q[st.o],tt,st.d);if(q2&&(!bs||q2.length<bs.length))bs=q2;if(bs&&bs.length<=(st.s??99))break}if(!st.b&&bs&&bs.length<=(st.s??99))break}return bs}
const MS=m=>m.map(m=>A[(m/3)|0]+['','2',"'"][m%3]).join(' ');
const TB=5000,TL=14,TP=120000000;
let ts=0;
function TC(e,tl,sp){const ti=U(tl);for(const fm of[r[1],m[1]]){const s2=u(U(sp),fm),cd=U(s2).concat(ti);if(x(e,cd))return cd}return null}
function TS(e,bl,tt){const pi=N(P(e));for(let a=0;a<18;a++)for(let b=0;b<18;b++){if(((b/3)|0)===((a/3)|0))continue;for(let d=0;d<18;d++){if(((d/3)|0)===((b/3)|0))continue;if(ts>=TP)return null;const tl=[a,b,d],mv=q(C(pi),tl),s2=R(N(P(y(R(mv),2)))),q2=z(F(P(s2)),TL,TB,Q[1],0),ud=Math.min(q2.nodes,TB);tt.n+=ud;ts+=ud;if(!q2.moves)continue;const cd=TC(e,tl,q2.moves);if(cd&&cd.length<bl)return cd}}return null}
let PP=null;
let $w,$f,$s,$c,$b,$a,$e;
function EP(){if(PP)return PP;const C1=D(true,0,7,false),E1=D(false,0,3,false),E2=D(false,4,7,false),cM=B(true,C1,40320),aM=B(false,E1,11880),bM=B(false,E2,11880),sM=new Int32Array(495*18);for(let s=0;s<495;s++)for(let m=0;m<18;m++)sM[s*18+m]=(T.slice[s*24*18+m]/24)|0;const b2=(A2,B2,NA,NB,R)=>X(A2*B2,i=>{dc[0]=(i/B2)|0;dc[1]=i%B2;return dc},(d,m)=>NA(d[0],m)*B2+NB(d[1],m),R.map(r=>r[0]*B2+r[1]));const tm=new Map(),tc=[],sq=[[]];for(const m of e)sq.push([m]);for(const s of sq){const st=K();for(const m of s)q(st,[m]);const co=F(st),cp=C1.get(st),tw=co[1],fl=co[0],fb=co[2],s2=(fb/24)|0,a4=E1.get(st),b4=E2.get(st),ky=cp+','+tw+','+fl+','+fb+','+a4+','+b4;if(!tm.has(ky)){tm.set(ky,U(s));tc.push({cp,tw,fl,fb,sc:s2,e4a:a4,e4b:b4})}}const dC=X(40320,i=>i,(d,m)=>cM[d*18+m],tc.map(c=>c.cp)),dF=X(11880,i=>i,(d,m)=>T.slice[d*18+m],tc.map(c=>c.fb)),dA=X(11880,i=>i,(d,m)=>aM[d*18+m],tc.map(c=>c.e4a)),dB=X(11880,i=>i,(d,m)=>bM[d*18+m],tc.map(c=>c.e4b)),dW=b2(2187,2048,(a,m)=>T.twist[a*18+m],(b,m)=>T.flip[b*18+m],tc.map(c=>[c.tw,c.fl])),dS=b2(495,2048,(a,m)=>sM[a*18+m],(b,m)=>T.flip[b*18+m],tc.map(c=>[c.sc,c.fl])),dV=b2(495,2187,(a,m)=>sM[a*18+m],(b,m)=>T.twist[b*18+m],tc.map(c=>[c.sc,c.tw]));PP={coordCP:C1,coordE4a:E1,coordE4b:E2,cpM:cM,e4aM:aM,e4bM:bM,sliceCombM:sM,tgtMap:tm,dCp:dC,dFb:dF,dE4a:dA,dE4b:dB,dTwFl:dW,dSFl:dS,dSTw:dV};$w=dW;$f=dS;$s=dV;$c=dC;$b=dF;$a=dA;$e=dB;return PP}
function HT(cp,tw,fl,fb,s2,a4,b4,rm){let h=$w[tw*2048+fl];if(h>rm)return h;const b=$f[s2*2048+fl];if(b>h){h=b;if(h>rm)return h}const c=$s[s2*2187+tw];if(c>h){h=c;if(h>rm)return h}if($c[cp]>h){h=$c[cp];if(h>rm)return h}if($b[fb]>h){h=$b[fb];if(h>rm)return h}if($a[a4]>h){h=$a[a4];if(h>rm)return h}if($e[b4]>h)h=$e[b4];return h}
function P6(sc,bd,od,pr,tt){const p=EP(),FL=T.flip,TW=T.twist,SL=T.slice,SF=T.sliceFlip,SW=T.sliceTwist,SM=p.sliceCombM,CM=p.cpM,EA=p.e4aM,EB=p.e4bM,P1=od[0],ph=new Int8Array(64);let bs=null,nd=0,ht=false;const h1=(fl,tw,s2)=>Math.max(SF[fl*495+s2],SW[tw*495+s2]),DE=16;function dfs(dp,fl,tw,s2,cp,fb,a4,b4,ls){if(++nd>bd){ht=true;return false}if(dp===DE){if(fl===0&&s2===0){const p2=p.tgtMap.get(cp+','+tw+','+fl+','+fb+','+a4+','+b4);if(p2){bs=Array.from(ph.subarray(0,dp)).concat(p2);return true}}return false}const rm=DE-dp;if(h1(fl,tw,s2)>rm)return false;if(HT(cp,tw,fl,fb,s2,a4,b4,rm)>rm)return false;for(const m of P1[ls]){ph[dp]=m;if(dfs(dp+1,FL[fl*18+m],TW[tw*18+m],SM[s2*18+m],CM[cp*18+m],SL[fb*18+m],EA[a4*18+m],EB[b4*18+m],(m/3)|0))return true;if(ht)return false}return false}const co=F(sc);let fl=co[0],tw=co[1],fb=co[2],cp=p.coordCP.get(sc),a4=p.coordE4a.get(sc),b4=p.coordE4b.get(sc),s2=(fb/24)|0,ls=6;for(let i=0;i<pr.length;i++){const m=pr[i];ph[i]=m;fl=FL[fl*18+m];tw=TW[tw*18+m];fb=SL[fb*18+m];cp=CM[cp*18+m];a4=EA[a4*18+m];b4=EB[b4*18+m];s2=(fb/24)|0;ls=(m/3)|0}dfs(pr.length,fl,tw,s2,cp,fb,a4,b4,ls);tt.n+=Math.min(nd,bd);return bs}
function A6(e,r,i,bd,od,pr,tt){let v=P(y(e,r));if(!v)return null;if(i)v=N(v);const q2=P6(v,bd,od,pr,tt);if(!q2)return null;return n(e,r,i,q2)}
const IN=process.env.MAKEFUN_INPUT_DIR||'/input';
const OU=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const tt={n:0};
const ids=b(IN).sort();
const bs={};
for(const id of ids){const e=c(IN+'/'+id+'/cube.txt','utf8').trim();bs[id]=SC(e,tt)}
for(const id of ids){const cr=bs[id];if(!cr||cr.length>17){const e=c(IN+'/'+id+'/cube.txt','utf8').trim();const im=TS(e,cr?cr.length:99,tt);if(im&&(!cr||im.length<cr.length))bs[id]=im}}
const P6B=130000000;
const P6T=LT+120000000+130000000;
for(const id of ids){const cr=bs[id];if(cr&&cr.length===18&&tt.n<P6T){const rm=P6T-tt.n;const e=c(IN+'/'+id+'/cube.txt','utf8').trim();const z2=A6(e,2,1,Math.min(P6B,rm),Q[5],[3,2],tt);if(z2&&z2.length<cr.length)bs[id]=z2}}
for(const id of ids){const mv=bs[id];a(OU+'/'+id,{recursive:true});d(OU+'/'+id+'/solution.txt',(mv?MS(mv):'')+'\n')}
