import f from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
let C=new Map,M=new Map,Y=new Set
const T=Date.UTC(1899,11,30),R=c=>String.fromCharCode(65+c),V='#VALUE!',W='#NUM!',Z='#REF!',H='#N/A',J='#DIV/0!',K='#NAME?',U='#CIRC!'
function nu(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;let s=v.trim();if(!/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s))throw V;if(s.endsWith('%'))return s.slice(0,-1)/100;return Number(s)}
function tx(v){if(typeof v=='string')return v;if(v==null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))}
function bo(v){if(typeof v=='boolean')return v;if(typeof v=='number')return v!=0;if(v==null)return false;let l=v.toLowerCase();return l=='true'?true:l=='false'?false:(()=>{throw V})()}
function rc(s){return[s.charCodeAt(0)-65,+s.slice(1)]}
function rg(a,b){let A=rc(a),B=rc(b),o=[];for(let r=Math.min(A[1],B[1]);r<=Math.max(A[1],B[1]);r++)for(let c=Math.min(A[0],B[0]);c<=Math.max(A[0],B[0]);c++)o.push(R(c)+r);return o}
function dm(a){if(a[0]=='R'){let x=rc(a[1]);return[...x,...x]}let A=rc(a[1]),B=rc(a[2]);return[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]}
function co(n){if(n[0]=='R')return[n[1]];if(n[0]=='G')return rg(n[1],n[2]);return null}
function rf(n,o){if(!Array.isArray(n))return;if(n[0]=='R'){o.add(n[1]);return}if(n[0]=='G'){for(let r of rg(n[1],n[2]))o.add(r);return}for(let i=typeof n[0]=='string'?1:0;i<n.length;i++)rf(n[i],o)}
function va(r){let x=C.get(r);if(x==null)return null;if(!x.a)return x;if(Y.has(r))throw U;if(M.has(r)){let y=M.get(r);if(y.e)throw y.e;return y}try{let v=ev(x.a);M.set(r,v);return v}catch(e){M.set(r,{e});throw e}}
function ty(v){return typeof v=='number'?0:typeof v=='string'?1:2}
function cv(a,b){if(typeof a=='number')return a<b?-1:a>b?1:0;if(typeof a=='string'){let x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return(a?1:0)-(b?1:0)}
function cp(l,o,r){if(l==r&&l==null)return o=='='||o=='<='||o=='>=';if(l==null)l=[0,'',false][ty(r)];if(r==null)r=[0,'',false][ty(l)];let a=ty(l),b=ty(r),c=a!=b?(a<b?-1:1):cv(l,r);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
function lk(v,rs,t){let l=-1;for(let i=0;i<rs.length;i++){let x;try{x=va(rs[i])}catch{continue}if(x==null||typeof x!=typeof v)continue;let c=cv(x,v);if(t==0){if(c==0)return i}else{if(t==1?c>0:c<0)break;l=i}}return t==0?-1:l}
function E(a){return Math.trunc(nu(ev(a)))}
function it(a,g){let s=co(a);if(s){for(let r of s)g(va(r),1)}else g(ev(a),0)}
function ca(fn,gs){let n=gs.length;switch(fn){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{let s=0,c=0,mn=Infinity,mx=-Infinity;for(let a of gs)it(a,(v,k)=>{if(!k)v=nu(v);if(typeof v=='number'){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v}});if(fn=='SUM'){if(!isFinite(s))throw W;return s}if(fn=='AVERAGE'){if(!c)throw J;if(!isFinite(s))throw W;return s/c}return c?(fn=='MIN'?mn:mx):0}
case'COUNT':{let c=0;for(let a of gs){let cs=co(a);if(cs){for(let r of cs){let v;try{v=va(r)}catch{continue}if(typeof v=='number')c++}}else{let v;try{v=ev(a)}catch(e){continue}if(typeof v=='number'||typeof v=='boolean')c++;else if(typeof v=='string'){try{nu(v);c++}catch{}}}}return c}
case'IF':{if(n<2||n>3)throw V;if(bo(ev(gs[0])))return ev(gs[1]);return n==3?ev(gs[2]):false}
case'VLOOKUP':{if(n<3||n>4)throw V;let v=ev(gs[0]);if(v==null)throw H;if(!co(gs[1]))throw V;let col=E(gs[2]),ap=n==4?bo(ev(gs[3])):true,d=dm(gs[1]);if(col<1)throw V;if(col>d[2]-d[0]+1)throw Z;let p=lk(v,rg(R(d[0])+d[1],R(d[0])+d[3]),ap?1:0);if(p<0)throw H;return va(R(d[0]+col-1)+(d[1]+p))}
case'INDEX':{if(n<2||n>3)throw V;if(!co(gs[0]))throw V;let d=dm(gs[0]),w=d[2]-d[0]+1,h=d[3]-d[1]+1,row,col;if(n==2){let q=h==1&&w>1;row=q?1:E(gs[1]);col=q?E(gs[1]):1}else{row=E(gs[1]);col=E(gs[2])}if(row<1||col<1)throw V;if(row>h||col>w)throw Z;return va(R(d[0]+col-1)+(d[1]+row-1))}
case'MATCH':{if(n<2||n>3)throw V;let v=ev(gs[0]);if(v==null)throw H;let cs=co(gs[1]);if(!cs)throw V;let t=n==3?E(gs[2]):1;t=t>0?1:t<0?-1:0;let d=dm(gs[1]);if(d[3]-d[1]+1>1&&d[2]-d[0]+1>1)throw H;let p=lk(v,cs,t);if(p<0)throw H;return p+1}
case'CONCAT':{let o='';for(let a of gs)it(a,v=>o+=tx(v));return o}
case'LEFT':case'RIGHT':{if(n<1||n>2)throw V;let s=tx(ev(gs[0])),k=n==2?E(gs[1]):1;if(k<0)throw V;return fn=='LEFT'?s.slice(0,k):s.slice(Math.max(0,s.length-k))}
case'LEN':{if(n!=1)throw V;return tx(ev(gs[0])).length}
case'DATE':{if(n!=3)throw V;let y=E(gs[0]),m=E(gs[1]),d=E(gs[2]);if(y<1900||y>9999)throw W;let s=Math.round((Date.UTC(y,m-1,d)-T)/864e5);if(s<61||s>2958465)throw W;return s}
case'YEAR':case'MONTH':case'DAY':{if(n!=1)throw V;let s=Math.floor(nu(ev(gs[0])));if(s<61||s>2958465)throw W;let dt=new Date(T+s*864e5);return fn=='YEAR'?dt.getUTCFullYear():fn=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
default:throw K}}
function ev(n){switch(n[0]){
case'N':case'S':case'B':return n[1]
case'X':throw K
case'R':return va(n[1])
case'G':throw V
case'U':return n[1]=='-'?0-nu(ev(n[2])):ev(n[2])
case'P':return nu(ev(n[1]))/100
case'A':{let l=nu(ev(n[2])),r=nu(ev(n[3])),o=n[1],v;if(o=='/'){if(r==0)throw J;v=l/r}else if(o=='^'){if(l==0){if(r==0)throw W;if(r<0)throw J}v=Math.pow(l,r);if(Number.isNaN(v))throw W}else v=o=='+'?l+r:o=='-'?l-r:l*r;if(!isFinite(v))throw W;return v}
case'C':return tx(ev(n[2]))+tx(ev(n[3]))
case'K':return cp(ev(n[2]),n[1],ev(n[3]))
case'F':return ca(n[1],n[2])}
throw V}
let S='',P=0
const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},RE=/^\$?([A-Za-z])\$?(\d+)$/
function sp(){while(S[P]<=' ')P++}
function ex(m){sp();let c=S[P],l;if(c=='-'||c=='+'){P++;l=['U',c,po()]}else l=po();for(;;){sp();let q=S.slice(P,P+2),op=Q[q]?q:Q[S[P]]?S[P]:0;if(!op||Q[op]<m)return l;P+=op.length;let r=ex(Q[op]+1);l=[op=='&'?'C':Q[op]<2?'K':'A',op,l,r]}}
function po(){let v=pr();for(;;){sp();if(S[P]!='%')break;P++;v=['P',v]}return v}
function id(){let j=P;while(j<S.length&&/[\w$]/.test(S[j]))j++;let w=S.slice(P,j);P=j;return w}
function pr(){sp();let c=S[P];if(c=='('){P++;let e=ex(0);sp();if(S[P]!=')')throw 0;P++;return e}if(c=='"'){P++;let o='';for(;P<S.length;P++){if(S[P]=='"'){if(S[P+1]=='"'){o+='"';P++}else break}else o+=S[P]}P++;return['S',o]}if((c>='0'&&c<='9')||(c=='.'&&S[P+1]>='0'&&S[P+1]<='9')){let m=/^\d+(\.\d+)?|^\.\d+/.exec(S.slice(P));P+=m[0].length;return['N',+m[0]]}if(/[A-Za-z_$]/.test(c)){let w=id(),u=w.toUpperCase(),m=RE.exec(w);if(m&&+m[2]>=1&&+m[2]<=999){let r=m[1].toUpperCase()+ +m[2];sp();if(S[P]==':'){P++;sp();let w2=id(),m2=RE.exec(w2);if(!m2||+m2[2]<1||+m2[2]>999)throw 0;return['G',r,m2[1].toUpperCase()+ +m2[2]]}return['R',r]}if(u=='TRUE'||u=='FALSE')return['B',u=='TRUE'];sp();if(S[P]=='('){P++;let a=[];sp();if(S[P]!=')'){a.push(ex(0));for(;;){sp();if(S[P]!=',')break;P++;a.push(ex(0))}}sp();if(S[P]!=')')throw 0;P++;return['F',u,a]}return['X']}throw 0}
function ps(s){S=s;P=0;let e=ex(0);sp();if(P!=S.length)throw 0;return e}
function fm(v){if(v==null)return'0';if(v.e)return v.e;if(typeof v=='number')return v+'';if(typeof v=='string')return JSON.stringify(v);return v?'TRUE':'FALSE'}
function ld(t){C=new Map;M=new Map;Y=new Set;let order=[];for(let line of t.split('\n')){if(!line)continue;let i=line.indexOf('\t'),r=line.slice(0,i),c=line.slice(i+1);order.push(r);if(c.startsWith('=')){try{C.set(r,{a:ps(c.slice(1))})}catch{C.set(r,{a:['X']})}}else if(c.startsWith("'"))C.set(r,c.slice(1));else if(c=='TRUE'||c=='FALSE')C.set(r,c=='TRUE');else if(/^-?\d+(\.\d+)?$/.test(c))C.set(r,+c);else C.set(r,c)}for(let c of C.keys()){let s=new Set,st=[c];while(st.length){let x=st.pop(),y=C.get(x);if(!y||!y.a)continue;let r=new Set;rf(y.a,r);for(let d of r){if(d==c){Y.add(c);st.length=0;break}s.has(d)||(s.add(d),st.push(d))}}}let o=[];for(let r of order){let x=C.get(r);if(!x.a)continue;let v;try{v=va(r)}catch(e){v={e}}o.push(r+'\t'+fm(v))}return o.length?o.join('\n')+'\n':''}
for(let e of f.readdirSync(I,{withFileTypes:true})){if(!e.isDirectory())continue;let o='';try{o=ld(f.readFileSync(I+'/'+e.name+'/workbook.txt','utf8'))}catch{o=''}f.mkdirSync(O+'/'+e.name,{recursive:true});f.writeFileSync(O+'/'+e.name+'/values.txt',o)}
