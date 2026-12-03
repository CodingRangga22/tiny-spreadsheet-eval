import*as F from'node:fs';
const M=Math,I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E0=-2209161600000,DZ=['#DIV/0!'],DV=['#VALUE!'],RF=['#REF!'],NA=['#N/A'],NM=['#NUM!'],CI=['#CIRC!'],NE=['#NAME?'],IE=v=>v!==null&&typeof v=='object',TN=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;const m=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%)?\s*$/.exec(v);return m?parseFloat(m[1])*(m[2]?0.01:1):DV},N2=v=>{const x=TN(v);if(IE(x))throw x;return x},TI=v=>M.trunc(N2(v)),TT=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15)),B2=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!=0;if(v===null)return false;const l=v.toLowerCase();if(l!='true'&&l!='false')throw DV;return l=='true'},TR=v=>typeof v=='number'?0:typeof v=='string'?1:2,S=(a,b)=>a<b?-1:a>b?1:0,CP=(a,b)=>{const x=TR(a),y=TR(b);return x!=y?x-y:x==1?S(a.toLowerCase(),b.toLowerCase()):S(a,b)},CM=(op,a,b)=>{if(a===null)a=b===null?0:[0,'',false][TR(b)];if(b===null)b=[0,'',false][TR(a)];const c=CP(a,b);return op=='='?c==0:op=='<>'?c!=0:op=='<'?c<0:op=='>'?c>0:op=='<='?c<=0:c>=0},RN=(c,r)=>'ABCDEFGHIJKLMNOP'[c-1]+r,GEO=n=>n[0]==1?[n[1],n[2],n[1],n[2]]:n[0]==2?[M.min(n[1],n[3]),M.min(n[2],n[4]),M.max(n[1],n[3]),M.max(n[2],n[4])]:null,XR=(g,f)=>{for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)f(RN(c,r))},CEL=n=>{const g=GEO(n);if(!g)return null;const o=[];XR(g,r=>o.push(r));return o},EA=(as,fc,fv)=>{for(const a of as){const cs=CEL(a);if(cs)cs.forEach(r=>fc(val(r)));else fv(ev(a))}},SB=s=>{if(s<61||s>2958465)throw NM;return s};
let RS;
const parse=s=>{let p=0;RS=new Set();
const wd=()=>{const m=/^[\w$]+/.exec(s.slice(p));p+=m[0].length;return m[0].replaceAll('$','')},co=w=>[w.charCodeAt(0)-64,+w.slice(1)],P=lv=>{if(lv>4){if(s[p]=='-'){p++;return[4,P(5)]}if(s[p]=='+'){p++;return P(5)}let x=pri();while(s[p]=='%'){p++;x=[5,x]}return x}let l=P(lv+1);for(;;){let o=null;
if(lv==0){const m=/^(<>|<=|>=|=|<|>)/.exec(s.slice(p));if(m){o=m[0];p+=o.length}}
else if(['&','+-','*/','^'][lv-1].includes(s[p])){o=s[p];p++}
if(!o)return l;l=[lv?3:7,o,l,P(lv+1)]}},pri=()=>{const ch=s[p];
if(ch=='('){p++;const e=P(0);p++;return e}
if(ch=='"'){const m=/^"[^"]*"/.exec(s.slice(p));p+=m[0].length;return[0,m[0].slice(1,-1)]}
if(ch>='0'&&ch<='9'){const m=/^\d+(\.\d+)?/.exec(s.slice(p));p+=m[0].length;return[0,+m[0]]}
const w=wd();
if(s[p]=='('){p++;const as=[];if(s[p]!=')')for(;;){as.push(P(0));if(s[p]!=',')break;p++}p++;return[6,w,as]}
if(/^[A-Z]\d+$/.test(w)){const a=co(w);
if(s[p]==':'){p++;const b=co(wd()),nd=[2,a[0],a[1],b[0],b[1]];XR(GEO(nd),r=>RS.add(r));return nd}
RS.add(RN(a[0],a[1]));return[1,a[0],a[1]]}
return[0,w=='TRUE'?true:w=='FALSE'?false:NE]};
return P(0)};
let C,circ;
const val=r=>{const c=C.get(r);if(!c)return null;if(!c.f)return c.v;if(circ.has(r))return CI;if(c.d)return c.w;c.d=1;try{c.w=ev(c.f)}catch(e){c.w=e}return c.w},ev=n=>{switch(n[0]){
case 0:case 1:{const v=n[0]?val(RN(n[1],n[2])):n[1];if(IE(v))throw v;return v}
case 2:throw DV;
case 4:return-N2(ev(n[1]));
case 5:return N2(ev(n[1]))/100;
case 7:return CM(n[1],ev(n[2]),ev(n[3]));
case 3:{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&')return TT(a)+TT(b);
const x=N2(a),y=N2(b);let r;
if(op=='/'){if(y==0)throw DZ;r=x/y}
else if(op=='^'){if(x==0&&y==0)throw NM;if(x==0&&y<0)throw DZ;r=x**y;if(isNaN(r))throw NM}
else r=op=='+'?x+y:op=='-'?x-y:x*y;
if(!isFinite(r))throw NM;
return r}
case 6:return call(n[1],n[2])}},look=(vs,v,t)=>{let f=-1;
for(let i=0;i<vs.length;i++){const cv=vs[i];
if(cv===null||IE(cv)||TR(cv)!=TR(v))continue;
const c=CP(cv,v);
if(t==0){if(c==0)return i+1}
else if(c*t>0)break;
else f=i+1}
return f},call=(f,as)=>{const L=as.length;if(!L)throw DV;switch(f){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{
let s=0,c=0,mn=1/0,mx=-1/0;const acc=x=>{s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x};
EA(as,v=>{if(IE(v))throw v;if(typeof v=='number')acc(v)},v=>acc(N2(v)));
if(!isFinite(s))throw NM;
if(f=='AVERAGE'&&!c)throw DZ;
return f=='SUM'?s:f=='MIN'?(c?mn:0):f=='MAX'?(c?mx:0):s/c}
case 'COUNT':{
let c=0;
EA(as,v=>{if(typeof v=='number')c++},v=>c+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!IE(TN(v)))?1:0);
return c}
case 'CONCAT':{
let o='';const ad=v=>{if(IE(v))throw v;o+=TT(v)};EA(as,ad,ad);return o}
case 'IF':{
if(L<2||L>3)throw DV;
return B2(ev(as[0]))?ev(as[1]):L==3?ev(as[2]):false}
case 'LEFT':case 'RIGHT':case 'LEN':{
if(f=='LEN'?L!=1:L<1||L>2)throw DV;
const t=TT(ev(as[0]));
if(f=='LEN')return t.length;
const n=L==2?TI(ev(as[1])):1;
if(n<0)throw DV;
return f=='LEFT'?t.slice(0,n):t.substring(t.length-n)}
case 'DATE':case 'YEAR':case 'MONTH':case 'DAY':{
if(f=='DATE'){
if(L!=3)throw DV;
const[y,m,d]=as.map(a=>TI(ev(a)));
return SB((Date.UTC(y,m-1,d)-E0)/864e5)}
if(L!=1)throw DV;
const s=SB(M.floor(N2(ev(as[0])))),t=new Date(E0+s*864e5);
return f=='YEAR'?t.getUTCFullYear():f=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
case 'VLOOKUP':case 'MATCH':{
if(f=='VLOOKUP'?L<3||L>4:L<2||L>3)throw DV;
const v=ev(as[0]);
if(v===null)throw NA;
const g=GEO(as[1]);if(!g)throw DV;
if(f=='MATCH'){
const t=L==3?M.sign(N2(ev(as[2]))):1;
if(g[3]-g[1]>0&&g[2]-g[0]>0)throw NA;
const k=look(CEL(as[1]).map(r=>val(r)),v,t);
if(k<0)throw NA;
return k}
const col=TI(ev(as[2])),ap=L==4?B2(ev(as[3])):true;
if(col<1)throw DV;
if(col>g[2]-g[0]+1)throw RF;
const vs=[];
XR([g[0],g[1],g[0],g[3]],r=>vs.push(val(r)));
const k=look(vs,v,ap?1:0);
if(k<0)throw NA;
return ev([1,g[0]+col-1,g[1]+k-1])}
case 'INDEX':{
if(L<2||L>3)throw DV;
const g=GEO(as[0]);if(!g)throw DV;
let row=TI(ev(as[1])),col=L==3?TI(ev(as[2])):1;
const h=g[3]-g[1]+1,w=g[2]-g[0]+1;
if(L==2&&h==1&&w>1){col=row;row=1}
if(row<1||col<1)throw DV;
if(row>h||col>w)throw RF;
return ev([1,g[0]+col-1,g[1]+row-1])}
default:throw NE}},fmt=v=>IE(v)?v[0]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
for(const id of F.readdirSync(I)){
const od=O+'/'+id;
C=new Map();
const order=[];
for(const ln of F.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!ln)continue;
const t=ln.indexOf('\t'),ref=ln.slice(0,t),ct=ln.slice(t+1);
let cell={v:ct};
if(ct[0]=='=')cell={f:parse(ct.slice(1)),s:RS};
else if(ct[0]=="'")cell.v=ct.slice(1);
else if(ct=='TRUE'||ct=='FALSE')cell.v=ct=='TRUE';
else if(/^-?\d+(\.\d+)?$/.test(ct))cell.v=+ct;
C.set(ref,cell);
if(cell.f)order.push(ref)}
circ=new Set();
for(const ref of order){
const seen=new Set(),st=[...C.get(ref).s];
while(st.length){const x=st.pop();if(x==ref){circ.add(ref);break}if(seen.has(x))continue;seen.add(x);st.push(...C.get(x)?.s??[])}}
let out='';
for(const ref of order)out+=ref+'\t'+fmt(val(ref))+'\n';
F.mkdirSync(od,{recursive:true});
F.writeFileSync(od+'/values.txt',out)}
