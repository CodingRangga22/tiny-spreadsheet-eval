import*as fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const A={e:'#DIV/0!'},B={e:'#VALUE!'},C={e:'#REF!'},D={e:'#NAME?'},E={e:'#N/A'},F={e:'#NUM!'},G={e:'#CIRC!'}
const IE=v=>v&&typeof v=='object'&&'e'in v,RG=v=>v&&typeof v=='object'&&'g'in v,TH=v=>{if(IE(v))throw v;return v}
function N(v){if(IE(v))return v;if(v===null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s))return B;let n=parseFloat(s);return p?n/100:n}
function T(v){if(IE(v))return v;if(v===null)return'';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+Number(v.toPrecision(15))}
function H(v){if(IE(v))return v;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;if(v===null)return false;let u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:B}
function CV(a,b){let x=a===null?(b===null?0:typeof b=='number'?0:typeof b=='string'?'':false):a,y=b===null?(typeof x=='number'?0:typeof x=='string'?'':false):b,r=v=>typeof v=='number'?0:typeof v=='string'?1:2,p=r(x),q=r(y);if(p!=q)return p<q?-1:1;if(p==1){x=x.toLowerCase();y=y.toLowerCase()}return x<y?-1:x>y?1:0}
const M=Math,S=String.fromCharCode,RF=/^\$?([A-Za-z])\$?(\d+)$/
function parse(src){let tk=[...src.matchAll(/"((?:[^"]|"")*)"|(\d+(?:\.\d+)?)|(\$?[A-Za-z]+(?:\$?\d+)?)|(<=|>=|<>|\S)/g)].map(m=>m[1]!=null?['s',m[1].replaceAll('""','"')]:m[2]!=null?['n',+m[2]]:m[3]!=null?['w',m[3]]:['o',m[4]]),p=0
let pk=()=>tk[p],et=v=>pk()&&pk()[0]=='o'&&pk()[1]==v?(p++,1):0
function prim(){let t=tk[p++];if(!t)return['x'];if(t[0]!='w'&&t[0]!='o')return[t[0],t[1]];if(t[0]=='o'){let e=lv(0);et(')');return e}if(t[0]=='w'){let up=t[1].toUpperCase();if(pk()&&pk()[1]=='('&&!RF.test(t[1])){p++;let a=[];while(!et(')')){a.push(lv(0));et(',')}return['f',up,a]}let m=RF.exec(t[1]);if(m){let c=m[1].toUpperCase().charCodeAt(0),r=+m[2];if(et(':')){let m2=RF.exec(tk[p++][1]),c2=m2[1].toUpperCase().charCodeAt(0),r2=+m2[2];return['g',M.min(c,c2),M.max(c,c2),M.min(r,r2),M.max(r,r2)]}return['r',S(c)+r]}if(up=='TRUE'||up=='FALSE')return['l',up=='TRUE']}return['x']}
function sg(){if(et('-'))return['u','-',sg()];if(et('+'))return['u','+',sg()];let a=prim();while(et('%'))a=['%',a];return a}
function pw(){let a=sg();while(et('^'))a=['o','^',a,sg()];return a}
let LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/']]
function lv(i){if(i>3)return pw();let a=lv(i+1);while(pk()&&pk()[0]=='o'&&LV[i].includes(pk()[1]))a=['o',tk[p++][1],a,lv(i+1)];return a}
return lv(0)}
for(let id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});let text=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'),cells=new Map
for(let ln of text.split('\n'))if(ln){let[ref,ct]=ln.split('\t'),c={ref};ct[0]=='='?c.f=parse(ct.slice(1)):ct[0]=="'"?c.v=ct.slice(1):ct=='TRUE'?c.v=true:ct=='FALSE'?c.v=false:c.v=/^-?\d+(\.\d+)?$/.test(ct)?parseFloat(ct):ct;cells.set(ref,c)}
function CO(nd){let o=[];if(nd[0]=='r')o.push(nd[1]);else if(nd[0]=='g')for(let r=nd[3];r<=nd[4];r++)for(let c=nd[1];c<=nd[2];c++)o.push(S(c)+r);return o}
function RW(nd,s){if(nd[0]=='r')s.add(nd[1]);else if(nd[0]=='g')for(let q of CO(nd))s.add(q);else if(nd[0]=='o'){RW(nd[2],s);RW(nd[3],s)}else if(nd[0]=='u'||nd[0]=='%')RW(nd[1]&&nd[0]=='u'?nd[2]:nd[1],s);else if(nd[0]=='f')for(let a of nd[2])RW(a,s)}
for(let c of cells.values())if(c.f){let s=new Set;RW(c.f,s);c.dep=[...s].filter(r=>cells.get(r)?.f)}
let circ=new Set
for(let c of cells.values())if(c.f){let seen=new Set,st=[...c.dep];while(st.length){let r=st.pop();if(r==c.ref){circ.add(c.ref);break}if(seen.has(r))continue;seen.add(r);st.push(...cells.get(r).dep)}}
let memo=new Map
function cv(ref){let c=cells.get(ref);if(!c)return null;if(!c.f)return c.v;if(circ.has(ref))return G;let z=memo.get(ref);if(z!==undefined)return z;let v;try{v=ev(c.f)}catch(e){v=e}if(RG(v))v=B;memo.set(ref,v);return v}
function ev(nd){let t=nd[0];if('nsl'.includes(t))return nd[1];if(t=='x')return D;if(t=='r')return cv(nd[1]);if(t=='g')return{g:nd};if(t=='%'||t=='u'){let a=TH(ev(nd[t=='u'?2:1]));if(RG(a))return B;if(t=='u'&&nd[1]=='+')return a;let n=TH(N(a));return t=='%'?n/100:(n==0?0:-n)}if(t=='o')return eB(nd);return eF(nd)}
function eB(nd){let o=nd[1],l=TH(ev(nd[2])),r=TH(ev(nd[3]));if(RG(l)||RG(r))return B;let c=CV(l,r),cm={'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0};if(o in cm)return cm[o];if(o=='&')return T(l)+T(r);let a=TH(N(l)),b=TH(N(r));if(o=='^'&&a==0)return b==0?F:b<0?A:0;let z=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?(b==0?A:a/b):M.pow(a,b);if(IE(z))return z;return isFinite(z)?(z==0?0:z):F}
let isR=nd=>nd[0]=='r'||nd[0]=='g',av=nd=>{let v=ev(nd);return RG(v)?B:v}
function lk(list,val,ty){let tv=typeof val,last;for(let i=0;i<list.length;i++){let v=list[i];if(v===null||IE(v)||typeof v!=tv)continue;let c=CV(v,val);if(ty==0){if(c==0)return i}else if(ty==1){if(c>0)break;last=i}else{if(c<0)break;last=i}}return last??-1}
function eF(nd){let n=nd[1],a=nd[2],L=a.length,ai=i=>{let v=av(a[i]);if(IE(v))return v;v=N(v);return IE(v)?v:M.trunc(v)},dim=x=>x[0]=='g'?[x[2]-x[1]+1,x[4]-x[3]+1]:[1,1]
if(n=='SUM'||n=='AVERAGE'||n=='MIN'||n=='MAX'){if(!L)return B;let ns=[];for(let x of a)if(isR(x)){ns.push(...CO(x).map(q=>TH(cv(q))).filter(v=>typeof v=='number'))}else ns.push(TH(N(av(x))));if(n=='MIN'||n=='MAX')return ns.length?(n=='MIN'?M.min(...ns):M.max(...ns)):0;let s=0;for(let m of ns)s+=m;if(!isFinite(s))return F;return n=='SUM'?s:(ns.length?s/ns.length:A)}
if(n=='COUNT'){if(!L)return B;let c=0;for(let x of a)if(isR(x)){for(let q of CO(x))if(typeof cv(q)=='number')c++}else{let v;try{v=ev(x)}catch{continue}if(IE(v)||RG(v))continue;if(v!==null&&(typeof v!='string'||!IE(N(v))))c++}return c}
if(n=='IF'){if(L<2||L>3)return B;let b=TH(H(av(a[0])));return b?av(a[1]):(L==3?av(a[2]):false)}
if(n=='CONCAT'){if(!L)return B;let s='';for(let x of a)if(isR(x)){for(let q of CO(x))s+=T(TH(cv(q)))}else s+=T(TH(av(x)));return s}
if(n=='VLOOKUP'){if(L<3||L>4)return B;let v=TH(av(a[0]));if(v===null)return E;if(!isR(a[1]))return B;let col=TH(ai(2));let ap=true;if(L==4)ap=TH(H(av(a[3])));let[w]=dim(a[1]);if(col<1)return B;if(col>w)return C;let cs=CO(a[1]),fc=cs.filter((_,i)=>i%w==0).map(q=>cv(q));let ix=lk(fc,v,ap?1:0);return ix<0?E:cv(cs[ix*w+col-1])}
if(n=='INDEX'){if(L<2||L>3)return B;if(!isR(a[0]))return B;let r=TH(ai(1));let[w,h]=dim(a[0]),col=1;if(L==3)col=TH(ai(2));else if(h==1&&w>1){col=r;r=1}if(r<1||col<1)return B;if(r>h||col>w)return C;return cv(CO(a[0])[(r-1)*w+col-1])}
if(n=='MATCH'){if(L<2||L>3)return B;let v=TH(av(a[0]));if(v===null)return E;if(!isR(a[1]))return B;let ty=1;if(L==3)ty=M.sign(TH(ai(2)));let[w,h]=dim(a[1]);if(w>1&&h>1)return E;let ix=lk(CO(a[1]).map(q=>cv(q)),v,ty);return ix<0?E:ix+1}
if(n=='LEFT'||n=='RIGHT'){if(!L||L>2)return B;let v=TH(av(a[0])),s=T(v),c=1;if(L==2)c=TH(ai(1));if(c<0)return B;return n=='LEFT'?s.slice(0,c):(c?s.slice(-c):'')}
if(n=='LEN'){if(L!=1)return B;return T(TH(av(a[0]))).length}
if(n=='DATE'){if(L!=3)return B;let d=[0,1,2].map(i=>TH(ai(i)));if(d[0]<1900||d[0]>9999)return F;let se=Date.UTC(d[0],d[1]-1,d[2])/864e5+25569;return se<61||se>2958465?F:se}
if(n!='YEAR'&&n!='MONTH'&&n!='DAY')return D;if(L!=1)return B;let s=TH(N(av(a[0])));s=M.floor(s);if(s<61||s>2958465)return F;let cd=new Date((s-25569)*864e5);return n=='YEAR'?cd.getUTCFullYear():n=='MONTH'?cd.getUTCMonth()+1:cd.getUTCDate()}
let out=[];for(let c of cells.values())if(c.f){let v=cv(c.ref);out.push(c.ref+'\t'+(IE(v)?v.e:v===null?'0':typeof v=='number'?(v==0?'0':String(v)):typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v)))}fs.writeFileSync(O+'/'+id+'/values.txt',out.join('\n')+(out.length?'\n':''))}