'use strict';
/* ================== УТИЛИТЫ ================== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
function gcd(a,b){while(b){const t=a%b;a=b;b=t;}return a;}
function frac(n,d){const g=gcd(Math.abs(n),Math.abs(d))||1;n/=g;d/=g;if(d<0){n=-n;d=-d;}return d===1?String(n):n+'/'+d;}
function normAns(s){
  s=String(s).trim().toLowerCase().replace(/\s+/g,'').replace(/,/g,'.');
  if(/^-?\d+\/\d+$/.test(s)){const p=s.split('/').map(Number);return p[1]?p[0]/p[1]:s;}
  if(/^-?\d+(\.\d+)?$/.test(s))return parseFloat(s);
  return s;
}
function checkAns(user,right){
  const u=normAns(user),r=normAns(right);
  if(typeof r==='number')return typeof u==='number'&&Math.abs(u-r)<1e-9;
  return u===String(r);
}

/* ================== ЗАЩИТА ================== */
const overlay=$('#overlay');let ovT=null;
function deny(){overlay.classList.remove('hidden');clearTimeout(ovT);ovT=setTimeout(()=>overlay.classList.add('hidden'),1500);}
document.addEventListener('contextmenu',e=>{e.preventDefault();deny();});
function guardCopy(e){const t=e.target;if(!(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))){e.preventDefault();deny();}}
document.addEventListener('copy',guardCopy);
document.addEventListener('cut',guardCopy);
document.addEventListener('dragstart',e=>e.preventDefault());
document.addEventListener('keydown',e=>{
  const inField=e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA');
  const k=(e.key||'').toLowerCase();
  if(e.key==='F12'){e.preventDefault();deny();return;}
  if(e.ctrlKey&&!inField&&(k==='u'||k==='s'||k==='p'||k==='c'||k==='x')){e.preventDefault();deny();return;}
  if(e.ctrlKey&&e.shiftKey&&(k==='i'||k==='j'||k==='c')){e.preventDefault();deny();return;}
});

/* ================== БАНК ЗАДАЧ: 20 ТЕМ, 4 УРОВНЯ СЛОЖНОСТИ ================== */
/* ================== БАНК ЗАДАЧ: 20 ТЕМ, 4 УРОВНЯ СЛОЖНОСТИ ==================
   Шкала сложности: средняя — база; сложная — числа примерно в 200 раз больше средней;
   мега сложная — ещё в 400 раз больше сложной (в 80000 раз больше средней). */
const LVLNAMES=['лёгкая','средняя','сложная','мега сложная'];
const DS=[1,1,200,80000];
const SC2=(e,m)=>Array.isArray(m)?[e,m,[m[0]*200,m[1]*200],[m[0]*80000,m[1]*80000]]:[e,m,m*200,m*80000];
const THEMES=[
{n:'Натуральные числа и операции',gen:(r,d)=>{const R=SC2([12,99],[100,599])[d],R2=SC2([2,49],[10,240])[d];const a=[];
for(let i=0;i<20;i++){let x=ri(r,R[0],R[1]),y=ri(r,R2[0],R2[1]);const f=i%4;
 if(f===0)a.push({t:'Найдите сумму чисел '+x+' и '+y+'.',a:x+y});
 else if(f===1){if(x<y){const q=x;x=y;y=q;}a.push({t:'Найдите разность чисел '+x+' и '+y+'.',a:x-y});}
 else if(f===2){if(x<y){const q=x;x=y;y=q;}a.push({t:'На сколько число '+x+' больше числа '+y+'?',a:x-y});}
 else a.push({t:'В '+y+' ящиках поровну разложили '+(y*8)+' килограммов яблок. Сколько килограммов в одном ящике?',a:8});}return a;}},
{n:'НОД и НОК',gen:(r,d)=>{const K=SC2(1,2)[d];const P0=[[8,12],[12,18],[14,21],[15,25],[16,24],[18,27],[20,30],[24,36],[21,28],[12,30],[18,30],[10,15],[22,33],[26,39],[27,36],[28,35],[30,42],[36,48],[40,60],[16,20]];const P=P0.map(p=>[p[0]*K,p[1]*K]);const a=[];
 for(let i=0;i<20;i++){const x=P[i][0],y=P[i][1];if(i%2===0)a.push({t:'Найдите НОД чисел '+x+' и '+y+'.',a:gcd(x,y)});else a.push({t:'Найдите НОК чисел '+x+' и '+y+'.',a:x*y/gcd(x,y)});}return a;}},
{n:'Обыкновенные дроби',gen:(r,d)=>{const B=SC2([2,6],[2,9])[d];const a=[];
 for(let i=0;i<20;i++){const b=ri(r,B[0],B[1]),dd=ri(r,B[0],B[1]),x=ri(r,1,b-1),y=ri(r,1,dd-1);
 const num=x*dd+y*b,den=b*dd;a.push({t:'Вычислите: '+x+'/'+b+' + '+y+'/'+dd+' (ответ дайте дробью).',a:frac(num,den)});}return a;}},
{n:'Десятичные дроби',gen:(r,d)=>{const X=SC2([11,60],[11,90])[d],M=SC2(3,8)[d];const a=[];
 for(let i=0;i<20;i++){let x=ri(r,X[0],X[1])/10,y=ri(r,X[0],X[1])/10;const f=i%3;
 if(f===1&&x<y){const q=x;x=y;y=q;}
 if(f===0)a.push({t:'Вычислите: '+x.toFixed(1)+' + '+y.toFixed(1)+'.',a:+(x+y).toFixed(2)});
 else if(f===1)a.push({t:'Вычислите: '+x.toFixed(1)+' − '+y.toFixed(1)+'.',a:+(x-y).toFixed(2)});
 else a.push({t:'Вычислите: '+x.toFixed(1)+' × '+M+'.',a:+(x*M).toFixed(2)});}return a;}},
{n:'Уравнения',gen:(r,d)=>{const A=SC2([2,6],[2,12])[d],B=SC2([-10,10],[-30,30])[d],X=SC2([-8,8],[-15,15])[d];const a=[];
 for(let i=0;i<20;i++){const f=i%4;
 if(f===0){const Av=ri(r,A[0],A[1]),Bv=ri(r,B[0],B[1]),x=ri(r,X[0],X[1]);a.push({t:'Решите уравнение: '+Av+'x + ('+Bv+') = '+(Av*x+Bv)+'. Найдите x.',a:x});}
 else if(f===1){const Av=ri(r,A[0],A[1]),x=ri(r,X[0],X[1]),b=ri(r,B[0],B[1]);a.push({t:'Решите уравнение: '+Av+'(x + ('+b+')) = '+(Av*(x+b))+'. Найдите x.',a:x});}
 else if(f===2){const Av=ri(r,A[0],A[1]),x=ri(r,X[0],X[1]);a.push({t:'Решите уравнение: '+Av+'x = '+(Av*x)+'. Найдите x.',a:x});}
 else {const Av=ri(r,A[0],A[1]),x=ri(r,X[0],X[1]);a.push({t:'Решите уравнение: '+Av+' − x = '+(Av-x)+'. Найдите x.',a:x});}}return a;}},
{n:'Проценты',gen:(r,d)=>{const P=[[1,5],[1,9],[1,9],[1,9]][d],K=SC2([2,20],[2,40])[d],N=SC2([2,30],[2,30])[d],P2=[[1,5],[2,8],[2,8],[2,8]][d];const a=[];
 for(let i=0;i<20;i++){const f=i%3,p=5*ri(r,P[0],P[1]);
 if(f===0){const k=4*ri(r,K[0],K[1]);a.push({t:'Найдите '+p+'% от числа '+(p*k)+'.',a:p*k*p/100});}
 else if(f===1){const k=ri(r,K[0],K[1]);a.push({t:'Число '+(p*k)+' составляет '+p+'% от некоторого числа. Найдите это число.',a:100*k});}
 else {const Nv=100*ri(r,N[0],N[1]),p2=5*ri(r,P2[0],P2[1]);a.push({t:'Цена товара '+Nv+' рублей поднялась на '+p+'%, а потом снизилась на '+p2+'%. Сколько рублей стал стоить товар?',a:+(Nv*(1+p/100)*(1-p2/100)).toFixed(2)});}}return a;}},
{n:'Пропорции и отношения',gen:(r,d)=>{const K=SC2([2,6],[2,15])[d],C=SC2([2,9],[2,12])[d];const a=[];
 for(let i=0;i<20;i++){const k=ri(r,K[0],K[1]),c=ri(r,C[0],C[1]),dd=ri(r,C[0],C[1]);
 a.push({t:'Известно, что '+c+' : '+dd+' = '+(k*c)+' : x. Найдите x.',a:k*dd});}return a;}},
{n:'Движение',gen:(r,d)=>{const CH0=[[40,12,8],[60,15,5],[90,20,5],[120,15,3],[50,18,2],[80,12,4],[100,20,4],[70,14,7],[200,25,10],[150,30,6]];
 const chase=CH0.map(c=>[c[0]*DS[d],c[1],c[2]]);
 const AV0=[[60,40],[30,60],[20,30],[60,90],[120,40],[50,75],[90,60],[120,80],[100,150],[75,50]];
 const avg=AV0.map(c=>[c[0]*DS[d],c[1]*DS[d]]);
 const V=SC2([3,20],[3,20])[d],T=SC2([2,9],[2,9])[d],CV=SC2([1,4],[1,4])[d];
 const a=[];for(let i=0;i<20;i++){const f=i%4;
 if(f===0){const v=ri(r,V[0],V[1]),t=ri(r,T[0],T[1]);a.push({t:'Велосипедист ехал '+t+' ч со скоростью '+v+' км/ч. Сколько километров он проехал?',a:v*t});}
 else if(f===1){const c=chase[i%chase.length];a.push({t:'Пешеход идёт со скоростью '+c[1]+' км/ч. В момент, когда между пешеходом и велосипедистом было '+c[0]+' км, велосипедист поехал за ним со скоростью '+(c[1]+c[2])+' км/ч. Через сколько часов велосипедист догонит пешехода?',a:c[0]/c[2]});}
 else if(f===2){const c=avg[i%avg.length];const sv=2*c[0]*c[1]/(c[0]+c[1]);a.push({t:'Половину пути автомобиль проехал со скоростью '+c[0]+' км/ч, вторую половину — со скоростью '+c[1]+' км/ч. Найдите среднюю скорость на всём пути (км/ч).',a:+sv.toFixed(2)});}
 else {const v=ri(r,V[0],V[1]),c=ri(r,CV[0],CV[1]),t=ri(r,T[0],T[1]);a.push({t:'Лодка шла по течению '+t+' ч. Собственная скорость '+v+' км/ч, скорость течения '+c+' км/ч. Сколько километров прошла лодка?',a:(v+c)*t});}}return a;}},
{n:'Работа',gen:(r,d)=>{const K=SC2(1,2)[d];const P0=[[6,12],[12,6],[10,15],[20,30],[4,12],[3,6],[9,18],[15,30],[8,24],[5,20],[30,20],[24,8],[12,4],[40,10],[18,9],[6,3],[30,60],[36,12],[16,48],[21,28]];const P=P0.map(p=>[p[0]*K,p[1]*K]);const a=[];
 for(let i=0;i<20;i++){const x=P[i][0],y=P[i][1];const t=x*y/(x+y);a.push({t:'Первый рабочий справляется с работой за '+x+' ч, второй — за '+y+' ч. За сколько часов они сделают работу вместе (в часах)?',a:t});}return a;}},
{n:'Масштаб',gen:(r,d)=>{const NM=[[100,500,1000,5000,10000,100000,20000,25000,50000,250000]];
 const N=d<=1?[100,1000,10000,100,1000,10000,500,2000,20000,50000]:NM[0].map(v=>v*DS[d]);const a=[];
 for(let i=0;i<20;i++){const n=N[i%N.length],dd=ri(r,1,20),x=ri(r,2,15);
 if(d<=1&&i%2===1)a.push({t:'Расстояние на местности '+dd+' км изображено на карте с масштабом 1:'+n+' отрезком в x сантиметров. Найдите x с точностью до 0,1.',a:+(100000*dd/n).toFixed(1)});
 else a.push({t:'На карте с масштабом 1:'+n+' отрезок равен '+x+' см. Сколько метров на местности он изображает?',a:x*n/100});}return a;}},
{n:'Площадь и периметр',gen:(r,d)=>{const R=SC2([4,15],[4,30])[d],C=SC2([2,5],[2,8])[d];const a=[];
 for(let i=0;i<20;i++){const x=ri(r,R[0],R[1]),y=ri(r,R[0],R[1]),f=i%3;
 const c=ri(r,C[0],Math.max(1,Math.min(C[1],x-1))),dd=ri(r,C[0],Math.max(1,Math.min(C[1],y-1)));
 if(f===0)a.push({t:'Прямоугольник со сторонами '+x+' и '+y+' см. Найдите его площадь (в кв. см).',a:x*y});
 else if(f===1)a.push({t:'Прямоугольник со сторонами '+x+' и '+y+' см. Найдите его периметр (в см).',a:2*(x+y)});
 else a.push({t:'Из прямоугольника '+x+'×'+y+' см вырезали прямоугольник '+c+'×'+dd+' см. Найдите площадь оставшейся фигуры (в кв. см).',a:x*y-c*dd});}return a;}},
{n:'Объёмы',gen:(r,d)=>{const R=[[2,8],[2,12],[400,2400],[80000,200000]][d],E=[[2,6],[3,10],[600,2000],[60000,180000]][d];const a=[];
 for(let i=0;i<20;i++){if(i%2===0){const x=ri(r,R[0],R[1]),y=ri(r,R[0],R[1]),z=ri(r,R[0],R[1]);a.push({t:'Найдите объём прямоугольного параллелепипеда с рёбрами '+x+', '+y+' и '+z+' см (в куб. см).',a:x*y*z});}
 else {const e=ri(r,E[0],E[1]);a.push({t:'Объём куба равен '+(e*e*e)+' куб. см. Найдите длину его ребра (в см).',a:e});}}return a;}},
{n:'Отрицательные числа',gen:(r,d)=>{const R=SC2([2,20],[2,40])[d];const a=[];
 for(let i=0;i<20;i++){const x=ri(r,R[0],R[1]),y=ri(r,R[0],R[1]),f=i%4;
 if(f===0)a.push({t:'Вычислите: '+x+' − (−'+y+').',a:x+y});
 else if(f===1)a.push({t:'Вычислите: (−'+x+') × '+y+'.',a:-x*y});
 else if(f===2)a.push({t:'Вычислите: −'+x+' + (−'+y+').',a:-(x+y)});
 else a.push({t:'Вычислите: |−'+x+'| − |'+y+'|.',a:Math.abs(x-y)});}return a;}},
{n:'Буквенные выражения',gen:(r,d)=>{const K=SC2([2,9],[2,9])[d],K3=SC2([1,9],[1,9])[d],AB=SC2([-6,6],[-9,9])[d],KX=[[2,6],[2,6],[2,6],[2,6]][d];const a=[];
 for(let i=0;i<20;i++){const f=i%2;
 if(f===0){const c1=ri(r,K[0],K[1]),c2=ri(r,K[0],K[1]),c3=ri(r,K3[0],K3[1]);a.push({t:'Упростите выражение: '+c1+'x + '+c2+'x − '+c3+'x. Ответ запишите в виде, например, 6x.',a:(c1+c2-c3)+'x'});}
 else {const Av=ri(r,AB[0],AB[1]),Bv=ri(r,AB[0],AB[1]),Cv=ri(r,AB[0],AB[1]),k=ri(r,KX[0],KX[1]);a.push({t:'Найдите значение выражения '+Av+'x² + ('+Bv+')x + ('+Cv+') при x = '+k+'.',a:Av*k*k+Bv*k+Cv});}}return a;}},
{n:'Степени',gen:(r,d)=>{const B=[[2,9],[2,9],[3,12],[3,19]][d],E=[[2,4],[2,6],[3,9],[8,12]][d],N=[[2,4],[2,5],[2,7],[2,9]][d];const a=[];
 for(let i=0;i<20;i++){const f=i%3,b=ri(r,B[0],B[1]),e=ri(r,E[0],E[1]);
 if(f===0)a.push({t:'Вычислите: '+b+'^'+e+'.',a:Math.pow(b,e)});
 else if(f===1){const n=ri(r,N[0],N[1]);a.push({t:'Вычислите: 10^'+n+'.',a:Math.pow(10,n)});}
 else a.push({t:'Вычислите: 2^'+e+' + '+b+'².',a:Math.pow(2,e)+b*b});}return a;}},
{n:'Квадратные корни',gen:(r,d)=>{const K=SC2(1,4)[d];const P0=[[8,2,4],[12,3,6],[18,2,6],[75,3,15],[20,5,10],[48,3,12],[50,2,10],[72,2,12],[98,2,14],[300,3,30],[45,5,15],[200,2,20]];const P=P0.map(c=>[c[0]*K,c[1]*K,c[2]*K]);const R=SC2([12,60],[12,60])[d];const a=[];
 for(let i=0;i<20;i++){if(i%2===0){const k=ri(r,R[0],R[1]);a.push({t:'Вычислите: √'+(k*k)+'.',a:k});}
 else {const c=P[i%P.length];a.push({t:'Вычислите: √'+c[0]+' × √'+c[1]+'.',a:c[2]});}}return a;}},
{n:'Делимость и остатки',gen:(r,d)=>{const D=SC2([3,13],[3,13])[d],N=SC2([3,30],[3,30])[d],B=SC2([10,40],[10,40])[d];const a=[];
 for(let i=0;i<20;i++){const f=i%3,dd=ri(r,D[0],D[1]),n=dd*ri(r,N[0],N[1])+ri(r,1,dd-1);
 if(f===0)a.push({t:'Найдите остаток от деления '+n+' на '+dd+'.',a:n%dd});
 else if(f===1)a.push({t:'Найдите остаток от деления '+n+'² на '+dd+'.',a:((n%dd)*(n%dd))%dd});
 else {const b=ri(r,B[0],B[1]),base=ri(r,2,9);const pw=b%4===0?4:b%4;a.push({t:'Какой цифрой заканчивается число '+base+'^'+b+'? Ответ — одна цифра.',a:String(Math.pow(base,pw)).slice(-1)});}}return a;}},
{n:'Закономерности',gen:(r,d)=>{const S=SC2([1,9],[1,9])[d],G=SC2([1,6],[1,6])[d],Q=[[2,4],[2,4],[2,6],[2,9]][d];const a=[];
 for(let i=0;i<20;i++){const f=i%2;
 if(f===0){const sv=ri(r,S[0],S[1]),g=ri(r,G[0],G[1]);const seq=[sv];for(let j=1;j<5;j++)seq.push(seq[j-1]+g+j);a.push({t:'Продолжите последовательность: '+seq.join(', ')+' … Какое число следующее?',a:seq[4]+g+5});}
 else {const sv=ri(r,S[0],S[1]),q=ri(r,Q[0],Q[1]);a.push({t:'Последовательность: '+sv+', '+(sv*q)+', '+(sv*q*q)+', … Какое число следующее?',a:sv*q*q*q});}}return a;}},
{n:'Статистика и среднее',gen:(r,d)=>{const R=SC2([2,20],[2,20])[d];const a=[];
 for(let i=0;i<20;i++){const nums=[];for(let j=0;j<4;j++)nums.push(ri(r,R[0],R[1]));
 if(i%2===0){const all=nums.concat([ri(r,R[0],R[1])]);const mean=+(all.reduce((s,v)=>s+v,0)/5).toFixed(1);a.push({t:'Найдите среднее арифметическое чисел: '+all.join(', ')+'.',a:mean});}
 else {const m=nums.reduce((s,v)=>s+v,0);const need=Math.round(m/5)+5;const x=need*5-m;a.push({t:'Среднее арифметическое пяти чисел равно '+need+'. Четыре из них: '+nums.join(', ')+'. Найдите пятое число.',a:x});}}return a;}},
{n:'Логика и единицы',gen:(r,d)=>{const H=[[8,18],[8,18],[7,22],[0,23]][d],DU=SC2([20,180],[20,180])[d],AG=[[7,16],[7,16],[10,40],[15,90]][d],DF=[[1,9],[1,9],[2,19],[5,40]][d],DA=SC2([3,12],[3,12])[d];const a=[];
 const UNIT=['Сколько часов в ','Сколько часов в ','Сколько минут в ','Сколько секунд в '][d];
 const MUL=[24,24,1440,86400][d];
 for(let i=0;i<20;i++){const f=i%3;
 if(f===0){const h1=ri(r,H[0],H[1]),m1=ri(r,0,55),dur=ri(r,DU[0],DU[1]);const tot=(h1*60+m1+dur)%1440;a.push({t:'Урок начался в '+h1+':'+String(m1).padStart(2,'0')+' и длился '+dur+' минут. Во сколько он закончился? Ответ дайте в формате ЧЧ:ММ.',a:String(Math.floor(tot/60))+':'+String(tot%60).padStart(2,'0')});}
 else if(f===1){const age=ri(r,AG[0],AG[1]),diff=ri(r,DF[0],Math.max(1,Math.min(DF[1],age-1)));a.push({t:'Ване '+age+' лет, и он на '+diff+' лет старше Пети. Сколько лет Пете?',a:age-diff});}
 else {const days=ri(r,DA[0],DA[1]);a.push({t:UNIT+days+' сутках?',a:days*MUL});}}return a;}}
];

/* банк генерируется детерминированно: одинаковые задачи при каждой загрузке */
const TOPICS=THEMES.map((th,i)=>({name:th.n,tasks:th.gen(mulberry32(1000+i*77),1)}));
/* пулы уровней сложности — используются только в конструкторе */
const TOPIC_LEVEL=THEMES.map((th,i)=>[0,1,2,3].map(dl=>th.gen(mulberry32(77000+i*131+dl*977),dl)));


function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

/* ================== ВАРИАНТЫ ================== */
function variantTasks(v){
  const tasks=[];
  for(let k=0;k<11;k++){
    const t=(v*7+k*3)%20, idx=(v*5+k*2)%20;
    const src=TOPICS[t][idx];
    tasks.push({text:src.t,answer:String(src.a),isCustom:false});
  }
  const pz=PUZZLES[(v-1)%PUZZLES.length];
  tasks.push({text:pz.t,answer:String(pz.a),isCustom:false});
  return tasks;
}
function variantLabel(v){return 'Вариант '+v;}

/* ================== СВОИ ТЕСТЫ (УПАКОВКА) ================== */
function packTest(test){
  return btoa(unescape(encodeURIComponent(JSON.stringify(test)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function unpackCode(code){
  let s=code.replace(/-/g,'+').replace(/_/g,'/');
  while(s.length%4)s+='=';
  const test=JSON.parse(decodeURIComponent(escape(atob(s))));
  if(!test||!Array.isArray(test.tasks))throw new Error('bad');
  return test;
}
function resolveTask(item){
  if(item.x)return {text:item.t,answer:String(item.a),isCustom:true};
  let t,d,idx;
  if(Array.isArray(item)&&item.length>=3){t=item[0];d=item[1];idx=item[2];}
  else{t=item[0];d=1;idx=item[1];}
  const pool=(TOPIC_LEVEL[t]&&TOPIC_LEVEL[t][d])||TOPICS[t];
  const src=pool&&pool[idx];
  return src?{text:src.t,answer:String(src.a),isCustom:false}:{text:'(задача недоступна)',answer:'',isCustom:false};
}
function testTasks(test){return test.tasks.map(resolveTask);}

/* ================== НАВИГАЦИЯ ================== */
const PAGES=['main','about','manuals','teachers','parents','resources','tsos','gia','contacts','faq','exam','panel','recovery','result'];
function goPage(id){
  PAGES.forEach(p=>{const el=document.getElementById('page-'+p);if(el)el.classList.toggle('hidden',p!==id);});
  $$('.mainnav a').forEach(a=>a.classList.toggle('active',(a.dataset.goto||'main')===id));
  window.scrollTo({top:0});
}
$$('.mainnav a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goPage(a.dataset.goto);}));
$$('[data-goto]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goPage(a.dataset.goto);}));

/* ================== КОПИРОВАНИЕ ССЫЛКИ ================== */
async function copyText(text,statusEl){
  try{await navigator.clipboard.writeText(text);statusEl.textContent='Скопировано ✓';return;}
  catch(e){}
  try{
    const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);
    ta.focus();ta.select();const ok=document.execCommand('copy');ta.remove();
    if(ok){statusEl.textContent='Скопировано ✓';return;}
  }catch(e){}
  const inp=$('.copy-fallback')||(()=>{const i=document.createElement('input');i.className='copy-fallback';i.readOnly=true;i.style.cssText='width:100%;padding:8px;border:1px solid #b9c6dd;margin-top:6px';return i;})();
  document.getElementById('build-out').appendChild(inp);
  inp.value=text;inp.focus();inp.select();
  statusEl.textContent='Скопировано ✓';
}

/* ================== ВХОД ================== */
let pending={v:null,c:null};
function readParams(){
  const q=new URLSearchParams(location.search);
  const v=parseInt(q.get('v'),10);
  if(v>=1&&v<=24)pending.v=v;
  if(q.get('c'))pending.c=q.get('c');
  if(pending.v||pending.c){
    const h=$('#pending-hint');h.classList.remove('hidden');
    h.textContent=pending.c?'Открыт личный тест составителя по ссылке':'Открыт вариант '+pending.v+' по ссылке — войдите как участник';
  }
}
function setHint(msg){const h=$('#pending-hint');h.classList.remove('hidden');h.textContent=msg;}

$('#login-form').addEventListener('submit',e=>{
  e.preventDefault();
  const l=$('#login').value.trim(),p=$('#pass').value;
  if(l==='мцко'&&p==='мцко#'){afterLoginParticipant();return;}
  if(l==='мцко###'){renderRecovery();goPage('recovery');return;}
  if(l==='arthubexe'&&p==='hubexe'){goPage('panel');renderKeys();renderTests();renderResults();return;}
  $('#login-err').classList.remove('hidden');
});

function afterLoginParticipant(){
  if(pending.c){
    let test=null;
    try{test=unpackCode(pending.c);}catch(e){setHint('Ссылка повреждена или устарела — тест не распознан');return;}
    startExam('Личный тест: '+(test.n||'без названия'),testTasks(test));
    return;
  }
  if(pending.v){startExam(variantLabel(pending.v),variantTasks(pending.v));return;}
  const v=Math.floor(Math.random()*24)+1;
  startExam(variantLabel(v),variantTasks(v));
}

/* ================== ЭКЗАМЕН ================== */
let exam=null;
function startExam(title,tasks){
  exam={title: title,tasks: tasks,tEnd: Date.now()+45*60*1000,active:true};
  $('#exam-title').textContent=title;
  $('#exam-sub').textContent=tasks.length+' заданий · 45 минут · ответ вводится под каждым заданием';
  renderExam();
  goPage('exam');
  if(exam.timerId)clearInterval(exam.timerId);
  exam.timerId=setInterval(tick,1000);
  updateResumeBtn();
}
function renderExam(){
  const list=$('#task-list');list.innerHTML='';
  exam.tasks.forEach((task,i)=>{
    const div=document.createElement('div');
    div.className='task'+(task.isCustom?' own':'');
    div.innerHTML=(task.isCustom?'<span class="badge">свой пример</span><br>':'')+
      '<div class="ttext"><b>Задание '+(i+1)+'.</b> '+task.text+'</div>'+
      '<input type="text" data-i="'+i+'" autocomplete="off" placeholder="Ваш ответ">';
    list.appendChild(div);
  });
}
function tick(){
  if(!exam||!exam.active)return;
  const left=Math.max(0,Math.floor((exam.tEnd-Date.now())/1000));
  const m=Math.floor(left/60),s=left%60;
  const el=$('#timer');el.textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  el.classList.toggle('low',left<=300);
  if(left===0)finishExam(true);
}
function finishExam(auto){
  if(!exam||!exam.active)return;
  exam.active=false;clearInterval(exam.timerId);
  const inputs=$$('#task-list input');
  let score=0;const detail=[];
  inputs.forEach(inp=>{
    const i=+inp.dataset.i, task=exam.tasks[i];
    const ok=inp.value.trim()!==''&&checkAns(inp.value,task.answer);
    if(ok)score++;
    detail.push({i:i+1,ok:ok});
  });
  saveAttempt({when:new Date().toLocaleString('ru-RU'),title:exam.title,score:score,total:exam.tasks.length});
  $('#result-line').textContent=(auto?'Время вышло — работа сдана автоматически. ':'')+'Ваш результат: '+score+' из '+exam.tasks.length;
  $('#result-detail').innerHTML=detail.map(d=>'<span style="margin-right:10px">№'+d.i+': '+(d.ok?'верно':'неверно')+'</span>').join('');
  exam=null;updateResumeBtn();
  goPage('result');
}
$('#finish-btn').addEventListener('click',()=>finishExam(false));
$('#abort-btn').addEventListener('click',()=>{
  if(!exam)return;
  if(!confirm('Прервать работу? Результат не будет сохранён.'))return;
  clearInterval(exam.timerId);exam=null;updateResumeBtn();goPage('main');
});
function updateResumeBtn(){
  const btn=$('#resume-btn');
  if(exam&&exam.active){
    btn.classList.remove('hidden');
    const left=Math.max(0,Math.floor((exam.tEnd-Date.now())/1000));
    btn.textContent='Вернуться к работе («'+exam.title+'», осталось '+Math.floor(left/60)+' мин)';
    btn.onclick=()=>goPage('exam');
  }else btn.classList.add('hidden');
}

/* ================== ХРАНИЛИЩЕ ================== */
function loadArr(key){try{return JSON.parse(localStorage.getItem(key))||[];}catch(e){return [];}}
function saveArr(key,arr){localStorage.setItem(key,JSON.stringify(arr));}
function saveAttempt(a){const arr=loadArr('mcko_attempts');arr.unshift(a);saveArr('mcko_attempts',arr.slice(0,50));}

/* ================== ПАНЕЛЬ: КОНСТРУКТОР ================== */
let ownExamples=[];
(function buildTopicGrid(){
  const grid=$('#topic-grid');
  THEMES.forEach((th,i)=>{
    const cell=document.createElement('div');cell.className='topic-cell';
    const name=document.createElement('span');name.textContent=th.n;
    const ctl=document.createElement('span');ctl.className='cell-ctl';ctl.dataset.t=i;
    const cnt=document.createElement('select');cnt.className='cnt';cnt.title='Сколько задач из этой темы (от 1 до 15)';
    for(let n=0;n<=15;n++){const o=document.createElement('option');o.value=n;o.textContent=n===0?'—':n;cnt.appendChild(o);}
    const lvl=document.createElement('select');lvl.className='lvl';lvl.title='Сложность задач этой темы';
    LVLNAMES.forEach((nm,dl)=>{const o=document.createElement('option');o.value=dl;o.textContent=nm;if(dl===1)o.selected=true;lvl.appendChild(o);});
    ctl.appendChild(cnt);ctl.appendChild(lvl);
    cell.appendChild(name);cell.appendChild(ctl);
    grid.appendChild(cell);
  });
})();
$('#own-add').addEventListener('click',()=>{
  const t=$('#own-text').value.trim(),a=$('#own-ans').value.trim();
  if(!t||!a)return;
  ownExamples.push({t:t,a:a});
  $('#own-text').value='';$('#own-ans').value='';
  renderOwnList();
});
function renderOwnList(){
  const ul=$('#own-list');ul.innerHTML='';
  ownExamples.forEach((ex,i)=>{
    const li=document.createElement('li');
    li.innerHTML='<span>'+ex.t+' <b>(ответ: '+ex.a+')</b></span><button data-del="'+i+'">✕</button>';
    ul.appendChild(li);
  });
  $$('#own-list button').forEach(b=>b.addEventListener('click',()=>{
    ownExamples.splice(+b.dataset.del,1);renderOwnList();
  }));
}
$('#build-btn').addEventListener('click',()=>{
  const tasks=[];
  $$('#topic-grid .cell-ctl').forEach(ctl=>{
    const n=+ctl.querySelector('select.cnt').value;
    const d=+ctl.querySelector('select.lvl').value;
    const t=+ctl.dataset.t;
    for(let k=0;k<n;k++){const idx=(k*7+d*9+t*13+3)%20;tasks.push([t,d,idx]);}
  });
  const total=tasks.length+ownExamples.length;
  if(total<1){$('#build-err').classList.remove('hidden');return;}
  $('#build-err').classList.add('hidden');
  ownExamples.forEach(ex=>tasks.push({x:1,t:ex.t,a:ex.a}));
  const name=$('#test-name').value.trim()||'Личный тест';
  const code=packTest({n:name,tasks:tasks});
  const link=location.origin+location.pathname+'?c='+code;
  $('#link-out').value=link;
  $('#copy-status').textContent='';
  $('#build-out').classList.remove('hidden');
  const view=testTasks({n:name,tasks:tasks});
  const keyParts=view.map(t=>t.isCustom?('своя (ответ: '+t.answer+')'):t.answer);
  $('#key-out').textContent=name+' — '+keyParts.join(', ');
  $('#preview-name').textContent='«'+name+'» — '+view.length+' заданий';
  $('#preview-list').innerHTML=view.map((t,i)=>'<li><b>'+(i+1)+'.</b> '+esc(t.text)+' <span class="prev-ans">Ответ: '+esc(t.answer)+'</span>'+(t.isCustom?' <span class="tag">свой пример</span>':'')+'</li>').join('');
  $('#preview-block').classList.remove('hidden');
  const arr=loadArr('mcko_tests');arr.unshift({n:name,code:code,key:keyParts.join(', '),when:new Date().toLocaleString('ru-RU')});
  saveArr('mcko_tests',arr.slice(0,30));
  renderTests();
});
$('#copy-btn').addEventListener('click',()=>copyText($('#link-out').value,$('#copy-status')));

/* ================== ПАНЕЛЬ: КЛЮЧИ ================== */
function renderKeys(){
  const sel=$('#keys-select');
  if(sel.options.length)return;
  for(let v=1;v<=24;v++)sel.add(new Option(variantLabel(v),v));
  sel.value='1';showKeys(1);
  sel.addEventListener('change',()=>showKeys(+sel.value));
}
function showKeys(v){
  const tasks=variantTasks(v);
  $('#keys-list').innerHTML=tasks.map((t,i)=>'<li><b>'+(i+1)+'.</b> '+t.text+' <b>— '+t.answer+'</b></li>').join('');
}

/* ================== ПАНЕЛЬ: МОИ ТЕСТЫ ================== */
function renderTests(){
  const arr=loadArr('mcko_tests'),ul=$('#tests-list');
  $('#tests-empty').classList.toggle('hidden',arr.length>0);
  ul.innerHTML='';
  arr.forEach((t,i)=>{
    const link=location.origin+location.pathname+'?c='+t.code;
    const li=document.createElement('li');
    li.innerHTML='<span><b>'+t.n+'</b> ('+t.when+') · ключ: '+t.key+'</span>'+
      '<span><a href="'+link+'">открыть</a> · <button class="mini" data-c="'+i+'">копировать</button> · <button class="mini" data-v="'+i+'">задания и ответы</button> · <button class="mini" data-d="'+i+'">удалить</button></span>';
    ul.appendChild(li);
    const view=document.createElement('div');
    view.className='test-view hidden';view.id='testview-'+i;
    ul.appendChild(view);
  });
  $$('#tests-list button[data-c]').forEach(b=>b.addEventListener('click',()=>{
    copyText(location.origin+location.pathname+'?c='+loadArr('mcko_tests')[+b.dataset.c].code,b);
  }));
  $$('#tests-list button[data-d]').forEach(b=>b.addEventListener('click',()=>{
    const arr2=loadArr('mcko_tests');arr2.splice(+b.dataset.d,1);saveArr('mcko_tests',arr2);renderTests();
  }));
  $$('#tests-list button[data-v]').forEach(b=>b.addEventListener('click',()=>{
    const t=loadArr('mcko_tests')[+b.dataset.v],holder=$('#testview-'+b.dataset.v);
    if(!t||!holder)return;
    $$('#tests-list .test-view').forEach(el=>{if(el!==holder)el.classList.add('hidden');});
    let list=null;
    try{list=testTasks(unpackCode(t.code));}catch(e){}
    if(!list){holder.innerHTML='<p class="err">Не удалось прочитать тест.</p>';holder.classList.remove('hidden');return;}
    holder.innerHTML='<div class="prev-title">«'+esc(t.n)+'» — '+list.length+' заданий</div><ol class="preview-list">'+
      list.map((tt,j)=>'<li><b>'+(j+1)+'.</b> '+esc(tt.text)+' <span class="prev-ans">Ответ: '+esc(tt.answer)+'</span>'+(tt.isCustom?' <span class="tag">свой пример</span>':'')+'</li>').join('')+'</ol>';
    holder.classList.remove('hidden');
  }));
}

/* ================== ПАНЕЛЬ: РЕЗУЛЬТАТЫ ================== */
function renderResults(){
  const arr=loadArr('mcko_attempts'),tb=$('#results-table tbody');
  $('#results-empty').classList.toggle('hidden',arr.length>0);
  tb.innerHTML=arr.map(a=>'<tr><td>'+a.when+'</td><td>'+a.title+'</td><td>'+a.score+' / '+a.total+'</td></tr>').join('');
}

/* ================== ВКЛАДКИ ПАНЕЛИ ================== */
$$('.ptab').forEach(btn=>btn.addEventListener('click',()=>{
  $$('.ptab').forEach(b=>b.classList.toggle('active',b===btn));
  $$('.ptab-page').forEach(p=>p.classList.add('hidden'));
  document.getElementById('tab-'+btn.dataset.tab).classList.remove('hidden');
  if(btn.dataset.tab==='results')renderResults();
  if(btn.dataset.tab==='tests')renderTests();
}));
$('#logout-btn').addEventListener('click',()=>goPage('main'));

/* ================== ВОССТАНОВЛЕНИЕ ================== */
function renderRecovery(){
  const arr=loadArr('mcko_attempts'),ul=$('#recovery-list');
  ul.innerHTML=arr.length?arr.slice(0,10).map(a=>'<li><span>'+a.when+' · <b>'+a.title+'</b> — '+a.score+' из '+a.total+'</span></li>').join('')
    :'<li><span>Сохранённых работ пока нет.</span></li>';
}

/* ================== СТАРТ ================== */
readParams();
updateResumeBtn();
