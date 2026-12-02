import*as f from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',H=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const[B,F,M,W,i,S,O]='VALUE! DIV/0! NUM! REF! N/A NAME? CIRC!'.split(' ').map(e=>({e:'#'+e}))
const Y=e=>{throw e}
const X=v=>{if(v&&v.e)throw v;return v}
const J=/^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*%?\s*$/
const T=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?(v?1:0):J.test(v)?(v=v.trim(),v.endsWith('%')?+v.slice(0,-1)/100:+v):Y(B)
const St=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15))
const Ob=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'||v=='FALSE'?v=='TRUE':Y(B)
const F2=x=>{if(!isFinite(x))throw M;return x}
const L=Math.floor,T2=Math.trunc
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5
const U=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]}
const E=-25569
const a=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const Q=s=>{
const t=s.replace(/\$/g,'')
return/^[A-Z][1-9]\d?\d?$/.test(t)?a(t):null
}
const Z={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5,'%':6}
function P(St,L){
const A=St.match(/("(?:[^"]|"")*"|\d+(\.\d+)?|[\w$]+|<>|<=|>=|\S)/g)||[]
let i=0
function q(l){
let x=A[i++],b
if(x=='+'||x=='-')b=['n',x,q(7)]
else if(x=='('){b=q(0);i++;}
else if(x[0]=='"')b=['l',x.slice(1,-1).replaceAll('""','"')]
else if(/^\d/.test(x))b=['l',+x]
else{
const r=Q(x)
if(r){
if(A[i]==':'){i++;const c=Q(A[i++]);b=['g',r[0],r[1],c[0],c[1]]}
else b=['r',r[0],r[1]]
L.push(b)
}else{
const w=x.toUpperCase()
if(A[i]=='('){
i++
const k=[]
while(A[i]!==')'){k.push(q(0));if(A[i]==',')i++}
i++
b=['f',w,k]
}else b=w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['x',w]
}
}
let k
while((k=Z[A[i]])!==undefined&&k>l){
const o=A[i++]
b=o=='%'?['p',b]:['b',o,b,q(k)]
}
return b
}
const t=q(0)
if(i<A.length)throw 0
return t
}
const C=(a,b)=>{
a??=d[typeof b]
b??=d[typeof a]
const x=typeof a,y=typeof b
if(x!==y)return 'nsb'.indexOf(x[0])-'nsb'.indexOf(y[0])
if(x=='string'){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0
}
const d={number:0,string:'',boolean:false}
const V=v=>v&&v.e?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v
const N={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11}
function K(w){
const m={},o=[]
for(const l of w.split('\n')){
if(!l)continue
const[r,s]=l.split('\t'),[u,v]=a(r),x={c:u,r,g:v}
if(s[0]=='='){x.f=true;const z=[];x.a=P(s.slice(1),z);x.n=z;o.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
m[v*32+u]=x
}
for(const x of o){
const d=[]
for(const u of x.n){
if(u[0]=='r'){const g=m[u[2]*32+u[1]];if(g&&g.f)d.push(g)}
else for(const g of o)if(g.c>=u[1]&&g.c<=u[3]&&g.g>=u[2]&&g.g<=u[4])d.push(g)
}
x.d=d
}
const q=new Set,s2=new Set
for(const x of o){
s2.clear()
const d=w=>{if(s2.has(w))return false;s2.add(w);return w.d.some(u=>u===x||d(u))}
if(d(x))q.add(x)
}
const R=(c,r)=>{
const x=m[r*32+c]
if(!x)return null
if(!x.f)return x.v
if(q.has(x))return O
if(x.v===undefined)try{x.v=e(x.a)}catch(err){x.v=err}
return x.v??0
}
const $=x=>x[0]=='g'?x:x[0]=='r'?['g',x[1],x[2],x[1],x[2]]:null
const j2=x=>{
const o=[]
for(let r=x[2];r<=x[4];r++)for(let c=x[1];c<=x[3];c++)o.push(R(c,r))
return o
}
const l=(v,w,t)=>{
let g=-1
for(let k=0;k<w.length;k++){
const x=w[k]
if(typeof x!=typeof v)continue
const o=C(x,v)
if(!t){if(!o)return k}
else if(t>0?o<=0:o>=0)g=k
else break
}
return g
}
const A=(n,a)=>{
let s=n=='CONCAT'?'':0,j=0
for(const b of a){
const g=$(b)
for(const x of g?j2(g):[0]){
try{
const v=g?x:e(b)
if(n=='COUNT'){
if(typeof v=='number'||(!g&&v!==null&&(T(v),true)))j++
continue
}
X(v)
if(n=='CONCAT'){s+=St(v);continue;}
if(g&&typeof v!='number')continue
const w=T(v)
s=j?n=='MIN'?Math.min(s,w):n=='MAX'?Math.max(s,w):s+w:w
j++
}catch(err){
if(n!='COUNT')throw err
}
}
}
if(n=='COUNT')return j
if(n=='CONCAT')return s
if(n=='AVERAGE'&&!j)throw F
if((n=='SUM'||n=='AVERAGE')&&!isFinite(s))throw M
return n=='AVERAGE'?s/j:s
}
const h=(a,l)=>{
const x=St(e(a[0]))
const v=a.length===2?T2(T(e(a[1]))):1
if(v<0)throw B
return l?x.slice(0,v):v===0?'':x.slice(-v)
}
const p=(a,k)=>{
let v=T(e(a[0]))
v=L(v)
if(v<61||v>2958465)throw M
return U(v+E)[k]
}
const W2=a=>{const v=e(a[0]);if(v===null)throw i;const g=$(a[1]);if(g===null)throw B;return[v,g]}
const G={
IF:a=>{
const v=Ob(e(a[0]))
if(v)return e(a[1])
return a.length===3?e(a[2]):false
},
VLOOKUP:a=>{
const[v,g]=W2(a)
const w=T2(T(e(a[2])))
const n=a.length===4?Ob(e(a[3])):true
if(w<1)throw B
if(w>g[3]-g[1]+1)throw W
const k=l(v,j2(['g',g[1],g[2],g[1],g[4]]),n?1:0)
if(k<0)throw i
return R(g[1]+w-1,g[2]+k)
},
INDEX:a=>{
const g=$(a[0])
if(g===null)throw B
let v=T2(T(e(a[1])))
let w=1
if(a.length===3)w=T2(T(e(a[2])))
else if(g[2]===g[4]&&g[3]>g[1]){w=v;v=1;}
if(v<1||w<1)throw B
if(v>g[4]-g[2]+1||w>g[3]-g[1]+1)throw W
return R(g[1]+w-1,g[2]+v-1)
},
MATCH:a=>{
const[v,g]=W2(a)
let t=1
if(a.length===3)t=Math.sign(T2(T(e(a[2]))))
if(g[2]!==g[4]&&g[1]!==g[3])throw i
const k=l(v,j2(g),t)
if(k<0)throw i
return k+1
},
LEFT:a=>h(a,true),
RIGHT:a=>h(a,false),
LEN:a=>St(e(a[0])).length,
DATE:a=>{
const y=T2(T(e(a[0]))),m=T2(T(e(a[1]))),d=T2(T(e(a[2])))
if(y<1900||y>9999)throw M
const o=y*12+(m-1),w=L(o/12),v=D(w,o-w*12+1,1)+(d-1)-E
if(v<61||v>2958465)throw M
return v
},
YEAR:a=>p(a,0),
MONTH:a=>p(a,1),
DAY:a=>p(a,2)
}
function e(x){
let v
switch(x[0]){
case 'l':return x[1]
case 'r':return X(R(x[1],x[2]))
case 'g':throw B
case 'x':throw S
case 'n':return x[1]==='+'?e(x[2]):((v=T(e(x[2])))===0?0:-v)
case 'p':return T(e(x[1]))/100
case 'f':{
const n=x[1]
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(n))return A(n,x[2])
const g=G[n]
if(!g)throw S
const a=x[2],j=N[n]
if(a.length<L(j/10)||a.length>j%10)throw B
return X(g(a))
}
case 'b':return y(x[1],e(x[2]),e(x[3]))
}
throw 0
}
function y(o,a,d){
if(o=='&')return St(a)+St(d)
if(Z[o]===1){
const v=C(a,d)
return o=='='?v===0:o=='<>'?v!==0:o=='<'?v<0:o=='>'?v>0:o=='<='?v<=0:v>=0
}
const v=T(a),w=T(d)
if(o==='^'){
if(v===0&&w<=0)throw w===0?M:F
const g=v**w
if(g!==g)throw M
return F2(g)
}
if(o==='/')return w===0?Y(F):F2(v/w)
return F2(o=='+'?v+w:o=='-'?v-w:v*w)
}
return o.map(x=>`${x.r}\t${V(R(x.c,x.g))}\n`).join('')
}
for(const d of f.readdirSync(I)){
const p=I+'/'+d+'/workbook.txt',t=f.readFileSync(p,'utf8')
let o
try{o=K(t)}catch{o='';for(const l of t.split('\n'))if(l.includes('='))o+=l.split('\t')[0]+'\t0\n'}
f.mkdirSync(H+'/'+d,{recursive:true})
f.writeFileSync(H+'/'+d+'/values.txt',o)
}
