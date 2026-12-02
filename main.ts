import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,M=Math;
const[DV,VE,RF,NM,NA,NU,CE]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(s=>({e:s}));
const Y=v=>v&&v.e;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=(v,m)=>typeof v=='number'?v:v==null?0:Y(v)?v:typeof v=='boolean'?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:VE;
const tt=v=>typeof v=='string'?v:v==null?'':Y(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:Y(v)?v:v==null?false:typeof v=='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:VE;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cp=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':false;b??=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a)-rk(b);if(x)return M.sign(x);if(rk(a)===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:+(a>b);};
const fn=x=>isFinite(x)?x:NU;
const wh=v=>Y(v)?v:M.trunc(v);
const EP=-2209161600000;
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){const o=[];let a=0;while(a<s.length){if(!s.slice(a).trim())break;RX.lastIndex=a;const m=RX.exec(s);if(!m)throw 0;a=RX.lastIndex;let k=1;while(m[k]==null)k++;o.push([k-1,[+m[k],m[k].slice(1,-1).replace(/""/g,'"'),m[k].replace(/\$/g,''),m[k].toUpperCase(),m[k]][k-1]]);}return o;}
let D,vl,CS;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function bn(o,a,b){if(o==='&'){const s=tt(a()),t=Y(s)?s:tt(b());return Y(t)?t:s+t;}if('<=>'.includes(o[0])){const x=a();if(Y(x))return x;const y=b();if(Y(y))return y;const c=cp(x,y);return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];}const x=tn(a());if(Y(x))return x;const y=tn(b());if(Y(y))return y;if(o==='+')return fn(x+y);if(o==='-')return fn(x-y);if(o==='*')return fn(x*y);if(o==='/')return y===0?DV:fn(x/y);if(x===0)return y===0?NU:y<0?DV:0;const p=M.pow(x,y);return p!==p?NU:fn(p);}
function ps(s,d){D=d;const t=tk(s);let i=0;const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const op=v=>t[i]&&t[i][0]===4&&t[i][1]===v;
function E(m){let l=U();for(;;){const o=t[i];if(!o||o[0]!==4||(LV[o[1]]??0)<m)break;i++;const r=E(LV[o[1]]+1),a=l;l=()=>bn(o[1],a,r);}return l;}
function U(){if(op('-')||op('+')){const o=t[i++][1],a=U();return()=>{const v=a();if(o==='+')return v;const x=tn(v);return Y(x)?x:-x;};}let a=A();while(op('%')){i++;const b=a;a=()=>{const x=tn(b());return Y(x)?x:x/100;};}return a;}
function A(){const x=t[i++];if(!x)throw 0;if(x[0]<2)return()=>x[1];
if(x[0]===2){const p=x[1].split(':');if(p.length<2){const c=cc(p[0]);const f=()=>vl(...c);f.q=[...c,...c];D.push(f.q);return f;}const a=cc(p[0]),b=cc(p[1]),u=[M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])];const f=()=>VE;f.q=u;D.push(u);return f;}
if(x[0]===3){if(op('(')){i++;const g=[];for(;!op(')');i+=op(',')?1:0)g.push(E(1));i++;return()=>{const f=F[x[1]];return f?f(g):NM;};}
return()=>({TRUE:true,FALSE:false})[x[1]]??NM;}
if(x[1]==='('){const e=E(1);if(op(')')){i++;return e;}throw 0;}throw 0;}
const e=E(1);if(i<t.length)throw 0;return e;}
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(vl(c,r));return o;};
const nm=a=>{const o=[];for(const x of a)for(const v of x.q?co(x.q):[tn(x())]){if(Y(v))return v;typeof v=='number'&&o.push(v);}return o;};
const g1=(a,f)=>{const x=nm(a);return Y(x)?x:f(x);};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null||Y(x)||rk(x)!==rk(v))continue;const o=cp(x,v);if(!o&&!t)return k;if(t){if(t===1?o<=0:o>=0)f=k;else break;}}return f;};
const sd=(a,l)=>{if(a.length-1&&a.length-2)return VE;const t=tt(a[0]());if(Y(t))return t;const n=a[1]?wh(tn(a[1]())):1;if(Y(n))return n;if(n<0)return VE;return l?t.slice(0,n):n?t.slice(-n):'';};
const pt=(a,k)=>{if(a[1]||!a.length)return VE;let n=tn(a[0]());if(Y(n))return n;n=M.floor(n);if(n<61||n>2958465)return NU;const d=new Date(EP+n*864e5);return k?k<2?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear();};
const F={
SUM:a=>g1(a,x=>fn(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>g1(a,x=>x.length?fn(x.reduce((s,v)=>s+v,0)/x.length):DV),
MIN:a=>g1(a,x=>x.length?M.min(...x):0),
MAX:a=>g1(a,x=>x.length?M.max(...x):0),
COUNT:a=>{let n=0;for(const x of a)if(x.q){for(const v of co(x.q))n+=typeof v=='number';}else{const v=x();n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!Y(tn(v));}return n;},
IF:a=>{if(!a[1]||a.length>3)return VE;const c=tb(a[0]());if(Y(c))return c;return c?a[1]():a[2]?a[2]():false;},
VLOOKUP:a=>{if(!a[2]||a.length>4)return VE;const v=a[0]();if(Y(v))return v;if(v==null)return NA;const q=a[1].q;if(!q)return VE;const c=wh(tn(a[2]()));if(Y(c))return c;const p=a[3]?tb(a[3]()):true;if(Y(p))return p;if(c<1||c>q[2]-q[0]+1)return c<1?VE:RF;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:vl(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(!a[1]||a.length>3)return VE;const q=a[0].q;if(!q)return VE;let r=wh(tn(a[1]()));if(Y(r))return r;let c=1;if(a[2]){c=wh(tn(a[2]()));if(Y(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?VE:RF;return vl(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(!a[1]||a.length>3)return VE;const v=a[0]();if(Y(v))return v;if(v==null)return NA;const q=a[1].q;if(!q)return VE;let t=1;if(a[2]){t=wh(tn(a[2]()));if(Y(t))return t;t=M.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,co(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a)for(const v of x.q?co(x.q):[x()]){const t=tt(v);if(Y(t))return t;s+=t;}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a[1]||!a.length)return VE;const t=tt(a[0]());return Y(t)?t:t.length;},
DATE:a=>{if(a.length-3)return VE;const p=[];for(const z of a){const w=wh(tn(z()));if(Y(w))return w;p.push(w);}const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=(Date.UTC(y,m-1,1)+(d-1)*864e5-EP)/864e5;return s<61||s>2958465?NU:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const cf=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fv=v=>Y(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
function sh(cells){
const at=new Map();
for(const cl of cells){const f=cl.content[0]==='=';cl.f=f;cl.d=[];if(f)cl.a=ps(cl.content.slice(1),cl.d);cl.v=f?null:cf(cl.content);at.set(cl.r*32+cl.c,cl);}
const rc=(t,x,s)=>{for(const w of x.d)for(let r=w[1];r<=w[3];r++)for(let c=w[0];c<=w[2];c++){const g=at.get(r*32+c);if(g?.f&&!s.has(g)&&(s.add(g),g===t||rc(t,g,s)))return 1;}return 0;};
CS=new Set();
for(const x of at.values())if(x.f&&rc(x,x,new Set))CS.add(x);
vl=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CS.has(x))return CE;return x.v!=null?x.v:x.v=x.a()??0;};
return vl;}
for(const id of fs.readdirSync(I)){
const cells=[];
for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n'))if(ln){const p=ln.split('\t'),q=cc(p[0]);cells.push({ref:p[0],c:q[0],r:q[1],content:p[1]});}
const V=sh(cells);
fs.mkdirSync(O+'/'+id,{recursive:true});
let s='';for(const x of cells)if(x.f)s+=x.ref+'\t'+fv(V(x.c,x.r))+'\n';
fs.writeFileSync(O+'/'+id+'/values.txt',s);}
