/*! © 2026 عمار العيد — جميع الحقوق محفوظة. مُثبِّت القرآن. انظر ملف LICENSE */
/* ===== إعدادات Firebase: الصق هنا بيانات مشروعك ===== */
const FB={apiKey:"AIzaSyDU-xm0U4NFXFa57Auv10967REt8n5PB3Y",authDomain:"quran-app-a042f.firebaseapp.com",projectId:"quran-app-a042f",storageBucket:"quran-app-a042f.firebasestorage.app",messagingSenderId:"353485701859",appId:"1:353485701859:web:f5096b38b998de6adefbd6"};
/* App Check (حماية من الطلبات الدخيلة): يعمل فقط عند وضع مفتاح reCAPTCHA v3 في RC_KEY؛ فارغ = معطّل */
const RC_KEY='';
function fbAC(ap){try{if(RC_KEY&&ap&&firebase.appCheck)firebase.appCheck(ap).activate(RC_KEY,true)}catch(e){try{dbg(e)}catch(_){}}return ap}
const L=[1,3,7,30],D=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const SUR='الفاتحة البقرة آل_عمران النساء المائدة الأنعام الأعراف الأنفال التوبة يونس هود يوسف الرعد إبراهيم الحجر النحل الإسراء الكهف مريم طه الأنبياء الحج المؤمنون النور الفرقان الشعراء النمل القصص العنكبوت الروم لقمان السجدة الأحزاب سبأ فاطر يس الصافات ص الزمر غافر فصلت الشورى الزخرف الدخان الجاثية الأحقاف محمد الفتح الحجرات ق الذاريات الطور النجم القمر الرحمن الواقعة الحديد المجادلة الحشر الممتحنة الصف الجمعة المنافقون التغابن الطلاق التحريم الملك القلم الحاقة المعارج نوح الجن المزمل المدثر القيامة الإنسان المرسلات النبأ النازعات عبس التكوير الانفطار المطففين الانشقاق البروج الطارق الأعلى الغاشية الفجر البلد الشمس الليل الضحى الشرح التين العلق القدر البينة الزلزلة العاديات القارعة التكاثر العصر الهمزة الفيل قريش الماعون الكوثر الكافرون النصر المسد الإخلاص الفلق الناس'.split(' ').map(x=>x.replace('_',' '));
const MSG=['حبيب القرآن، موعدك الآن مع وردك 🌿','خيركم من تعلّم القرآن وعلّمه 📖','دقائق قليلة تثبّت حفظك لأيام طويلة ✨','ورتّل القرآن ترتيلاً.. جلستك بانتظارك'];
let S={tasks:[],logs:[],alarms:[],mist:[],id:1};
try{Object.assign(S,JSON.parse(localStorage.getItem('qmrm')||'{}'))}catch(e){dbg(e)}
try{const _l=localStorage.getItem('qmrm_lang');if(_l)S.lang=_l}catch(e){dbg(e)}
const BOOT_LANG=S.lang=='en'?'en':'ar';S.lang=BOOT_LANG;
/* نسخة ثانية في IndexedDB: مساحتها كبيرة ولا تمتلئ مثل localStorage (حدّه ~5MB) فلا تضيع الدفاتر ذات الصور */
const idb=(()=>{let p=null;const open=()=>p||(p=new Promise((ok,no)=>{try{const r=indexedDB.open('qmrm_db',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}));
 const tx=async(m,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction('k',m),q=f(t.objectStore('k'));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})};
 return{get:k=>tx('readonly',s=>s.get(k)),set:(k,v)=>tx('readwrite',s=>s.put(v,k)),del:k=>tx('readwrite',s=>s.delete(k))}})();
let idbT=null,lsFail=0,lastSz=0;
const save=()=>{S._u=Date.now();lsFail=0;const sj=JSON.stringify(S);lastSz=sj.length;try{localStorage.setItem('qmrm',sj)}catch(e){lsFail=1}
 clearTimeout(idbT);idbT=setTimeout(()=>{idb.set('S',sj).catch(()=>{if(lsFail)try{synBar('تعذّر الحفظ على هذا الجهاز (المساحة ممتلئة). قلّل عدد الصور أو تأكد أن المزامنة السحابية تعمل.',1)}catch(x){dbg(x)}})},400);
 push();try{natQ()}catch(e){}};
const $=s=>document.querySelector(s),ymd=d=>d.toLocaleDateString('en-CA'),hm=d=>d.toTimeString().slice(0,5);
const hij=d=>d.toLocaleDateString(S.lang=='en'?'en-u-ca-islamic-umalqura':'ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'});
const esc=s=>String(s).replace(/[&<>"'`]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'}[c]));
let tab='home',qz=null,rev=false,qn=0,qok=0,addDays=[0,1,2,3,4,6];
const tabs=(I=>[['home',I('<path d="M12 6.5C10.3 5.2 7.8 4.6 4 4.8v13c3.8-.2 6.3.4 8 1.7 1.7-1.3 4.2-1.9 8-1.7v-13c-3.8-.2-6.3.4-8 1.7zM12 6.5v13"/>'),'اليوم'],['pr',I('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),'الصلاة'],['td',I('<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12.3 2.5 2.5 4.5-5"/>'),'المهمات'],['hq',I('<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19c.4-3.2 2.7-5 5.5-5s5.1 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.5 14.2c2.4-.2 4 1.3 4.3 3.8"/>'),'متابعة الطلاب'],['lb',I('<rect x="3" y="4.5" width="4" height="15" rx="1"/><rect x="9" y="4.5" width="4" height="15" rx="1"/><path d="m15.3 6.4 3.6-.9 2.8 12.9-3.6.9z"/>'),'المكتبة'],['ar',I('<rect x="3.5" y="4.5" width="17" height="4.5" rx="1.5"/><path d="M5 9v9a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18V9M10 13h4"/>'),'الأرشيف']])(p=>'<span class="ic"><svg viewBox="0 0 24 24">'+p+'</svg></span>');
function go(t){if(t!='lb'&&typeof libQv!='undefined')libQv=0;if(t!='home')remOpen=0;if(remPopO)remPopClose();if(t!='tc'&&typeof tcChClose=='function')tcChClose();if(typeof exStop=='function'&&t!='ex')exStop();if(t=='se'&&fbOK&&!fu){tab='home';draw();awMode='in';awShow();return}if(tab=='pv'&&t!='pv')pvOk=false;if(tab=='ar'&&t!='ar'){pvOk=false;arPvOpen=false}if(t=='gl'&&tab!='gl'){glOpen=0;glDr=null;glOrd=false}tab=t;draw()}
let drawnTab=null;
function draw(){
 if(tab!='nb')document.body.classList.remove('nbfs');
 if(tab!='lb'&&typeof libThFree=='function')libThFree();
 if(tab!='lb')libSel=null;
 $('#nav').innerHTML=tabs.map(([k,i,n])=>`<button type="button" class="${k==tab||(k=='td'&&tab=='gl')?'on':''}" onclick="go('${k}')">${i}<br>${k=='hq'&&S.lang=='en'?'Students':n}</button>`).join('');
 const vm=$('#v'),chg=tab!==drawnTab,y0=window.scrollY;drawnTab=tab;try{sessionStorage.setItem('qmTab',tab)}catch(e){}vm.classList.toggle('na',!chg);
 vm.innerHTML={home:home,jz:jz,al:alarms,st:stats,ar:archive,nb:notebook,se:settings,ap:appearance,re:reminders,ct:conts,bk:backup,pr:prayer,td:todos,pv:privPage,gl:goalsPage,ex:examPage,rv:revPage,wr:wrdPage,jm:jmPage,hp:hpPage,kh:khPage,tc:tcPage,lb:libPage,hq:hqPage}[tab]();
 remBellUi();
 if(!chg&&Math.abs(window.scrollY-y0)>1){try{window.scrollTo({top:y0,behavior:'instant'})}catch(e){window.scrollTo(0,y0)}}
}
/* ---------- المهام ---------- */
function due(){const e=new Date();e.setHours(23,59,59);return S.tasks.filter(t=>!t.arch&&new Date(t.next)<=e)}
let qAdd=false,qTim=false;
const qIC={notebook:'<path d="M4 4a2 2 0 0 1 2-2h12v20H6a2 2 0 0 1-2-2z"/><path d="M8 2v20M12 7h4M12 11h4"/>',timer:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.3 1.6M9.5 3h5"/>',play:'<path d="M8 5.5v13l10.5-6.5z"/>',undo:'<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',box:'<rect x="3.5" y="4.5" width="17" height="4.5" rx="1.5"/><path d="M5 9v9.2c0 .7.6 1.3 1.3 1.3h11.4c.7 0 1.3-.6 1.3-1.3V9M10 13h4"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.2c0 .7.6 1.3 1.3 1.3h6.8c.7 0 1.3-.6 1.3-1.3L17.5 7M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',cal:'<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',pen:'<path d="M4 20l1-4.2L16.3 4.5a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19z"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',flame:'<path d="M12 3c1 3.2 4.5 5.2 4.5 9.5A4.5 4.5 0 0 1 12 17a4.5 4.5 0 0 1-4.5-4.5c0-2 1-3.2 2-4.2.2 1.2.8 2 1.6 2.4C11 8.5 11.3 5.5 12 3zM9.5 20.5h5"/>',doc:'<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5A.5.5 0 0 1 6.5 20V4a.5.5 0 0 1 .5-.5zM14 3.5v4h4M9 13h6M9 16.5h6"/>'};
const qic=n=>`<span class="ic"><svg viewBox="0 0 24 24">${qIC[n]}</svg></span>`;
function homeHero(){const n=new Date(),d=due(),td=S.logs.filter(l=>l.date==ymd(n)).length,tot=td+d.length,pct=tot?Math.round(td/tot*100):0,st=streak(),h=n.getHours(),
 gr=h<5?'ليلة مباركة':h<12?'صباح الخير':h<17?'نهارك سعيد':h<20?'مساء الخير':'مساء النور',nm=((prof().name||'').trim().split(' ')[0])||'';
 const dk=ymd(n)+S.lang;if(!homeHero.c||homeHero.c.k!=dk){let hj='',gd='';try{const en=S.lang=='en';hj=n.toLocaleDateString(en?'en-u-ca-islamic-umalqura-nu-latn':'ar-SA-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'});gd=n.toLocaleDateString(en?'en-US':'ar-SY-u-nu-latn',{weekday:'long',day:'numeric',month:'long'})}catch(e){}homeHero.c={k:dk,hj,gd}}const{hj,gd}=homeHero.c;
 return `<section class="bento"><div class="bt hi"><div class="hr-g">${gr}${nm?'، '+esc(nm):''}</div><div class="hr-d">${hj}</div><div class="hr-m">${gd}</div></div><div class="bt rg"><div class="ring"><svg viewBox="0 0 80 80"><circle class="rb" cx="40" cy="40" r="34"/><circle class="rf" cx="40" cy="40" r="34" stroke-dasharray="${(213.6*pct/100).toFixed(1)} 213.6"/></svg><b>${pct}%</b></div><span>إنجاز اليوم</span></div><div class="bt s1"><b>${d.length}</b><span>مهام متبقية</span></div><div class="bt s2"><b>${st}</b><span>يوم متواصل</span></div></section>`}
/* «تابع القراءة» على الشاشة الرئيسية: من مؤشر qmLast (يُكتب في libPut). نفس تصميم بطاقة المكتبة. */
function homeResume(){try{const c=JSON.parse(localStorage.getItem('qmLast')||'null');if(!c||!c.id||!(c.lp>1)||!c.np||c.lp>=c.np)return '';
 if(typeof libLoaded!='undefined'&&libLoaded&&!libM.some(x=>x.id==c.id&&!x.trashAt))return '';
 const doc=c.np==101,pc=Math.max(1,Math.min(99,Math.round(doc?c.lp-1:c.lp/c.np*100)));
 return `<div class="lbR hRs" role="button" tabindex="0" onclick="homeResumeGo('${esc(c.id)}')"><div class="hRi">${qic('notebook')}</div><div class="lbRi"><span class="lbRk">تابع القراءة</span><b>${esc(String(c.n||'').replace(/\.[^.]{1,5}$/,''))}</b><span class="m">${doc?'وثيقة Word':'صفحة '+c.lp+' من '+c.np}</span><div class="lbRp"><i class="lbRb"><b style="width:${pc}%"></b></i><em>${pc}%</em></div></div><span class="hRg" aria-hidden="true">${svg('lbL')}</span></div>`}catch(e){return ''}}
async function homeResumeGo(id){try{if(!libLoaded)await libLoad();const m=libM_(id);if(!m||m.trashAt){try{localStorage.removeItem('qmLast')}catch(e){}toast('الملف غير موجود في مكتبتك');draw();return}await libOpen(id)}catch(e){dbg(e)}}
/* هيكل تحميل ثابت (بلا حركة) بنفس أبعاد البطاقات */
function skelCards(n){return `<div class="skl" aria-hidden="true"><i class="skb sk1"></i><i class="skb sk2"></i><div class="sklg">${'<div class="skc"><i class="skb"></i><i class="skb s"></i><i class="skb s2"></i></div>'.repeat(n)}</div></div>`}
function homeQA(){const A=[['qAdd=!qAdd;draw()','plus','مهمة جديدة',qAdd],["go('rv')",'cal','المراجعة'],["go('ex')",'pen','اختبار'],["go('jm')",'grid','الأجزاء'],['qTim=!qTim;draw()','timer','المؤقت',qTim],["nbCur=0;go('nb')",'notebook','الدفتر']];
 return `<div class="qa">${A.map(a=>`<button type="button" class="${a[3]?'on':''}" onclick="${a[0]}">${qic(a[1])}<span>${a[2]}</span></button>`).join('')}</div>`}
function home(){
 const d=due();
 return `${remBox()}${homeHero()}${homeQA()}<div class="c${qTim?'':' hid'}" id="tbox">${tbox()}</div>
 ${qAdd?`<div class="c frm"><b>مهمة جديدة</b>
 <div class="row" style="flex-wrap:nowrap;gap:6px"><input id="ts" value="${esc(pkTgt?'':pkSum())}" placeholder="اكتب المهمة أو اختر: سور / أجزاء / صفحات" autocomplete="off" oninput="selClear()" style="flex:1;margin:0;min-width:0"><button type="button" onclick="pkOpen()" style="padding:10px 14px">${svg('plus')} اختيار</button></div><input id="tn" placeholder="اسم المهمة (اختياري)" autocomplete="off">
 <div class="row"><input id="ta" type="number" placeholder="من آية" style="flex:1"><input id="tb" type="number" placeholder="إلى آية" style="flex:1"></div>
 <select id="tt"><option>حفظ</option><option>مراجعة</option></select>
 <input id="tc" type="text" autocomplete="off" placeholder="مدة التايمر (اكتبها أنت، مثال 25 أو 1:30)">
 
 <button type="button" onclick="addTask()">إضافة</button>
 </div>`:''}
 <div class="sec">مهام اليوم<span class="tkc">${d.length}</span></div>`+
 (d.map(t=>{const sub=jl(t),g=isG(t),op=tkOpen[t.id],m=t.tm;return `<div class="c tkcard"><div class="row" style="flex-wrap:nowrap;gap:10px;align-items:flex-start"><div style="flex:1;min-width:0"><b style="${t.mk==1?'text-decoration:line-through;color:var(--mut)':t.mk==2?'color:var(--bad)':''}">${g?esc(t.s):'سورة '+esc(t.s)}</b><div class="m">${t.type}${g?(sub&&sub!==t.s?' • '+esc(sub):''):' • '+t.a+'–'+t.b}</div></div><button type="button" class="g" style="padding:4px 10px" aria-label="تعديل" onclick="tkEdit(${t.id})">${svg('edit')}</button><button type="button" class="g" style="padding:4px 10px" onclick="tkUnits(${t.id})">تعديل الأجزاء</button></div>
  ${m?tmHtml(t):''}
  <div class="row" style="margin-top:8px">${m?'':`<button type="button" class="g" onclick="tmNew(${t.id})">${qic('timer')} تايمر</button>`}<button type="button" class="g" onclick="startT(${t.id})">${t.st?qic('timer')+' بدأت '+hm(new Date(t.st)):qic('play')+' ابدأ'}</button>${t.st?`<button type="button" class="g" onclick="ask('هل تريد إعادة البداية؟',()=>tkRs(${t.id}),'نعم، أعد','إلغاء')">${qic('undo')} البداية</button>`:''}<button type="button" onclick="rate(${t.id})">${qic('check')} تم</button><button type="button" class="g" onclick="ask('هل تريد أرشفة المهمة؟',()=>archT(${t.id},true),'نعم، أرشف','إلغاء')">${qic('box')}</button><button type="button" class="g" onclick="ask('هل تريد حذف المهمة؟',()=>delT(${t.id}),'نعم، احذف')">${qic('trash')}</button></div>
  <div class="m" style="margin-top:8px;cursor:pointer" onclick="tkOpen[${t.id}]=!tkOpen[${t.id}];draw()">${op?'▴':'▾'} تفاصيل المهمة</div>${op?`<div class="m" style="line-height:1.9">بدأت: ${t.st?dt(t.st):'لم تبدأ بعد'}<br>انتهت: لم تنتهِ بعد${m?`<br>الوقت الأصلي: ${hms(mOrig(m))} • المستغرق: ${hms(mUsed(m))}${mOver(m)?' • الزائد: '+hms(mOver(m)):''}`:''}</div>`:''}</div>`}).join('')||'<div class="c m">لا مهام اليوم، بارك الله فيك 🌿</div>');
}


/* ---------- ختمات: نظام خطة ختم ذكي ----------
   الختمة K = {id,name,start,days,k,chk:{يوم:true}, a,b,t,x,y,step,rest,pre,mode,end,log}
   • a..b : نطاق الهدف للمرة الواحدة (الافتراضي 1..604 = القرآن كاملاً)، k : عدد المرات (ختمات)
   • t/x/y: وصف الهدف للتعديل (all | j أجزاء x..y | s سور x..y (فهرس 0..113) | p صفحات x..y)
   • days : عدد أيام القراءة في الجزء الحالي من الخطة، start : تاريخ أول يوم، rest : أيام راحة (0=الأحد…6=السبت)
   • step : صفحات يومياً إن خُطّطت بالورد (وإلا المجموع ÷ الأيام)، mode : d أيام | p ورد | e تاريخ انتهاء
   • pre  : صفحات أُنجزت قبل «إعادة التوزيع» (الجزء الحالي يغطي المتبقي فقط)، log : سجلّ إعادة التوزيع
   الختمات القديمة (days,k,start,chk فقط) تعمل كما هي: a=1،b=604،pre=0، بلا أيام راحة. */
const KH_P=604,KH_MAXD=3650,KH_MAXK=20;
const khA=K=>K.a||1,khBP=K=>K.b||KH_P,khR=K=>khBP(K)-khA(K)+1,khT=K=>khR(K)*(K.k||1),khPre=K=>K.pre||0,khTS=K=>Math.max(0,khT(K)-khPre(K)),khRest=K=>Array.isArray(K.rest)?K.rest:[];
function khL(){if(S.kh&&S.kh.start){(S.khs=S.khs||[]).push(Object.assign({id:S.id++,name:'ختمة رمضان'},S.kh));S.kh=null}return S.khs=S.khs||[]}
const khG=id=>khL().find(k=>k.id==id)||null;let khEdit=0,khSel=null,khF=null,khF0='',khAll=0;
const khWn=d=>remL(D[d],['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d]);
const khDm=s=>{const w=khWn(wrdDate(s).getDay()),y=s.slice(0,4);return w+' '+s.slice(8)+'/'+s.slice(5,7)+(+y!=new Date().getFullYear()?'/'+y:'')};
const khRd=K=>(khA(K)==1&&khBP(K)==KH_P)?remL('ختمة','Khatma'):remL('مرة','Round');
/* ---------- التواريخ: أيام القراءة تتخطى أيام الراحة ---------- */
function khDatesOf(st,n,rest){const o=[],rs=new Set(rest||[]);if(!st||rs.size>=7)return o;const d=wrdDate(st);let g=0;while(o.length<n&&g<40000){if(!rs.has(d.getDay()))o.push(ymd(d));d.setDate(d.getDate()+1);g++}return o}
function khCountDays(st,en,rest){const rs=new Set(rest||[]);if(!st||!en||en<st||rs.size>=7)return 0;const d=wrdDate(st),e=wrdDate(en);let n=0,g=0;while(d<=e&&g<40000){if(!rs.has(d.getDay()))n++;d.setDate(d.getDate()+1);g++}return n}
const khDates=K=>khDatesOf(K.start,K.days,khRest(K));
/* ---------- تقسيم الصفحات على الأيام ---------- */
const khBd=(K,i)=>{const TS=khTS(K);if(i<=0)return 0;if(i>=K.days)return TS;return Math.min(TS,Math.round(i*(K.step>0?K.step:TS/K.days)))};
const khPg=(K,i)=>khBd(K,i)-khBd(K,i-1);
function khSeg(K,i){const a=khBd(K,i-1)+1+khPre(K),b=Math.max(a,khBd(K,i)+khPre(K)),R=khR(K),A=khA(K),seg=[];let p=a;
 while(p<=b){const c=Math.floor((p-1)/R),e=Math.min(b,(c+1)*R);seg.push([A+(p-1)-c*R,A+(e-1)-c*R,c+1]);p=e+1}return seg}
const khTxt=(K,seg)=>seg.map(([x,y,c])=>(x==y?remL('صفحة ','Page ')+x:remL('صفحات ','Pages ')+x+' - '+y)+(K.k>1?' ('+khRd(K)+' '+c+')':'')).join(remL(' ثم ',' then '));
/* ---------- الحالة الذكية: ما أُنجز، التأخر، اليوم، المتبقي ---------- */
function khInfo(K,td){td=td||ymd(new Date());const n=K.days,chk=K.chk||{},dates=khDates(K);let done=0,pagesDone=0,late=0,latePages=0,today=0,passed=0,ahead=0,next=0;
 for(let i=1;i<=n;i++){const d=dates[i-1],c=!!chk[i];if(c){done++;pagesDone+=khPg(K,i)}
  if(d<td){passed++;if(!c){late++;latePages+=khPg(K,i)}}else if(d==td)today=i;else{if(c)ahead++;if(!next)next=i}}
 const fin=n>0&&done>=n,before=!!dates.length&&td<dates[0],after=!!dates.length&&td>dates[n-1],TS=khTS(K);
 let j=dates.filter(d=>d<=td).length,sk=0;if(j&&dates[j-1]==td&&!chk[j])j--;while(j>=1&&chk[j]){sk++;j--}
 const tot=khT(K),pct=fin?100:Math.min(100,Math.round((khPre(K)+pagesDone)/tot*100));
 return{td,dates,n,done,pagesDone,late,latePages,today,passed,ahead,next,fin,before,after,streak:sk,remPages:Math.max(0,TS-pagesDone),remDays:n-passed,pct,rest:!fin&&!before&&!after&&!today,end:dates[n-1]||'',begin:dates[0]||''}}
function khIdxAt(K,off){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+(off||0));return khDates(K).indexOf(ymd(d))+1}
const khIdx=K=>khIdxAt(K,0);
const khDone=K=>{const c=K.chk||{};let n=0;for(let i=1;i<=K.days;i++)if(c[i])n++;return n};
const khTk=(K,i)=>(S.tasks||[]).find(t=>t.kh==K.id&&t.khd==i);
function khOnDone(t){const K=khG(t.kh);if(K){K.chk=K.chk||{};K.chk[t.khd]=true}}
/* تعبير مختصر عن الورد اليومي بوحدات المصحف (الجزء = 20 صفحة، الحزب = 10 صفحات) */
function khQty(x,u){const N=u=='j'?['جزء','جزءان','أجزاء','juz']:['حزب','حزبان','أحزاب','hizb'],h=Math.round(x*2)/2,n=Math.abs(x-h)<.08?h:Math.round(x*10)/10;
 if(S.lang=='en')return n==.5?'half a '+N[3]:n+' '+N[3];
 if(n==.5)return 'نصف '+N[0];const w=Math.floor(n),hf=n-w==.5,nm=q=>q==1?N[0]:q==2?N[1]:q+' '+(q<=10?N[2]:N[0]+'اً');
 if(n%1==0)return n==1?N[0]+' واحد':nm(n);if(hf)return nm(w)+' ونصف';return n+' '+N[0]}
function khUnit(p){if(p>=20)return '≈ '+khQty(p/20,'j');if(p>=5)return '≈ '+khQty(p/10,'h');return ''}
const khPp=p=>{const r=Math.round(p*10)/10;return r%1==0?String(r):r.toFixed(1)};
const khDN=n=>S.lang=='en'?n+(n==1?' day':' days'):n==1?'يوم واحد':n==2?'يومان':n<=10?n+' أيام':n+' يوماً';
const khDW=n=>S.lang=='en'?(n==1?'day':'days'):n==1?'يوم':n<=10?'أيام':'يوماً';
const khPN=x=>{const r=Math.round(x*10)/10;if(S.lang=='en')return khPp(r)+(r==1?' page':' pages');if(r%1)return r.toFixed(1)+' صفحة';return r==1?'صفحة واحدة':r==2?'صفحتان':r<=10?r+' صفحات':r+' صفحة'};
const khPrL=ppd=>{const l=Math.max(1,Math.round(ppd*WRL/5));let t;if(S.lang=='en'){const p=Math.floor(l/WRL),r=l%WRL;t=[p?p+(p==1?' page':' pages'):'',r?r+(r==1?' line':' lines'):''].filter(Boolean).join(' and ')}else t=wrdTxt(l);return remL('بعد كل صلاة من الصلوات الخمس: ','After each of the five prayers: ')+t};
/* ---------- الهدف ونطاق الصفحات ---------- */
function khRange(F){const tg=F.tg;
 if(tg=='j'){const x=Math.max(1,Math.min(30,+F.j1||1)),y=Math.max(1,Math.min(30,+F.j2||30)),u=Math.min(x,y),v=Math.max(x,y);
  return{a:EXJ[u-1],b:(EXJ[v]||KH_P+1)-1,t:'j',x:u,y:v,lbl:u==v?remL('الجزء '+u,'Juz '+u):remL('الجزء '+u+' إلى '+v,'Juz '+u+' to '+v)}}
 if(tg=='s'){const x=Math.max(0,Math.min(113,+F.s1||0)),y=Math.max(0,Math.min(113,+F.s2||0)),u=Math.min(x,y),v=Math.max(x,y);
  return{a:EXS[u],b:Math.max(EXS[v],v>=113?KH_P:EXS[v+1]),t:'s',x:u,y:v,lbl:u==v?remL('سورة '+SUR[u],'Surah '+SUR[u]):remL('من سورة '+SUR[u]+' إلى '+SUR[v],'Surah '+SUR[u]+' to '+SUR[v])}}
 if(tg=='p'){const x=Math.max(1,Math.min(KH_P,Math.floor(+F.p1)||1)),y=Math.max(1,Math.min(KH_P,Math.floor(+F.p2)||KH_P)),u=Math.min(x,y),v=Math.max(x,y);
  return{a:u,b:v,t:'p',x:u,y:v,lbl:remL('الصفحات '+u+' - '+v,'Pages '+u+' - '+v)}}
 return{a:1,b:KH_P,t:'all',x:0,y:0,lbl:remL('القرآن كاملاً','The whole Quran')}}
/* ---------- الحساب الصافي للنموذج (دالة نقية قابلة للاختبار) ---------- */
function khCalc(F){const r=khRange(F),k=Math.max(1,Math.min(KH_MAXK,Math.floor(+F.k)||1)),R=r.b-r.a+1,T=R*k,rest=(F.rest||[]).filter(x=>x>=0&&x<=6),o={ok:false,err:'',a:r.a,b:r.b,t:r.t,x:r.x,y:r.y,lbl:r.lbl,R,k,T,rest,days:0,step:0,ppd:0,dates:[],end:'',lastPg:0};
 if(!F.start){o.err=remL('اختر تاريخ البدء','Pick a start date');return o}
 if(rest.length>=7){o.err=remL('لا يمكن أن تكون كل الأيام راحة','Not every day can be a rest day');return o}
 let days=0,step=0;
 if(F.mode=='p'){const s=+F.ppd;if(!(s>=1)){o.err=remL('الورد اليومي لا يقل عن صفحة واحدة','Daily amount must be at least 1 page');return o}step=s;days=Math.ceil(T/s-1e-9)}
 else if(F.mode=='e'){if(!F.end){o.err=remL('اختر تاريخ الانتهاء','Pick an end date');return o}if(F.end<F.start){o.err=remL('تاريخ الانتهاء قبل تاريخ البدء','The end date is before the start date');return o}
  days=khCountDays(F.start,F.end,rest);if(days<1){o.err=remL('لا يوجد يوم قراءة ضمن هذه الفترة','There is no reading day in this period');return o}}
 else{days=Math.floor(+F.days)||0;if(days<1){o.err=remL('اكتب عدد الأيام (1 أو أكثر)','Enter the number of days (1 or more)');return o}}
 if(days>T){o.err=remL('عدد الأيام لا يمكن أن يزيد على عدد الصفحات ('+T+') لأن أقل ورد صفحة يومياً','Days cannot exceed the number of pages ('+T+') because the minimum is one page a day');return o}
 if(days>KH_MAXD){o.err=remL('الحد الأقصى '+KH_MAXD+' يوماً','Maximum is '+KH_MAXD+' days');return o}
 const dates=khDatesOf(F.start,days,rest);o.ok=true;o.days=days;o.step=step;o.ppd=step||T/days;o.dates=dates;o.end=dates[days-1]||'';
 const K={days,step,k,a:r.a,b:r.b,pre:0};o.lastPg=khPg(K,days);o.firstPg=khPg(K,1);return o}
/* ---------- إنشاء/تعديل الختمة من النموذج ---------- */
function khFNew(){return{tg:'all',j1:1,j2:30,s1:0,s2:113,p1:1,p2:KH_P,k:1,mode:'d',days:30,ppd:20,end:'',start:ymd(new Date()),rest:[],name:''}}
function khFOf(K){const F=khFNew();F.name=K.name||'';F.k=K.k||1;F.start=K.start;F.rest=khRest(K).slice();F.tg=K.t||'all';
 if(F.tg=='j'){F.j1=K.x;F.j2=K.y}else if(F.tg=='s'){F.s1=K.x;F.s2=K.y}else if(F.tg=='p'){F.p1=K.x;F.p2=K.y}
 F.mode=K.mode||'d';F.days=K.days;F.ppd=K.step>0?K.step:Math.round(khTS(K)/K.days*10)/10;const ds=khDates(K);F.end=K.end||ds[ds.length-1]||'';return F}
function khNew(){khF=khFNew();khEdit='n';draw()}
function khEditOpen(id){const K=khG(id);if(!K)return;khF=khFOf(K);khF0=JSON.stringify(Object.assign({},khF,{name:''}));khEdit=id;draw()}
function khFClose(){khEdit=0;khF=null;khF0='';draw()}
function khSave(){const F=khF;if(!F)return;const nm=(F.name||'').trim().slice(0,40)||remL('ختمة','Khatma'),c=khCalc(F);if(!c.ok){toast(c.err);return}
 const o=khEdit&&khEdit!='n'?khG(khEdit):null,P={start:F.start,days:c.days,k:c.k,a:c.a,b:c.b,t:c.t,x:c.x,y:c.y,step:F.mode=='p'?c.step:0,rest:c.rest.slice().sort(),mode:F.mode,end:F.mode=='e'?F.end:''};
 if(o){const same=JSON.stringify(Object.assign({},F,{name:''}))===khF0;
  if(same)o.name=nm;else{Object.assign(o,P,{name:nm,chk:{},pre:0,log:[]});S.tasks=(S.tasks||[]).filter(t=>t.kh!=o.id)}khSel=o.id}
 else{const n=Object.assign({id:S.id++,name:nm,chk:{},pre:0},P);khL().push(n);khSel=n.id}
 khEdit=0;khF=null;khF0='';save();toast(remL('تم حفظ الخطة','Plan saved'));draw()}
function khTask(id,i){const K=khG(id);if(!K)return;if(khTk(K,i)){toast(remL('موجودة في مهامك','Already in your tasks'));return}
 const sg=khSeg(K,i),pg=[];sg.forEach(([x,y])=>{for(let p=x;p<=y&&pg.length<60;p++)pg.push(p)});
 S.tasks.push({id:S.id++,s:(K.name||remL('ختمة','Khatma'))+' • '+khTxt(K,sg),j:0,pg,tm:null,a:sg[0][0],b:sg[sg.length-1][1],type:'مراجعة',stage:0,next:new Date().toISOString(),g:1,kh:K.id,khd:i});
 save();toast(remL('أُضيف ورد اليوم إلى مهامك','Today\'s portion added to your tasks'));draw()}
function khTog(id,i){const K=khG(id);if(!K)return;K.chk=K.chk||{};K.chk[i]=!K.chk[i];if(K.chk[i]){const t=khTk(K,i);if(t)S.tasks=S.tasks.filter(x=>x.id!=t.id)}save();draw()}
function khDel(id){const K=khG(id);ask(remL('حذف «'+(K?K.name:'الختمة')+'» وتقدمها؟','Delete "'+(K?K.name:'the plan')+'" and its progress?'),()=>{S.khs=khL().filter(k=>k.id!=id);S.tasks=(S.tasks||[]).filter(t=>t.kh!=id);khSel=null;khEdit=0;save();draw()},remL('نعم، احذف','Yes, delete'))}
/* ---------- اللحاق: إعادة توزيع المتبقي أو تمديد المدة ---------- */
function khCatchCalc(K,m,td){const I=khInfo(K,td),rem=I.remPages;if(rem<=0||I.fin)return null;const rest=khRest(K),orig=K.step>0?K.step:khTS(K)/K.days,t0=wrdDate(I.td);if(I.today&&(K.chk||{})[I.today])t0.setDate(t0.getDate()+1);const td2=ymd(t0);
 if(m=='r'){let days=I.dates.filter(d=>d>=td2).length;if(days<1)return null;days=Math.min(days,rem);const ds=khDatesOf(td2,days,rest);return{m,days,step:0,pre:khPre(K)+I.pagesDone,start:td2,rem,ppd:rem/days,end:ds[days-1]}}
 const step=Math.max(1,orig),days=Math.max(1,Math.ceil(rem/step-1e-9)),ds=khDatesOf(td2,days,rest);return{m:'x',days,step,pre:khPre(K)+I.pagesDone,start:td2,rem,ppd:step,end:ds[days-1]}}
function khCatch(id,m){const K=khG(id);if(!K)return;const I=khInfo(K),c=khCatchCalc(K,m);if(!c)return;
 K.log=(K.log||[]).concat([{d:I.td,m:c.m,pg:I.pagesDone,dn:I.done,late:I.late}]).slice(-20);
 Object.assign(K,{pre:c.pre,start:c.start,days:c.days,step:c.step,chk:{}});S.tasks=(S.tasks||[]).filter(t=>t.kh!=K.id);
 save();toast(remL('تمت إعادة جدولة المتبقي','The remaining portion was rescheduled'));draw()}
/* ---------- النموذج ---------- */
const khSel_=(id,cur,opts,key)=>`<select id="${id}" onchange="khRgSet('${key}',this.value)">${opts.map(([v,l])=>`<option value="${v}"${v==cur?' selected':''}>${l}</option>`).join('')}</select>`;
const khSeg_=(items,cur,cb)=>`<div class="khSg">${items.map(([v,l])=>`<button type="button" class="${v==cur?'':'g'}" onclick="${cb}('${v}')" aria-pressed="${v==cur}">${l}</button>`).join('')}</div>`;
const KH_TG=()=>[['all',remL('القرآن كاملاً','Whole Quran')],['j',remL('أجزاء','Juz')],['s',remL('سور','Surahs')],['p',remL('صفحات','Pages')]],KH_MD=()=>[['d',remL('بالأيام','By days')],['p',remL('بالورد اليومي','By daily amount')],['e',remL('بتاريخ الانتهاء','By end date')]],khJO=()=>Array.from({length:30},(_,i)=>[i+1,remL('الجزء ','Juz ')+(i+1)]),khSO=()=>SUR.map((n,i)=>[i,(i+1)+'. '+n]);
function khRgHtml(){const F=khF;
 if(F.tg=='j')return `<div class="khRs"><div><div class="m">${remL('من','From')}</div>${khSel_('khj1',F.j1,khJO(),'j1')}</div><div><div class="m">${remL('إلى','To')}</div>${khSel_('khj2',F.j2,khJO(),'j2')}</div></div>`;
 if(F.tg=='s')return `<div class="khRs"><div><div class="m">${remL('من سورة','From surah')}</div>${khSel_('khs1',F.s1,khSO(),'s1')}</div><div><div class="m">${remL('إلى سورة','To surah')}</div>${khSel_('khs2',F.s2,khSO(),'s2')}</div></div><div class="m">${remL('تقريبي: السور تبدأ وسط الصفحات فتُحسب الصفحة المشتركة','Approximate: surahs start mid-page, so the shared page is included')}</div>`;
 if(F.tg=='p')return `<div class="khRs"><div><div class="m">${remL('من صفحة','From page')}</div><input type="number" inputmode="numeric" min="1" max="604" value="${F.p1}" oninput="khRgSet('p1',this.value)"></div><div><div class="m">${remL('إلى صفحة','To page')}</div><input type="number" inputmode="numeric" min="1" max="604" value="${F.p2}" oninput="khRgSet('p2',this.value)"></div></div>`;
 return ''}
function khMiHtml(){const F=khF,q=(ar,en,act,cur)=>`<span class="chip${cur?' on':''}" onclick="${act}">${remL(ar,en)}</span>`;
 if(F.mode=='p')return `<div class="m">${remL('كم صفحة تقرأ باليوم؟','How many pages a day?')}</div><input id="khppd" type="number" inputmode="decimal" min="1" step="0.5" value="${F.ppd}" oninput="khIn('ppd',this.value)">
  <div>${[[1,'صفحة','1 page'],[2,'صفحتان','2 pages'],[5,'5 (نصف حزب)','5 (half hizb)'],[10,'10 (حزب)','10 (hizb)'],[20,'20 (جزء)','20 (juz)']].map(([n,a,b])=>q(a,b,'khQk(\'ppd\','+n+')',+F.ppd==n)).join('')}</div>`;
 if(F.mode=='e')return `<div class="m">${remL('تنتهي الخطة في','The plan ends on')}</div><input id="khend" type="date" value="${F.end||''}" min="${F.start||''}" oninput="khIn('end',this.value)" onchange="khIn('end',this.value)">
  <div>${[30,60,90,180,365].map(n=>q('بعد '+n+' يوماً','In '+n+' days','khEndQ('+n+')',false)).join('')}</div>`;
 return `<div class="m">${remL('في كم يوماً تريد الإنجاز؟','In how many days?')}</div><input id="khdays" type="number" inputmode="numeric" min="1" value="${F.days}" oninput="khIn('days',this.value)">
  <div>${[7,10,15,20,30,60,100].map(n=>q(n+(n<=10?' أيام':' يوماً'),n+' days','khQk(\'days\','+n+')',+F.days==n)).join('')}</div>`}
function khFormRest(){const F=khF;return [6,0,1,2,3,4,5].map(d=>`<span class="chip${F.rest.includes(d)?' on':''}" onclick="khRestTg(${d})">${khWn(d)}</span>`).join('')}
function khForm(){if(!khF)khF=khFNew();const F=khF,K=khEdit&&khEdit!='n'?khG(khEdit):null;
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">${K?remL('تعديل الختمة','Edit plan'):remL('ختمة جديدة','New plan')}</b><button type="button" class="g" onclick="khFClose()">${remL('رجوع','Back')}</button></div>
 <div class="c khFm"><div class="m">${remL('اسم الختمة','Plan name')}</div><input id="khn" maxlength="40" placeholder="${remL('مثال: ختمة رمضان','e.g. Ramadan plan')}" value="${esc(F.name)}" oninput="khF.name=this.value">
 <div class="m">${remL('ماذا تريد أن تختم؟','What do you want to complete?')}</div>
 ${khSeg_(KH_TG(),F.tg,'khTgSet')}
 <div id="khRg">${khRgHtml()}</div>
 <div class="m">${remL('عدد المرات (ختمات)','Number of rounds')}</div><input id="khk" type="number" inputmode="numeric" min="1" max="${KH_MAXK}" value="${F.k}" oninput="khIn('k',this.value)">
 <div class="m" style="margin-top:10px">${remL('كيف تريد التخطيط؟','How do you want to plan?')}</div>
 ${khSeg_(KH_MD(),F.mode,'khMdSet')}
 <div id="khMi">${khMiHtml()}</div>
 <div class="m">${remL('تاريخ أول يوم','First day')}</div><input id="khs" type="date" value="${F.start}" oninput="khIn('start',this.value)" onchange="khIn('start',this.value)">
 <div class="m">${remL('أيام الراحة (اختياري): لا قراءة فيها ولا تُحسب من المدة','Rest days (optional): no reading and not counted')}</div><div id="khRs2">${khFormRest()}</div>
 <div id="khp" class="khPv" aria-live="polite"></div>
 <button type="button" id="khsv" onclick="khSave()" style="width:100%;margin-top:10px">${K?remL('حفظ التعديل','Save changes'):remL('ابدأ الختمة','Start the plan')}</button>${K?`<div class="m" style="margin-top:6px">${remL('تغيير المدة أو الهدف أو عدد المرات يبدأ الخطة من جديد ويصفّر التقدّم. تغيير الاسم فقط لا يمسح شيئاً.','Changing the duration, target or rounds restarts the plan and resets progress. Renaming alone keeps everything.')}</div>`:''}</div>`}
function khTgSet(t){if(!khF)return;khF.tg=t;const e=document.querySelector('.khFm .khSg');if(e)e.outerHTML=khSeg_(KH_TG(),t,'khTgSet');$('#khRg').innerHTML=khRgHtml();khPrev()}
function khRgSet(k,v){if(!khF)return;khF[k]=+v;khPrev()}
function khIn(k,v){if(!khF)return;khF[k]=(k=='start'||k=='end')?v:v;khPrev()}
function khQk(k,n){if(!khF)return;khF[k]=n;$('#khMi').innerHTML=khMiHtml();khPrev()}
function khEndQ(n){if(!khF)return;const ds=khDatesOf(khF.start,n,khF.rest);khF.end=ds[ds.length-1]||khF.start;$('#khMi').innerHTML=khMiHtml();khPrev()}
function khRestTg(d){if(!khF)return;const i=khF.rest.indexOf(d);if(i>=0)khF.rest.splice(i,1);else khF.rest.push(d);$('#khRs2').innerHTML=khFormRest();khPrev()}
function khMdSet(m){if(!khF)return;const c=khCalc(khF);
 if(c.ok){if(m=='p')khF.ppd=Math.max(1,Math.round(c.T/c.days*10)/10);else if(m=='e')khF.end=c.end;else khF.days=c.days}
 khF.mode=m;const sg=document.querySelectorAll('.khFm .khSg')[1];if(sg)sg.outerHTML=khSeg_(KH_MD(),m,'khMdSet');$('#khMi').innerHTML=khMiHtml();khPrev()}
function khPrev(){const o=$('#khp');if(!o||!khF)return;const c=khCalc(khF),sv=$('#khsv');if(sv)sv.disabled=!c.ok;
 if(!c.ok){o.innerHTML=`<div class="khEr">${esc(c.err)}</div><div class="m">${remL('الهدف: ','Target: ')}${esc(c.lbl)} • ${khPN(c.T)}</div>`;return}
 const tot=(c.k>1?c.k+' × '+c.R+' = ':'')+khPN(c.T),u=khUnit(c.ppd),lastNote=c.step&&c.lastPg&&c.lastPg<Math.round(c.step)?'<div class="m">'+remL('اليوم الأخير أخف: '+khPN(c.lastPg),'The last day is lighter: '+khPN(c.lastPg))+'</div>':'';
 o.innerHTML=`<div class="khPt">${esc(c.lbl)} • ${tot}</div>
 <div class="khMt"><div><b>${c.days}</b><span>${khDW(c.days)}</span></div><div><b>${khPp(c.ppd)}</b><span>${remL('صفحة / يوم',c.ppd==1?'page / day':'pages / day')}</span></div><div><b>${esc(khDm(c.end))}</b><span>${remL('تاريخ الانتهاء','ends')}</span></div></div>
 <div class="m">${u?u+' • ':''}${khPrL(c.ppd)}</div>${c.rest.length?'<div class="m">'+remL('أيام الراحة: ','Rest days: ')+c.rest.map(khWn).join(remL('، ',', '))+'</div>':''}${lastNote}`}
/* ---------- بطاقة الرئيسية ---------- */
const khCard=()=>khL().map(K=>{const I=khInfo(K);if(!I.today||(K.chk||{})[I.today])return '';return `<div class="c" onclick="khSel='${K.id}';khEdit=0;go('kh')" style="cursor:pointer;border-color:var(--pri)"><div class="row sp"><b>${svg('moon')} ${esc(K.name||remL('ختمة','Khatma'))} ${remL('اليوم','today')}</b><span class="ch">${svg('chev')}</span></div><div class="m">${khTxt(K,khSeg(K,I.today))}</div></div>`}).join('');
/* ---------- قائمة الختمات ---------- */
function khBadge(I){return I.fin?['ok',remL('أنجزتها','Completed')]:I.before?['',remL('لم تبدأ بعد','Not started')]:I.late>0?['late',remL('متأخر '+khDN(I.late),khDN(I.late)+' behind')]:I.ahead>0?['ahead',remL('متقدّم '+khDN(I.ahead),khDN(I.ahead)+' ahead')]:I.after?['late',remL('انتهت المدة','Period ended')]:['ok',remL('في الموعد','On track')]}
function khList(){const L=khL();
 const card=K=>{const I=khInfo(K),pct=I.pct,i=I.today,ck=i&&(K.chk||{})[i],tk=i&&khTk(K,i),bd=khBadge(I),ppd=K.step>0?K.step:khTS(K)/K.days;
  const sub=I.fin?remL('ما شاء الله، ختمت','Mashallah, completed'):I.before?remL('تبدأ ','Starts ')+khDm(I.begin):I.after?remL('انتهت أيام الخطة','The plan period has ended'):i?remL('اليوم ','Today ')+i+': '+khTxt(K,khSeg(K,i)):remL('اليوم راحة','Rest day today');
  return `<div class="khc"><div class="khh" onclick="khSel='${K.id}';draw()"><div class="khr">${wrdRing(pct,64,7)}</div><div style="flex:1;min-width:0"><b>${esc(K.name||remL('ختمة','Khatma'))}</b> <span class="khBd ${bd[0]}">${bd[1]}</span><div class="m">${esc(khRange(ktg(K)).lbl)}${K.k>1?' × '+K.k:''} • ${khDN(K.days)} • <span style="white-space:nowrap">${khPp(ppd)} ${remL('ص/يوم','pg/day')}</span></div><div class="khd">${sub}</div></div><span class="ch">${svg('chev')}</span></div>
  ${i&&!I.fin?`<div class="wxa">${ck?'<button type="button" class="g" onclick="khTog(\''+K.id+'\','+i+')">'+svg('check')+' '+remL('أنهيت اليوم (تراجع)','Done today (undo)')+'</button>':tk?`<button type="button" onclick="khTog('${K.id}',${i})">${svg('check')} ${remL('تم','Done')}</button><button type="button" class="g" disabled>${svg('pin')} ${remL('في المهام','In tasks')}</button>`:`<button type="button" onclick="khTask('${K.id}',${i})">${svg('plus')} ${remL('أضف إلى المهام','Add to tasks')}</button><button type="button" class="g" onclick="khTog('${K.id}',${i})">${svg('check')} ${remL('تم','Done')}</button>`}</div>`:''}</div>`};
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">${remL('ختمات','Khatmas')}</b><button type="button" class="g" onclick="go('home')">${remL('رجوع','Back')}</button></div>
 ${L.length?L.map(card).join(''):'<div class="c m" style="text-align:center">'+remL('لا ختمات بعد. أنشئ أول ختمة: اختر الهدف (القرآن أو جزء أو سور أو صفحات) ثم حدّد الأيام أو الورد اليومي أو تاريخ الانتهاء ويقسّم التطبيق الصفحات عليها.','No plans yet. Create your first plan: pick a target (the Quran, juz, surahs or pages), then set the days, the daily amount or the end date and the app splits the pages for you.')+'</div>'}
 <div style="padding:0 14px"><button type="button" style="width:100%" onclick="khNew()">${svg('plus')} ${remL('ختمة جديدة','New plan')}</button></div>`}
const ktg=K=>({tg:K.t||'all',j1:K.x,j2:K.y,s1:K.x,s2:K.y,p1:K.x,p2:K.y});
/* ---------- صفحة الختمة ---------- */
function khPage(){if(khEdit){setTimeout(khPrev,0);return khForm()}const K=khG(khSel);if(!K)return khList();
 const I=khInfo(K),id=K.id,ppd=K.step>0?K.step:khTS(K)/K.days,bd=khBadge(I),i=I.today,on=!!(K.chk||{})[i],tk=i&&khTk(K,i),u=khUnit(ppd);
 const btn=n=>`<div class="wxa" style="margin-top:10px">${on?`<button type="button" class="g" onclick="khTog('${id}',${n})">${svg('check')} ${remL('أنهيت ورد اليوم (اضغط للتراجع)','Today\'s portion done (tap to undo)')}</button>`:`${tk?'<button type="button" class="g" disabled>'+svg('pin')+' '+remL('في مهامك','In your tasks')+'</button>':`<button type="button" class="g" onclick="khTask('${id}',${n})">${svg('plus')} ${remL('أضف إلى المهام','Add to tasks')}</button>`}<button type="button" onclick="khTog('${id}',${n})">${svg('check')} ${remL('تم','Done')}</button>`}</div>`;
 const wird=n=>{const sg=khSeg(K,n);return `<b style="font-size:22px;display:block;margin:6px 0">${khTxt(K,sg)}</b><div class="m">${remL('يبدأ من ','Starts at ')}${remTr(exSur(sg[0][0]))}${u?' • '+u:''}</div><div class="m">${khPrL(khPg(K,n))}</div>`};
 let today;
 if(I.fin)today=`<div style="color:var(--pri)">${svg('trophy')}</div><b style="font-size:20px;display:block;margin:6px 0">${remL('ما شاء الله، أتممت الخطة','Mashallah, you completed the plan')}</b><div class="m">${remL('تقبّل الله منك. يمكنك إنشاء ختمة جديدة.','May Allah accept it from you. You can create a new plan.')}</div>`;
 else if(I.before){const n=Math.round((wrdDate(I.begin)-wrdDate(I.td))/864e5);today=`<div class="m">${remL('الخطة تبدأ بعد '+khDN(n)+' ('+khDm(I.begin)+')','The plan starts in '+khDN(n)+' ('+khDm(I.begin)+')')}</div>${wird(1)}<div class="m">${remL('ورد أول يوم','First day\'s portion')}</div>`}
 else if(I.today)today=`<div class="m">${remL('اليوم '+i+' من '+K.days,'Day '+i+' of '+K.days)} • ${khDm(I.td)}</div>${wird(i)}${btn(i)}`;
 else if(I.after)today=`<b style="font-size:18px">${remL('انتهت أيام الخطة','The plan period has ended')}</b><div class="m" style="margin-top:6px">${remL('بقي '+khPN(I.remPages)+' لم تُنجز. يمكنك تمديد المدة بالأسفل.',khPN(I.remPages)+' left unfinished. You can extend the plan below.')}</div>`;
 else today=`<b style="font-size:18px">${remL('اليوم راحة','Today is a rest day')}</b><div class="m" style="margin-top:6px">${remL('الورد القادم '+khDm(I.dates[I.next-1])+':','Next portion '+khDm(I.dates[I.next-1])+':')}</div><b style="display:block;margin-top:4px">${khTxt(K,khSeg(K,I.next))}</b>`;
 const tile=(v,l)=>`<div><b>${v}</b><span>${l}</span></div>`;
 const stat=`<div class="khMt khMt4">${tile(I.pagesDone+khPre(K),remL('صفحة مُنجزة','pages done'))}${tile(I.remPages,remL('صفحة متبقية','pages left'))}${tile(I.fin?0:I.remDays,remL('يوم متبقٍ','days left'))}${tile(I.streak,remL('سلسلة أيام','day streak'))}</div>`;
 const c1=!I.fin&&I.late>0?khCatchCalc(K,'r'):null,c2=!I.fin&&(I.late>0||I.after)&&I.remPages>0?khCatchCalc(K,'x'):null;
 const catchUp=c1||c2?`<div class="c khCu"><b>${svg('refresh')} ${remL('اللحاق بالخطة','Catch up')}</b><div class="m" style="margin:4px 0 8px">${I.late>0?remL('تأخرت '+khDN(I.late)+' (≈'+khPN(I.latePages)+'). اختر طريقة تعويضها:','You are '+khDN(I.late)+' behind (≈'+khPN(I.latePages)+'). Choose how to make up for it:'):remL('بقي '+khPN(I.remPages)+'. مدّد الخطة لإنجازها:',khPN(I.remPages)+' left. Extend the plan to finish them:')}</div>
  ${c1?`<div class="khOp"><div><b>${remL('وزّع المتبقي على الأيام المتبقية','Spread what is left over the remaining days')}</b><div class="m">${remL('المتبقي '+khPN(c1.rem)+' على '+khDN(c1.days)+' ⇒ ≈'+khPp(c1.ppd)+' ص/يوم وتنتهي في '+khDm(c1.end),khPN(c1.rem)+' over '+khDN(c1.days)+' ⇒ ≈'+khPp(c1.ppd)+'/day, ending '+khDm(c1.end))}</div></div><button type="button" onclick="khCatch('${id}','r')">${remL('وزّع','Spread')}</button></div>`:''}
  ${c2?`<div class="khOp"><div><b>${remL('مدّد المدة بنفس الورد','Extend with the same daily amount')}</b><div class="m">${remL('بنفس الورد ('+khPp(c2.ppd)+' ص/يوم) المدة المطلوبة '+khDN(c2.days)+' من اليوم وتنتهي في '+khDm(c2.end),'Same pace ('+khPp(c2.ppd)+'/day) needs '+khDN(c2.days)+' from today, ending '+khDm(c2.end))}</div></div><button type="button" class="g" onclick="khCatch('${id}','x')">${remL('مدّد','Extend')}</button></div>`:''}
  <div class="m" style="margin-top:6px">${remL('يُحتسب ما أنجزته (مجموع صفحات الأيام المعلَّمة) ويبدأ الجدول من اليوم. تُمسح علامات الأيام الحالية.','What you completed (pages of the checked days) is kept and the schedule restarts today. Current day marks are cleared.')}</div></div>`:'';
 const all=K.days<=60||khAll,lo=all?1:Math.max(1,(I.today||I.next||(I.after?(()=>{for(let q=1;q<=K.days;q++)if(!(K.chk||{})[q])return q;return 1})():1))-3),hi=all?K.days:Math.min(K.days,lo+40);
 const rows=[];for(let n=lo;n<=hi;n++){const d=I.dates[n-1],c=!!(K.chk||{})[n],now=n==I.today,lt=d<I.td&&!c;
  rows.push(`<div class="khDy${now?' now':''}" onclick="khTog('${id}',${n})"><span class="khDn${c?' on':lt?' late':''}">${c?svg('check'):n}</span><div style="flex:1;min-width:0"><b style="font-size:14px">${khTxt(K,khSeg(K,n))}</b><div class="m" style="font-size:11px">${khDm(d)}${now?' • '+remL('اليوم','Today'):lt?' • '+remL('متأخر','Late'):''}</div></div></div>`)}
 const more=K.days>60?`<button type="button" class="g" style="width:100%;margin-top:8px" onclick="khAll=${all?0:1};draw()">${all?remL('عرض الأيام القريبة فقط','Show nearby days only'):remL('عرض كل الأيام ('+K.days+')','Show all days ('+K.days+')')}</button>`:'';
 const scope=khRange(ktg(K));
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">${esc(K.name||remL('ختمة','Khatma'))}</b><button type="button" class="g" onclick="khSel=null;draw()">${remL('كل الختمات','All plans')}</button></div>
 <div class="c" style="text-align:center"><div style="margin-bottom:8px"><span class="khBd ${bd[0]}">${bd[1]}</span></div>${today}<div class="khPb"><div style="width:${I.pct}%"></div></div><div class="m" style="margin-top:6px">${I.pct}% • ${esc(scope.lbl)}${K.k>1?' × '+K.k:''} • ${khDN(K.days)} (${khDm(I.begin)} → ${khDm(I.end)}) • ${khPp(ppd)} ${remL('ص/يوم','pg/day')}${khRest(K).length?' • '+remL('راحة: ','Rest: ')+khRest(K).map(khWn).join(remL('، ',', ')):''}</div></div>
 <div class="c">${stat}</div>${catchUp}
 <div class="c"><b>${remL('جدول الأيام','Schedule')}</b><div class="m" style="margin-bottom:4px">${remL('اضغط على أي يوم لوضع علامة الإنجاز أو إزالتها.','Tap any day to mark it done or undo.')}</div>${!all&&lo>1?'<div class="m" style="text-align:center">…</div>':''}${rows.join('')}${!all&&hi<K.days?'<div class="m" style="text-align:center">…</div>':''}${more}</div>
 <div class="row" style="padding:0 14px;gap:6px"><button type="button" class="g" style="flex:1" onclick="khEditOpen('${id}')">${remL('تعديل الخطة','Edit plan')}</button><button type="button" class="g" style="flex:1" onclick="khDel('${id}')">${remL('حذف الختمة','Delete')}</button></div>`}

/* ---------- جدول المراجعة: خطة شهرية بأجزائك المحفوظة (من خريطة الأجزاء) ---------- */
const rvDay=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
const rvMem=()=>[...Array(30)].map((_,i)=>i+1).filter(j=>jmM(j)==2);
const rvN=()=>Math.max(1,Math.min(10,Math.floor(+S.rvn)||1));
const rvLast=j=>{const J=(S.juz||{})[j]||{};return J.last?rvDay(new Date(J.last)):null};
const rvOrd=(mem,L)=>mem.slice().sort((a,b)=>(L[a]?L[a].getTime():-1)-(L[b]?L[b].getTime():-1)||a-b);
function rvPlan(n){const mem=rvMem(),N=Math.min(rvN(),mem.length||1),t=rvDay(new Date()),tk=t.getTime(),L={};mem.forEach(j=>L[j]=rvLast(j));
 const isT=j=>L[j]&&L[j].getTime()==tk,dn=mem.filter(isT),td=[...dn,...rvOrd(mem.filter(j=>!isT(j)),L).slice(0,Math.max(0,N-dn.length))],pend=td.filter(j=>!isT(j));
 const days=[{d:t,juz:td,pend,done:dn,off:false}];td.forEach(j=>L[j]=t);
 for(let k=1;k<n;k++){const d=new Date(t);d.setDate(t.getDate()+k);
  const pk=rvOrd(mem,L).slice(0,N);pk.forEach(j=>L[j]=d);days.push({d,juz:pk.slice().sort((a,b)=>a-b),off:false})}
 return days}
const rvDue=()=>rvPlan(1)[0].pend;
const rvGap=()=>{const M=rvMem().length;return M?Math.ceil(M/Math.min(rvN(),M)):0};
const rvDT=n=>n==1?'يوم':n==2?'يومان':n<=10?n+' أيام':n+' يوماً';
const rvCard=()=>{const n=rvDue().length;return n?`<div class="c" onclick="go('rv')" style="cursor:pointer;border-color:var(--pri)"><div class="row sp"><b>🗓 جدول المراجعة</b><span class="ch">${svg('chev')}</span></div><div class="m">${n==1?'جزء واحد':n==2?'جزءان':n<=10?n+' أجزاء':n+' جزءاً'} للمراجعة اليوم</div></div>`:''};
function rvRev(j){jAdd(j,1);toast('سُجّلت مراجعة الجزء '+j);draw()}
function rvTask(j){if((S.tasks||[]).some(t=>!t.arch&&t.type=='مراجعة'&&t.j==j&&!t.pg&&!t.js&&!t.sur)){toast('المراجعة موجودة في مهامك');return}
 S.tasks.push({id:S.id++,s:'الجزء '+j,j:j,tm:null,a:1,b:1,type:'مراجعة',stage:0,next:new Date().toISOString(),g:1});save();toast('أُضيف الجزء '+j+' إلى مهام اليوم');draw()}
function rvUndo(j){jSub(j);toast('أُلغيت مراجعة الجزء '+j)}
function rvSetN(v){S.rvn=Math.max(1,Math.min(10,+v||1));save();draw()}
function revPage(){
 const mem=rvMem(),M=mem.length,head=`<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">جدول المراجعة</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>`;
 if(!M)return head+`<div class="c m">لا أجزاء محفوظة بعد. افتح خريطة الأجزاء وحدّد الأجزاء التي حفظتها، فأضع لك خطة شهرية لمراجعتها بحيث لا يُنسى جزء.<button type="button" style="width:100%;margin-top:8px" onclick="go('jm')">فتح خريطة الأجزاء</button></div>`;
 const N=Math.min(rvN(),M),P=rvPlan(30),T=P[0],cyc=Math.ceil(M/N),nm=a=>a.length==1?'الجزء '+a[0]:'الأجزاء '+a.join('، '),
  opts=[...Array(Math.min(10,M))].map((_,i)=>`<option value="${i+1}" ${i+1==N?'selected':''}>${i+1}</option>`).join('');
 return head+`<div class="c"><b>حفظت ${M==1?'جزءاً واحداً':M==2?'جزأين':M<=10?M+' أجزاء':M+' جزءاً'}</b>
 <div class="row" style="flex-wrap:nowrap;gap:8px;align-items:center;margin:8px 0"><span class="m" style="white-space:nowrap">كم جزءاً تراجع في اليوم؟</span><select onchange="rvSetN(this.value)" style="margin:0">${opts}</select></div>
 <div class="m">بهذه الخطة يعود إليك كل جزء كل ${rvDT(cyc)} تقريباً. تُراجَع الأجزاء كلها بالترتيب، الأقدم مراجعةً أولاً، فلا يُنسى جزء.</div></div>
 <div class="c"><b>مراجعة اليوم</b><div class="m">${T.pend.length?'تبقّى '+T.pend.length+' من '+T.juz.length:'أتممت مراجعة اليوم، بارك الله فيك 🌿'}</div>${T.juz.map(j=>{const dn=T.done.includes(j),ag=jmAge(j);
  return `<div class="row" style="flex-wrap:nowrap;gap:8px;padding:8px 0;border-top:1px solid var(--bd)"><div style="flex:1"><b>الجزء ${j}</b><div class="m">${exPages(j)} صفحة • ${ag===null?'لم يُراجع بعد':'آخر مراجعة '+(ag==0?'اليوم':'قبل '+ag+' يوم')}</div></div>${dn?'<span class="row" style="gap:8px;flex-wrap:nowrap"><span class="m" style="color:var(--pri);font-weight:700">✅ تمت</span><button type="button" class="g" style="padding:6px 12px" onclick="rvUndo('+j+')">↩ تراجع</button></span>':`<span class="row" style="gap:6px;flex-wrap:nowrap"><button type="button" class="g" style="padding:6px 12px" onclick="rvTask(${j})">➕ إضافة إلى المهام</button><button type="button" style="padding:6px 12px" onclick="rvRev(${j})">✅ راجعته</button></span>`}</div>`}).join('')}</div>
 <div class="c"><b>الخطة الشهرية</b><div class="m" style="margin-bottom:4px">الأيام الثلاثون القادمة، وتتحدّث تلقائياً كلما سجّلت مراجعة.</div>${P.map((r,i)=>`<div class="row" style="flex-wrap:nowrap;gap:8px;padding:7px 6px;border-top:1px solid var(--bd);${i==0?'background:color-mix(in srgb,var(--pri) 10%,transparent);border-radius:8px':''}"><span class="m" style="width:86px;flex:none">${i==0?'اليوم':D[r.d.getDay()]+' '+ymd(r.d).slice(5)}</span><b style="flex:1;font-size:14px">${r.off?'<span class="m">إجازة</span>':nm(r.juz)}</b></div>`).join('')}</div>`}

/* ---------- الورد اليومي المقترح: يحسب كمية الحفظ اليومية لتنهي هدفك في موعد تحدده ---------- */
const WRL=15;let wrdEdit=0;
const wrdG=()=>S.wrd&&S.wrd.due?S.wrd:null;
const wrdUn=()=>'<option value="p">صفحة</option><option value="j">جزء</option><option value="h">حزب</option>';
const wrdPgOf=(v,u,snap)=>{v=Math.max(0,+v||0);const p=u=='j'?(snap&&v>=30?604:v*20):u=='h'?(snap&&v>=60?604:v*10):v;return Math.min(604,p)};
const wrdLn=v=>Math.max(0,Math.round((+v||0)*WRL));
const wrdPg=l=>{const v=Math.round(l/WRL*10)/10;return String(v).replace(/\.0$/,'')};
function wrdTxt(l){l=Math.max(0,Math.round(l));if(!l)return 'لا شيء';const p=Math.floor(l/WRL),r=l%WRL,
 ps=p==0?'':p==1?'صفحة':p==2?'صفحتان':p<=10?p+' صفحات':p+' صفحة',
 rs=r==0?'':r==1?'سطر':r==2?'سطران':r<=10?r+' أسطر':r+' سطراً';
 return [ps,rs].filter(Boolean).join(' و')}
function wrdQtr(l){const n=Math.round(l/WRL*4),w=Math.floor(n/4),r=n%4;if(n<=0)return 'أقل من ربع صفحة';
 const q=['','ربع','نصف','ثلاثة أرباع'][r];if(!w)return q+' صفحة';
 const ps=w==1?'صفحة':w==2?'صفحتان':w<=10?w+' صفحات':w+' صفحة';return r?ps+' و'+q:ps}
const WRX=[[0,'حسب موعدي (تلقائي)'],[4,'ربع صفحة'],[8,'نصف صفحة'],[15,'صفحة'],[30,'صفحتان'],[75,'5 صفحات'],[150,'حزب (10 صفحات)'],[300,'جزء (20 صفحة)']];
function wrdFix(v){const W=wrdG();if(!W)return;W.fix=+v||0;save();draw()}
const wrdDate=t=>{const a=String(t).split('-');return new Date(+a[0],a[1]-1,+a[2])};
const wrdPz=(d,W)=>{const t=ymd(d);return (W.pz||[]).some(p=>t>=p.a&&t<=p.b)};
function wrdDays(a,b,W){let n=0;const d=new Date(a),e=new Date(b);d.setHours(0,0,0,0);e.setHours(0,0,0,0);for(let i=0;d<=e&&i<6000;i++){if(!(W&&wrdPz(d,W)))n++;d.setDate(d.getDate()+1)}return n}
function wrdCalc(){const W=wrdG();if(!W)return null;const today=new Date();today.setHours(0,0,0,0);const td=ymd(today),
 done=W.base+W.log.reduce((a,x)=>a+x.l,0),dToday=W.log.filter(x=>x.d==td).reduce((a,x)=>a+x.l,0),before=done-dToday,rem=Math.max(0,W.total-done),
 days=wrdDays(today,wrdDate(W.due),W),auto=days>0?Math.ceil(Math.max(0,W.total-before)/days):0,fix=W.fix||0,daily=fix||auto;
 let eta=null,etaD=0;if(fix&&rem>0){const need=Math.ceil(Math.max(0,W.total-before)/fix),d=new Date(today);let n=0;for(let i=0;i<20000;i++){if(!wrdPz(d,W)){n++;if(n>=need)break}d.setDate(d.getDate()+1)}eta=d;etaD=Math.round((wrdDate(W.due)-d)/864e5)}
 return{W,tot:W.total,done,dToday,rem,days,daily,auto,fix,eta,etaD,paused:wrdPz(today,W),pct:Math.min(100,Math.round(done/W.total*100)),late:wrdDate(W.due)<today,fin:rem<=0}}
const wrdCard=()=>{const c=wrdCalc();if(!c||c.fin||c.paused||((c.late||c.days<=0)&&!c.fix)||c.dToday>=c.daily)return '';return `<div class="c" onclick="go('wr')" style="cursor:pointer;border-color:var(--pri)"><div class="row sp"><b>📖 وردك اليوم</b><span class="ch">${svg('chev')}</span></div><div class="m">${wrdTxt(c.daily-c.dToday)}${c.dToday?' (متبقٍ من وردك)':''}</div>${(()=>{const q=wrdJz(c);return q&&!q.fin?`<div class="m" style="margin-top:4px">الجزء ${q.j}: ${wrdRng(q)} • متبقٍ ${wrdTxt(q.rem)}</div>`:''})()}</div>`};
function wrdQ(m){const d=new Date();d.setMonth(d.getMonth()+m);const i=$('#wrdd');if(i)i.value=ymd(d)}
function wrdSave(){const tot=Math.min(604,Math.max(1,wrdPgOf($('#wrdt').value,$('#wrdtu').value,1))),base=Math.min(tot,wrdPgOf($('#wrdb').value,$('#wrdbu').value,1)),due=$('#wrdd').value;
 if(!due||wrdDate(due)<new Date(new Date().setHours(0,0,0,0))){toast('اختر موعد إنهاء قادماً');return}
 const old=S.wrd||{};S.wrd={total:wrdLn(tot),base:wrdLn(base),due,start:old.start||ymd(new Date()),log:old.log||[],fix:old.fix||0,pz:old.pz||[],rr:old.rr||0,cj:old.cj||0,cjb:old.cjb||0,cjat:old.cjat||0};
 wrdEdit=0;save();toast('تم حفظ الخطة');draw()}
function wrdAdd(l){const c=wrdCalc();if(!c||l<=0)return;S.wrd.log.push({id:S.id++,d:ymd(new Date()),l:Math.min(l,c.rem)});save();draw()}
function wrdAddT(){const c=wrdCalc();if(c)wrdAdd(Math.max(0,c.daily-c.dToday))}
function wrdCustom(){const l=wrdLn(wrdPgOf($('#wrdc').value,$('#wrdcu').value));if(!l){toast('اكتب الكمية');return}wrdAdd(l)}
function wrdUndo(){const W=wrdG();if(!W||!W.log.length)return;W.log.pop();save();draw()}
function wrdReset(){ask('حذف خطة الورد اليومي وسجلها؟',()=>{S.wrd=null;wrdEdit=0;save();draw()},'نعم، احذف')}
let wrdS={t:new Set(),b:new Set()};
const wrdGrid=k=>`<div class="exg">${[...Array(30)].map((_,i)=>{const j=i+1;return `<div class="exj${wrdS[k].has(j)?' on':''}" style="cursor:pointer;min-height:36px;padding:8px 0" onclick="wrdTg('${k}',${j})">${j}</div>`}).join('')}</div>`;
function wrdTg(k,j){const st=wrdS[k];st.has(j)?st.delete(j):st.add(j);const pg=[...st].reduce((a,x)=>a+exPages(x),0),inp=$(k=='t'?'#wrdt':'#wrdb'),un=$(k=='t'?'#wrdtu':'#wrdbu');
 $('#wrdg'+k).innerHTML=wrdGrid(k);inp.value=st.size?pg:'';un.value='p';$('#wrdi'+k).textContent=st.size?st.size+' '+(st.size==1?'جزء':'أجزاء')+' = '+pg+' صفحة (حسب صفحات المصحف الفعلية)':''}
function wrdOpen(k){const g=$('#wrdg'+k);if(!g)return;g.style.display=g.style.display=='none'?'block':'none';if(g.style.display=='block')g.innerHTML=wrdGrid(k)}
function wrdForm(){wrdS={t:new Set(),b:new Set()};const W=S.wrd,c=W?wrdCalc():null;
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">الورد اليومي</b><button type="button" class="g" onclick="${W?'wrdEdit=0;draw()':"go('home')"}">رجوع</button></div>
 <div class="c"><div class="m">كم صفحة تريد حفظها بالمجموع؟</div><div class="row" style="flex-wrap:nowrap;gap:6px"><input id="wrdt" type="number" inputmode="decimal" min="1" step="0.5" value="${W?wrdPg(W.total):604}" style="flex:1;margin:0;min-width:0"><select id="wrdtu" style="width:auto;margin:0">${wrdUn()}</select></div><div class="m" style="color:var(--pri);cursor:pointer;margin-top:4px" onclick="wrdOpen('t')">▾ أو اختر أجزاء محددة</div><div id="wrdgt" style="display:none;margin:6px 0"></div><div class="m" id="wrdit"></div>
 <div class="m">كم صفحة حفظت حتى الآن؟</div><div class="row" style="flex-wrap:nowrap;gap:6px"><input id="wrdb" type="number" inputmode="decimal" min="0" step="0.5" value="${W?wrdPg(W.base):0}" placeholder="مثال: 5" style="flex:1;margin:0;min-width:0"><select id="wrdbu" style="width:auto;margin:0">${wrdUn()}</select></div><div class="m" style="color:var(--pri);cursor:pointer;margin-top:4px" onclick="wrdOpen('b')">▾ أو اختر الأجزاء التي حفظتها</div><div id="wrdgb" style="display:none;margin:6px 0"></div><div class="m" id="wrdib"></div>
 <div class="m" style="margin-top:6px">الجزء = 20 صفحة تقريباً، والحزب = 10 صفحات (و30 جزءاً = المصحف كاملاً 604 صفحة)</div><div class="m">موعد إنهاء الحفظ</div><input id="wrdd" type="date" value="${W?W.due:''}">
 <div style="margin:6px 0">${[['6 أشهر',6],['سنة',12],['سنتان',24],['3 سنوات',36]].map(([t,m])=>`<span class="chip" onclick="wrdQ(${m})">${t}</span>`).join('')}</div>
 <button type="button" onclick="wrdSave()" style="width:100%;margin-top:10px">${W?'حفظ التعديل':'احسب وردي وابدأ'}</button></div>`}
/* ---------- ربط الورد بالمهام: «إضافة إلى المهام» و«تم» متزامنان في الاتجاهين ---------- */
const wrdTk=()=>(S.tasks||[]).find(t=>t.wr&&t.wd==ymd(new Date()));
function wrdTask(){const c=wrdCalc();if(!c||c.fin||c.paused)return;if(wrdTk()){toast('الورد موجود في مهامك');return}
 const need=Math.max(0,c.daily-c.dToday);if(need<=0){toast('أتممت ورد اليوم');return}
 const q=wrdJz(c);let pg=null,s='ورد اليوم • '+wrdTxt(need);
 if(q&&!q.fin){const a=q.from.p,b=Math.min(q.to.p,a+39);pg=[];for(let i=a;i<=b;i++)pg.push(i);s='ورد اليوم • '+wrdRng(q)}
 const t={id:S.id++,s,j:0,tm:null,a:1,b:1,type:'حفظ',stage:0,next:new Date().toISOString(),g:1,wr:1,wd:ymd(new Date()),wl:need};if(pg)t.pg=pg;
 S.tasks.push(t);save();toast('أُضيف ورد اليوم إلى مهامك');draw()}
function wrdTaskDel(){const t=wrdTk();if(!t)return;S.tasks=S.tasks.filter(x=>x.id!=t.id);save();draw()}
function wrdTaskDone(){const t=wrdTk();if(t)done(t.id,'mastered')}
function wrdOnDone(t,n){const W=S.wrd;if(!W||!W.log)return;const c=wrdCalc(),l=Math.min(t.wl||0,c?c.rem:0);if(l>0)W.log.push({id:S.id++,d:ymd(n),l,tid:t.id})}
function wrdRing(p,sz,w){const r=(sz-w)/2,C=2*Math.PI*r,m=sz/2;return `<svg class="wxr" width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${m}" cy="${m}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".16" stroke-width="${w}"/><circle cx="${m}" cy="${m}" r="${r}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C*Math.max(0,Math.min(100,p))/100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${m} ${m})"/></svg><b class="wxp">${p}<small>%</small></b>`}
function wrdPage(){const c=wrdCalc();if(!c||wrdEdit)return wrdForm();
 const W=c.W,q=wrdJz(c),tk=wrdTk(),dayOk=!c.fin&&!c.paused&&!((c.late||c.days<=0)&&!c.fix),doneT=dayOk&&c.dToday>=c.daily,
  top=`<div class="wxt"><b>الورد اليومي</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>`;
 let act='';
 if(c.fin)act=`<div class="wxs ok">🎉 ما شاء الله، أتممت هدف الحفظ</div>`;
 else if(c.paused)act=`<div class="wxs">🌴 اليوم إجازة، يعود وردك بعدها: ${wrdTxt(c.daily)}</div>`;
 else if(!dayOk)act=`<div class="wxs bad">${c.late?'انتهى الموعد الذي حددته، عدّل الخطة بموعد جديد':'لا توجد أيام حفظ قبل الموعد، عدّل الخطة'}</div>`;
 else if(doneT)act=`<div class="wxs ok">✅ أتممت ورد اليوم، بارك الله فيك</div>`;
 else if(tk)act=`<div class="wxs">📌 ورد اليوم في مهامك</div><div class="wxa"><button type="button" onclick="wrdTaskDone()">✅ تم</button><button type="button" class="g" onclick="wrdTaskDel()">إزالة من المهام</button></div>`;
 else act=`<div class="wxa"><button type="button" onclick="wrdTask()">➕ أضف الصفحة إلى المهام</button><button type="button" class="g" onclick="wrdAddT()">✅ أنجزت وردي</button></div>`;
 const sel=`<select onchange="wrdSetJz(this.value)" class="wxsel">${W.cj?'':'<option value="0">اختر الجزء</option>'}${[...Array(30)].map((_,i)=>`<option value="${i+1}" ${W.cj==i+1?'selected':''}>الجزء ${i+1}</option>`).join('')}</select>`;
 const hero=q?`<div class="wxh"><div class="wxhd"><span>📖 الجزء الذي أحفظه</span>${sel}</div>
  <div class="wxhb"><div class="wxrg">${wrdRing(q.pct,112,11)}</div><div class="wxhi">${q.fin?`<b class="wxbig">أتممت الجزء ${q.j} 🎉</b><div class="m">اختر الجزء التالي من القائمة</div>`:`<div class="m">وردك اليوم</div><b class="wxbig">${wrdRng(q)}</b><div class="m">${wrdTxt(Math.max(0,c.daily-c.dToday))} متبقية${c.dToday?' • أنجزت '+wrdTxt(c.dToday):''}</div>`}</div></div>
  <div class="wxm"><span>حفظت <b>${wrdPg(q.done)}</b> من <b>${wrdPg(q.L)}</b> صفحة</span>${q.fin?'':`<span>المتبقي ${wrdTxt(q.rem)}${q.end?' • ينتهي '+ymd(q.end):''}</span>`}</div>${act}
  <details class="wxd"><summary>تعديل ما حفظته من الجزء</summary><div class="row" style="flex-wrap:nowrap;gap:6px;margin-top:8px;align-items:center"><span class="m">حفظت منه:</span><input id="wrjb" type="number" inputmode="decimal" step="0.5" min="0" value="${wrdPg(q.done)}" style="flex:1;margin:0;min-width:0"><span class="m">صفحة</span><button type="button" class="g" onclick="wrdJzDone()">تحديث</button></div></details></div>`
  :`<div class="wxh"><div class="wxhd"><span>📖 الجزء الذي أحفظه</span>${sel}</div><div class="m" style="margin:8px 0">اختر الجزء الذي تحفظه الآن ليحسب التطبيق صفحاتك اليومية وما بقي لإنهائه.</div>${act}</div>`;
 const eta=c.fix&&c.eta?`<div class="wxl"><span>بهذا الورد تنهي في</span><b>${ymd(c.eta)}</b></div>`:'';
 const hist=W.log.slice(-5).reverse().map(x=>`<div class="wxl"><span>${x.d}</span><b>${wrdTxt(x.l)}</b></div>`).join('');
 const prog=`<div class="wxc"><div class="wxct"><b>🕌 إنجاز حفظ القرآن</b></div>
  <div class="wxhb"><div class="wxrg wxs2">${wrdRing(c.pct,96,10)}</div><div class="wxhi"><div class="wxbig2">${wrdPg(c.done)} <small>من ${wrdPg(c.tot)} صفحة</small></div><div class="m">المتبقي ${wrdTxt(c.rem)} • ${c.days} يوم حفظ</div><div class="m">موعد الإنهاء ${W.due}</div></div></div>${eta}
  <div class="row" style="flex-wrap:nowrap;gap:8px;margin-top:10px;align-items:center"><span class="m" style="white-space:nowrap">مقدار الورد:</span><select onchange="wrdFix(this.value)" style="margin:0">${WRX.map(x=>`<option value="${x[0]}" ${x[0]==c.fix?'selected':''}>${x[1]}</option>`).join('')}</select></div>
  ${c.fin||!dayOk?'':`<details class="wxd"><summary>تسجيل حفظ يدوي</summary><div class="row" style="gap:6px;margin-top:8px"><button type="button" class="g" onclick="wrdAdd(${WRL})">+ صفحة</button><button type="button" class="g" onclick="wrdAdd(${WRL/2|0})">+ نصف صفحة</button></div><div class="row" style="flex-wrap:nowrap;gap:6px;margin-top:8px"><input id="wrdc" type="number" inputmode="decimal" step="0.5" min="0" placeholder="كمية أخرى" style="flex:1;margin:0;min-width:0"><select id="wrdcu" style="width:auto;margin:0">${wrdUn()}</select><button type="button" class="g" onclick="wrdCustom()">إضافة</button></div></details>`}
  ${hist?`<details class="wxd"><summary>آخر التسجيلات</summary>${hist}<button type="button" class="g" style="margin-top:8px;padding:4px 10px" onclick="wrdUndo()">↩ تراجع عن الأخير</button></details>`:''}</div>`;
 return `<div class="wx">${top}${hero}${prog}<div class="row" style="padding:0 14px;gap:6px"><button type="button" class="g" style="flex:1" onclick="wrdEdit=1;draw()">تعديل الخطة</button><button type="button" class="g" style="flex:1" onclick="wrdReset()">حذف الخطة</button></div></div>`}
/* ---------- الجزء الذي أحفظه الآن: مربوط بالورد، يعرض صفحات اليوم والمتبقي لإنهاء الجزء ---------- */
function wrdJz(c){const W=c&&c.W,j=W&&W.cj;if(!j||typeof exPages!='function')return null;const L=exPages(j)*WRL,at=Math.min(W.cjat||0,W.log.length),td=ymd(new Date()),sm=a=>a.reduce((q,x)=>q+x.l,0),lg=W.log.slice(at),
 all=Math.max(0,(W.cjb||0)+sm(lg)),tL=sm(lg.filter(x=>x.d==td)),before=Math.min(L,Math.max(0,all-tL)),done=Math.min(L,all),rem=L-done,daily=c.daily||0;
 let days=0,end=null;if(daily>0&&rem>0){days=Math.ceil(rem/daily);const d=new Date();d.setHours(0,0,0,0);let n=0;for(let i=0;i<20000;i++){if(!wrdPz(d,W)){n++;if(n>=days)break}d.setDate(d.getDate()+1)}end=d}
 const pos=l=>({p:exLo(j)+Math.floor(l/WRL),r:l%WRL+1}),e=Math.min(L,before+Math.max(daily,tL));
 return{j,L,done,rem,tL,days,end,pct:Math.round(done/L*100),from:pos(Math.min(before,L-1)),to:pos(Math.max(0,Math.min(L,e)-1)),fin:rem<=0}}
function wrdRng(q){const a=q.from,b=q.to;return a.p==b.p&&a.r==b.r?'صفحة '+a.p+' سطر '+a.r:'من صفحة '+a.p+' (سطر '+a.r+') إلى صفحة '+b.p+' (سطر '+b.r+')'}
function wrdSetJz(v){const W=wrdG();if(!W)return;W.cj=+v||0;W.cjb=0;W.cjat=W.log.length;save();draw()}
function wrdJzDone(){const W=wrdG(),q=W&&wrdJz(wrdCalc());if(!q)return;const v=wrdLn(wrdPgOf($('#wrjb').value,'p'));W.cjb=Math.min(q.L,v)-(q.done-(W.cjb||0));save();toast('تم التحديث');draw()}
function wrdJzCard(c){const W=c&&c.W;if(!W)return '';const q=wrdJz(c),sel=`<select onchange="wrdSetJz(this.value)" style="margin:0">${W.cj?'':'<option value="0">اختر الجزء</option>'}${[...Array(30)].map((_,i)=>`<option value="${i+1}" ${W.cj==i+1?'selected':''}>الجزء ${i+1}</option>`).join('')}</select>`;
 let b='';if(!q)b=`<div class="m" style="margin:6px 0">اختر الجزء الذي تحفظه الآن ليحسب التطبيق صفحاتك اليومية وما بقي لإنهائه.</div>`;
 else{b=`<div style="text-align:center">${q.fin?`<b style="font-size:19px;display:block;margin:8px 0">ما شاء الله، أتممت الجزء ${q.j} 🎉</b><div class="m">اختر الجزء التالي من القائمة أعلاه.</div>`:`<div class="m" style="margin-top:8px">وردك اليوم من الجزء ${q.j}</div><b style="font-size:17px;display:block;margin:4px 0;line-height:1.8">${wrdRng(q)}</b><div class="m">أنجزت اليوم ${wrdTxt(q.tL)}</div>`}
 <div style="background:var(--bd);border-radius:10px;height:12px;margin-top:12px;overflow:hidden"><div style="width:${q.pct}%;height:100%;background:var(--pri)"></div></div>
 <div class="m" style="margin-top:6px">حفظت ${wrdPg(q.done)} من ${wrdPg(q.L)} صفحة من الجزء (${q.pct}%)</div>${q.fin?'':`<div class="m" style="margin-top:4px">المتبقي ${wrdTxt(q.rem)}${q.end?' • ينتهي الجزء في '+ymd(q.end)+' ('+q.days+' يوم حفظ)':''}</div>`}</div>
 <div class="row" style="flex-wrap:nowrap;gap:6px;margin-top:10px;align-items:center"><span class="m" style="white-space:nowrap">حفظت منه:</span><input id="wrjb" type="number" inputmode="decimal" step="0.5" min="0" value="${wrdPg(q.done)}" style="flex:1;margin:0;min-width:0"><span class="m">صفحة</span><button type="button" class="g" onclick="wrdJzDone()">تحديث</button></div>`}
 return `<div class="c"><div class="row sp" style="flex-wrap:nowrap;gap:8px"><b style="white-space:nowrap">📖 الجزء الذي أحفظه</b>${sel}</div>${b}</div>`}
/* ---------- نسبة المراجعة مع الورد + إجازة الورد ---------- */
const WRR=[[0,'بدون'],[1,'1 : 1 (راجع بمقدار ما تحفظ)'],[2,'2 : 1 (ضعف الحفظ)'],[3,'3 : 1 (ثلاثة أضعاف)']];
function wrdSetRr(v){const W=wrdG();if(!W)return;W.rr=+v||0;save();draw()}
function wrdRr(c){const W=c.W,k=W.rr||0,sh={1:'نصف',2:'ثلثا',3:'ثلاثة أرباع'}[k];
 return `<div class="row" style="flex-wrap:nowrap;gap:8px;margin-top:8px;align-items:center"><span class="m" style="white-space:nowrap">المراجعة مع الورد:</span><select onchange="wrdSetRr(this.value)" style="margin:0">${WRR.map(x=>`<option value="${x[0]}" ${x[0]==k?'selected':''}>${x[1]}</option>`).join('')}</select></div>${k&&!c.fin&&!c.paused&&c.daily?`<div class="c" style="margin:10px 0 0;background:transparent;border-style:dashed"><div class="row sp"><span>📖 حفظ جديد</span><b>${wrdTxt(c.daily)}</b></div><div class="row sp"><span>🔁 مراجعة</span><b>${wrdTxt(Math.round(c.daily*k))}</b></div><div class="row sp" style="border-top:1px solid var(--bd);margin-top:4px;padding-top:4px"><span>المجموع</span><b>${wrdTxt(Math.round(c.daily*(1+k)))}</b></div><div class="m" style="margin-top:4px">${sh} الجلسة مراجعة. افتح جدول المراجعة لتعرف ما تراجعه.</div><button type="button" class="g" style="width:100%;margin-top:6px" onclick="go('rv')">🗓 جدول المراجعة</button></div>`:''}`}
function wrdPzCard(c){const W=c&&c.W;if(!W)return '';const t=ymd(new Date()),L=(W.pz||[]).filter(p=>p.b>=t).sort((x,y)=>x.a.localeCompare(y.a));
 return `<div class="c"><b>🌴 إجازة الورد</b><div class="m" style="margin:4px 0">للسفر أو المرض أو رمضان: تُستثنى هذه الأيام ويُعاد حساب وردك على الأيام المتبقية.</div><div class="row" style="flex-wrap:nowrap;gap:6px"><input id="wrpa" type="date" style="flex:1;margin:0;min-width:0"><input id="wrpb" type="date" style="flex:1;margin:0;min-width:0"></div><div class="m" style="margin-top:4px">من تاريخ إلى تاريخ (النهاية اختيارية ليوم واحد)</div><div class="row" style="margin-top:8px;gap:6px"><button type="button" style="flex:1" onclick="wrdPzAdd()">إضافة إجازة</button><button type="button" class="g" style="flex:1" onclick="wrdPzToday()">إجازة اليوم فقط</button></div>${L.map(p=>`<div class="row sp" style="padding:6px 0;border-top:1px solid var(--bd)"><span class="m">${p.a==p.b?p.a:p.a+' ← '+p.b}</span><button type="button" class="g" style="padding:2px 10px" onclick="wrdPzDel(${p.id})">حذف</button></div>`).join('')}</div>`}
function wrdPzPush(a,b){const W=wrdG();if(!W)return;(W.pz=W.pz||[]).push({id:S.id++,a,b});save();toast('تمت إضافة الإجازة');draw()}
function wrdPzAdd(){const a=$('#wrpa').value,b=$('#wrpb').value||a;if(!a){toast('اختر تاريخ بداية الإجازة');return}if(b<a){toast('تاريخ النهاية قبل البداية');return}wrdPzPush(a,b)}
function wrdPzToday(){const t=ymd(new Date());wrdPzPush(t,t)}
function wrdPzDel(id){const W=wrdG();if(!W)return;W.pz=(W.pz||[]).filter(p=>p.id!=id);save();draw()}

/* ---------- خريطة الأجزاء: لون لكل جزء حسب دورة مراجعتك ---------- */
const JMC={'0':['#8a948f','لم يُحفظ'],'1':['#1565c0','قيد الحفظ'],g:['#2e7d32','ضمن دورة مراجعتك'],y:['#f9a825','تأخر قليلاً عن دورتك'],r:['#c62828','تأخر كثيراً أو لم يُراجع بعد']};
const jmM=j=>{const m=(S.jm||{})[j];return m!==undefined?m:(((S.juz||{})[j]||{}).n>0?2:0)};
function jmDays(j){const J=(S.juz||{})[j]||{};return J.last?Math.floor((Date.now()-new Date(J.last))/864e5):null}
function jmBase(j){const L=rvLast(j);if(L)return L;const a=(S.jma||{})[j];return a?rvDay(new Date(a)):null}
const jmAge=j=>{const b=jmBase(j);return b?Math.round((rvDay(new Date())-b)/864e5):null};
function jmSt(j){const m=jmM(j);if(m==0)return '0';if(m==1)return '1';return 'g'}
function jmPage(){const st=[...Array(30)].map((_,i)=>jmSt(i+1)),cnt=k=>st.filter(x=>x==k).length,mem=st.filter(x=>'gyr'.includes(x)).length,PL=rvPlan(30),nxd=j=>PL.findIndex((r,i)=>r.juz.includes(j)&&(i>0||!PL[0].done.includes(j)));
 const tile=j=>{const k=st[j-1],c=JMC[k][0],x=k=='g'?nxd(j):-1,sm=k=='0'||k=='1'?JMC[k][1]:x<0?'—':x==0?'اليوم':x==1?'غداً':'بعد '+x+' ي';
  return `<div class="exj" style="border-color:${c};background:color-mix(in srgb,${c} 18%,transparent);cursor:pointer;min-height:62px;padding:8px 0" onclick="jmOpen(${j})"><b style="font-size:18px">${j}</b><small style="font-size:10px;opacity:.85">${sm}</small></div>`};
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">خريطة الأجزاء</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>
 <div class="c"><div class="row" style="gap:12px"><div style="flex:1;text-align:center">محفوظ<br><b style="font-size:22px">${mem}</b> <span class="m">من 30</span></div><div style="flex:1;text-align:center">للمراجعة اليوم<br><b style="font-size:22px">${rvDue().length}</b></div></div></div>
 <div class="c"><div class="exg">${[...Array(30)].map((_,i)=>tile(i+1)).join('')}</div>
 <div style="margin-top:10px">${['0','1','g'].map(k=>`<div class="m" style="padding:2px 0"><span style="display:inline-block;width:12px;height:12px;border-radius:4px;background:${JMC[k][0]};vertical-align:middle;margin-inline-end:6px"></span>${JMC[k][1]}</div>`).join('')}</div></div>
 <div class="m" style="margin:0 16px">اضغط على جزء لتحديد حالته. الأجزاء التي تحددها «محفوظة» تدخل خطة المراجعة الشهرية، وكل مراجعة تسجّلها تُحتسب في جدول الأجزاء.</div>`}
function jmOpen(j){const k=jmSt(j),m=jmM(j),J=(S.juz||{})[j]||{},d=jmDays(j),b=(v,t)=>`<button type="button" class="${m==v?'':'g'}" style="flex:1;padding:8px 4px" onclick="jmSet(${j},${v})">${t}</button>`;
 let nx='';if(m==2){const P=rvPlan(30),r=P.find((x,i)=>x.juz.includes(j)&&(i>0||!P[0].done.includes(j)));nx=r?' • موعده في الخطة: '+(r===P[0]?'اليوم':ymd(r.d)):''}
 $('#sh').innerHTML=shW(`<b>الجزء ${j}</b><div class="m" style="margin:6px 0">${exPages(j)} صفحة • ${JMC[k][1]}${J.n?' • '+J.n+' مراجعة':''}${d!==null?' • آخر مراجعة '+(d==0?'اليوم':'قبل '+d+' يوم'):''}${nx}</div><div class="row" style="gap:6px;flex-wrap:nowrap">${b(0,'لم يُحفظ')}${b(1,'قيد الحفظ')}${b(2,'محفوظ')}</div>${m==2?`<button type="button" onclick="jmRev(${j})" style="width:100%;margin-top:10px">✅ سجّلت مراجعته اليوم</button>`:''}<button type="button" class="g" onclick="$('#sh').innerHTML=''" style="width:100%;margin-top:6px">إغلاق</button>`)}
function jmSet(j,v){S.jm=S.jm||{};S.jm[j]=v;if(v==2&&!(S.jma||{})[j]){S.jma=S.jma||{};S.jma[j]=new Date().toISOString()}save();draw();jmOpen(j)}
function jmRev(j){jAdd(j,1);$('#sh').innerHTML='';toast('سُجّلت مراجعة الجزء '+j);draw()}

/* ---------- أيام النشاط (تُستعمل في تقرير المعلم) ---------- */
const wkAct=()=>{const a=new Set();(S.logs||[]).forEach(l=>l.date&&a.add(l.date));((S.wrd||{}).log||[]).forEach(x=>a.add(x.d));Object.values(S.juz||{}).forEach(j=>(j.h||[]).forEach(h=>a.add(new Date(h).toLocaleDateString('en-CA'))));return a};
function wkRun(){const A=wkAct();if(!A.size)return{cur:0,best:0};const t=new Date();t.setHours(0,0,0,0);const end=A.has(ymd(t))?t:new Date(t-864e5),d=new Date([...A].sort()[0]+'T00:00:00');let run=0,best=0;
 for(let i=0;d<=end&&i<9000;i++){if(A.has(ymd(d))){run++;best=Math.max(best,run)}else run=0;d.setDate(d.getDate()+1)}return{cur:run,best}}

/* ---------- التقرير الأسبوعي للمعلم (آخر 7 أيام) ---------- */
function repWk(T,H,K){const t=new Date();t.setHours(0,0,0,0);const days=[...Array(7)].map((_,i)=>{const d=new Date(t);d.setDate(t.getDate()-6+i);return d}),ks=new Set(days.map(ymd)),A=wkAct(),act=days.filter(d=>A.has(ymd(d))).length,
 arc=(S.arc||[]).filter(a=>a.en&&ks.has(ymd(new Date(a.en)))).sort((a,b)=>String(a.en).localeCompare(String(b.en))),
 W=S.wrd,lines=W?(W.log||[]).filter(x=>ks.has(x.d)).reduce((a,x)=>a+x.l,0):0,run=wkRun(),
 mist={};(S.mist||[]).filter(m=>ks.has(m.d)).forEach(m=>mist[m.type]=(mist[m.type]||0)+1);
 const st=[...Array(30)].map((_,i)=>jmSt(i+1)),need=st.map((x,i)=>(x=='r'||x=='y')?i+1:0).filter(Boolean);
 let o=H('الفترة: '+ymd(days[0])+' إلى '+ymd(days[6]))+K([['أيام النشاط',act+' / 7'],['مهام منجزة',arc.length],['حفظ جديد',lines?wrdTxt(lines):'—'],['أيام متتالية',run.cur]]);
 if(W){const c=wrdCalc();if(c)o+=H('خطة الحفظ')+K([['النسبة المنجزة',c.pct+'%'],['المحفوظ',wrdPg(c.done)+' صفحة'],['المتبقي',wrdPg(c.rem)+' صفحة'],['موعد الإنهاء',W.due]])}
 o+=H('ما أُنجز هذا الأسبوع')+(arc.length?T(['التاريخ','المهمة','النوع','التقييم'],arc.map(a=>[ymd(new Date(a.en)),esc(a.name)+(a.sub?' • '+esc(a.sub):''),arTy(a)||'—',(BADGE[a.r]||['','—'])[1]])):'<div style="font-size:12px;color:#555">لا مهام مسجّلة هذا الأسبوع.</div>');
 o+=H('حالة الأجزاء')+K([['محفوظ',st.filter(x=>'gyr'.includes(x)).length+' / 30'],['قيد الحفظ',st.filter(x=>x=='1').length],['يحتاج مراجعة',need.length]])+(need.length?'<div style="font-size:12px;color:#555">أجزاء تحتاج مراجعة: '+need.join('، ')+'</div>':'');
 const mk=Object.keys(mist);if(mk.length)o+=H('الأخطاء المسجّلة')+T(['النوع','العدد'],mk.map(k=>[esc(k),mist[k]]));
 return o}

/* ---------- الصفحات الصعبة: تتكرر مراجعتها كل يومين ---------- */
const hpG=()=>S.hp=S.hp||{};
const jzOf=p=>EXJ.filter(x=>x<=p).length;
const hpDays=h=>h.l?Math.round((rvDay(new Date())-rvDay(new Date(h.l)))/864e5):null;
const hpDue=()=>Object.keys(hpG()).map(Number).filter(p=>{const d=hpDays(hpG()[p]);return d===null||d>=2});
const hpCard=()=>{const n=hpDue().length;return n?`<div class="c" onclick="go('hp')" style="cursor:pointer;border-color:var(--bad)"><div class="row sp"><b>📌 الصفحات الصعبة</b><span class="ch">${svg('chev')}</span></div><div class="m">${n} ${n==1?'صفحة':'صفحات'} تحتاج مراجعة اليوم</div></div>`:''};
function hpAdd(){const v=String($('#hpi').value||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)),ps=[...new Set((v.match(/\d+/g)||[]).map(Number).filter(p=>p>=1&&p<=604))];
 if(!ps.length){toast('اكتب رقم صفحة من 1 إلى 604');return}const H=hpG();let n=0;ps.forEach(p=>{if(!H[p]){H[p]={a:new Date().toISOString(),l:null,n:0};n++}});save();toast(n?'أُضيفت '+n+(n==1?' صفحة':' صفحات'):'الصفحات موجودة في القائمة');draw()}
function hpRev(p){const h=hpG()[p];if(!h)return;h.l=new Date().toISOString();h.n=(h.n||0)+1;save();toast('سُجّلت مراجعة صفحة '+p);draw()}
function hpDel(p){delete hpG()[p];save();draw()}
function hpTask(p){if((S.tasks||[]).some(t=>!t.arch&&(t.pg||[]).includes(p)&&t.type=='مراجعة')){toast('المراجعة موجودة في مهامك');return}
 S.tasks.push({id:S.id++,s:'صفحة '+p,j:0,pg:[p],tm:null,a:1,b:1,type:'مراجعة',stage:0,next:new Date().toISOString()});save();toast('أُضيفت إلى مهام اليوم');draw()}
function hpPage(){const H=hpG(),ks=Object.keys(H).map(Number);
 const key=p=>{const d=hpDays(H[p]);return[d===null||d>=2?0:1,H[p].l?new Date(H[p].l).getTime():0,p]};
 ks.sort((a,b)=>{const x=key(a),y=key(b);return x[0]-y[0]||x[1]-y[1]||x[2]-y[2]});
 const row=p=>{const h=H[p],d=hpDays(h),due=d===null||d>=2;
  return `<div class="c" style="${due?'border-color:var(--bad)':''}"><div class="row sp" style="flex-wrap:nowrap"><div><b>صفحة ${p}</b><div class="m">${exSur(p)} • الجزء ${jzOf(p)}</div></div>${due?'<span class="m" style="color:var(--bad);font-weight:700">مستحقة اليوم</span>':'<span class="m">مراجَعة</span>'}</div><div class="m" style="margin-top:4px">${d===null?'لم تُراجع بعد':'آخر مراجعة '+(d==0?'اليوم':'قبل '+d+' يوم')} • ${h.n||0} مراجعة</div>
  <div class="row" style="margin-top:8px;gap:6px"><button type="button" style="flex:1" onclick="hpRev(${p})">✅ راجعتها</button><button type="button" class="g" onclick="hpTask(${p})">➕ مهمة</button><button type="button" class="g" onclick="ask('إزالة صفحة ${p} من الصفحات الصعبة؟',()=>hpDel(${p}),'نعم، أزل')">لم تعد صعبة</button></div></div>`};
 const n=hpDue().length;
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">الصفحات الصعبة</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>
 <div class="c"><b>أضف صفحات تجد صعوبة فيها</b><div class="row" style="flex-wrap:nowrap;gap:6px;margin-top:8px"><input id="hpi" inputmode="numeric" placeholder="رقم الصفحة، أو عدة أرقام: 52، 120، 301" autocomplete="off" style="flex:1;margin:0;min-width:0"><button type="button" onclick="hpAdd()">إضافة</button></div>
 <div class="m" style="margin-top:6px">تظهر الصفحة هنا وتتكرر مراجعتها كل يومين، أكثر من الجدول العادي. اضغط «لم تعد صعبة» عندما تتقنها.</div></div>
 ${ks.length?`<div class="m" style="margin:0 16px">${ks.length} ${ks.length==1?'صفحة':'صفحات'} • ${n?n+' مستحقة اليوم':'لا شيء مستحق اليوم، بارك الله فيك 🌿'}</div>${ks.map(row).join('')}`:'<div class="c m">لا صفحات صعبة بعد. أضف أول صفحة من الخانة أعلاه.</div>'}`}

Object.assign(EN,{'➕ إضافة إلى المهام':'➕ Add to tasks','المراجعة موجودة في مهامك':'The review is already in your tasks'});

/* ---------- التذكيرات: تظهر عادياً، ويمكن إخفاؤها واستعادتها بالسحب ---------- */
let remOpen=0,remY=null;
function remHomeHtml(){const L=(S.rem||[]).filter(r=>r.hm).sort((a,b)=>a.at.localeCompare(b.at));if(!L.length)return '';
 return `<div class="c"><b>🔔 تذكيراتي</b>${L.map(r=>{const t=new Date(r.at);return `<div class="row" style="flex-wrap:nowrap;gap:8px;padding:7px 0;border-top:1px solid var(--bd)"><div style="flex:1;min-width:0"><div style="${r.done?'color:var(--mut)':''}">${esc(r.t)}</div><div class="m">${D[t.getDay()]} • ${ymd(t)} • ${hm(t)}${r.done?' • ✅':''}</div></div><button type="button" class="g" style="padding:2px 9px" onclick="remHm(${r.id})">×</button></div>`}).join('')}</div>`}
function remHm(id){const r=(S.rem||[]).find(x=>x.id==id);if(!r)return;r.hm=r.hm?0:1;save();draw();toast(r.hm?'أُضيف لتذكيرات الواجهة (اسحب الواجهة لتحت لتراه)':'أُزيل من تذكيرات الواجهة')}
/* عدد التذكيرات التي تحتاج تنفيذاً: «تذكيراتي» = كل تذكير لم يُنجز، وكل بطاقة أخرى (أهداف، صلاة، ورد، ختمة، صفحات صعبة، مراجعة) = واحد لكل بطاقة */
function remCount(){const off=S.remOff||{};let n=(S.rem||[]).filter(r=>r.hm&&!r.done).length;
 REM_SRC.filter(x=>!off[x[0]]).forEach(x=>{const h=x[2]();if(h)n+=Math.max(1,(String(h).match(/<div class="c[ "]/g)||[]).length)});return n}
/* جرس صغير بجانب الساعة والاسم بالرقم: يُحدَّث بعد كل رسم (مؤجّلاً ومجمّعاً) وكل دقيقة. الضغطة الأولى تفتح قائمة التذكيرات والثانية تطويها */
let remBT=0,remPopO=0;
/* يحجز مكان الساعة والاسم (#dtb) في الهيدر كي يتوسّط الجرس المسافة الفارغة بين اسم التطبيق والساعة (هوامش auto) */
function remHdFit(){try{const hd=document.querySelector('header'),d=$('#dtb'),dn=$('#dan');if(!hd||!d)return;const m=hd.firstElementChild,br=hd.querySelector('.brand'),W=hd.clientWidth||innerWidth;
  if(dn&&m&&br){const av=W-14-m.offsetWidth-br.offsetWidth-18-40-24;dn.style.maxWidth=Math.max(56,Math.min(130,av-8))+'px'}
  hd.style.setProperty('--hde',Math.round(d.offsetWidth+20)+'px')}catch(e){dbg(e)}}
addEventListener('resize',()=>remHdFit());
function remBellUi(){if(remBT)return;remBT=setTimeout(()=>{remBT=0;try{const hd=document.querySelector('header');if(!hd)return;let b=$('#hdBell');
  if(!b){b=document.createElement('button');b.id='hdBell';b.type='button';b.className='hdbell';b.onclick=remBell;const br=hd.querySelector('.brand');br?br.after(b):hd.appendChild(b);try{new ResizeObserver(()=>remHdFit()).observe($('#dtb'))}catch(e){dbg(e)}}remHdFit();
  const n=remCount(),k=n+'|'+S.lang;if(b._k!==k){b._k=k;b.innerHTML=svg('bell')+(n?`<i>${n>9?'9+':n}</i>`:'');b.classList.toggle('z',!n);b.setAttribute('aria-label',trL('التذكيرات')+(n?' ('+n+')':''))}
  if(remPopO)remPopUi()}catch(e){dbg(e)}},120)}
function remPopHtml(){const off=S.remOff||{},cs=[remHomeHtml(),...REM_SRC.filter(x=>!off[x[0]]).map(x=>x[2]())].filter(Boolean);
 return cs.length?cs.join(''):'<div class="m" style="text-align:center;padding:22px 8px">لا توجد تذكيرات تحتاج تنفيذاً الآن</div>'}
function remPopUi(){let p=$('#remPop');if(!p){p=document.createElement('div');p.id='remPop';p.setAttribute('role','dialog');p.hidden=true;document.body.appendChild(p)}
 const hd=document.querySelector('header'),hb=hd?hd.getBoundingClientRect().bottom:56,sc=p.scrollTop,h=`<div class="rph"><b>${svg('bell')} التذكيرات</b><button type="button" class="g" onclick="remPopClose()" aria-label="إغلاق">×</button></div>`+remPopHtml();
 p.style.top=Math.round(Math.max(hb,0)+4)+'px';if(p._h!==h+'|'+S.lang){p._h=h+'|'+S.lang;p.innerHTML=h;p.scrollTop=sc}}
function remPopOpen(){remPopUi();const p=$('#remPop'),b=$('#hdBell');remPopO=1;p.hidden=false;void p.offsetWidth;p.classList.add('on');if(b){b.classList.add('open');b.setAttribute('aria-expanded','true')}}
function remPopClose(){const p=$('#remPop'),b=$('#hdBell');remPopO=0;if(b){b.classList.remove('open');b.setAttribute('aria-expanded','false')}if(!p)return;p.classList.remove('on');setTimeout(()=>{if(!remPopO)p.hidden=true},190)}
function remBell(){if(remPopO){remPopClose();return}if(remOpen&&tab=='home'){remHide();return}remPopOpen()}
document.addEventListener('pointerdown',e=>{if(remPopO&&!e.target.closest('#remPop,#hdBell'))remPopClose()},true);
setInterval(()=>{if(!document.hidden)remBellUi()},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)remBellUi()});
function remBox(){const off=S.remOff||{},cs=[remHomeHtml(),...REM_SRC.filter(x=>!off[x[0]]).map(x=>x[2]())].filter(Boolean);if(!cs.length)return '';
 if(!remOpen)return `<div id="remP" style="position:relative;height:0"><div id="remS" style="position:absolute;left:0;right:0;bottom:12px;height:56px;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:0 14px;border-radius:16px;background:color-mix(in srgb,var(--bd) 38%,transparent);border:1px solid color-mix(in srgb,var(--bd) 55%,transparent);opacity:0;pointer-events:none"><span id="remA" style="width:28px;height:28px;border-radius:50%;background:color-mix(in srgb,var(--pri) 45%,transparent);color:var(--tx);display:flex;align-items:center;justify-content:center;flex:none;font-size:14px;transition:transform .2s">⬇</span><span id="remT" style="flex:1;text-align:center;font-weight:600;font-size:14px;opacity:.8">اسحب لعرض التذكيرات (${remCount()||cs.length})</span></div></div>`;
 return `<div id="remC" style="display:flow-root">${cs.join('')}<button type="button" class="g" onclick="remHide()" style="width:100%;margin:0 0 10px;padding:8px">إخفاء التذكيرات</button></div>`}
/* سحب الواجهة لتحت يُظهر التذكيرات: الحركة بـ transform فقط (سلسة)، والتحديث يتعطل حتى تُفتح */
let remD=null,remRaf=0;const REM_T=60,REM_MAX=84;
function remPullOk(){return tab=='home'&&!remOpen&&!$('#sh').innerHTML&&$('#remP')&&(window.scrollY||0)<=0}
function remPaint(){remRaf=0;if(!remD)return;const v=$('#v'),s=$('#remS');if(!v)return;v.style.transform='translate3d(0,'+remD.h+'px,0)';if(s){s.style.opacity=Math.min(1,remD.h/36);const ok=remD.h>=REM_T,a=$('#remA'),t=$('#remT');if(a)a.style.transform=ok?'rotate(180deg)':'';if(t){const n=t.textContent.replace(/^.*(?=\()/,'');t.textContent=(ok?'أفلت لعرض التذكيرات ':'اسحب لعرض التذكيرات ')+n}}}
document.addEventListener('touchstart',e=>{remD=null;if(e.touches.length==1&&remPullOk())remD={y:e.touches[0].clientY,x:e.touches[0].clientX,on:0,h:0}},{passive:true});
document.addEventListener('touchmove',e=>{if(!remD)return;if(!$('#remP')||(window.scrollY||0)>0){remEnd(1);return}
 const dy=e.touches[0].clientY-remD.y,dx=Math.abs(e.touches[0].clientX-remD.x);
 if(!remD.on){if(dy>8&&dy>dx){remD.on=1;const v=$('#v');if(v){v.style.transition='none';v.style.willChange='transform'}}else if(dy<-8||dx>20){remD=null;return}else return}
 if(e.cancelable)e.preventDefault();
 const x=Math.max(0,dy-8);remD.h=Math.min(REM_MAX,x*.55);if(!remRaf)remRaf=requestAnimationFrame(remPaint)},{passive:false});
function remEnd(cancel){if(!remD)return;const d=remD;remD=null;if(remRaf){cancelAnimationFrame(remRaf);remRaf=0}if(!d.on)return;const v=$('#v');
 if(!cancel&&d.h>=REM_T){remShow(d.h);return}
 if(v){v.style.transition='transform .28s cubic-bezier(.2,.8,.2,1)';v.style.transform='translate3d(0,0,0)';const s=$('#remS');if(s){s.style.transition='opacity .28s';s.style.opacity=0}setTimeout(()=>{v.style.transition='';v.style.transform='';v.style.willChange='';if(s)s.style.transition=''},300)}}
document.addEventListener('touchend',()=>remEnd(),{passive:true});document.addEventListener('touchcancel',()=>remEnd(1),{passive:true});
function remShow(h){const v=$('#v');remOpen=1;draw();if(v){v.style.transition='none';v.style.transform='';v.style.willChange=''}
 const w=$('#remC');if(w&&h>0){const H=w.offsetHeight;w.style.overflow='hidden';w.style.height=h+'px';w.getBoundingClientRect();w.style.transition='height .34s cubic-bezier(.2,.8,.2,1)';w.style.height=H+'px';setTimeout(()=>{w.style.transition='';w.style.height='';w.style.overflow=''},380)}}
function remHide(){remOpen=0;draw();window.scrollTo(0,0)}
const tkCd={};
function tkPick(id,v){const t=tkG(id);if(!t)return;if(tkCd[id]){clearInterval(tkCd[id].iv);delete tkCd[id]}
 if(t.mk==v){t.mk=0;save();draw();return}
 t.mk=v;save();tkCd[id]={n:5,iv:setInterval(()=>{const c=tkCd[id];if(!c)return;c.n--;if(c.n<=0){clearInterval(c.iv);delete tkCd[id];if(tkG(id))archT(id,true)}else{const e=document.getElementById('tkc'+id);if(e)e.textContent=c.n}},1000)};draw()}
function tkMk(id,v){const t=tkG(id);chg(t.mk,()=>{t.mk=t.mk==v?0:v;save();draw()})}
function tkEdit(id){const t=tkG(id);$('#sh').innerHTML=shW(`<b>تعديل اسم المهمة</b><input id="tkn" value="${esc(t.s)}" autocomplete="off"><button type="button" onclick="tkSave(${id})">حفظ</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function tkSave(id){const v=$('#tkn').value.trim();if(v){const t=tkG(id);t.s=v;t.nm=1;save()}$('#sh').innerHTML='';draw()}
function sdT(){const l=$('#sl');l.style.display=l.style.display=='none'?'block':'none'}
function sdP(v){jSel.clear();$('#ts').value=v;$('#sl').style.display='none'}
const sdI=(v,t)=>`<div onclick="sdP('${v}')" style="padding:10px 12px;border-bottom:1px solid var(--bd)">${t}</div>`;
let jSel=new Set();
function sdList(m){return m=='s'?SUR.map((n,i)=>sdI(n,(i+1)+'. '+n)).join(''):'<div class="m" style="padding:6px 12px">اضغط لاختيار أكثر من جزء ✓</div>'+[...Array(30)].map((_,i)=>`<div onclick="sdJ(${i+1})" style="padding:10px 12px;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between"><span>الجزء ${i+1}</span><b style="color:var(--pri)">${jSel.has(i+1)?'✓':''}</b></div>`).join('')}
function sdJ(n){jSel.has(n)?jSel.delete(n):jSel.add(n);$('#ts').value=[...jSel].sort((a,b)=>a-b).map(x=>'الجزء '+x).join('، ');$('#sli').innerHTML=sdList('j')}
function sdM(m){$('#sli').innerHTML=sdList(m);$('#m_s').classList.toggle('on',m=='s');$('#m_j').classList.toggle('on',m=='j')}
function addTask(){if(pkTgt){selClear();pkTgt=''}const typed=$('#ts').value.trim(),nm=($('#tn')||{value:''}).value.trim(),any=pkAny(),ra=$('#ta').value.trim(),rb=$('#tb').value.trim(),rng=!typed&&!any&&(ra||rb);if(!typed&&!any&&!rng)return;
 const rl=ra&&rb?'من آية '+(+ra)+' إلى آية '+(+rb):ra?'من آية '+(+ra):'إلى آية '+(+rb);
 const js=[...pkJ].sort((a,b)=>a-b),ts=parseT($('#tc').value)||0;
 const t={id:S.id++,s:any?(nm||pkSum()):rng?(nm?nm+' — '+rl:rl):(nm?nm+' — '+typed:typed),j:0,tm:mkT(ts),a:+$('#ta').value||1,b:+$('#tb').value||1,type:$('#tt').value,stage:0,next:new Date().toISOString()};
 if(any){t.g=1;if(pkS.size)t.sur=[...pkS];if(js.length==1&&!pkS.size&&!pkP.size)t.j=js[0];else if(js.length)t.js=js;if(pkP.size)t.pg=[...pkP].sort((a,b)=>a-b)}
 if(rng)t.g=1;if(nm)t.nm=1;S.tasks.push(t);selClear();save();draw()}
const isG=t=>t.j||t.js||t.g||t.sur||t.pg;
const rngPg=a=>{a=[...a].sort((x,y)=>x-y);const o=[];for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1]==a[j]+1)j++;o.push(j>i?a[i]+'–'+a[j]:''+a[i]);i=j+1}return o.join(' و ')};
const pgFmt=a=>{a=[...a];return a.length==1?'صفحة '+a[0]:'صفحات: '+rngPg(a)};
const jl=t=>[t.sur&&t.sur.length?'سور: '+t.sur.join('، '):'',t.js?'الأجزاء '+t.js.join('، '):(t.j&&t.s!=='الجزء '+t.j?'الجزء '+t.j:''),t.pg&&t.pg.length?pgFmt(t.pg):''].filter(Boolean).join(' • ');
const pkS=new Set(),pkJ=new Set(),pkP=new Set();let pkT='s',pkQ='';
const pkSum=()=>[pkS.size?'سور: '+[...pkS].join('، '):'',pkJ.size?(pkJ.size==1&&!pkS.size&&!pkP.size?'الجزء '+[...pkJ][0]:'الأجزاء '+[...pkJ].sort((a,b)=>a-b).join('، ')):'',pkP.size?pgFmt(pkP):''].filter(Boolean).join(' • ');
const pkAny=()=>pkS.size+pkJ.size+pkP.size>0;
function selClear(){pkS.clear();pkJ.clear();pkP.clear()}
function pkItems(){const q=nrm(pkQ),num=/^\d+$/.test(q)?+q:0;
 const row=(k,v,t)=>`<div onclick="pkTg('${k}','${v}')" style="padding:10px 6px;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between"><span>${t}</span><b style="color:var(--pri)">${(k=='s'?pkS:k=='j'?pkJ:pkP).has(k=='s'?v:+v)?'✓':''}</b></div>`;
 if(q){let o=SUR.map((n,i)=>[n,i+1]).filter(([n,i])=>nrm(n).includes(q)||(num&&i==num)).map(([n,i])=>row('s',n,i+'. سورة '+n)).join('');if(num>=1&&num<=30)o+=row('j',num,'الجزء '+num);if(num>=1&&num<=604)o+=row('p',num,'صفحة '+num);return o||'<div class="m" style="padding:10px">لا نتائج</div>'}
 if(pkT=='s')return SUR.map((n,i)=>row('s',n,(i+1)+'. '+n)).join('');
 if(pkT=='j')return [...Array(30)].map((_,i)=>row('j',i+1,'الجزء '+(i+1))).join('');
 return '<div style="display:flex;flex-wrap:wrap;gap:4px">'+[...Array(604)].map((_,i)=>`<span class="chip ${pkP.has(i+1)?'on':''}" style="min-width:46px;text-align:center" onclick="pkTg('p',${i+1})">${i+1}</span>`).join('')+'</div>'}
let pkTgt='';
function pkOpen(){if(pkTgt){selClear();pkTgt=''}pkQ='';pkRender()}
function pkUnits(){return[...[...pkJ].sort((a,b)=>a-b).map(n=>'ج'+n),...pkS,...[...pkP].sort((a,b)=>a-b).map(n=>'ص'+n)]}
function ctPick(id){pkTgt=id=='new'?'cn':'c'+id;const u=id=='new'?ctDraft.juz:ctG(id).juz;selClear();u.forEach(x=>x[0]=='ج'?pkJ.add(+x.slice(1)):x[0]=='ص'?pkP.add(+x.slice(1)):pkS.add(x));pkQ='';pkRender()}
function pkRender(){$('#sh').innerHTML=shW(`<b>اختيار المهمة</b><input id="pkq" placeholder="ابحث عن سورة أو جزء أو صفحة (مثال: 18 أو الكهف)" value="${esc(pkQ)}" oninput="pkQ=this.value;pkList()" autocomplete="off" style="margin-top:8px"><div>${[['s','السور'],['j','الأجزاء'],['p','الصفحات']].map(([k,t])=>`<span class="chip ${pkT==k?'on':''}" onclick="pkT='${k}';pkQ='';pkRender()">${t} ${(k=='s'?pkS:k=='j'?pkJ:pkP).size||''}</span>`).join('')}</div>
 ${pkT=='p'?`<div class="row" style="flex-wrap:nowrap;gap:6px;margin-top:6px"><input id="pka" type="number" inputmode="numeric" placeholder="من صفحة" style="flex:1;margin:0;min-width:0"><input id="pkb" type="number" inputmode="numeric" placeholder="إلى صفحة" style="flex:1;margin:0;min-width:0"></div><button type="button" class="g" onclick="pkRange()">إضافة النطاق</button>`:''}
 <div id="pkl" style="max-height:42vh;overflow-y:auto;margin-top:6px">${pkItems()}</div><button type="button" id="pkc" onclick="pkDone()" style="width:100%;margin-top:8px">تم (${pkS.size+pkJ.size+pkP.size})</button><button type="button" class="g" onclick="selClear();pkRender()" style="width:100%">مسح الاختيار</button>`)}
function pkList(){const l=$('#pkl');if(l)l.innerHTML=pkItems();const c=$('#pkc');if(c)c.textContent='تم ('+(pkS.size+pkJ.size+pkP.size)+')'}
function pkTg(k,v){const st=k=='s'?pkS:k=='j'?pkJ:pkP,key=k=='s'?v:+v;st.has(key)?st.delete(key):st.add(key);pkList()}
function pkRange(){const a=Math.max(1,+$('#pka').value||0),b=Math.min(604,+$('#pkb').value||a);if(!a)return;for(let i=Math.min(a,b);i<=Math.max(a,b);i++)pkP.add(i);pkList()}
function tkUnits(id){const t=tkG(id);if(!t)return;pkTgt='k'+id;selClear();(t.sur||[]).forEach(x=>pkS.add(x));(t.js||(t.j?[t.j]:[])).forEach(n=>pkJ.add(+n));(t.pg||[]).forEach(n=>pkP.add(+n));pkQ='';pkRender()}
function pkDone(){$('#sh').innerHTML='';
if(pkTgt&&pkTgt[0]=='k'){const t=tkG(+pkTgt.slice(1));pkTgt='';if(t&&pkAny()){const auto=isG(t)&&!t.nm,js=[...pkJ].sort((a,b)=>a-b);delete t.sur;delete t.js;delete t.pg;t.j=0;t.g=1;if(pkS.size)t.sur=[...pkS];if(js.length==1&&!pkS.size&&!pkP.size)t.j=js[0];else if(js.length)t.js=js;if(pkP.size)t.pg=[...pkP].sort((a,b)=>a-b);if(auto)t.s=pkSum();save()}selClear();draw();return}
if(pkTgt=='cn'){ctDraft.juz=pkUnits();selClear();pkTgt='';draw();return}if(pkTgt&&pkTgt[0]=='c'){const c=ctG(+pkTgt.slice(1)),u=pkUnits(),old=new Set(c.juz);c.heard=c.heard.filter(x=>u.includes(x)).concat(u.filter(x=>!old.has(x)));c.juz=u;selClear();pkTgt='';save();draw();return}const e=$('#ts');if(e)e.value=pkSum()}

function startT(id){const t=tkG(id),m=t.tm;if(!t.st)t.st=new Date().toISOString();if(m&&!m.run&&!mStart(m,parseT(($('#tmi'+id)||{}).value)))toast('اكتب مدة التايمر لتشغيل العدّاد');save();draw()}
function tkRs(id){const t=tkG(id);if(!t)return;delete t.st;save();draw()}
function delT(id){S.tasks=S.tasks.filter(x=>x.id!=id);save();draw()}
function rate(id){$('#sh').innerHTML=`<div class="sh"><div><b>كيف كان أداؤك؟</b>
 <button type="button" onclick="done(${id},'mastered')">🟢 أتقنت تماماً</button><button type="button" onclick="done(${id},'light')">🟡 بحاجة لمراجعة خفيفة</button><button type="button" class="r" onclick="done(${id},'hard')">🔴 واجهت صعوبة</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button></div></div>`}
function done(id,r){
 const t=S.tasks.find(x=>x.id==id);if(!t)return;const n=new Date(),st=t.st?new Date(t.st):n;
 S.logs.push({t:id,s:t.s,a:t.a,b:t.b,n:isG(t)?1:0,date:ymd(n),h:hij(n),day:D[n.getDay()],time:hm(n),start:hm(st),dur:Math.max(1,Math.round((n-st)/60000)),r});
 const nx=r=='mastered'?(t.type=='حفظ'?0:Math.min(t.stage+1,3)):r=='light'?t.stage:0;
 let nd=new Date(n.getTime()+(r=='hard'?1:L[nx])*864e5);
 const tm=t.tm,us=tm?mUsed(tm):Math.max(1,Math.round((n-st)/1000));
 const snap=JSON.parse(JSON.stringify(t));snap.st=null;snap.mk=0;snap.next=new Date().toISOString();if(tm)snap.tm=mkT(mOrig(tm));
 (S.arc=S.arc||[]).push({id:S.id++,tid:id,ty:t.type,name:t.s,sub:isG(t)?jl(t):'',r,st:st.toISOString(),en:n.toISOString(),us,ov:tm?Math.max(mOver(tm),Math.max(0,us-mOrig(tm))):0,og:tm?mOrig(tm):0,mk:t.mk||0,tk:snap,lg:{t:id,date:ymd(n),time:hm(n)}});
 if(tm)mReset(tm);t.mk=0;
 (t.js||(t.j?[t.j]:[])).forEach(u=>jAdd(u,1));
 if(t.wr&&typeof wrdOnDone=='function')wrdOnDone(t,n);
 if(t.kh&&typeof khOnDone=='function')khOnDone(t);
 const fin=r=='mastered'&&t.type=='مراجعة'&&t.stage==3;
 S.tasks=S.tasks.filter(x=>x.id!=id);save();$('#sh').innerHTML='';draw()}
/* ---------- محرك المؤقتات (المهام والمسابقات) ---------- */
const mkT=v=>({dur:v,d0:v,left:v,run:false,end:0,used:0,t0:0,ov:0,ex:0,add:0});
const mLeft=m=>m.run?Math.round((m.end-Date.now())/1000):m.left;
const mUsed=m=>Math.round((m.used||0)+(m.run?(Date.now()-m.t0)/1000:0));
const mOver=m=>Math.round((m.ov||0)+(m.ex?(Date.now()-m.ex)/1000:0));
const mOrig=m=>m.os?m.d0:(m.used?(m.d0||Math.max(0,m.dur-(m.add||0))):Math.max(m.dur,m.left));
function mShow(m){const l=mLeft(m);if(m.run&&l<0)return{t:'+'+fmt(-l),red:!!m.ex&&Date.now()-m.ex>=60000};return{t:fmt(Math.max(0,l)),red:false}}
function mStart(m,v){if(v>0&&v!==m.dur){m.dur=v;m.left=v}if(m.left<=0)m.left=m.dur;if(m.left<=0)return false;if(!m.os&&!m.used){m.d0=m.left;m.os=1}m.end=Date.now()+m.left*1000;m.t0=Date.now();m.run=true;m.ex=0;return true}
function mPause(m){m.used=(m.used||0)+(Date.now()-m.t0)/1000;if(m.ex){m.ov=(m.ov||0)+(Date.now()-m.ex)/1000;m.ex=0}m.left=Math.max(0,Math.round((m.end-Date.now())/1000));m.run=false}
function mReset(m){m.run=false;m.left=m.dur;m.used=0;m.ov=0;m.ex=0;m.add=0;m.os=0}
function mSet(m,v){m.dur=v;if(!m.os)m.d0=v;if(m.run){m.left=v;m.end=Date.now()+v*1000;if(m.ex){m.ov=(m.ov||0)+(Date.now()-m.ex)/1000;m.ex=0}}else m.left=v}
function mAdj(m,d){if(m.run){m.end=Math.max(Date.now(),m.end+d*1000);if(m.ex&&m.end>Date.now()){m.ov=(m.ov||0)+(Date.now()-m.ex)/1000;m.ex=0}}else{m.left=Math.max(0,m.left+d);if(m.left>m.dur)m.dur=m.left}}
function mMore(m,sec){if(m.ex){m.ov=(m.ov||0)+(Date.now()-m.ex)/1000;m.ex=0}m.end=Date.now()+sec*1000;m.add=(m.add||0)+sec;m.run=true}
const hms=x=>{x=Math.round(x);const h=Math.floor(x/3600),m=Math.floor(x%3600/60);return(h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x%60).padStart(2,'0')};
const tkG=id=>S.tasks.find(x=>x.id==id),tkOpen={};
const tmL=t=>mLeft(t.tm);
function tmHtml(t){const m=t.tm,s=mShow(m);
 return `<div style="margin-top:8px;padding:8px;border:1px solid var(--bd);border-radius:12px"><div class="row sp" style="flex-wrap:nowrap"><button type="button" class="g" style="padding:6px 10px" onclick="tmAdj(${t.id},-60)">−1</button><b id="tm${t.id}" style="font-size:28px;font-variant-numeric:tabular-nums;color:${s.red?'var(--bad)':'inherit'}">${s.t}</b><button type="button" class="g" style="padding:6px 10px" onclick="tmAdj(${t.id},60)">+1</button><button type="button" onclick="tmToggle(${t.id})">${m.run?'⏸ إيقاف':'⏱ تشغيل'}</button><button type="button" class="g" onclick="tmReset(${t.id})">↺</button></div><div class="row" style="margin-top:6px;flex-wrap:nowrap;gap:6px"><input id="tmi${t.id}" type="text" autocomplete="off" placeholder="اكتب المدة: 25 أو 1:30" onkeydown="if(event.key==='Enter')tmSet(${t.id})" style="flex:1;margin:0;min-width:0"><button type="button" class="g" style="padding:8px 12px" onclick="tmSet(${t.id})">تعيين</button></div></div>`}
function tmSet(id){const t=tkG(id),v=parseT(($('#tmi'+id)||{}).value);if(!(v>0))return;mSet(t.tm,v);save();draw()}
function tmAdj(id,d){mAdj(tkG(id).tm,d);save();draw()}
function tmToggle(id){const t=tkG(id),m=t.tm;if(m.run)mPause(m);else{if(!mStart(m,parseT(($('#tmi'+id)||{}).value))){toast('اكتب مدة التايمر أولاً');return}if(!t.st)t.st=new Date().toISOString()}save();draw()}
function tmReset(id){mReset(tkG(id).tm);save();draw()}
function tmNew(id){$('#sh').innerHTML=shW(`<b>مدة تايمر المهمة</b><input id="tmv" type="text" autocomplete="off" placeholder="اكتب: 25 أو 1:30"><button type="button" onclick="tmAdd(${id})">إضافة</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function tmAdd(id){const v=parseT($('#tmv').value);if(!(v>0))return;tkG(id).tm=mkT(v);save();$('#sh').innerHTML='';draw()}
const tmM=(k,id)=>((k=='t'?S.tasks:S.cont).find(x=>x.id==id)||{}).tm;
function tmTick(){[...(S.tasks||[]).filter(t=>t.tm).map(t=>['t',t.id,t.tm,t.s]),...(S.cont||[]).map(c=>['c',c.id,c.tm,c.name])].forEach(([k,id,m,nm])=>{if(!m.run)return;const l=mLeft(m);
 if(l<=0&&!m.ex){m.ex=m.end;save();ringStart();tmBanner(k,id,nm);notif('⏳ انتهى الوقت',{body:nm})}
 else if(m.ex&&l>0){m.ov=(m.ov||0)+(Date.now()-m.ex)/1000;m.ex=0}
 const e=document.getElementById((k=='t'?'tm':'ct')+id);if(e){const z=mShow(m);e.textContent=z.t;e.style.color=z.red?'var(--bad)':''}})}
setInterval(tmTick,1000);
function tmBanner(k,id,nm){$('#ban').innerHTML+=`<div class="c" id="tbn${k}${id}" style="border-color:var(--bad)"><b>انتهى الوقت</b><div class="m">${esc(nm)}</div><div class="row" style="margin-top:8px"><button type="button" class="g" style="flex:1" onclick="tmClose('${k}',${id})">إغلاق</button><button type="button" style="flex:1" onclick="tmMoreAsk('${k}',${id})">زيادة الزمن</button></div></div>`}
function tmGone(k,id){ringStop();const e=document.getElementById('tbn'+k+id);if(e)e.remove()}
function tmClose(k,id){tmGone(k,id);const m=tmM(k,id);if(!m)return;mPause(m);m.left=0;if(k=='c'){const c=S.cont.find(x=>x.id==id);c.fin=true;c.el=Math.round(m.used||0);c.e0=Date.now();ctArch(c)}save();draw()}
function tmMoreAsk(k,id){$('#sh').innerHTML=shW(`<b>زيادة الزمن</b><div class="m">كم دقيقة تريد أن تضيف؟</div><div style="margin:8px 0">${[5,10,15,30].map(x=>`<span class="chip" onclick="tmMoreDo('${k}',${id},${x})">${x} دقيقة</span>`).join('')}</div><input id="tmxm" type="text" inputmode="decimal" autocomplete="off" placeholder="أو اكتب المدة بالدقائق" onkeydown="if(event.key==='Enter')tmMoreDo('${k}',${id},parseT(this.value)/60)"><button type="button" onclick="tmMoreDo('${k}',${id},parseT($('#tmxm').value)/60)">إضافة</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function tmMoreDo(k,id,min){if(!(min>0))return;const m=tmM(k,id);if(!m)return;mMore(m,min*60);tmGone(k,id);$('#sh').innerHTML='';save();draw()}
/* ---------- المؤقت المستقل ---------- */
const fmt=x=>String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');
const tG=()=>S.timer||(S.timer={dur:1800,left:1800,run:false,end:0});
const tL=()=>{const m=tG();return m.run?Math.max(0,Math.round((m.end-Date.now())/1000)):m.left};
function tDraw(){const b=$('#tbox');if(b)b.innerHTML=tbox()}
let tMsg='';
function parseT(v){v=String(v||'').trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫،]/g,'.').replace(/：/g,':');if(!v)return 0;
 if(v.includes(':')){const[a,b]=v.split(':');return Math.round((+a||0)*60+(+b||0))}return Math.round((+v)*60)}
function tbox(){const m=tG(),l=tL(),run=m.run;
 return `<div class="row sp"><b>⏱ المؤقت</b><span class="m">${tMsg||(run?'يعمل...':l<=0?'انتهى':'متوقف')}</span></div>
 <div id="tmx" style="font-size:46px;text-align:center;font-weight:700;font-variant-numeric:tabular-nums;padding:6px 0">${fmt(l)}</div>
 <div style="text-align:center">${[5,10,15,30,60].map(x=>`<span class="chip" onclick="tPre(${x})">${x} دقيقة</span>`).join('')}</div>
 <div class="row" style="margin-top:8px;flex-wrap:nowrap;gap:6px"><button type="button" class="g" style="padding:10px 12px" onclick="tAdj(-60)">−1</button><input id="tmin" type="text" inputmode="text" autocomplete="off" placeholder="اكتب: 25 أو 1:30" onkeydown="if(event.key==='Enter')tSet()" style="flex:1;margin:0;min-width:0"><button type="button" style="padding:10px 12px" onclick="tSet()">تعيين</button><button type="button" class="g" style="padding:10px 12px" onclick="tAdj(60)">+1</button></div>
 <div class="row" style="margin-top:8px;flex-wrap:nowrap"><button type="button" onclick="tGo()" style="flex:1">${run?'⏸ إيقاف':'▶ تشغيل'}</button><button type="button" class="g" onclick="tReset()">↺ إعادة</button></div>
 `}
function tSet(){const m=tG(),sec=parseT(($('#tmin')||{}).value);
 if(!(sec>0)){tMsg='⚠️ اكتب مدة صحيحة مثل 25 أو 1:30';tDraw();return}
 tMsg='';m.dur=sec;if(m.run){m.left=sec;m.end=Date.now()+sec*1000}else m.left=sec;save();tDraw()}
function tAdj(d){const m=tG();tMsg='';if(m.run)m.end=Math.max(Date.now(),m.end+d*1000);else{m.left=Math.max(0,m.left+d);if(m.left>m.dur)m.dur=m.left}save();tDraw()}
function tPre(x){const m=tG();tMsg='';m.run=false;m.dur=Math.round(x*60);m.left=m.dur;save();tDraw()}
function tGo(){const m=tG();tMsg='';
 if(m.run){m.left=tL();m.run=false}
 else{const v=parseT(($('#tmin')||{}).value);if(v>0&&v!==m.dur){m.dur=v;m.left=v}
  if(m.left<=0)m.left=m.dur;m.end=Date.now()+m.left*1000;m.run=true}
 save();tDraw()}
function tReset(){const m=tG();tMsg='';m.run=false;m.left=m.dur;save();tDraw()}
setInterval(()=>{const m=S.timer;if(!m||!m.run)return;const l=tL(),e=document.getElementById('tmx');if(e)e.textContent=fmt(l);
 if(l<=0){m.run=false;m.left=0;save();beep();notif('⏰ انتهى المؤقت')
 $('#ban').innerHTML=`<div class="c" style="border-color:var(--pri)"><b>⏰ انتهى المؤقت</b><div class="row" style="margin-top:8px"><button type="button" onclick="ringStop();$('#ban').innerHTML=''">إغلاق</button></div></div>`;tDraw()}},1000);
/* ---------- الاختبار ---------- */
function pickQ(){
 const v=S.tasks.filter(t=>t.txt);let pool=v;
 if(S.mist.length&&Math.random()<.5){const m=S.mist[Math.floor(Math.random()*S.mist.length)];const f=v.find(t=>t.id==m.t);if(f)return f}
 return pool.length?pool[Math.floor(Math.random()*pool.length)]:null}
function quiz(){
 if(!qz)qz=pickQ();
 if(!qz)return '<div class="c m">أضف مهمة مع كتابة نص الآيات (الحقل الاختياري) ليظهر الاختبار هنا.</div>';
 const w=qz.txt.split(/\s+/),h=Math.ceil(w.length/2);
 return `<div class="c"><div class="m">سورة ${esc(qz.s)} • الآيات ${qz.a}–${qz.b} • النتيجة ${qok}/${qn}</div>
 <p class="big">${rev?esc(qz.txt):esc(w.slice(0,h).join(' '))+' ...'}</p>
 ${rev?`<div class="row"><button type="button" class="r" style="flex:1" onclick="ans(0)">أخطأت ❌</button><button type="button" style="flex:1" onclick="ans(1)">أصبت ✅</button></div>`:`<button type="button" onclick="rev=true;draw()" style="width:100%">إظهار الإجابة</button>`}</div>`}
function ans(ok){qn++;if(ok){qok++;nextQ();return}
 $('#sh').innerHTML=`<div class="sh"><div><b>نوع الخطأ</b>${['نسيان كلمة','خطأ في التشكيل','تقديم وتأخير','تشابه لفظي'].map(x=>`<button type="button" onclick="mist('${x}')">${x}</button>`).join('')}</div></div>`}
function mist(x){S.mist.push({t:qz.id,type:x,d:ymd(new Date())});save();$('#sh').innerHTML='';nextQ()}
function nextQ(){qz=null;rev=false;draw()}

/* ---------- المنبّهات ---------- */
function alarms(){
 const nat=typeof natOn=='function'&&natOn(),perm=nat?(natPerm||'unsupported'):(('Notification'in window)?Notification.permission:'unsupported');
 return `<div class="c"><b>منبّه جديد</b><input id="at" type="time" value="05:00"><select id="ak"><option>حفظ</option><option>مراجعة</option></select>
 <div>${D.map((d,i)=>`<span class="chip ${addDays.includes(i)?'on':''}" onclick="addDays=addDays.includes(${i})?addDays.filter(x=>x!=${i}):[...addDays,${i}];draw()">${d}</span>`).join('')}</div>
 <button type="button" onclick="addAl()" style="margin-top:8px">إضافة المنبّه</button></div>
 ${perm!='granted'&&perm!='unsupported'?'<div class="c"><button type="button" onclick="'+(nat?'natAsk()':'Notification.requestPermission().then(draw)')+'">🔔 السماح بالإشعارات</button></div>':''}
 ${nat&&natD?natDiagHtml():(nat&&natBat===false?'<div class="c"><button type="button" onclick="natBatAsk()">🔋 السماح بالعمل في الخلفية (لضمان وصول المنبّه بعد إغلاق التطبيق)</button></div>':'')}
 ${nat&&natD&&natD.away?`<div class="c"><label style="display:flex;gap:10px;align-items:flex-start;line-height:1.6"><input type="checkbox" style="width:auto;margin-top:4px" ${awayOn()?'checked':''} onchange="awaySet(this.checked)"><span><b>تذكير الغياب</b><div class="m">إن لم تفتح التطبيق يوماً كاملاً يصلك إشعار «لقد افتقدناك، أين أنت؟» (مرة واحدة فقط).</div></span></label></div>`:''}
 ${nat&&natD&&natD.widget?`<div class="c"><b>ودجت الشاشة الرئيسية</b><div class="m" style="margin-top:4px;line-height:1.7">اضغط مطولاً على مكان فارغ في الشاشة الرئيسية ← الأدوات (Widgets) ← «مثبّت القرآن»، واختر:<br>• <b>وِرد اليوم</b>: المهام المتبقية ونسبة الإنجاز.<br>• <b>قائمة المهام</b>: ضع علامة الإنجاز على المهمة من الشاشة الرئيسية.${natD.widget2?'':' <span style="color:var(--mut)">(يلزم تحديث التطبيق)</span>'}<br>• <b>متابعة الصلاة</b>: سجّل صلاتك (جامع/بيت) بلمسة.<br>• <b>التذكيرات</b>: تذكيرات اليوم كما تظهر في الواجهة.<br>• <b>تابع القراءة</b>: آخر كتاب فتحته ونسبة تقدّمك وهدف اليوم، ولمسة تفتحه عند آخر صفحة.<br>ما تسجّله من الودجت يُحفظ في تطبيقك عند فتحه، وتغيير صلاة مسجّلة يكون من التطبيق.</div></div>`:''}
 <div class="c"><button type="button" onclick="ringStart();setTimeout(ringStop,3500)" style="width:100%">🔊 تجربة صوت المنبّه</button></div>
 <div class="c m">${nat?'🔔 المنبّهات تعمل حتى والتطبيق مغلق، بشرط السماح بالإشعارات.':'⚠️ المنبّهات تعمل ما دامت هذه الصفحة مفتوحة على الشاشة. للتنبيه وهي مغلقة استعمل منبّه الهاتف بجانبها.'}</div>`+
 S.alarms.map(a=>`<div class="c"><div class="row sp"><b style="font-size:22px">${a.time} • ${a.k}</b><button type="button" class="g" onclick="S.alarms=S.alarms.filter(x=>x.id!=${a.id});save();draw()">🗑</button></div>
 <div class="m">${a.days.map(i=>D[i]).join('، ')}</div><label><input type="checkbox" style="width:auto" ${a.on?'checked':''} onchange="S.alarms.find(x=>x.id==${a.id}).on=this.checked;save()"> مفعّل</label></div>`).join('')}
function addAl(){if(!addDays.length)return;S.alarms.push({id:S.id++,time:$('#at').value||'05:00',k:$('#ak').value,days:[...addDays].sort(),on:true});save();draw();
 if('Notification'in window&&Notification.permission=='default')Notification.requestPermission()}
let fired='';
/* إشعار يعمل على أندرويد: عبر الـ service worker لأن new Notification غير مدعوم هناك */
function notif(t,o){try{if(typeof Notification=='undefined'||Notification.permission!='granted')return;o=Object.assign({icon:'icon-192.png',badge:'icon-192.png',vibrate:[300,100,300,100,300],requireInteraction:true,tag:'qm-'+Date.now()},o||{});const fb=()=>{try{new Notification(t,o)}catch(e){dbg(e)}};if('serviceWorker' in navigator&&navigator.serviceWorker.getRegistration)navigator.serviceWorker.getRegistration().then(r=>r&&r.showNotification?r.showNotification(t,o):fb()).catch(fb);else fb()}catch(e){dbg(e)}}
/* صفير المنبّه: ثلاث نبرات حادة تتكرر حتى الإيقاف (بحد أقصى دقيقة) */
let ringT=null,ringC=null;
function pulses(){try{ringC=ringC||new(window.AudioContext||window.webkitAudioContext)();const c=ringC;if(c.state=='suspended')c.resume();
 for(let i=0;i<3;i++){const t=c.currentTime+i*.28,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=1700;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.8,t+.02);g.gain.setValueAtTime(.8,t+.16);g.gain.linearRampToValueAtTime(0,t+.2);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.22)}}catch(e){dbg(e)}
 try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){dbg(e)}}
function ringStart(){ringStop();let n=0;pulses();ringT=setInterval(()=>{pulses();if(++n>=40)ringStop()},1500)}
function ringStop(){clearInterval(ringT);ringT=null;try{navigator.vibrate&&navigator.vibrate(0)}catch(e){dbg(e)}}
function beep(){ringStart()}
function fire(k){
 const m=MSG[Math.floor(Math.random()*MSG.length)];beep();
 notif(k=='حفظ'?'📖 وقت الحفظ':'🔁 وقت المراجعة',{body:m})
 $('#ban').innerHTML=`<div class="c" style="border-color:var(--pri)"><b>${k=='حفظ'?'📖 وقت الحفظ':'🔁 وقت المراجعة'}</b><div class="m">${m}</div>
 <div class="row" style="margin-top:8px"><button type="button" onclick="bdone('${k}')">تم ✅</button><button type="button" class="g" onclick="snooze('${k}')">غفوة 15 دقيقة ⏰</button></div></div>`}
function bdone(k){ringStop();const t=due().find(x=>x.type==k);$('#ban').innerHTML='';if(t)done(t.id,'mastered')}
function snooze(k){ringStop();const n=new Date(Date.now()+9e5);S.alarms.push({id:S.id++,time:hm(n),k,days:[n.getDay()],on:true,once:true});save();$('#ban').innerHTML=''}
setInterval(()=>{const n=new Date(),key=ymd(n)+hm(n);if(key==fired)return;
 const a=S.alarms.find(a=>a.on&&a.time==hm(n)&&a.days.includes(n.getDay()));
 if(a){fired=key;fire(a.k);if(a.once){S.alarms=S.alarms.filter(x=>x!==a);save()}}},15000);
/* ---------- الأرشيف ---------- */
let af='all';
const BADGE={mastered:['🟢','ناجحة'],light:['🟡','تحتاج مراجعة'],hard:['🔴','متعثرة']};
const dt=v=>{if(!v)return'';if(v.length==10)return v;const d=new Date(v);return D[d.getDay()]+' • '+hij(d)+' • '+ymd(d)+' '+hm(d)};
const stOf=t=>{const l=[...S.logs].reverse().find(x=>x.t==t.id);return l?l.r:null};
function archT(id,v){const t=S.tasks.find(x=>x.id==id);t.arch=v;if(v)t.doneAt=new Date().toISOString();else delete t.doneAt;save();draw()}
let arSec='d';const arOpen={};
function arCard(id,title,badge,sub,det,btn){const o=arOpen[id];return `<div class="c"><div class="row sp" style="cursor:pointer;flex-wrap:nowrap" onclick="arOpen['${id}']=!arOpen['${id}'];draw()"><b>${title}</b><span class="m" style="display:inline-block;font-size:12px;transform:rotate(${o?180:0}deg)">▾</span></div>${o?`${badge?`<div class="m" style="margin-top:6px">${badge}</div>`:''}${sub?`<div class="m">${sub}</div>`:''}${btn?`<div style="margin-top:8px">${btn}</div>`:''}${det?`<div class="m" style="line-height:1.9;margin-top:8px">${det}</div>`:''}`:''}</div>`}
function arDel(k,id){ask('هل تريد الحذف؟',()=>{if(k=='d')S.arc=(S.arc||[]).filter(a=>a.id!=id);else if(k=='c')S.carc=(S.carc||[]).filter(c=>c.id!=id);else if(k=='t')S.tda=(S.tda||[]).filter(x=>x.id!=id);else if(k=='v')pvD().arc=(pvD().arc||[]).filter(x=>x.id!=id);else if(k=='m')S.tasks=S.tasks.filter(t=>t.id!=id);save();toast('تم الحذف');draw()},'نعم','لا')}
function arRestore(k,id){ask('هل تريد الاسترجاع؟',()=>arRestore2(k,id),'نعم','لا')}
function arRestoreM(id){ask('هل تريد الاسترجاع؟',()=>archT(id,false),'نعم','لا')}
function arRestore2(k,id){
 if(k=='d'){const i=(S.arc||[]).findIndex(a=>a.id==id);if(i<0)return;const a=S.arc[i];const tk=a.tk?JSON.parse(JSON.stringify(a.tk)):{s:a.name,j:0,tm:a.og?mkT(a.og):null,a:1,b:1,type:'مراجعة',stage:0,next:new Date().toISOString()};
  if(tk.id==null||S.tasks.some(x=>x.id==tk.id))tk.id=S.id++;S.tasks.push(tk);S.arc.splice(i,1);
  if(a.lg){const li=S.logs.map((l,ix)=>l.t==a.lg.t&&l.date==a.lg.date&&l.time==a.lg.time?ix:-1).filter(ix=>ix>=0).pop();if(li!==undefined)S.logs.splice(li,1)}
  (tk.js||(tk.j?[tk.j]:[])).forEach(n=>{const j=(S.juz||{})[n];if(j&&j.n>0){j.n--;(j.h=j.h||[]).pop();j.last=j.h.length?j.h[j.h.length-1]:null}})}
 else if(k=='c'){const i=(S.carc||[]).findIndex(c=>c.id==id);if(i<0)return;const c=S.carc.splice(i,1)[0];c.fin=false;c.el=0;c.e0=0;S.cont.push(c)}
 else if(k=='t'){const i=(S.tda||[]).findIndex(x=>x.id==id);if(i<0)return;const x=S.tda.splice(i,1)[0];x.s=0;x.at=0;tdL().push(x)}
 else{const P=pvD(),i=(P.arc||[]).findIndex(x=>x.id==id);if(i<0)return;const x=P.arc.splice(i,1)[0];x.s=0;x.at=0;P.items.push(x)}
 save();toast('تم الاسترجاع');draw()}
const arTy=a=>a.ty||(a.tk&&a.tk.type)||((S.tasks||[]).find(x=>x.id==a.tid)||{}).type||'',arTyL=a=>{const y=arTy(a);return y=='حفظ'?'📖 حفظ':y=='مراجعة'?'🔁 مراجعة':''};
function archive(){const iso=ms=>ms?new Date(ms).toISOString():'',rb=(k,id)=>`<div class="row" style="gap:8px"><button type="button" class="g" style="padding:5px 12px" onclick="arRestore('${k}',${id})">استرجاع</button><button type="button" class="r" style="padding:5px 12px" onclick="arDel('${k}',${id})">حذف</button></div>`;let body='';
 if(arSec=='d'){const A=(S.arc||[]).slice().reverse();
  body=A.map(a=>{const b=BADGE[a.r]||['',''];return arCard('d'+a.id,esc(a.name),b[0]+' '+b[1],(arTyL(a)?arTyL(a)+' • ':'')+(a.sub?esc(a.sub)+' • ':'')+dt(a.en),`بدأت: ${dt(a.st)}<br>انتهت: ${dt(a.en)}<br>الوقت المستغرق: ${hms(a.us)}<br>الوقت الزائد: ${hms(Math.max(a.ov||0,a.og?Math.max(0,(a.us||0)-a.og):0))}<br>الوقت الأصلي: ${a.og?hms(a.og):'—'}`,rb('d',a.id))}).join('')||'<div class="c m">لا مهام مكتملة بعد. تظهر هنا كل مهمة تضغط عليها «تم».</div>';
  const M=S.tasks.filter(t=>t.arch);if(M.length)body+='<div class="ph">مهام مؤرشفة يدوياً</div>'+M.map(t=>arCard('m'+t.id,esc(t.s),'','','',`<div class="row" style="gap:8px"><button type="button" class="g" style="padding:5px 12px" onclick="arRestoreM(${t.id})">استرجاع</button><button type="button" class="r" style="padding:5px 12px" onclick="arDel('m',${t.id})">حذف</button></div>`)).join('')}
 else if(arSec=='c'){const C=(S.carc||[]).slice().sort((a,b)=>(b.e0||0)-(a.e0||0));
  body=C.map(c=>arCard('c'+c.id,esc(c.name),c.heard.length+' من '+c.juz.length+' أجزاء','الأجزاء: '+c.heard.map(uLbl).join('، '),`بدأ: ${c.s0?dt(iso(c.s0)):'—'}<br>انتهى: ${c.e0?dt(iso(c.e0)):'—'}<br>الوقت المستغرق: ${hms(c.el)}<br>الوقت الزائد: ${hms(mOver(c.tm))}<br>الوقت الأصلي: ${hms(mOrig(c.tm))}`,rb('c',c.id))).join('')||'<div class="c m">لا مسابقات منتهية بعد</div>'}
 else{const T=(S.tda||[]).slice().sort((a,b)=>(b.at||0)-(a.at||0)),PV=((S.pv||{}).arc||[]).slice().sort((a,b)=>(b.at||0)-(a.at||0)),f=(x,pre)=>arCard(pre+x.id,esc(x.t),x.s==1?'✓ صح':'✗ غلط','',`أُضيفت: ${x.c?dt(iso(x.c)):'—'}<br>أُنجزت: ${x.at?dt(iso(x.at)):'—'}<br>المدة: ${x.c&&x.at?hms((x.at-x.c)/1000):'—'}`,rb(pre,x.id));
  body=(T.map(x=>f(x,'t')).join('')||'<div class="c m">لا مهام مكتملة في القائمة بعد</div>')+`<div class="c"><div class="row sp" style="cursor:pointer" onclick="arPv()"><b>${svg('lock')} قائمة المهام الخاصة</b><span class="m">${arPvOpen&&pvOk?'▴':'▾'}</span></div>${arPvOpen&&pvOk?(PV.map(x=>f(x,'v')).join('')||'<div class="m">لا مهام خاصة منتهية بعد</div>'):''}</div>`}
 return body+`<div class="arb">${[['d','المراجعة والحفظ'],['c','المسابقات'],['t','قائمة المهمات']].map(([k,t])=>`<button type="button" class="${arSec==k?'':'g'}" onclick="arSec='${k}';draw()">${t}</button>`).join('')}</div>`}
/* ---------- الإحصائيات ---------- */
function taskGroups(){const g={};S.logs.forEach(l=>{const t=S.tasks.find(x=>x.id==l.t)||{};g[l.t]={id:l.t,r:l.r,s:l.s||t.s||'مهمة محذوفة',a:l.a??t.a,b:l.b??t.b,arch:!!t.arch,n:l.n||(isG(t)?1:0)}});return Object.values(g)}
function taskStats(){
 const G=taskGroups(),c={mastered:0,light:0,hard:0};G.forEach(x=>c[x.r]++);
 const a={mastered:0,light:0,hard:0};S.logs.forEach(l=>a[l.r]++);
 const tot=Math.max(1,c.mastered+c.light+c.hard),arch=S.tasks.filter(t=>t.arch).length,CL={mastered:'#2e7d32',light:'#f9a825',hard:'#e53935'};
 const rows=['mastered','light','hard'].map(k=>`<div class="sxr"><div class="row sp"><span><i class="dt" style="background:${CL[k]}"></i>${BADGE[k][1]}</span><span><b>${c[k]}</b> <span class="m">مهمة • ${a[k]} محاولة</span></span></div><div class="sxp"><i style="width:${c[k]/tot*100}%;background:${CL[k]}"></i></div></div>`).join('');
 const list=G.map(x=>`<div class="sxl"><span class="sxn">${x.arch?`<span class="sxa">${svg('trophy')}</span>`:`<i class="dt" style="background:${CL[x.r]}"></i>`}<span>${(x.n||/^(مهمة|الجزء)/.test(x.s))?esc(x.s):'سورة '+esc(x.s)}${(x.a&&!x.n)?` <span class="m">(${x.a}–${x.b})</span>`:''}</span></span><button type="button" class="sxd" onclick="delStat(${x.id})" aria-label="حذف من الإحصائيات" title="حذف من الإحصائيات">${svg('trash')}</button></div>`).join('');
 return rows+`<div class="row sp m" style="margin-top:14px"><span>${svg('trophy')} مهام مؤرشفة</span><b>${arch}</b></div>`+(G.length?`<details class="sxdt"><summary><span>قائمة المهام (${G.length})</span>${svg('chev')}</summary>${list}</details>`:'<div class="m" style="margin-top:10px">لا مهام في الإحصائيات بعد</div>')}
let pf=null;
function ask(m,f,l,n){pf=f;$('#sh').innerHTML=`<div class="sh"><div><b>${esc(m)}</b><button type="button" class="r" onclick="cf(1)">${l||'نعم، احذف'}</button><button type="button" class="g" onclick="cf(0)">${n||'إلغاء'}</button></div></div>`}
function cf(y){const f=pf;pf=null;$('#sh').innerHTML='';if(y&&f)f()}
function delStat(id){const l=S.logs.find(x=>x.t==id),t=S.tasks.find(x=>x.id==id),n=(t||l||{}).s||'هذه المهمة';ask('حذف '+n+' من الإحصائيات؟ (تُحذف سجلاتها فقط)',()=>{S.logs=S.logs.filter(x=>x.t!=id);save();draw()})}
/* ---------- تطوّري عبر الأسابيع: منحنى 12 أسبوعاً + سلسلة الأيام + المحفوظ + الختمات ---------- */
let prgSel=-1;
function prgData(){const A=wkAct(),LM=(S.logs||[]).reduce((o,l)=>(o[l.date]=(o[l.date]||0)+1,o),{}),t=new Date();t.setHours(0,0,0,0);const W=[],dy=n=>{const x=new Date(t);x.setDate(x.getDate()-n);return ymd(x)};
 for(let k=11;k>=0;k--){let a=0,n=0;for(let i=0;i<7;i++){const y=dy(k*7+i);if(A.has(y))a++;n+=LM[y]||0}W.push({a,n,end:dy(k*7),beg:dy(k*7+6)})}return W}
function prgPick(i){prgSel=prgSel==i?-1:i;draw()}
/* ---------- إنجازاتي: ملخص علوي + أقسام تنطوي بسهم (تُحفظ حالة كل قسم) ---------- */
let stOpen=(()=>{try{return JSON.parse(localStorage.getItem('qmrm_stx')||'{}')||{}}catch(e){return{}}})(),stV='w';
const stIs=k=>k in stOpen?!!stOpen[k]:k=='act';
function stT(k){stOpen[k]=!stIs(k);try{localStorage.setItem('qmrm_stx',JSON.stringify(stOpen))}catch(e){}draw()}
function stSet(v){stV=v;draw()}
const stSec=(k,ic,t,sub,body)=>{const o=stIs(k);return `<section class="c sx${o?' on':''}"><button type="button" class="sxh" onclick="stT('${k}')" aria-expanded="${o}"><span class="sxi">${svg(ic)}</span><span class="sxt"><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span><span class="sxc">${svg('chev')}</span></button>${o?`<div class="sxb">${body}</div>`:''}</section>`};
function stats(){
 const en=S.lang=='en',st=streak(),day=i=>new Date(Date.now()-i*864e5),LM=S.logs.reduce((o,l)=>(o[l.date]=(o[l.date]||0)+1,o),{}),cnt=i=>LM[ymd(day(i))]||0,
 wk=[6,5,4,3,2,1,0].map(i=>{const x=day(i);return[(en?['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][x.getDay()]:D[x.getDay()].slice(0,3)),cnt(i),i==0]}),
 tw=wk.reduce((a,w)=>a+w[1],0),lw=[13,12,11,10,9,8,7].reduce((a,i)=>a+cnt(i),0),dl=tw-lw,mx=Math.max(1,...wk.map(w=>w[1])),hr={};
 S.logs.filter(l=>l.r=='mastered').forEach(l=>{const h=l.time.slice(0,2);hr[h]=(hr[h]||0)+1});
 const b=Object.entries(hr).sort((a,b)=>b[1]-a[1])[0],q={mastered:0,light:0,hard:0};S.logs.forEach(l=>{if(q[l.r]!=null)q[l.r]++});
 const CL={mastered:'#2e7d32',light:'#f9a825',hard:'#e53935'},qt=q.mastered+q.light+q.hard;
 const W=prgData(),R=wkRun(),A=wkAct(),t0=new Date();t0.setHours(0,0,0,0);let a30=0;for(let i=0;i<30;i++){const x=new Date(t0);x.setDate(x.getDate()-i);if(A.has(ymd(x)))a30++}
 const mem=rvMem().length,kh=khL().filter(K=>khDone(K)>=K.days).length,r4=W.slice(8).reduce((x,w)=>x+w.a,0),p4=W.slice(4,8).reduce((x,w)=>x+w.a,0),sel=prgSel>=0&&W[prgSel]?W[prgSel]:null,
 tr=!A.size?null:r4>p4?{c:'up',ic:'arrowdown',s:'في ارتفاع',t:`نشاطك في آخر 4 أسابيع أعلى من الأربعة قبلها (${r4} مقابل ${p4} يوم)`}:r4<p4?{c:'dn',ic:'arrowdown',s:'أقل من السابق',t:`نشاطك في آخر 4 أسابيع أقل من الأربعة قبلها (${r4} مقابل ${p4} يوم) — ابدأ بخطوة صغيرة اليوم`}:{c:'fl',ic:'minus',s:'ثابت',t:`نشاطك ثابت على مدى الأسابيع الثمانية الأخيرة (${r4} يوم لكل 4 أسابيع)`},
 K=(n,l)=>`<div class="sk"><b>${n}</b><span>${l}</span></div>`,
 chart=stV=='w'?`<div class="bar" style="margin-top:6px;height:110px;gap:4px">${W.map((w,i)=>`<div class="${i==11?'tdy':''}" onclick="prgPick(${i})" style="cursor:pointer;height:${w.a/7*100}%;${i==prgSel?'outline:2px solid var(--gold);outline-offset:1px':''}">${w.a||''}</div>`).join('')}</div><div class="row sp m" style="margin-top:6px"><span>قبل 12 أسبوعاً</span><span>هذا الأسبوع</span></div><div class="m" style="margin-top:8px;min-height:20px">${sel?`الأسبوع من <bdi dir="ltr">${sel.beg}</bdi> إلى <bdi dir="ltr">${sel.end}</bdi>: <b>${sel.a}</b> من 7 أيام نشاط • ${sel.n} جلسة`:A.size?'أيام النشاط (حفظ أو مراجعة أو ورد) في كل أسبوع — اضغط عموداً لتفاصيله':'ابدأ أول جلسة وسيظهر منحنى تقدمك هنا'}</div>`
 :`<div class="bar" style="margin-top:6px">${wk.map(w=>`<div class="${w[2]?'tdy':''}" style="height:${w[1]/mx*100}%">${w[1]||''}</div>`).join('')}</div><div class="row m" style="margin-top:6px">${wk.map(w=>`<span style="flex:1;text-align:center;${w[2]?'color:var(--pri);font-weight:700':''}">${w[0]}</span>`).join('')}</div><div class="m" style="margin-top:8px">عدد الجلسات المنجزة في كل يوم من آخر 7 أيام</div>`,
 act=`<div class="hqch sxs"><button type="button" class="${stV=='w'?'on':''}" onclick="stSet('w')">12 أسبوعاً</button><button type="button" class="${stV=='d'?'on':''}" onclick="stSet('d')">آخر 7 أيام</button></div>${chart}${tr?`<div class="sxtr ${tr.c}">${svg(tr.ic)}<span>${tr.t}</span></div>`:''}`,
 qual=`<div class="qbar"><i style="flex:${q.mastered};background:${CL.mastered}"></i><i style="flex:${q.light};background:${CL.light}"></i><i style="flex:${q.hard};background:${CL.hard}"></i></div><div class="row sp m" style="margin-top:8px"><span><i class="dt" style="background:${CL.mastered}"></i>متقنة ${q.mastered}</span><span><i class="dt" style="background:${CL.light}"></i>تحتاج مراجعة ${q.light}</span><span><i class="dt" style="background:${CL.hard}"></i>متعثرة ${q.hard}</span></div>`,
 lg=S.logs.slice(-10).reverse(),
 ops=`<div class="tl">${lg.map(l=>`<div><i class="dt" style="background:${CL[l.r]||'var(--mut)'}"></i><div><b>${l.day} • ${l.h}</b><div class="m"><bdi dir="ltr">${l.date} ${l.time}</bdi> • ${l.dur} د</div></div></div>`).join('')||'<div class="m">لا سجلات بعد</div>'}</div>`,
 G=taskGroups();
 return `<div class="row sp ptl"><b>إنجازاتي</b><button type="button" class="g" onclick="printReport('all')">${qic('doc')} PDF</button></div>
 <section class="hero"><div class="hr-t"><div><div class="hr-g">الاستمرارية</div><div class="hr-d">${st} يوم</div><div class="hr-m">${S.logs.length} جلسة إجمالًا</div></div><div class="flame">${qic('flame')}</div></div><div class="hr-s"><div><b>${tw}</b><span>هذا الأسبوع</span></div><div><b>${dl>0?'+':''}${dl}</b><span>عن الأسبوع الماضي</span></div><div><b>${b?b[0]+':00':'—'}</b><span>أفضل ساعة تركيز</span></div></div></section>
 <div class="skg">${K(a30,'يوم نشاط من آخر 30')}${K(R.best,'أطول سلسلة نشاط')}${K(mem,'جزء محفوظ')}${K(kh,'ختمة مكتملة')}</div>
 ${stSec('act','chart','النشاط',tr?tr.s:'آخر 12 أسبوعاً',act)}
 ${stSec('q','medal','جودة المراجعات',qt?qt+' مراجعة':'',qual)}
 ${stSec('tk','clipcheck','حالة المهام',G.length?G.length+' مهمة':'',taskStats())}
 ${stSec('lg','timer','آخر العمليات',lg.length?'آخر '+lg.length:'',ops)}`}
/* ---------- جدول الأجزاء ---------- */
function jAdd(i,auto){S.juz=S.juz||{};const j=S.juz[i]||(S.juz[i]={n:0,h:[]});j.n++;j.last=new Date().toISOString();j.h=[...(j.h||[]),j.last].slice(-60);save();if(!auto)draw()}
function jSub(i){const j=(S.juz||{})[i];if(!j||!j.n)return;j.n--;(j.h=j.h||[]).pop();j.last=j.h.length?j.h[j.h.length-1]:null;save();draw()}
function jSubAsk(i){const n=((S.juz||{})[i]||{}).n||0;if(!n){toast('لا جلسات لإنقاصها');return}$('#sh').innerHTML=shW(`<b>إنقاص جلسات من الجزء ${i}</b><div class="m" style="margin:6px 0">عدد الجلسات الحالي: ${n}. كم جلسة تريد أن تنقص؟</div><input id="jsn" type="number" min="1" max="${n}" value="1" inputmode="numeric"><button type="button" onclick="jSubDo(${i})">تأكيد</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
const jP2=n=>String(n).padStart(2,'0');
function jEdAsk(i,k){const j=(S.juz||{})[i],x=j&&j.h&&j.h[k];if(!x){toast('لا يوجد تاريخ لهذه الجلسة');return}const d=new Date(x),ds=d.getFullYear()+'-'+jP2(d.getMonth()+1)+'-'+jP2(d.getDate()),ts=jP2(d.getHours())+':'+jP2(d.getMinutes());
 $('#sh').innerHTML=shW(`<b>تعديل تاريخ جلسة الجزء ${i}</b><div class="m" style="margin:6px 0">سيُعاد ترتيب جدول المراجعة تلقائياً بحسب التاريخ الجديد.</div><label class="m">التاريخ</label><input id="jedd" type="date" value="${ds}" max="${(()=>{const n=new Date();return n.getFullYear()+'-'+jP2(n.getMonth()+1)+'-'+jP2(n.getDate())})()}"><label class="m">الوقت</label><input id="jedt" type="time" value="${ts}"><button type="button" onclick="jEdDo(${i},${k})">حفظ</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function jEdDo(i,k){const j=(S.juz||{})[i];if(!j||!j.h||!j.h[k])return;const dv=($('#jedd')||{}).value,tv=($('#jedt')||{}).value||'12:00';if(!dv){toast('اختر التاريخ');return}const [y,m,d]=dv.split('-').map(Number),[hh,mm]=tv.split(':').map(Number),nd=new Date(y,m-1,d,hh||0,mm||0,0,0);if(isNaN(nd)){toast('تاريخ غير صالح');return}if(nd.getTime()>Date.now()+6e4){toast('لا يمكن اختيار تاريخ في المستقبل');return}
 j.h[k]=nd.toISOString();j.h=j.h.slice().sort((a,b)=>new Date(a)-new Date(b));j.last=j.h.length?j.h[j.h.length-1]:null;save();$('#sh').innerHTML='';draw();toast('تم تعديل التاريخ')}
function jSubDo(i){const j=(S.juz||{})[i],k=Math.max(1,Math.min(j.n,+$('#jsn').value||1));for(let x=0;x<k;x++){j.n--;(j.h=j.h||[]).pop()}j.last=j.h.length?j.h[j.h.length-1]:null;save();$('#sh').innerHTML='';draw()}
/* إضافة جلسة مراجعة يدوية: اختيار جزء أو أكثر + تاريخ الإتمام + وقت البداية والنهاية (قسم قابل للطي) */
let jAO=0,jQS=new Set(),jFm=null;
const jNowD=()=>{const n=new Date();return n.getFullYear()+'-'+jP2(n.getMonth()+1)+'-'+jP2(n.getDate())};
function jAOT(){jAO=!jAO;if(jAO&&!jFm){const n=new Date(),b=new Date(n-30*6e4);jFm={d:jNowD(),a:jP2(b.getHours())+':'+jP2(b.getMinutes()),b:jP2(n.getHours())+':'+jP2(n.getMinutes())}}draw()}
function jQT(i){jQK();jQS.has(i)?jQS.delete(i):jQS.add(i);draw()}
function jQK(){if(!jFm)return;['jfd','jfa','jfb'].forEach(k=>{const e=$('#'+k);if(e)jFm[{jfd:'d',jfa:'a',jfb:'b'}[k]]=e.value})}
function jQAll(){jQK();jQS=jQS.size==30?new Set():new Set([...Array(30)].map((_,i)=>i+1));draw()}
function jAddSes(){jQK();if(!jQS.size){toast('اختر جزءاً واحداً على الأقل');return}const f=jFm,[y,m,d]=(f.d||'').split('-').map(Number);if(!d){toast('اختر تاريخ إتمام المراجعة');return}
 const tm=v=>{const q=String(v||'').split(':').map(Number);return isNaN(q[0])?null:[q[0],q[1]||0]},A=tm(f.a),B=tm(f.b);if(!B){toast('اكتب وقت الانتهاء');return}
 const en=new Date(y,m-1,d,B[0],B[1],0,0),st=A?new Date(y,m-1,d,A[0],A[1],0,0):null;if(en.getTime()>Date.now()+6e4){toast('لا يمكن اختيار وقت في المستقبل');return}if(st&&st>en){toast('وقت البداية بعد وقت النهاية');return}
 S.juz=S.juz||{};const iso=en.toISOString();[...jQS].forEach(i=>{const j=S.juz[i]||(S.juz[i]={n:0,h:[]});j.n++;j.h=[...(j.h||[]),iso].sort((a,b)=>new Date(a)-new Date(b)).slice(-60);j.last=j.h[j.h.length-1];if(st){j.hs=j.hs||{};j.hs[iso]=st.toISOString()}});
 const c=jQS.size;jQS=new Set();jAO=0;save();draw();toast('تمت إضافة الجلسة لـ '+c+(c==1?' جزء':' أجزاء'))}
function jAddBox(){const f=jFm||{d:jNowD(),a:'',b:''};
 return `<div style="padding:0 12px"><button type="button" class="g" onclick="jAOT()" style="width:100%;display:flex;justify-content:space-between;align-items:center"><span>＋ إضافة جلسة</span><span>${jAO?'▴':'▾'}</span></button>${jAO?`<div class="c" style="margin:8px 0"><div class="m">اختر الجزء أو الأجزاء</div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:8px 0">${[...Array(30)].map((_,k)=>`<button type="button" class="${jQS.has(k+1)?'':'g'}" style="padding:7px 0;margin:0" onclick="jQT(${k+1})">${k+1}</button>`).join('')}</div><button type="button" class="g" style="padding:3px 12px;font-size:12px" onclick="jQAll()">${jQS.size==30?'إلغاء تحديد الكل':'تحديد كل الأجزاء'}</button>
 <label class="m" style="display:block;margin-top:10px">تاريخ إتمام المراجعة</label><input id="jfd" type="date" value="${f.d}" max="${jNowD()}">
 <div class="row" style="flex-wrap:nowrap;gap:8px"><div style="flex:1"><label class="m">بدأتُ الساعة</label><input id="jfa" type="time" value="${f.a}"></div><div style="flex:1"><label class="m">انتهيتُ الساعة</label><input id="jfb" type="time" value="${f.b}"></div></div>
 <button type="button" style="width:100%;margin-top:10px" onclick="jAddSes()">حفظ الجلسة${jQS.size?' ('+jQS.size+')':''}</button></div>`:''}</div>`}
const jOpen={};
function jT(i){jOpen[i]=!jOpen[i];draw()}
function jz(){
 const J=S.juz||{},now=Date.now();let tot=0,old=0;
 const rows=[...Array(30)].map((_,k)=>{const i=k+1,j=J[i]||{},n=j.n||0,d=j.last?new Date(j.last):null,days=d?Math.floor((now-d)/864e5):null,st=days===null||days>30,h=[...(j.h||[])].reverse();tot+=n;if(st)old++;
  const det=jOpen[i]?`<tr><td colspan="4" style="padding:4px 10px 12px"><div class="m" style="margin-bottom:4px">سجل جلسات الجزء ${i} (${n} جلسة)</div>${h.length?h.map((x,ix)=>{const dd=new Date(x);return `<div style="padding:6px 0;border-top:1px dashed var(--bd)"><div class="row sp" style="flex-wrap:nowrap;gap:8px"><span>${h.length-ix}. ${D[dd.getDay()]} • ${ymd(dd)} • ${(j.hs&&j.hs[x])?hm(new Date(j.hs[x]))+' ← ':''}${hm(dd)}${(j.hs&&j.hs[x])?' ('+Math.max(1,Math.round((dd-new Date(j.hs[x]))/6e4))+' د)':''}</span><button type="button" class="g" style="padding:2px 10px;font-size:12px;white-space:nowrap" onclick="jEdAsk(${i},${(j.h||[]).length-1-ix})">✎ تعديل التاريخ</button></div><div class="m">${hij(dd)}</div></div>`}).join(''):'<div class="m">لا جلسات مسجّلة بعد</div>'}${n>h.length?`<div class="m">+ ${n-h.length} جلسات أقدم بلا تاريخ</div>`:''}</td></tr>`:'';
  return `<tr style="border-top:1px solid var(--bd)"><td style="padding:10px 6px"><b style="${st?'color:var(--bad)':''}">الجزء ${i}</b><br><button type="button" class="g qts" style="padding:1px 9px;font-size:12px;margin-top:4px" onclick="jT(${i})">${jOpen[i]?'▴':'▾'} الجلسات</button></td><td style="text-align:center;font-size:20px"><b>${n}</b></td><td class="m" style="text-align:center">${d?(days==0?'اليوم':'قبل '+days+' يوم')+'<br>'+ymd(d)+((j.h||[]).length?`<br><button type="button" class="g" style="padding:0 8px;font-size:11px;margin-top:3px" onclick="jEdAsk(${i},${(j.h||[]).length-1})">✎ تعديل</button>`:''):'—'}</td><td style="white-space:nowrap;text-align:left"><button type="button" style="padding:4px 13px" onclick="jAdd(${i})">+</button> <button type="button" class="g" style="padding:4px 13px" onclick="jSubAsk(${i})">−</button></td></tr>${det}`}).join('');
 return `<div style="padding:8px 12px 0"><button type="button" class="g" onclick="printReport('juz')" style="width:100%">📄 حفظ جدول الأجزاء كملف PDF</button></div><div class="row" style="padding:0 12px"><div class="c" style="flex:1;margin:10px 0">🔁 إجمالي المراجعات<br><b style="font-size:22px">${tot}</b></div><div class="c" style="flex:1;margin:10px 0">⚠️ لم يُراجَع منذ 30 يوماً<br><b style="font-size:22px">${old}</b></div></div>
 ${jAddBox()}
 <div class="c" style="padding:4px 8px;overflow-x:auto"><table style="width:100%;border-collapse:collapse"><tr class="m"><td style="padding:8px 6px">الجزء</td><td style="text-align:center">المراجعات</td><td style="text-align:center">آخر مراجعة</td><td></td></tr>${rows}</table></div>
 <div class="m" style="margin:0 16px">اضغط + عند كل جلسة و− للتراجع. وزر «▾ الجلسات» تحت كل جزء يعرض تواريخ كل جلساته. الأجزاء بالأحمر لم تُراجع منذ أكثر من 30 يوماً.</div>`}
window.addEventListener('unhandledrejection',e=>{try{sync('⚠️ '+((e.reason&&(e.reason.code||e.reason.message))||e.reason))}catch(x){dbg(x)}});

/* ---------- الحساب والمزامنة السحابية ---------- */
let fa=null,fs=null,fu=null,fbOK=false,sm='',pt=null,busy=0;
const EMPTY=()=>({tasks:[],logs:[],alarms:[],mist:[],id:1});
function sync(m){sm=m;const e=$('#sm');if(e)e.textContent=m;const w=document.getElementById('awm');if(w){w.textContent=m;w.classList.toggle('ok',/^✅/.test(m))}}
/* ---------- تعدد الحسابات والتبديل السريع ---------- */
/* كل حساب إضافي يعمل في تطبيق Firebase مسمّى مستقل، فتبقى جلسته محفوظة ويكون التبديل فورياً */
let addKey='',addPrev=null,accQuiet=0,awAdd=false;
const accList=()=>{try{return JSON.parse(localStorage.getItem('qmrm_accs')||'[]')}catch(e){return[]}};
const accSave=L=>{try{localStorage.setItem('qmrm_accs',JSON.stringify(L))}catch(e){dbg(e)}};
const accAct=()=>{try{return localStorage.getItem('qmrm_acta')||''}catch(e){return''}};
const accCache=uid=>{try{const t=localStorage.getItem('qmrm_u_'+uid);return t?Object.assign(EMPTY(),JSON.parse(t)):null}catch(e){return null}};
const accName=a=>((fu&&a.uid==fu.uid&&prof().name)||a.n||a.name||(a.email||'').split('@')[0]||'—');
const accAv=a=>{const ph=(fu&&a.uid==fu.uid&&prof().photo)||a.photo;return ph?`<img src="${esc(ph)}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover" alt="">`:esc((accName(a)||'?').trim().charAt(0).toUpperCase())};
const accNext=()=>accList().find(a=>{try{return !!firebase.app(a.k).auth().currentUser}catch(e){return false}});
function accSeen(key,u){const L=accList();let e=L.find(a=>a.uid==u.uid);if(!e){e={k:key,uid:u.uid};L.push(e)}e.k=key;e.name=u.displayName||e.name||'';e.email=u.email||e.email||'';e.photo=u.photoURL||e.photo||'';accSave(L)}
function accGone(key){accSave(accList().filter(a=>a.k!==key))}
function accCacheSave(){if(!fu)return;try{localStorage.setItem('qmrm_u_'+fu.uid,JSON.stringify(S))}catch(e){dbg(e)}const L=accList(),e=L.find(a=>a.uid==fu.uid);if(e){e.n=prof().name||e.n||'';accSave(L)}}
function accRemove(uid){const L=accList(),e=L.find(a=>a.uid==uid);accSave(L.filter(a=>a.uid!=uid));try{localStorage.removeItem('qmrm_u_'+uid)}catch(x){dbg(x)}if(e&&e.k!=='[DEFAULT]'){try{firebase.app(e.k).delete()}catch(x){dbg(x)}}}
function accEnter(u){if(S._uid&&S._uid!==u.uid){S=accCache(u.uid)||EMPTY();S._uid=u.uid;S.lang=BOOT_LANG;migrate();try{localStorage.setItem('qmrm',JSON.stringify(S))}catch(e){dbg(e)}applyTheme();draw()}try{window.qSplRel&&window.qSplRel()}catch(e){dbg(e)}}
function accAttach(key,au){
 au.onAuthStateChanged(u=>{
  if(key===addKey&&u){const d=accList().find(a=>a.uid==u.uid);addKey='';awAdd=false;
   if(d){const p=addPrev||{};fa=p.fa;fs=p.fs;fu=p.fu;try{au.signOut()}catch(e){dbg(e)}try{firebase.app(key).delete()}catch(e){dbg(e)}awHide();toast('هذا الحساب مضاف مسبقاً');accSwitch(d.uid);return}}
  if(u)accSeen(key,u);else if(key!==addKey)accGone(key);
  if(au!==fa||accQuiet)return;
  if(u){fu=u;try{localStorage.setItem('qmrm_acta',u.uid)}catch(e){dbg(e)}accEnter(u);if(u.displayName&&!prof().name)prof().name=u.displayName;awHide();pull()}
  else{fu=null;const o=(key!==addKey)?accNext():null;if(o){accSwitch(o.uid,true);return}if(!awG()||key===addKey)awShow()}
  if(tab=='se')draw()})}
function accBoot(dA,dF){const L=accList(),want=L.find(a=>a.uid===accAct());fa=dA;fs=dF;
 L.filter(a=>a.k!=='[DEFAULT]').forEach(a=>{try{const ap=firebase.initializeApp(FB,a.k);fbAC(ap);if(want&&want.k===a.k){fa=ap.auth();fs=ap.firestore()}accAttach(a.k,ap.auth())}catch(e){dbg(e)}});
 accAttach('[DEFAULT]',dA)}
async function accSwitch(uid,noPush){
 const a=accList().find(x=>x.uid==uid);if(!a||(fu&&fu.uid==uid&&!noPush))return;
 let ap;try{ap=firebase.app(a.k)}catch(e){dbg(e)}
 const au=ap&&ap.auth(),u=au&&au.currentUser;
 if(!u){accGone(a.k);toast('انتهت جلسة هذا الحساب، أضفه من جديد');if(tab=='se')draw();return}
 if(!noPush&&fu){clearTimeout(pt);try{await pushNow()}catch(e){dbg(e)}accCacheSave()}
 fa=au;fs=ap.firestore();fu=u;try{localStorage.setItem('qmrm_acta',uid)}catch(e){dbg(e)}
 S=accCache(uid)||EMPTY();S._uid=uid;S.lang=BOOT_LANG;migrate();try{localStorage.setItem('qmrm',JSON.stringify(S))}catch(e){dbg(e)}
 pvOk=false;arPvOpen=false;tab='home';$('#sh').innerHTML='';awHide();applyTheme();draw();toast('تم التبديل إلى '+accName(a));pull()}
function accTap(uid){$('#sh').innerHTML='';if(!fu||fu.uid!=uid)accSwitch(uid)}
async function accAdd(){if(!fbOK||!fu||busy)return;
 try{clearTimeout(pt);await pushNow()}catch(e){dbg(e)}accCacheSave();
 const k='a'+Date.now().toString(36),ap=firebase.initializeApp(FB,k);fbAC(ap);
 addPrev={fa,fs,fu};addKey=k;fa=ap.auth();fs=ap.firestore();fu=null;accAttach(k,fa);
 $('#sh').innerHTML='';sync('');awMode='in';awAdd=true;awShow()}
function accCancelAdd(){if(!addKey)return;const k=addKey;addKey='';awAdd=false;const p=addPrev||{};fa=p.fa;fs=p.fs;fu=p.fu;try{firebase.app(k).delete()}catch(e){dbg(e)}sync('');awHide();draw()}
function accBar(){const L=accList();if(!fu||!L.length)return '';
 const cell=(on,inner,label,f,dash)=>`<div onclick="${f}" style="text-align:center;width:62px;cursor:pointer"><div style="width:46px;height:46px;margin:0 auto 3px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;box-sizing:border-box;${dash?'border:2px dashed var(--bd);color:var(--pri)':'background:var(--pri);color:var(--on);font-weight:700;font-size:19px;border:3px solid '+(on?'var(--gold)':'transparent')}">${inner}</div><div style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${on?'font-weight:700':'opacity:.8'}">${label}</div></div>`;
 return `<div class="dsec">الحسابات</div><div style="display:flex;gap:10px;padding:2px 16px 12px;flex-wrap:wrap;align-items:flex-start">${L.map(a=>cell(a.uid==fu.uid,accAv(a),esc(accName(a)),`accTap('${a.uid}')`)).join('')}${cell(0,svg('plus'),'إضافة حساب','accAdd()',1)}</div>`}
function accCard(){const L=accList();if(!fu)return '';
 return `<div class="ph">الحسابات</div><div class="pcard">${L.map(a=>`<div class="prow act" onclick="accTap('${a.uid}')"><span class="pi" style="overflow:hidden;font-weight:700">${accAv(a)}</span><span class="pl">${esc(accName(a))}<br><small class="m" dir="ltr">${esc(a.email)}</small></span><b style="color:var(--pri)">${fu&&a.uid==fu.uid?'✓':''}</b></div>`).join('')}<div class="prow act" onclick="accAdd()"><span class="pi">${svg('plus')}</span><span class="pl">إضافة حساب</span><span class="ch">${svg('chev')}</span></div></div>`}
function fbInit(){
 if(!FB.apiKey||!window.firebase)return;
    if(!awG()){awSplash();setTimeout(()=>{const a=document.getElementById('aw');if(a&&a.querySelector&&a.querySelector('.awspin'))awHide()},6000)}
    try{fbAC(firebase.initializeApp(FB));const dA=firebase.auth(),dF=firebase.firestore();fbOK=true;accBoot(dA,dF)}catch(e){dbg(e)}}
/* ===== المزامنة: تلقائية دائماً + تتجدد لحالها ===== */
const INL=300000,PART=300000;let pushing=false,again=false,pushFail=0,unsub=null,dnTry=0;
function cutParts(d){const a=[];let i=0;while(i<d.length){let j=Math.min(d.length,i+PART);if(j<d.length){const c=d.charCodeAt(j-1);if(c>=0xD800&&c<=0xDBFF)j--}a.push(d.slice(i,j));i=j}return a}
let synDis='';
function synBar(m,bad){let e=document.getElementById('syb');if(!m){synDis='';if(e)e.remove();return}
 if(m===synDis)return;
 if(!e){e=document.createElement('div');e.id='syb';e.setAttribute('role','status');e.style.cssText='position:fixed;inset-inline:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:60;padding:10px 12px;border-radius:14px;font-size:13.5px;line-height:1.5;box-shadow:0 4px 18px #0004;display:flex;align-items:center;gap:8px;touch-action:pan-y;user-select:none;-webkit-user-select:none';
  e.innerHTML='<span class="sybt" style="flex:1;text-align:center"></span><button type="button" class="sybx" aria-label="إغلاق" style="flex:none;width:26px;height:26px;min-width:26px;padding:0;margin:0;border:0;border-radius:50%;background:#ffffff26;color:inherit;font-size:15px;line-height:26px;cursor:pointer">✕</button>';
  document.body.appendChild(e);
  const out=d=>{synDis=e.dataset.m||'';e.style.transition='transform .2s,opacity .2s';e.style.transform='translateX('+(d>0?'':'-')+'110%)';e.style.opacity='0';setTimeout(()=>{if(e.parentNode&&e.style.opacity==='0')e.remove()},220)};
  e.querySelector('.sybx').addEventListener('click',ev=>{ev.stopPropagation();out(1)});
  let x0=null,y0=0,dx=0,mv=0;
  const dn=(x,y)=>{x0=x;y0=y;dx=0;mv=0;e.style.transition='none'};
  const mvf=(x,y)=>{if(x0===null)return;dx=x-x0;if(!mv&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(y-y0))mv=1;if(mv){e.style.transform='translateX('+dx+'px)';e.style.opacity=String(Math.max(.25,1-Math.abs(dx)/260))}};
  const up=()=>{if(x0===null)return;x0=null;if(mv&&Math.abs(dx)>60)out(dx);else{e.style.transition='transform .2s,opacity .2s';e.style.transform='';e.style.opacity=''}};
  if(window.PointerEvent){
   e.addEventListener('pointerdown',ev=>{if(ev.target.closest('.sybx'))return;dn(ev.clientX,ev.clientY);try{e.setPointerCapture(ev.pointerId)}catch(_){}});
   e.addEventListener('pointermove',ev=>mvf(ev.clientX,ev.clientY));
   e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up)
  }else{
   e.addEventListener('touchstart',ev=>{if(ev.target.closest('.sybx'))return;const t=ev.touches[0];dn(t.clientX,t.clientY)},{passive:true});
   e.addEventListener('touchmove',ev=>{const t=ev.touches[0];mvf(t.clientX,t.clientY)},{passive:true});
   e.addEventListener('touchend',up);e.addEventListener('touchcancel',up)}}
 e.dataset.m=m;e.style.background=bad?'var(--bad)':'var(--card)';e.style.color=bad?'#fff':'var(--tx)';e.querySelector('.sybt').textContent=m}
function pushBad(e){const c=(e&&e.code)||'';let m,bad=1;
 if(c==='permission-denied')m='تعذّر رفع بياناتك: صلاحيات Firestore تحتاج تحديثاً (أضف قاعدة parts)';
 else if(c==='invalid-argument'||/size|large|exceed/i.test((e&&e.message)||''))m='تعذّر رفع بياناتك: حجم البيانات كبير، احذف بعض الصور من الدفاتر';
 else if(c==='resource-exhausted'){m='تجاوز حسابك حصة الاستخدام اليومية للسحابة. بياناتك محفوظة على جهازك وستُرفع تلقائياً حين تتجدّد الحصة';bad=0}
 else if(c==='unavailable'||c==='deadline-exceeded'||c==='network-request-failed'){m='لا يوجد اتصال بالإنترنت، ستُرفع تغييراتك تلقائياً عند عودته';bad=0}
 else m='تعذّرت المزامنة ('+(c||(e&&e.message)||'?')+')، سنعيد المحاولة تلقائياً';
 sync('⚠️ '+m);synBar(m,bad)}
/* ---- حماية من الكتابة فوق بيانات جهاز آخر: cv = آخر نسخة سحابية عرفها هذا الجهاز (بعد رفع أو تنزيل) ---- */
let chkNeed=true,gMsg='',hidAt=0,gWait=0;
const cvGet=uid=>{try{return +localStorage.getItem('qmrm_cv_'+uid)||0}catch(e){return 0}};
const cvSet=(uid,u)=>{try{if(uid&&u)localStorage.setItem('qmrm_cv_'+uid,String(u))}catch(e){dbg(e)}};
window.addEventListener('online',()=>{chkNeed=true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hidAt=Date.now();else if(hidAt&&Date.now()-hidAt>18e4){chkNeed=true;hidAt=0}});
async function cloudU(uid){const r=await fs.collection('users').doc(uid).get({source:'server'});return r.exists?((r.data()||{}).u||0):0}
/* true: تابع الرفع • false: استُبدلت بيانات الجهاز بالأحدث من السحابة (لا رفع) • 'wait': المستخدم يكتب الآن، أعد المحاولة */
async function pushGuard(uid,u){
 const ru=await cloudU(uid),cv=cvGet(uid);
 if(!ru||ru===u){chkNeed=false;cvSet(uid,ru||0);return true}
 if(!cv&&ru<=u){chkNeed=false;cvSet(uid,ru);return true}
 if(cv&&ru<=cv){chkNeed=false;return true}
 /* هنا غيّر جهاز آخر السحابة منذ آخر مزامنة لنا */
 if(ru>u){
  if(editingNow()&&gWait<10){gWait++;return 'wait'}
  gWait=0;const c=await readCloud(uid);if(!c||!c.d){chkNeed=false;return true}
  adopt(JSON.parse(c.d),0);chkNeed=false;gMsg='حُدّثت بياناتك من جهاز آخر لأن نسخته أحدث. تعديلات هذا الجهاز السابقة محفوظة في «النسخ الاحتياطي ← نسخ تلقائية».';return false}
 const c=await readCloud(uid);if(c&&c.d)await snapPut(c.d,c.u,'نسخة السحابة قبل استبدالها بتعديلات هذا الجهاز','e');
 chkNeed=false;gMsg='رُفعت تعديلات هذا الجهاز. وكانت السحابة تحوي تعديلات من جهاز آخر، وحُفظت نسخة منها في «النسخ الاحتياطي ← نسخ تلقائية».';return true}
async function pushNow(strict){
 if(!fu||!fs)return false;
 if(pushing){again=true;if(!strict)return false;while(pushing)await new Promise(r=>setTimeout(r,200))}
 pushing=true;let ok=false,wait=false;
 try{
  do{again=false;
   const uid=fu.uid,d=JSON.stringify(S),u=S._u||Date.now(),ref=fs.collection('users').doc(uid);
   if(chkNeed){const g=await pushGuard(uid,u);if(g===false){ok=true;again=false;break}if(g==='wait'){wait=true;break}}
   if(d.length<=INL)await ref.set({d,u,n:0});
   else{const ps=cutParts(d),bt=fs.batch(),pc=ref.collection('parts');ps.forEach((x,i)=>bt.set(pc.doc('p'+i),{s:x,u}));bt.set(ref,{d:'',u,n:ps.length});await bt.commit()}
   cvSet(uid,u)
  }while(again);
  if(wait)setTimeout(()=>{if(fu&&!pt&&!pushing)pushNow()},4000);
  else{pushFail=0;ok=true;const m=gMsg;gMsg='';synBar(m,0);if(m)setTimeout(()=>synBar(''),15000);sync('تمت المزامنة ✅')}
 }catch(e){pushFail++;chkNeed=true;pushBad(e);const c=e&&e.code;if(c!=='permission-denied'&&c!=='invalid-argument')setTimeout(()=>{if(fu&&!pt&&!pushing)pushNow()},c==='resource-exhausted'?6e5:Math.min(60000,4000*Math.pow(2,Math.min(pushFail,4))))}
 finally{pushing=false}
 return ok}
function push(){if(!fu)return;clearTimeout(pt);pt=setTimeout(()=>{pt=null;pushNow()},lastSz>2e6?25000:lastSz>6e5?12000:lastSz>15e4?5000:1500)}
async function readCloud(uid){
 for(let t=0;t<2;t++){
  const ref=fs.collection('users').doc(uid),r=await ref.get();
  if(!r.exists)return null;
  const c=r.data();let d=c.d||'';
  if(c.n>0){const q=await ref.collection('parts').get(),m={};q.forEach(x=>{m[x.id]=x.data()});const a=[];let bad=0;
   for(let i=0;i<c.n;i++){const x=m['p'+i];if(!x||x.u!==c.u){bad=1;break}a.push(x.s)}
   if(bad){if(t==0){await new Promise(r=>setTimeout(r,900));continue}throw{code:'parts-mismatch'}}
   d=a.join('')}
  return{d,u:c.u||0}}
 return null}
function localExtra(cl){const ids=a=>new Set((a||[]).map(x=>x.id)),n=ids(cl.nbs),t=ids(cl.tasks);return(S.nbs||[]).some(x=>!n.has(x.id))||(S.tasks||[]).some(x=>!t.has(x.id))}
function adopt(cl,warn){
 const extra=warn&&localExtra(cl);
 try{if(fu&&(warn||(S._u||0)>cvGet(fu.uid)))snapPut(S,S._u||0,warn?'بيانات هذا الجهاز قبل التحميل من السحابة':'بيانات هذا الجهاز قبل التحديث من جهاز آخر','e')}catch(e){dbg(e)}
 if(extra){try{localStorage.setItem('qmrm_prev_'+fu.uid,JSON.stringify({at:Date.now(),s:S}))}catch(e){dbg(e)}}
 S=Object.assign(EMPTY(),cl);S._uid=fu.uid;S.lang=BOOT_LANG;migrate();cvSet(fu.uid,S._u);
 try{localStorage.setItem('qmrm',JSON.stringify(S))}catch(e){dbg(e)}
 idb.set('S',JSON.stringify(S)).catch(()=>{});applyTheme();draw();
 if(extra){synBar('وُجدت بيانات على هذا الجهاز غير موجودة في السحابة. يمكنك استعادتها من الإعدادات ← استعادة بيانات الجهاز.',1);setTimeout(()=>synBar(''),15000)}}
const editingNow=()=>{const a=document.activeElement;return !!a&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.nodeName||''))};
async function syncDown(){
 if(!fu||!fs||pushing||pt)return;
 const uid=fu.uid;
 try{const c=await readCloud(uid);if(!c||!fu||fu.uid!==uid||pt||pushing)return;
  if(c.u>(S._u||0)){
   if(editingNow()&&dnTry<10){dnTry++;setTimeout(syncDown,3000);return}
   dnTry=0;adopt(JSON.parse(c.d),0);sync('تم تحديث بياناتك من السحابة ☁️')}
 }catch(e){dbg(e)}}
function listen(){
 if(unsub){try{unsub()}catch(e){dbg(e)}unsub=null}
 if(!fu||!fs)return;const uid=fu.uid;
 try{unsub=fs.collection('users').doc(uid).onSnapshot(sn=>{if(!fu||fu.uid!==uid||sn.metadata.hasPendingWrites)return;const c=sn.data();if(c&&(c.u||0)>(S._u||0))syncDown();else if(c&&(c.u||0)>cvGet(uid))chkNeed=true},()=>{})}catch(e){dbg(e)}}
async function pull(){
 try{await idbReady;const uid=fu.uid,c=await readCloud(uid);
  if(!fu||fu.uid!==uid)return;
  if(c){const cl=JSON.parse(c.d);
   if(S._uid!==uid||c.u>(S._u||0)){adopt(cl,1);sync('تم تحميل بياناتك من السحابة ☁️');listen();return}}
  S._uid=uid;save();sync('تمت المزامنة ✅');listen()
 }catch(e){pushBad(e)}}
function prevGet(){try{const t=localStorage.getItem('qmrm_prev_'+(fu&&fu.uid));return t?JSON.parse(t):null}catch(e){return null}}
function restorePrev(){const p=prevGet();if(!p||!fu)return;
 ask('استعادة بيانات هذا الجهاز التي كانت قبل التحميل من السحابة؟ ستُرفع إلى حسابك.',()=>{S=Object.assign(EMPTY(),p.s);S._uid=fu.uid;S.lang=BOOT_LANG;migrate();try{localStorage.removeItem('qmrm_prev_'+fu.uid)}catch(e){dbg(e)}save();applyTheme();draw();toast('تمت الاستعادة')},'نعم، استعد')}
const ERR={'auth/invalid-email':'البريد غير صحيح','auth/invalid-credential':'البريد أو كلمة المرور غير صحيحة','auth/user-not-found':'لا يوجد حساب بهذا البريد','auth/wrong-password':'كلمة المرور غير صحيحة','auth/email-already-in-use':'هذا البريد مسجّل مسبقاً، سجّل الدخول','auth/weak-password':'كلمة المرور ضعيفة (6 أحرف على الأقل)','auth/network-request-failed':'تحقق من الإنترنت','auth/missing-password':'اكتب كلمة المرور','auth/missing-email':'اكتب بريدك الإلكتروني','auth/operation-not-allowed':'تسجيل الدخول بالبريد غير مفعّل في Firebase','auth/too-many-requests':'محاولات كثيرة، انتظر قليلاً','auth/unauthorized-domain':'هذا النطاق غير مصرّح به في Firebase','auth/internal-error':'خطأ داخلي في Firebase','bad-username':'اسم المستخدم من 3 إلى 20 حرفاً: أحرف إنجليزية صغيرة وأرقام و _ و .','username-taken':'اسم المستخدم محجوز، اختر اسماً آخر','username-notfound':'اسم المستخدم غير موجود','permission-denied':'غير مسموح: حدّث قواعد Firestore (القواعد الجديدة في شرح التحديث)','auth/popup-closed-by-user':'أُغلقت نافذة Google قبل إتمام الدخول','auth/popup-blocked':'المتصفح حظر النافذة، اسمح بالنوافذ المنبثقة وأعد المحاولة','auth/cancelled-popup-request':'أُلغيت المحاولة، أعد المحاولة','auth/account-exists-with-different-credential':'هذا البريد مسجّل بطريقة دخول أخرى'};
const er=e=>sync('⚠️ '+(ERR[e.code]||'حدث خطأ')+' ('+(e.code||e.message)+')');
const unOk=u=>/^[a-z0-9_.]{3,20}$/.test(u);
async function unGet(u){const d=await fs.collection('usernames').doc(u).get();return d.exists?d.data():null}
async function claimUn(raw){const u=String(raw||'').trim().toLowerCase(),cu=(fa&&fa.currentUser)||fu;if(!unOk(u))throw{code:'bad-username'};if(!cu)throw{code:'auth/requires-recent-login'};const ref=fs.collection('usernames').doc(u);
 await fs.runTransaction(async tx=>{const d=await tx.get(ref);if(d.exists&&d.data().uid!==cu.uid)throw{code:'username-taken'};tx.set(ref,{uid:cu.uid,email:cu.email})});
 const old=prof().user;if(old&&old!==u){try{await fs.collection('usernames').doc(old).delete()}catch(e){dbg(e)}}prof().user=u;save()}
async function resolveEmail(id){id=id.trim();if(id.includes('@'))return id;const d=await unGet(id.toLowerCase());if(!d)throw{code:'username-notfound'};return d.email}
async function unSave(){try{await claimUn($('#unin').value);toast('تم حفظ اسم المستخدم');draw()}catch(e){er(e)}}
async function doIn(id,p){if(!id||!p){sync('⚠️ اكتب البريد أو اسم المستخدم وكلمة المرور');return}if(busy)return;busy=1;sync('⏳ جارٍ تسجيل الدخول...');try{const m=await resolveEmail(id);await fa.signInWithEmailAndPassword(m,p);sync('✅ تم تسجيل الدخول')}catch(e){er(e)}busy=0}
async function aIn(){return doIn($('#ae').value.trim(),$('#ap').value)}
async function doUp(m,u,p){if(!m.includes('@')||!p){sync('⚠️ لإنشاء حساب اكتب بريدك الإلكتروني وكلمة المرور');return}if(!unOk(u)){er({code:'bad-username'});return}sync('⏳ جارٍ إنشاء الحساب...');
 try{if(await unGet(u))throw{code:'username-taken'};await fa.createUserWithEmailAndPassword(m,p);await claimUn(u);sync('✅ تم إنشاء الحساب باسم المستخدم @'+u)}catch(e){er(e)}}
async function aUp(){return doUp($('#ae').value.trim(),$('#au').value.trim().toLowerCase(),$('#ap').value)}
async function doRs(id){if(!id){sync('⚠️ اكتب بريدك أو اسم المستخدم');return}if(busy)return;busy=1;sync('⏳ جارٍ إرسال الرابط...');
 try{const m=await resolveEmail(id);try{fa.languageCode='ar'}catch(e){dbg(e)}
  try{const ms=await fa.fetchSignInMethodsForEmail(m);if(ms.length&&!ms.includes('password')){sync('ℹ️ هذا البريد مسجّل بواسطة Google فقط: ادخل بزر Google ثم أنشئ كلمة مرور من «إعدادات الحساب».');try{fa.languageCode='ar'}catch(e){dbg(e)}busy=0;return}}catch(e){dbg(e)}
  await fa.sendPasswordResetEmail(m,{url:location.origin+location.pathname,handleCodeInApp:false});
  sync('✅ تم إرسال رسالة إلى \u2066'+m.slice(0,3)+'*'.repeat(Math.max(0,m.length-3))+'\u2069 — لم تصلك؟ افحص البريد المزعج (Spam). وإن كان حسابك عبر Google فادخل بزر Google.')}catch(e){er(e)}try{fa.languageCode='ar'}catch(e){dbg(e)}busy=0}
async function aRs(){return doRs($('#ae').value.trim())}
async function out(){
 clearTimeout(pt);pt=null;if(!(await pushNow(true))){tab='se';draw();sync('تعذّر رفع بياناتك، لم يتم الخروج ⚠️');return}
 const uid=fu.uid;accQuiet=1;
 try{await fa.signOut()}catch(e){dbg(e)}
 accRemove(uid);const o=accNext();$('#sh').innerHTML='';
 if(o){accQuiet=0;await accSwitch(o.uid,true);return}
 fa=firebase.auth();fs=firebase.firestore();fu=null;
 S=EMPTY();clearTimeout(idbT);idb.del('S').catch(()=>{});try{localStorage.removeItem('qmrm');localStorage.removeItem('qmrm_guest');localStorage.removeItem('qmrm_acta')}catch(e){dbg(e)}
 accQuiet=0;draw();awMode='in';awShow()}
/* ---------- منتقي اللون الطيفي ---------- */
const hsv2hex=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return'#'+[f(5),f(3),f(1)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')};
const hex2hsv=hx=>{const n=parseInt(hx.slice(1),16),r=(n>>16)/255,g=((n>>8)&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){h=mx==r?((g-b)/d)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,mx?d/mx:0,mx]};
let cT='app',cH=140,cS=1,cV=.6;
function colSheet(t){cT=t;const hx=x=>(typeof x=='string'&&/^#[0-9a-f]{6}$/i.test(x))?x:'#1565c0',pg=()=>{const n=nbCP();return n.pc!=null?n.pc:nbK().pc};const cur=t=='app'?hx(th().custom||thPal(thCur(),false).pri):(t=='pen'||t=='txt')?hx(nbCol):t=='cov'?hx(nbK().c):hx(pg()||'#ffffff');[cH,cS,cV]=hex2hsv(cur);colRender()}
function colRender(){const hx=hsv2hex(cH,cS,cV);$('#sh').innerHTML=shW(`<b>اختيار اللون</b>${cT=='cov'?`<div id="cvprev" style="max-width:150px;margin:8px auto">${cover({...nbK(),c:hx},'')}</div>`:''}<div class="m" style="margin-top:8px">تدرج اللون</div><input type="range" class="cr" id="cr1" min="0" max="360" value="${Math.round(cH)}" oninput="colSet()" style="background:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)">
 <div class="m">تشبع اللون</div><input type="range" class="cr" id="cr2" min="0" max="100" value="${Math.round(cS*100)}" oninput="colSet()" style="background:linear-gradient(90deg,#fff,${hsv2hex(cH,1,1)})">
 <div class="m">القيمة</div><input type="range" class="cr" id="cr3" min="0" max="100" value="${Math.round(cV*100)}" oninput="colSet()" style="background:linear-gradient(90deg,#000,${hsv2hex(cH,1,1)})">
 <div class="row" style="margin:8px 0"><div id="crp" style="width:56px;height:56px;border-radius:12px;border:2px solid var(--bd);background:${hx}"></div><b id="crh" dir="ltr">${hx}</b></div><button type="button" onclick="colApply()">تعيين</button><button type="button" class="g" onclick="colCancel()">إلغاء</button>`)}
function colSet(){cH=+$('#cr1').value;cS=$('#cr2').value/100;cV=$('#cr3').value/100;const hx=hsv2hex(cH,cS,cV),pure=hsv2hex(cH,1,1);$('#crp').style.background=hx;$('#crh').textContent=hx;$('#cr2').style.background='linear-gradient(90deg,#fff,'+pure+')';$('#cr3').style.background='linear-gradient(90deg,#000,'+pure+')';
 if(cT=='cov'){const e=$('#cvprev .cov');if(e&&e.style&&e.style.setProperty)e.style.setProperty('--cc',hx)}
 else if(cT=='app')applyTheme(hx);
 else if(cT=='pg'){const ta=document.querySelectorAll('#nbpg .rt')[nbPi],w=ta&&ta.parentNode;if(w&&w.style)w.style.backgroundColor=hx}}
function colCancel(){$('#sh').innerHTML='';if(cT=='app')applyTheme();else if(cT=='pg')draw()}
function colApply(){const hx=hsv2hex(cH,cS,cV);$('#sh').innerHTML='';
 if(cT=='app'){th().custom=hx;th().acc=-1;save();applyTheme();draw()}
 else if(cT=='txt'){nbTxtColor(hx)}
 else if(cT=='pen'){nbCol=hx;draw()}
 else if(cT=='pg'){nbCP().pc=hx;nbMark('pc');save();draw()}
 else{nbK().c=hx;save();draw();nbEditCover(nbEd)}}

/* ---------- نسخ تلقائية محلية متدرّجة (IndexedDB): تحمي من الحذف بالخطأ ومن استبدال البيانات ---------- */
const SNAP_A=10,SNAP_E=4,SNAP_M=5,SNAP_GAP=12*36e5,SNAP_BIG=30e6,SNAP_LIM={a:SNAP_A,e:SNAP_E,m:SNAP_M};
let snapIdx=null,snapQ=Promise.resolve(),snapAll=0;
async function snapLoad(){if(snapIdx)return snapIdx;try{const t=await idb.get('snapIdx');const a=t?JSON.parse(t):[];snapIdx=Array.isArray(a)?a:[]}catch(e){snapIdx=[]}return snapIdx}
const snapEmpty=o=>!o||(!(o.tasks||[]).length&&!(o.logs||[]).length&&!(o.nbs||[]).length&&!Object.keys(o.juz||{}).length&&!(((o.hq||{}).g)||[]).length&&!((o.wrd||{}).log||[]).length);
/* src: كائن البيانات أو نصّها JSON. يُحوَّل إلى نص فوراً (قبل أي انتظار) فلا يتأثر بتغيّر S بعد الاستدعاء */
function snapPut(src,u,why,kind){const o=typeof src=='string'?null:src;if(o&&snapEmpty(o))return Promise.resolve(false);const sj=typeof src=='string'?src:JSON.stringify(src);
 let sm=null;try{const x=o||JSON.parse(sj);sm={nb:(x.nbs||[]).length,td:(x.tasks||[]).length,lg:(x.logs||[]).length}}catch(e){}
 const run=async()=>{try{if(sj.length>SNAP_BIG)return false;await snapLoad();
   if(snapIdx.some(x=>x.u===u&&x.n===sj.length))return false;
   const id=Date.now().toString(36)+Math.random().toString(36).slice(2,5),k=kind||'a';
   await idb.set('snap_'+id,sj);snapIdx.unshift({id,at:Date.now(),u:u||0,why:why||'',k,n:sj.length,sm});
   const cnt={};snapIdx=snapIdx.filter(x=>{cnt[x.k]=(cnt[x.k]||0)+1;if(cnt[x.k]>(SNAP_LIM[x.k]||SNAP_E)){idb.del('snap_'+x.id).catch(()=>{});return false}return true});
   await idb.set('snapIdx',JSON.stringify(snapIdx));return true}catch(e){dbg(e,'snap');return false}};
 snapQ=snapQ.then(run,run);return snapQ}
/* نسخة تلقائية: إن تغيّرت البيانات منذ آخر نسخة تلقائية ومرّ عليها 12 ساعة (أو لا توجد) */
async function snapAuto(){try{await snapLoad();const last=snapIdx.find(x=>x.k=='a'),t=Date.now();if((S._u||0)>(last?last.u:0)&&(!last||t-last.at>=SNAP_GAP))await snapPut(S,S._u||0,'نسخة تلقائية','a')}catch(e){dbg(e)}}
setTimeout(snapAuto,25000);setInterval(snapAuto,20*6e4);
document.addEventListener('visibilitychange',()=>{if(document.hidden)snapAuto()});
async function snapNow(){const ok=await snapPut(S,S._u||0,'نسخة يدوية','m');toast(ok?'تم حفظ نسخة على هذا الجهاز':'لا جديد لحفظه أو تعذّر الحفظ');if(tab=='bk')draw()}
function snapRestore(id){ask('استبدال بياناتك الحالية بهذه النسخة؟ نحتفظ بنسخة من بياناتك الحالية قبل الاستعادة، وتُرفع النسخة المستعادة إلى حسابك إن كنت مسجّلاً.',async()=>{
  let t=null;try{t=await idb.get('snap_'+id)}catch(e){dbg(e)}if(!t){toast('تعذّر قراءة هذه النسخة');return}
  let o;try{o=JSON.parse(t);if(!o||typeof o!='object'||!Array.isArray(o.tasks))throw 0}catch(e){toast('هذه النسخة تالفة');return}
  await snapPut(S,S._u||0,'بياناتك قبل الاستعادة','e');
  const uid=S._uid;S=Object.assign(EMPTY(),o);if(fu)S._uid=fu.uid;else if(uid)S._uid=uid;S.lang=BOOT_LANG;migrate();save();applyTheme();toast('تمت الاستعادة');go('home')},'نعم، استعد')}
function snapDel(id){ask('حذف هذه النسخة من الجهاز؟',async()=>{try{await snapLoad();snapIdx=snapIdx.filter(x=>x.id!=id);await idb.del('snap_'+id);await idb.set('snapIdx',JSON.stringify(snapIdx))}catch(e){dbg(e)}if(tab=='bk')draw()},'نعم، احذف')}
function snapCard(){if(snapIdx===null){snapLoad().then(()=>{if(tab=='bk')draw()});return ''}
 const L=snapIdx,kb=n=>n>=1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB',W={a:'تلقائية',e:'قبل استبدال',m:'يدوية'};
 return `<div class="c"><b>نسخ تلقائية على هذا الجهاز</b><div class="m" style="margin:4px 0 8px;line-height:1.7">يحفظ التطبيق نسخة من بياناتك كل 12 ساعة تقريباً، وقبل أي استبدال من السحابة. تبقى آخر ${SNAP_A} نسخ تلقائية. إن حُذف شيء بالخطأ ارجع لنسخة سابقة من هنا.</div>
 ${(snapAll?L:L.slice(0,4)).map(x=>{const d=new Date(x.at);return `<div class="row" style="flex-wrap:nowrap;gap:8px;padding:8px 0;border-top:1px solid var(--bd)"><div style="flex:1;min-width:0"><b>${hqLtr(ymd(d)+' '+hm(d))}</b><div class="m">${esc(x.k=='a'?W.a:(x.why||W[x.k]||''))}${x.sm?' • '+x.sm.td+' مهمة، '+x.sm.nb+' دفتر':''} • ${kb(x.n)}</div></div><button type="button" class="g" style="padding:6px 14px;width:auto;flex:none;margin:0" onclick="snapRestore('${x.id}')">استعادة</button><button type="button" class="g" style="padding:6px 10px;width:auto;flex:none;margin:0;color:var(--bad)" aria-label="حذف" onclick="snapDel('${x.id}')">${svg('trash')}</button></div>`}).join('')||'<div class="m">لا توجد نسخ بعد، ستظهر هنا تلقائياً.</div>'}
 ${L.length>4?`<button type="button" class="g" style="width:100%;margin-top:8px" onclick="snapAll=${snapAll?0:1};draw()">${snapAll?'إخفاء النسخ الأقدم':'عرض كل النسخ ('+L.length+')'}</button>`:''}
 <button type="button" class="g" style="width:100%;margin-top:8px" onclick="snapNow()">حفظ نسخة الآن</button></div>`}

/* ---------- المظهر واللغة ---------- */
const TH=[
{n:'فجر',h:166,s:1,g:'#f0b44c',ff:"'IBM Plex Sans Arabic'",rd:28,rb:18},
{n:'محيط',h:204,s:1,g:'#e3a94a',ff:"'Almarai'",rd:16,rb:10},
{n:'بنفسج',h:272,s:.95,g:'#d9a441',ff:"'Cairo'",rd:26,rb:14},
{n:'كهرمان',h:27,s:.9,g:'#b8862f',ff:"'Mada'",rd:18,rb:12},
{n:'زمرّد',h:160,s:1,g:'#c9a24a',ff:"'Tajawal'",rd:22,rb:12},
{n:'ورد',h:338,s:1,g:'#d4a24c',ff:"'El Messiri'",rd:24,rb:16},
{n:'قهوة',h:20,s:.5,g:'#c9a24a',ff:"'Noto Naskh Arabic'",rd:14,rb:8},
{n:'غرافيت',h:215,s:.12,g:'#b08d57',ff:"'IBM Plex Sans Arabic'",rd:12,rb:8}];
const hslHex=(h,s,l)=>{h=((h%360)+360)%360;s=Math.max(0,Math.min(100,s))/100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return'#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')};
const hexHsl=x=>{const n=parseInt(x.slice(1),16),r=(n>>16)/255,g=((n>>8)&255)/255,b=(n&255)/255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;let h=0;if(d){h=M==r?((g-b)/d)%6:M==g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}const l=(M+m)/2;return[h,d?d/(1-Math.abs(2*l-1))*100:0,l*100]};
const th=()=>S.theme||(S.theme={mode:'auto',acc:0});
function thCur(pv){const t=th(),c=pv||((t.acc<0&&t.custom)?t.custom:null);if(c){const[h,s,l]=hexHsl(c);return{n:'مخصص',h,s:Math.max(.03,Math.min(1.1,s/65)),c,S:s,L:l,g:'#c9a24a',ff:TH[0].ff,rd:20,rb:12}}return TH[t.acc||0]||TH[0]}
function thPal(T,d){const P=thPal0(T,d);if(T.c){const h=T.h,S=T.S,L=T.L;if(d){P.pri=hslHex(h,S,Math.max(L,62));P.h1=hslHex(h,S*.85,Math.min(Math.max(L*.6,12),30));P.h2=hslHex(h+10,S*.85,Math.min(Math.max(L*.6,12),30)+8)}else{P.pri=T.c;P.h1=T.c;P.h2=hslHex(h+10,S,Math.min(L+10,92));P.on=L>68?'#1a1a1a':'#fff'}}return P}
function thPal0(T,d){const h=T.h,s=T.s;return d?{bg:hslHex(h,40*s+4,7.5),card:hslHex(h,32*s+4,12.5),tx:hslHex(h,30*s+6,92),mut:hslHex(h,16*s+4,66),bd:hslHex(h,30*s+4,21),pri:hslHex(h,62*s+10,68),h1:hslHex(h,55*s+6,17),h2:hslHex(h+10,48*s+6,25),on:hslHex(h,50*s,9),bad:'#ef7b7b'}:{bg:hslHex(h,26*s+3,96.5),card:'#ffffff',tx:hslHex(h,40*s+6,13),mut:hslHex(h,14*s+4,40),bd:hslHex(h,22*s+4,90),pri:hslHex(h,58*s+6,30),h1:hslHex(h,60*s+6,24),h2:hslHex(h+10,52*s+6,36),on:'#fff',bad:'#c62828'}}
const thPat="url(\"data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><path d='M40 6 74 40 40 74 6 40Z' fill='none' stroke='white' stroke-width='2'/></svg>")+"\")";
function applyTheme(pv){const t=th(),r=document.documentElement,dm=typeof matchMedia!='undefined'&&matchMedia('(prefers-color-scheme: dark)').matches,dark=t.mode=='dark'||(t.mode=='auto'&&dm);
 if(t.mode=='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',t.mode);
 const T=thCur(pv),P=thPal(T,dark),v={bg:P.bg,card:P.card,tx:P.tx,mut:P.mut,bd:P.bd,pri:P.pri,on:P.on,bad:P.bad,h1:P.h1,h2:P.h2,a3:hslHex(T.h,45*T.s+8,dark?35:60),a4:dark?P.bg:hslHex(40,60,94),gold:T.g,ff:T.ff+",system-ui,'Segoe UI',Tahoma,sans-serif",rd:T.rd+'px',rb:T.rb+'px',hp:thPat};
 for(const k in v)r.style.setProperty('--'+k,v[k]);r.style.colorScheme=dark?'dark':'light';
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=P.h1;
 try{const mx=(c,k)=>`color-mix(in srgb,${c} ${k}%,#000)`;localStorage.setItem('qmSpl',JSON.stringify({a:P.h2,b:P.h1,c:dark?P.bg:mx(P.h1,55),t:P.on=='#fff'||dark?'#fff':P.on,g:T.g||'#f5d07a',g2:dark?P.tx:'#fbe9c0'}))}catch(e){}}
if(typeof matchMedia!='undefined')try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(th().mode=='auto')applyTheme()})}catch(e){dbg(e)}
function setTheme(k,v){th()[k]=v;save();applyTheme();draw()}
function appearance(){return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">اللغة والمظهر</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>${look()}`}
function setLang(l){S.lang=l;try{localStorage.setItem('qmrm_lang',l)}catch(e){dbg(e)}try{sessionStorage.setItem('qmrm_lang',l)}catch(e){dbg(e)}save();try{location.reload()}catch(e){dbg(e)}}
function thCard(T,i,on){const dk=th().mode=='dark'||(th().mode=='auto'&&matchMedia('(prefers-color-scheme: dark)').matches),P=thPal(T,dk);return `<div class="thc ${on?'on':''}" onclick="${i<0?"setTheme('acc',-1)":`setTheme('acc',${i})`}" style="--pb:${P.bg};--pd:${P.bd};--p1:${P.h1};--p2:${P.h2};--pc:${P.card};--pg:${T.g};--pp:${P.pri}"><div class="thp"><i class="thh"></i><i class="thl"></i><i class="thl s"></i><i class="tb2"></i></div><b style="font-family:${T.ff}">${T.n}</b></div>`}
function look(){const t=th(),L=S.lang=='en'?'en':'ar',seg=(a,cur,f)=>`<div class="seg">${a.map(([k,x])=>`<span class="${cur==k?'on':''}" onclick="${f}('${k}')">${x}</span>`).join('')}</div>`;
 return `<div class="c"><b>🎨 المظهر</b><div class="m" style="margin-top:6px">الوضع</div>${seg([['light','☀️ نهاري'],['dark','🌙 ليلي'],['auto','🔄 تلقائي']],t.mode,"setThM")}<div class="m" style="margin-top:14px">ثيم التطبيق (يغيّر الألوان والخط والشكل بالكامل)</div><div class="thg">${TH.map((T,i)=>thCard(T,i,(t.acc||0)==i)).join('')}${t.custom?thCard(thCur(t.custom),-1,t.acc<0):''}<div class="thc" onclick="colSheet('app')"><div class="thp" style="display:flex;align-items:center;justify-content:center"><span class="rainbow" style="width:44px;height:44px"></span></div><b>لون مخصص</b></div></div></div>
 <div class="c"><b>🌐 اللغة / Language</b>${seg([['ar','العربية'],['en','English']],L,'setLang')}</div>`}
const setThM=k=>setTheme('mode',k);

const ENR=[[/(\d+) سنة/g,"$1 years"],[/قبل (\d+) يوم/g,"$1 days ago"],[/(\d+) يوماً/g,"$1 days"],[/(\d+) يوم/g,"$1 days"],[/(\d+) كلمة/g,"$1 words"],[/(\d+) جلسة/g,"$1 sessions"],[/(\d+) جلسات/g,"$1 sessions"],[/(\d+) صفحات/g,"$1 pages"]];
const ENX={"سور": "Surahs", "أجزاء": "Juz", "صفحات": "Pages", "ج": "J", "من": "from", "إلى": "to", "أو": "or", "المهام": "Tasks", "تايمر": "Timer", "اختيار": "Choose", "بدأت": "Started", "ابدأ": "Start", "المستغرق": "Elapsed", "إيقاف": "Stop", "تشغيل": "Run", "إعادة": "Reset", "اكتب": "Type", "يعمل": "Running", "المؤقت": "Timer", "الاختبار": "Quiz", "الآيات": "Verses", "النتيجة": "Result", "انتهت": "Finished", "غفوة": "Snooze", "بدأ": "Started", "صح": "Correct", "غلط": "Wrong", "المدة": "Duration", "الإحصائيات": "Statistics", "مهمة": "Task", "حذف": "Delete", "يوم": "day", "أيام": "days", "آخر": "Last", "الجلسات": "Sessions", "المظهر": "Appearance", "إنهاء": "Finish", "استعادة": "Restore", "أرشفة": "Archive", "كلمة المرور": "Password", "الحذف": "Delete", "الدفاتر": "Notebooks", "سادة": "Plain", "جديدة": "New", "الخط": "Font", "خط": "Font", "سنة": "year", "كلمة": "word", "جلسة": "session", "جلسات": "sessions", "ساعة": "h", "بعد": "after", "تذكير": "Reminder", "الحالة": "Status", "الأصلي": "Original", "جامع": "Mosque", "بيت": "Home", "تغيير": "Change", "الشهر": "Month", "المجموع": "Total", "محفوظ": "Saved", "رابط": "Link", "يسار": "Left", "يمين": "Right", "أعلى": "Top", "أسفل": "Bottom", "تأكيد": "confirm", "مجلّد": "Hardcover", "حلزوني": "Spiral", "مسطّر": "Ruled", "مربعات": "Grid", "منقّط": "Dotted", "مدرسي": "School", "مقفل": "Locked", "مؤرشفة": "Archived", "أُنهيت": "Finished", "الملصقات": "Stickers", "إعدادات": "Settings", "القائمة": "Menu", "الاستمرارية": "Streak", "اختر": "Choose", "نعم": "Yes", "لا": "No", "إلغاء": "Cancel", "حفظ": "Save", "تعيين": "Set", "إضافة": "Add", "تم": "Done", "كما هو": "Keep as is", "اختصاره": "Shorten", "جزء": "Juz", "التقارير": "Reports", "تقرير": "Report", "التاريخ": "Date", "الوقت": "Time", "المهمة": "Task", "التقييم": "Rating", "سمع": "Heard", "أنهى": "Finished", "مدى": "Mada", "دفتري": "My notebook", "ملفات": "files", "فتح": "Open", "الكل": "All", "عادي": "Normal", "ضيف": "Guest", "ذكر": "Male", "أنثى": "Female", "دخول": "Sign in", "رجوع": "Back", "صفحة": "Page", "سورة": "Surah", "أصبت": "I was right", "ليلي": "Dark", "أخضر": "green", "أصفر": "yellow", "أحمر": "red", "بلكس": "IBM Plex", "الخط:": "Font:"},SMAP={"الفاتحة": "Al-Fatihah", "البقرة": "Al-Baqarah", "آل عمران": "Aal-Imran", "النساء": "An-Nisa", "المائدة": "Al-Ma'idah", "الأنعام": "Al-An'am", "الأعراف": "Al-A'raf", "الأنفال": "Al-Anfal", "التوبة": "At-Tawbah", "يونس": "Yunus", "هود": "Hud", "يوسف": "Yusuf", "الرعد": "Ar-Ra'd", "إبراهيم": "Ibrahim", "الحجر": "Al-Hijr", "النحل": "An-Nahl", "الإسراء": "Al-Isra", "الكهف": "Al-Kahf", "مريم": "Maryam", "طه": "Ta-Ha", "الأنبياء": "Al-Anbiya", "الحج": "Al-Hajj", "المؤمنون": "Al-Mu'minun", "النور": "An-Nur", "الفرقان": "Al-Furqan", "الشعراء": "Ash-Shu'ara", "النمل": "An-Naml", "القصص": "Al-Qasas", "العنكبوت": "Al-Ankabut", "الروم": "Ar-Rum", "لقمان": "Luqman", "السجدة": "As-Sajdah", "الأحزاب": "Al-Ahzab", "سبأ": "Saba", "فاطر": "Fatir", "يس": "Ya-Sin", "الصافات": "As-Saffat", "الزمر": "Az-Zumar", "غافر": "Ghafir", "فصلت": "Fussilat", "الشورى": "Ash-Shura", "الزخرف": "Az-Zukhruf", "الدخان": "Ad-Dukhan", "الجاثية": "Al-Jathiyah", "الأحقاف": "Al-Ahqaf", "محمد": "Muhammad", "الفتح": "Al-Fath", "الحجرات": "Al-Hujurat", "الذاريات": "Adh-Dhariyat", "الطور": "At-Tur", "النجم": "An-Najm", "القمر": "Al-Qamar", "الرحمن": "Ar-Rahman", "الواقعة": "Al-Waqi'ah", "الحديد": "Al-Hadid", "المجادلة": "Al-Mujadila", "الحشر": "Al-Hashr", "الممتحنة": "Al-Mumtahanah", "الصف": "As-Saff", "الجمعة": "Al-Jumu'ah", "المنافقون": "Al-Munafiqun", "التغابن": "At-Taghabun", "الطلاق": "At-Talaq", "التحريم": "At-Tahrim", "الملك": "Al-Mulk", "القلم": "Al-Qalam", "الحاقة": "Al-Haqqah", "المعارج": "Al-Ma'arij", "نوح": "Nuh", "الجن": "Al-Jinn", "المزمل": "Al-Muzzammil", "المدثر": "Al-Muddaththir", "القيامة": "Al-Qiyamah", "الإنسان": "Al-Insan", "المرسلات": "Al-Mursalat", "النبأ": "An-Naba", "النازعات": "An-Nazi'at", "عبس": "Abasa", "التكوير": "At-Takwir", "الانفطار": "Al-Infitar", "المطففين": "Al-Mutaffifin", "الانشقاق": "Al-Inshiqaq", "البروج": "Al-Buruj", "الطارق": "At-Tariq", "الأعلى": "Al-A'la", "الغاشية": "Al-Ghashiyah", "الفجر": "Al-Fajr", "البلد": "Al-Balad", "الشمس": "Ash-Shams", "الليل": "Al-Layl", "الضحى": "Ad-Duha", "الشرح": "Ash-Sharh", "التين": "At-Tin", "العلق": "Al-Alaq", "القدر": "Al-Qadr", "البينة": "Al-Bayyinah", "الزلزلة": "Az-Zalzalah", "العاديات": "Al-Adiyat", "القارعة": "Al-Qari'ah", "التكاثر": "At-Takathur", "العصر": "Al-Asr", "الهمزة": "Al-Humazah", "الفيل": "Al-Fil", "قريش": "Quraysh", "الماعون": "Al-Ma'un", "الكوثر": "Al-Kawthar", "الكافرون": "Al-Kafirun", "النصر": "An-Nasr", "المسد": "Al-Masad", "الإخلاص": "Al-Ikhlas", "الفلق": "Al-Falaq", "الناس": "An-Nas", "آل_عمران": "Aal-Imran"},SMX={"ص": "Sad", "ق": "Qaf"},SMRE=new RegExp('(?<![\\u0600-\\u06FF_])('+Object.keys(SMAP).sort((a,b)=>b.length-a.length).join('|')+')(?![\\u0600-\\u06FF_])','g');
/* أنماط الأعداد: مفرد/جمع صحيح بالإنجليزية (الأنماط القديمة استُبدلت) */
ENR.length=0;
{const N='(\\d+(?:\\.\\d+)?)',P=(s,p)=>(m,n)=>n+' '+(+n==1?s:p),A=(w,s,p)=>[new RegExp(N+' (?:'+w+')','g'),P(s,p)];
 ENR.push(
  [new RegExp('قبل '+N+' (?:يوماً|يوم|أيام)','g'),(m,n)=>n+(+n==1?' day ago':' days ago')],
  [new RegExp('(\\d+) من (\\d+)','g'),'$1 of $2'],
  A('سنوات|سنة|سنةً','year','years'),A('يوماً|يوم|أيام','day','days'),A('أسبوعاً|أسابيع|أسبوع','week','weeks'),A('أشهر|شهراً|شهر','month','months'),
  A('كلمة|كلمات','word','words'),A('جلسات|جلسة','session','sessions'),A('صفحات|صفحة','page','pages'),A('أجزاء|جزءاً|جزء','juz','juz'),A('سور|سورة','surah','surahs'),
  A('طلاب|طالباً|طالب','student','students'),A('مجموعات|مجموعة','group','groups'),A('آيات|آية','verse','verses'),A('مواضع|موضعاً|موضع','position','positions'),
  A('دقائق|دقيقة','min','min'),A('ثوانٍ|ثانية','sec','sec'),A('ساعات|ساعة','hour','hours'),A('ركعات|ركعة','rak\'ah','rak\'ahs'),A('مهام|مهمة','task','tasks'),A('ختمات|ختمة','khatmah','khatmahs'),
  [/From verse (\d+) - (\d+)/g,'verses $1 - $2'],[/from verse (\d+) - (\d+)/g,'verses $1 - $2'],
  [/(^|[^؀-ۿ])من (\d+) إلى (\d+)/g,'$1from $2 to $3'],[/(^|[^؀-ۿ])من (\d+)(?![\d.\-\/])/g,'$1of $2'],
  [/بعد (\d+)/g,'in $1'],[/جامع (\d+)/g,'Mosque $1'],[/بيت (\d+)/g,'Home $1'],[/^تم \((\d+)\)/g,'Done ($1)'],
  [/(\d+)\. ص(?![؀-ۿ])/g,'$1. Sad'],[/(\d+)\. ق(?![؀-ۿ])/g,'$1. Qaf'],
  [/(^|[^؀-ۿ])ج(\d+)/g,'$1Juz $2'],[/(^|[^؀-ۿ])ص (\d+)/g,'$1p. $2'],[/(^|[^؀-ۿ])ص(\d+)/g,'$1p.$2'],
  [/صفحة (\d+) \/ (\d+)/g,'Page $1 / $2'],[/تم التطبيق على (\d+) صفحة/g,(m,n)=>'Applied to '+n+(+n==1?' page':' pages')],[/صفحة (\d+)/g,'Page $1'],
  [/عدد آيات السورة: (\d+)/g,'Verses in this surah: $1']
 )}
Object.assign(EN,{"ثيم التطبيق (يغيّر الألوان والخط والشكل بالكامل)":"App theme (changes colors, font and shape)","لون مخصص":"Custom color","نيلي ملكي":"Royal indigo","محيط":"Ocean","بنفسج":"Violet","كهرمان":"Amber","زمرّد":"Emerald","ورد":"Rose","قهوة":"Coffee","غرافيت":"Graphite","اضغط القلم بجانب اسم الدفتر لتعديل شكله (الغلاف والألوان والصفحة والقفل).":"Tap the pencil next to the notebook name to edit it (cover, colors, page, lock)."});
Object.assign(EN,{"ضع ✓ أو ✗ على المهمة فتنتقل إلى الأرشيف بعد 5 ثوانٍ (اضغط العلامة نفسها لإلغاء)، ومنه تستطيع استرجاعها.":"Mark a task ✓ or ✗ and it moves to the archive after 5 seconds (tap the same mark to cancel); you can restore it from there."});
Object.assign(ENX,{'الصلاة':'Prayer'});Object.assign(ENX,{'تقريباً':'approximately','تقريبا':'approximately'});Object.assign(ENX,{'كل':'every','على':'on','هذا':'this','هذه':'this','لم':'not','أي':'any','عن':'about','مع':'with','عند':'at','لكل':'per','فقط':'only','أول':'first','أكثر':'more','الآن':'now'});Object.assign(EN,{'في كل مرة':'each time','كل مرة':'each time','مرة واحدة':'once'});
Object.assign(EN,{'مجموعة جديدة':'New group','طالب جديد':'New student','نسخ':'Copy','المزيد':'More','إيقاف مؤقت':'Pause','الصوت':'Sound','قفل':'Lock','المزامنة':'Sync'});Object.assign(EN,{'الحفظ والمراجعة':'Memorization & review','جداول المراجعة والحفظ':'Review and memorization schedules'});
Object.assign(ENX,{'الدفتر':'Notebook'});Object.assign(EN,{"💬 المحادثة":"💬 Chat","المحادثة":"Chat","اكتب رسالة…":"Type a message…","لا توجد رسائل بعد، ابدأ المحادثة":"No messages yet, start the chat","جارٍ التحميل…":"Loading…","إرسال":"Send"});Object.assign(EN,{'تقدّمك وسجل جلساتك':'Your progress and session history'});
Object.assign(EN,{'مزامنة البيانات':'Sync data','اختر طريقة المزامنة مع حسابك.':'Choose how to sync with your account.','تلقائية':'Automatic','يدوية':'Manual','تُرفع تغييراتك إلى حسابك تلقائياً بعد كل تعديل.':'Your changes are uploaded to your account automatically after every edit.','لا تُرفع التغييرات إلا عند ضغط «مزامنة الآن».':'Changes are only uploaded when you tap “Sync now”.','مزامنة الآن':'Sync now','هل تريد الحذف؟':'Do you want to delete this?','اسحب الصورة داخل الغلاف لتحريكها (يمين/يسار/فوق/تحت)، وكبّر أو صغّر:':'Drag the image inside the cover to reposition it, and zoom in or out:'});
Object.assign(EN,{'هل تريد الاسترجاع؟':'Do you want to restore it?','↕ ترتيب':'↕ Reorder','↺ البداية':'↺ Reset start','الأهداف':'Goals','هدف جديد':'New goal','+ هدف جديد':'+ New goal','تعديل الهدف':'Edit goal','تاريخ الاستحقاق':'Due date','تاريخ البدء':'Start date','تذكير تتبع الصلاة':'Prayer tracking reminder','تذكير بتتبع الصلاة':'Prayer tracking reminder','يظهر في صفحة «اليوم» إذا بقيت صلوات بلا تسجيل':'Shown on the Today page when prayers are not recorded','يبدأ التذكير من الساعة':'Reminder starts at','لم تسجّل اليوم':'Not recorded today','تاريخ الاستحقاق قبل تاريخ البدء':'Due date is before start date','الوصف (إختياري)':'Description (optional)','إختر النوع':'Choose type','شريط التقدم تلقائي':'Auto progress bar','ذكّرني':'Remind me','تقدم الإنجازات':'Progress','حذف الهدف':'Delete goal','هل تريد حذف الهدف؟':'Delete this goal?','تذكير بالأهداف':'Goal reminders','اكتب عنوان الهدف':'Enter a goal title','أهداف الحياة':'Life goals','المدى الطويل':'Long term','المدى القصير':'Short term','سنوي':'Yearly','ربع سنوي':'Quarterly','شهري':'Monthly','أسبوعي':'Weekly','يومي':'Daily','أخرى':'Other','تم إرسال رسالة إلى':'Message sent to','الحسابات':'Accounts','إضافة حساب':'Add account','انتهت جلسة هذا الحساب، أضفه من جديد':'This account session expired, add it again','تم التبديل إلى':'Switched to','هذا الحساب مضاف مسبقاً':'This account is already added'});
const ENK=Object.keys(EN).sort((a,b)=>b.length-a.length);
/* محرّك الترجمة: مطابقة كاملة للنص أولاً، ثم أنماط الأرقام، ثم عبارات كاملة بحدود كلمات (لا استبدال داخل الكلمة) */
const trAr=c=>{const x=c.charCodeAt(0);return(x>=0x621&&x<=0x65F)||(x>=0x670&&x<=0x6D3)||(x>=0x6FA&&x<=0x6FF)};
let ENW=null,ENW2=null,ENRc=null,ENRn=-1,ENWn=-1;
function trIdx(){trC.clear();const m={},m2={},add=(k,v)=>{k=String(k).trim();if(!k||!trAr(k[0]))return;const w=k.match(/^[؀-ۿ]+/)[0];(m[w]=m[w]||{})[k]=String(v).trim();if(/\s/.test(k))(m2[w]=m2[w]||{})[k]=String(v).trim()};
 for(const k in ENX)if(!/^(ج|من|بعد|ص|ق|أو|إلى)$/.test(k))add(k,ENX[k]);for(const k in EN)add(k,EN[k]);for(const k in SMAP){add(k,SMAP[k]);if(k.includes('_'))add(k.replace(/_/g,' '),SMAP[k])}
 const so=o=>{const r={};for(const w in o){r[w]=Object.keys(o[w]).sort((a,b)=>b.length-a.length).map(k=>[k,o[w][k]])}return r};ENW=so(m);ENW2=so(m2);ENWn=Object.keys(EN).length+Object.keys(ENX).length}
function trWords(t,multi){if(!ENW||ENWn!=Object.keys(EN).length+Object.keys(ENX).length)trIdx();const IX=multi?ENW2:ENW;let o='',i=0;const n=t.length;
 while(i<n){const c=t[i];if(trAr(c)&&(i==0||!trAr(t[i-1]))){let j=i;while(j<n&&trAr(t[j]))j++;const L=IX[t.slice(i,j)];let hit=null;
   if(L)for(const kv of L){const k=kv[0];if(t.startsWith(k,i)){const e=i+k.length;if(e>=n||!trAr(t[e])){hit=kv;break}}}
   if(hit){o+=hit[1];i+=hit[0].length;continue}o+=t.slice(i,j);i=j;continue}o+=c;i++}return o}
function trRx(){if(ENRc&&ENRn==ENR.length)return ENRc;ENRn=ENR.length;ENRc=ENR.map(([r,b])=>{const src=r.source,l=src[src.length-1];return[trAr(l)?new RegExp(src+'(?![\\u0600-\\u06FF])',r.flags):r,b]});return ENRc}
const trC=new Map();
function trs(t){if(!/[؀-ۿ]/.test(t))return t;let r=trC.get(t);if(r===undefined){r=trs0(t);if(trC.size>6000)trC.clear();trC.set(t,r)}return r}
function trs0(t){const tt=t.trim();if(!tt)return t;if(ENX[tt]!==undefined)return t.replace(tt,()=>ENX[tt]);if(SMX[tt]!==undefined)return t.replace(tt,()=>SMX[tt]);if(ENE[tt]!==undefined)return t.replace(tt,()=>ENE[tt]);if(EN[tt]!==undefined)return t.replace(tt,()=>EN[tt]);
 if(!/[؀-ۿ]/.test(t))return t;t=trWords(t,true);for(const[a,b]of trRx())t=t.replace(a,b);t=trWords(t,false);if(/[A-Za-z]/.test(t))t=t.replace(/(^|[^؀-ۿ])من(?![؀-ۿ])/g,'$1from');if(/[«»]/.test(t)){const o=(t.match(/«/g)||[]).length,c=(t.match(/»/g)||[]).length;t=o==c?t.replace(/«/g,'“').replace(/»/g,'”'):(c>o&&(t.match(/"/g)||[]).length%2==1)?t.replace(/»/,'"').replace(/[«»]/g,''):t.replace(/[«»]/g,'')}return t.replace(/؟/g,'?').replace(/،/g,',').replace(/؛/g,';').replace(/([A-Za-z]{3,}[.!?]\s+)([a-z])/g,(m,x,y)=>x+y.toUpperCase())}
const trSkip=n=>{for(;n;n=n.parentNode){if(/^(TEXTAREA|SCRIPT|STYLE)$/.test(n.nodeName||''))return true;if(n.getAttribute&&n.getAttribute('data-notr')!==null)return true;if(n.isContentEditable||(n.getAttribute&&n.getAttribute('contenteditable')==='true'))return true}return false};
const ENO={'حفظ':'Memorize','مراجعة':'Review'};
const ENE={'أسبوع':'Week','شهر':'Month','أسبوعان':'2 weeks','آية':'Verse','سنة':'1 year','كتابة':'Write','إدراج':'Insert'};
const trH=h=>{if(S.lang!='en')return h;const t=document.createElement('div');t.innerHTML=h;trNode(t);return t.innerHTML};
const trL=t=>S.lang=='en'?trs(String(t)):t;
function trNode(n){if(n.nodeType==3){const pn=n.parentNode;if(!trSkip(pn)){const tt=n.nodeValue.trim();if(pn&&pn.nodeName==='OPTION'&&ENO[tt])n.nodeValue=n.nodeValue.replace(tt,ENO[tt]);else n.nodeValue=trs(n.nodeValue)}return}
 if(n.nodeType!=1)return;(n.nodeName==='OPTION'?[n]:[]).concat([...n.querySelectorAll('option')]).forEach(o=>{if(!o.hasAttribute('value'))o.setAttribute('value',o.textContent)});const w=document.createTreeWalker(n,4,{acceptNode:t=>trSkip(t.parentNode)?2:1});let x;while(x=w.nextNode()){const pn=x.parentNode,tt=x.nodeValue.trim();x.nodeValue=(pn&&pn.nodeName==='OPTION'&&ENO[tt])?x.nodeValue.replace(tt,ENO[tt]):trs(x.nodeValue)}
 (n.matches&&n.matches('[placeholder]')?[n]:[]).concat([...n.querySelectorAll('[placeholder]')]).forEach(e=>e.placeholder=trs(e.placeholder));[...n.querySelectorAll('[data-ph]')].forEach(e=>e.setAttribute('data-ph',trs(e.getAttribute('data-ph'))));(n.matches&&n.matches('[title],[aria-label],[alt]')?[n]:[]).concat([...n.querySelectorAll('[title],[aria-label],[alt]')]).forEach(e=>['title','aria-label','alt'].forEach(a=>{const v=e.getAttribute(a);if(v&&/[\u0600-\u06FF]/.test(v))e.setAttribute(a,trs(v))}))}
const IC={target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',tag:'<path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="7.5" cy="7.5" r="1"/>',book:'<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',alarm:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>',chart:'<path d="M12 20V10M18 20V4M6 20v-4"/>',folder:'<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',notebook:'<path d="M4 4a2 2 0 0 1 2-2h12v20H6a2 2 0 0 1-2-2z"/><path d="M8 2v20M12 7h4M12 11h4"/>',library:'<path d="M4 3v18M9 3v18M14 5l5 15M3 21h18"/>',sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',unlock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7-2.6"/>',trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6M14 10v6"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',timer:'<circle cx="12" cy="14" r="8"/><path d="M12 10v4l2.5 1.5M9 2h6"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',play:'<path d="M7 4v16l13-8z" fill="currentColor"/>',reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',volume:'<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0"/>',repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',flame:'<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-2-1-3-3-3-5-3 3-4 6-4 9a7 7 0 0 0 7 7z"/>',trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',cloud:'<path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.7 1.5A4 4 0 0 0 6.5 19z"/>',key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2 0-2 1-3 3-3h2a3 3 0 0 0 3-3c0-5-4-10-10-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="11" r="1"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>',refresh:'<path d="M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2"/><path d="M18 2v4h-4M6 22v-4h4"/>',plus:'<path d="M12 5v14M5 12h14"/>',lines:'<path d="M4 7h16M4 12h16M4 17h16"/>',grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',dots:'<circle cx="6" cy="6" r="1.2"/><circle cx="12" cy="6" r="1.2"/><circle cx="18" cy="6" r="1.2"/><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/><circle cx="6" cy="18" r="1.2"/><circle cx="12" cy="18" r="1.2"/><circle cx="18" cy="18" r="1.2"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',grad:'<path d="M22 9 12 4 2 9l10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',ring:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',square:'<rect x="4" y="5" width="16" height="14" rx="2"/>',leaf:'<path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16zM4 21c2-6 5-9 9-11"/>',chev:'<path d="m15 6-6 6 6 6"/>',download:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',hl:'<path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/>',rl:'<path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',er:'<path d="M20 20H9L3.5 14.5a2 2 0 0 1 0-2.8L12 3.2a2 2 0 0 1 2.8 0l5.5 5.5a2 2 0 0 1 0 2.8L12 20"/><path d="M8 8l8 8"/>',alS:'<path d="M4 6h16M4 12h10M4 18h14"/>',alC:'<path d="M4 6h16M7 12h10M5 18h14"/>',alE:'<path d="M4 6h16M10 12h10M6 18h14"/>',ol:'<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',cs:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',bl:'<circle cx="5" cy="6" r="1.2"/><circle cx="5" cy="12" r="1.2"/><circle cx="5" cy="18" r="1.2"/><path d="M10 6h11M10 12h11M10 18h11"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',hourglass:'<path d="M6 2h12M6 22h12M7 2v4l5 6-5 6v4M17 2v4l-5 6 5 6v4"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',idcard:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16a3 3 0 0 1 6 0M14 10h5M14 14h4"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',camera:'<path d="M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',userx:'<circle cx="9" cy="8" r="4"/><path d="M1.5 21a7.5 7.5 0 0 1 15 0M17 8l5 5M22 8l-5 5"/>',logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',g:'<circle cx="12" cy="12" r="7" fill="#43a047" stroke="none"/>',y:'<circle cx="12" cy="12" r="7" fill="#f9a825" stroke="none"/>',r:'<circle cx="12" cy="12" r="7" fill="#e53935" stroke="none"/>'};
const EM={'🎯':'target','🏷':'tag','📖':'book','📅':'calendar','⏰':'alarm','📊':'chart','🗂':'folder','📓':'notebook','📒':'notebook','📚':'library','⚙':'sliders','👤':'user','👨':'user','👩':'user','🔒':'lock','🔓':'unlock','🗑':'trash','📦':'box','✅':'check','⏱':'timer','⏳':'timer','⏸':'pause','▶':'play','↺':'reset','↩':'reset','🔊':'volume','🔔':'bell','🔁':'repeat','⚠':'alert','🔥':'flame','🏆':'trophy','☁':'cloud','🔐':'key','🎨':'palette','🌐':'globe','☀':'sun','🌙':'moon','🔄':'refresh','➕':'plus','📏':'lines','▦':'grid','⠿':'dots','📄':'file','🎓':'grad','📘':'book','🌀':'ring','▭':'square','🌿':'leaf','🟢':'g','🟡':'y','🔴':'r'};
Object.assign(IC,{mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',clip:'<path d="m21 11-9 9a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',mapfold:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',clipcheck:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',sparkle:'<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15v4M17 17h4"/>',medal:'<path d="M7.2 15 2.7 7.1a2 2 0 0 1 .1-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.1a2 2 0 0 1 .1 2.2L16.8 15"/><path d="M11 12 5.1 2.2M13 12l5.9-9.8M8 7h8"/><circle cx="12" cy="17" r="5"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',pin:'<path d="M12 17v5M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',arrowdown:'<path d="M12 5v14M6 13l6 6 6-6"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',xmark:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',printer:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>'});
Object.assign(IC,{mosque:'<path d="M12 2.5v2.2M8 12.5a4 4 0 0 1 8 0M6.5 12.5h11V21M6.5 21v-8.5M10 21v-3a2 2 0 0 1 4 0v3M3 21h18M3.5 21V10.5l1.5-2.5 1.5 2.5M17.5 21V10.5l1.5-2.5 1.5 2.5V21"/>',battery:'<rect x="2" y="7.5" width="17" height="9" rx="2.2"/><path d="M22 10.5v3M6 12h6"/>'});
Object.assign(IC,{dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r=".6"/><circle cx="15.5" cy="8.5" r=".6"/><circle cx="12" cy="12" r=".6"/><circle cx="8.5" cy="15.5" r=".6"/><circle cx="15.5" cy="15.5" r=".6"/>'});
Object.assign(EM,{'🌙':'moon','🔒':'lock','🗑':'trash','🔄':'refresh','🔁':'repeat','⏳':'hourglass','📥':'download','💬':'chat','✏':'edit','🎲':'dice','↺':'reset','＋':'plus','✔':'check','✎':'edit','🎙':'mic','⭐':'star','⏹':'stop','📎':'clip','📷':'camera','🏫':'grad','🎉':'sparkle','✨':'sparkle','🗓':'calendar','🌴':'sun','🏅':'medal','🧭':'compass','📌':'pin','⬇':'arrowdown','🗄':'box','📱':'phone','✂':'scissors','❌':'xmark','🖨':'printer','📝':'edit','👥':'users','🕌':'mosque','🔋':'battery','📋':'copy'});
const EMR=new RegExp('('+Object.keys(EM).join('|')+')\\uFE0F?','g'),EMT=new RegExp(EMR.source);
const svg=k=>`<span class="ic" data-k="${k}"><svg viewBox="0 0 24 24">${IC[k]}</svg></span>`;
function icons(n){const skip=/^(TEXTAREA|SCRIPT|STYLE|OPTION|TITLE)$/,L=[];
 if(n.nodeType==3){if(n.parentNode&&!skip.test(n.parentNode.nodeName)&&EMT.test(n.nodeValue))L.push(n)}
 else if(n.nodeType==1){const w=document.createTreeWalker(n,4,{acceptNode:t=>skip.test(t.parentNode.nodeName)||!EMT.test(t.nodeValue)?2:1});let x;while(x=w.nextNode())L.push(x)}
 L.forEach(t=>{const f=document.createDocumentFragment();t.nodeValue.split(EMR).forEach((p,i)=>{if(i%2){const tp=document.createElement('template');tp.innerHTML=svg(EM[p]);f.appendChild(tp.content)}else if(p)f.appendChild(document.createTextNode(p))});t.parentNode.replaceChild(f,t)})}
const KL={plus:['إضافة','Add'],trash:['حذف','Delete'],edit:['تعديل','Edit'],check:['تم','Done'],play:['تشغيل','Play'],pause:['إيقاف مؤقت','Pause'],reset:['إعادة','Reset'],refresh:['تحديث','Refresh'],bell:['تنبيه','Alert'],volume:['الصوت','Sound'],chev:['التالي','Next'],download:['تحميل','Download'],copy:['نسخ','Copy'],camera:['كاميرا','Camera'],cloud:['المزامنة','Sync'],logout:['تسجيل الخروج','Sign out'],lock:['قفل','Lock'],unlock:['فتح القفل','Unlock'],sliders:['الإعدادات','Settings'],dots:['المزيد','More'],timer:['المؤقت','Timer'],alarm:['المنبّه','Alarm'],user:['الحساب','Account'],userx:['إزالة المستخدم','Remove user']};
const KT={'✕':['إغلاق','Close'],'×':['إغلاق','Close'],'+':['زيادة','Increase'],'−':['نقصان','Decrease'],'-':['نقصان','Decrease'],'›':['التالي','Next'],'‹':['السابق','Previous'],'☰':['القائمة','Menu']};
function harden(n){const A=S.lang=='en'?1:0,bs=new Set();
 if(n.nodeType==1){const c=n.closest&&n.closest('button');if(c)bs.add(c);if(n.querySelectorAll)n.querySelectorAll('button').forEach(b=>bs.add(b));
  (n.tagName=='INPUT'?[n]:(n.querySelectorAll?[...n.querySelectorAll('input')]:[])).forEach(i=>{if(!i.hasAttribute('maxlength')&&/^(text|search|tel|password|)$/.test(i.getAttribute('type')||''))i.setAttribute('maxlength',120)})}
 else if(n.parentElement){const c=n.parentElement.closest('button');if(c)bs.add(c)}
 bs.forEach(b=>{if(b.hasAttribute('aria-label'))return;const t=b.textContent.trim();if(t){const k=KT[t];if(k)b.setAttribute('aria-label',k[A]);return}const ic=b.querySelector('.ic[data-k]'),k=ic&&KL[ic.dataset.k];if(k)b.setAttribute('aria-label',k[A])})}
function initLang(){const en=S.lang=='en',r=document.documentElement;r.lang=en?'en':'ar';r.dir=en?'ltr':'rtl';
 const f=n=>{if(en)trNode(n);icons(n);try{harden(n)}catch(e){dbg(e)}};new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(f))).observe(document.body,{childList:true,subtree:true});f(document.body)}
/* ---------- الإشعارات ---------- */
const REM_SRC=[['gl','🎯 تذكير الأهداف',()=>glRemHtml()],['pr','🕌 تذكير الصلاة',()=>prRemHtml()],['wr','📖 الورد اليومي',()=>wrdCard()],['kh','🌙 الختمات',()=>khCard()],['hp','📌 الصفحات الصعبة',()=>hpCard()],['rv','🗓 جدول المراجعة',()=>rvCard()]];
function remSrcTg(k){S.remOff=S.remOff||{};S.remOff[k]=S.remOff[k]?0:1;save();draw()}
/* إشعار يومي خارج التطبيق لكل مصدر تذكير: S.remT[k]={on:1,t:'HH:MM'}؛ يُجدوَل أصلياً على أندرويد (kind:'daily') للأيام السبعة القادمة ويُعاد جدولته عند كل مزامنة */
const REM_DT={gl:'09:00',pr:'21:00',wr:'18:00',kh:'20:00',hp:'17:00',rv:'17:00'},remL=(a,b)=>S.lang=='en'?b:a,remTr=t=>S.lang=='en'?trs(t):t;
const remTG=k=>{const o=(S.remT||{})[k]||{},ok=v=>/^\d\d:\d\d$/.test(v||'');return{on:!!o.on,t:k=='pr'?prRem().t:(ok(o.t)?o.t:REM_DT[k]||'20:00')}};
function remTSet(k,p){S.remT=S.remT||{};S.remT[k]=Object.assign({},S.remT[k],p);save();try{natSync(true)}catch(e){dbg(e)}}
function remTTg(k){const o=remTG(k);remTSet(k,{on:o.on?0:1,t:o.t});
 if(!o.on){try{if(natOn()&&natPerm!='granted')natAsk();else if(!natOn()&&'Notification' in window&&Notification.permission=='default')Notification.requestPermission()}catch(e){dbg(e)}}draw()}
function remTTm(k,v){if(!/^\d\d:\d\d$/.test(v||''))return;if(k=='pr'){const P=prP();P.rem=Object.assign(prRem(),{t:v});save();try{natSync(true)}catch(e){dbg(e)}}else remTSet(k,{t:v})}
/* نص إشعار كل مصدر لليوم i (0 = اليوم): null = لا إشعار (أنجزتَه أو لا شيء مستحق). اليوم يُفحص فعلياً، والأيام القادمة تقديرية */
const REM_DAILY={
 gl:i=>{const L=glL().filter(g=>g.rem&&g.due&&glPr(g)<100&&glDays(g)-i<=1);return L.length?{t:'🎯 '+remL('تذكير بالأهداف','Goals reminder'),b:L.slice(0,3).map(g=>String(g.t).slice(0,40)).join(remL('، ',', '))}:null},
 pr:i=>{const P=prP();if(!P.start)return null;const d=new Date();d.setDate(d.getDate()+i);const k=ymd(d);if(k<P.start)return null;
  if(i==0){const rec=P.days[k]||{},miss=PK.map((q,j)=>(!rec[q]||!rec[q].s)?PN[j]:'').filter(Boolean);if(!miss.length)return null;
   return{t:'🕌 '+remL('تذكير بتتبع الصلاة','Prayer tracking reminder'),b:remL('لم تسجّل الصلاة اليوم: ','You have not logged today\'s prayers: ')+miss.map(remTr).join(remL('، ',', '))}}
  return{t:'🕌 '+remL('تذكير بتتبع الصلاة','Prayer tracking reminder'),b:remL('لم تسجّل الصلاة اليوم — افتح التطبيق وسجّلها.','You have not logged today\'s prayers — open the app and log them.')}},
 wr:i=>{const c=wrdCalc();if(!c||c.fin||c.paused||((c.late||c.days<=0)&&!c.fix))return null;
  if(i==0){if(c.dToday>=c.daily)return null;return{t:'📖 '+remL('وردك اليوم','Your daily portion'),b:remTr(wrdTxt(c.daily-c.dToday))+(c.dToday?remL(' (متبقٍ من وردك)',' (left of your portion)'):'')}}
  return{t:'📖 '+remL('وردك اليوم','Your daily portion'),b:remL('حان وقت وردك اليومي — افتح التطبيق وسجّل ما قرأت.','Time for your daily portion — open the app and log what you read.')}},
 kh:i=>{const L=khL().map(K=>({K,x:khIdxAt(K,i)})).filter(o=>o.x>=1&&o.x<=o.K.days&&(i>0||!(o.K.chk||{})[o.x]));if(!L.length)return null;
  return{t:'🌙 '+remL('الختمات','Khatma'),b:L.slice(0,3).map(o=>(o.K.name||remL('ختمة','Khatma'))+(i==0?': '+khTxt(o.K,khSeg(o.K,o.x)):'')).join('\n')}},
 hp:i=>{const n=i==0?hpDue().length:Object.keys(hpG()).length;if(!n)return null;
  return{t:'📌 '+remL('الصفحات الصعبة','Hard pages'),b:i==0?remL(n+' صفحات تحتاج مراجعة اليوم',n+' page(s) need review today'):remL('راجع صفحاتك الصعبة اليوم.','Review your hard pages today.')}},
 rv:i=>{if(!rvMem().length)return null;const n=i==0?rvDue().length:1;if(!n)return null;
  return{t:'🗓 '+remL('جدول المراجعة','Review schedule'),b:i==0?remL(n+' من الأجزاء للمراجعة اليوم',n+' juz to review today'):remL('حان وقت مراجعة اليوم.','Time for today\'s review.')}}};
function remDaily(now){const out=[];REM_SRC.forEach(([k])=>{const c=remTG(k),f=REM_DAILY[k];if(!c.on||!f)return;const [h,m]=c.t.split(':').map(Number);if(isNaN(h)||isNaN(m))return;
 for(let i=0;i<7;i++){const d=new Date(now);d.setDate(d.getDate()+i);d.setHours(h,m,0,0);if(d.getTime()<=now+3e4)continue;let x=null;try{x=f(i)}catch(e){dbg(e)}if(x)out.push({title:x.t,body:x.b,at:d.getTime()})}});return out}
function remBody(){const R=(S.rem=S.rem||[]).slice().sort((a,b)=>a.at.localeCompare(b.at)),now=Date.now(),d=new Date(now+3600e3),off=S.remOff||{};
 const rel=ms=>{const m=Math.round(ms/6e4);return m<60?m+' دقيقة':m<1440?Math.round(m/60)+' ساعة':Math.round(m/1440)+' يوم'};
 const tg=(on,f)=>`<button type="button" class="g" onclick="${f}" style="padding:4px 11px;font-size:12px;white-space:nowrap;${on?'color:var(--pri);border-color:var(--pri)':''}">${on?'✓ في السحب':'＋ للسحب'}</button>`;
 return `<div class="c"><b>تذكير جديد</b><input id="rt" placeholder="اكتب المهمة التي تريد التنبيه عليها" autocomplete="off"><div class="row" style="flex-wrap:nowrap"><input id="rd" type="date" value="${ymd(d)}" style="flex:1;min-width:0"><input id="rh" type="time" value="${hm(d)}" style="flex:1;min-width:0"></div><label class="row" style="gap:8px;margin:6px 0;font-size:14px"><input id="rhm" type="checkbox" checked style="width:auto;margin:0">إظهاره في تذكيرات السحب</label><button type="button" onclick="remAdd()" style="width:100%">إضافة التذكير</button></div>
 <div class="ph" style="padding:6px 16px;font-weight:700">تذكيرات التطبيق <span class="m" style="font-weight:400">(اختر ما يظهر بسحب الواجهة)</span></div>
 <div class="c">${REM_SRC.map(([k,n,f])=>{let live=0;try{live=!!f()}catch(e){dbg(e)}const T=remTG(k);return `<div class="row" style="flex-wrap:nowrap;gap:8px;padding:8px 0;border-top:1px solid var(--bd);align-items:flex-start"><div style="flex:1;min-width:0"><b>${n}</b><div class="m">${live?'مستحق الآن':'لا شيء مستحق الآن'}</div>
  <div class="row" style="gap:8px;margin-top:7px;flex-wrap:wrap;align-items:center"><button type="button" class="g" onclick="remTTg('${k}')" style="margin:0;width:auto;padding:4px 11px;font-size:12px;white-space:nowrap;${T.on?'color:var(--pri);border-color:var(--pri)':''}">${svg('bell')} ${T.on?'✓ إشعار يومي':'＋ إشعار يومي'}</button>${T.on?`<input type="time" value="${T.t}" onchange="remTTm('${k}',this.value)" aria-label="وقت الإشعار اليومي" style="width:auto;flex:none;margin:0;padding:3px 8px;font-size:14px">`:''}</div></div>${tg(!off[k],`remSrcTg('${k}')`)}</div>`}).join('').replace('border-top:1px solid var(--bd)','')}</div>
 <div class="m" style="padding:0 16px 8px;line-height:1.7">${typeof natOn=='function'&&natOn()?'«إشعار يومي»: يصلك إشعار في الوقت الذي تحدده حتى والتطبيق مغلق، ولا يصلك إن كنت قد أنجزت ما يخصّه اليوم. يلزم السماح بالإشعارات.':'«إشعار يومي»: يعمل خارج التطبيق على نسخة الأندرويد فقط.'}</div>
 <div class="ph" style="padding:6px 16px;font-weight:700">تذكيراتي</div>
 <div class="row" style="padding:0 16px"><span class="m">✓ ${R.filter(r=>r.s==1).length} • ✗ ${R.filter(r=>r.s==2).length} • ${R.filter(r=>!r.s).length} بلا تقييم</span></div>
 ${R.map(r=>{const t=new Date(r.at),ms=t-now;return `<div class="c"><div class="row" style="flex-wrap:nowrap;gap:10px;align-items:flex-start">${mk2(r.s||0,`remMk(${r.id},1)`,`remMk(${r.id},2)`)}<div style="flex:1;min-width:0"><b style="${r.s==1?'text-decoration:line-through;color:var(--mut)':r.s==2?'color:var(--bad)':''}">${esc(r.t)}</b><div class="m">${D[t.getDay()]} • ${ymd(t)} • ${hm(t)}</div><div class="m" style="color:${r.done?'var(--mut)':'var(--pri)'}">${r.done?'✅ تم التنبيه':ms<=0?remL('⏰ حان وقته','⏰ Due now'):remL('⏰ بعد ','⏰ In ')+rel(ms)}</div></div><button type="button" class="g" style="padding:4px 10px" onclick="remDel(${r.id})">🗑</button></div><div style="margin-top:8px">${tg(r.hm,`remHm(${r.id})`)}</div></div>`}).join('')||'<div class="c m">لا تذكيرات بعد</div>'}`}
function remAdd(){const t=$('#rt').value.trim(),d=$('#rd').value,h=$('#rh').value;if(!t||!d||!h)return;S.rem=S.rem||[];S.rem.push({id:S.id++,t,at:new Date(d+'T'+h).toISOString(),done:false,hm:($('#rhm')&&$('#rhm').checked)?1:0});save();draw();try{if('Notification' in window&&Notification.permission=='default')Notification.requestPermission()}catch(e){dbg(e)}}
function remMk(id,v){const r=S.rem.find(x=>x.id==id);chg(r.s,()=>{r.s=r.s==v?0:v;save();draw()})}
function remDel(id){const r=(S.rem||[]).find(x=>x.id==id);if(!r)return;ask('هل تريد حذف هذا التذكير؟ «'+r.t.slice(0,40)+'»',()=>{S.rem=(S.rem||[]).filter(x=>x.id!=id);save();draw()},'نعم، احذف')}
function remTick(){const now=Date.now();let ch=0;(S.rem||[]).forEach(r=>{if(!r.done&&Date.parse(r.at)<=now){r.done=true;ch=1;const late=now-Date.parse(r.at)>3e5;beep();notif('📌 تذكير: '+r.t)
 $('#ban').innerHTML+=`<div class="c" style="border-color:var(--pri)"><b>🔔 تذكير</b><div style="margin:6px 0">${esc(r.t)}</div>${late?`<div class="m">كان موعده ${hm(new Date(r.at))}</div>`:''}<button type="button" onclick="ringStop();this.parentNode.remove()">تم</button></div>`}});if(ch){save();if(tab=='re')draw()}}
setInterval(remTick,15000);
let reTab='r';
function reminders(){return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">التذكيرات</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>`+remBody()}
/* ---------- قائمة المهمات (تبويب مستقل) + المهام الخاصة ---------- */
const tdL=()=>S.td=S.td||[];
const tdItem=(x,mk,del)=>`<div class="row" style="flex-wrap:nowrap;padding:8px 0;border-top:1px solid var(--bd)">${mk2(x.s||0,`${mk}(${x.id},1)`,`${mk}(${x.id},2)`)}${tdBadge(mk,x.id)}<span style="flex:1;${x.s==1?'text-decoration:line-through;color:var(--mut)':x.s==2?'color:var(--bad)':''}">${esc(x.t)}</span><button type="button" class="g" style="padding:2px 9px" onclick="ask('هل تريد حذف المهمة؟',()=>${del}(${x.id}),'نعم، احذف')">×</button></div>`;
let tdOrd=false;
const tdItemO=(x,i,n)=>`<div class="row" data-tid="${x.id}" style="flex-wrap:nowrap;padding:8px 0;border-top:1px solid var(--bd)"><span style="flex:1">${esc(x.t)}</span><button type="button" class="g" style="padding:2px 12px" ${i==0?'disabled':''} onclick="tdMv(${x.id},-1)">▲</button><button type="button" class="g" style="padding:2px 12px" ${i==n-1?'disabled':''} onclick="tdMv(${x.id},1)">▼</button></div>`;
function tdMv(id,d){const L=tdL(),i=L.findIndex(y=>y.id==id),j=i+d;if(i<0||j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];save();const old={};document.querySelectorAll('[data-tid]').forEach(r=>old[r.dataset.tid]=r.getBoundingClientRect().top);draw();
 document.querySelectorAll('[data-tid]').forEach(r=>{const dy=(old[r.dataset.tid]||0)-r.getBoundingClientRect().top;if(dy){r.style.transition='none';r.style.transform='translateY('+dy+'px)';r.getBoundingClientRect();r.style.transition='transform .25s ease';r.style.transform=''}})}
const tdForm=(add,id)=>`<div class="row" style="margin-top:8px;flex-wrap:nowrap"><input id="${id}" placeholder="اكتب مهمة جديدة" autocomplete="off" onkeydown="if(event.key==='Enter')${add}()" style="flex:1;margin:0;min-width:0"><button type="button" aria-label="إضافة" onmousedown="event.preventDefault()" onclick="${add}()">${svg('plus')}</button></div>`;
function todos(){const T=tdL(),ok=T.filter(x=>x.s==1).length,no=T.filter(x=>x.s==2).length;
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">قائمة المهمات</b><span class="row" style="gap:8px"><span class="m">${T.length} مهمة • في الأرشيف ${(S.tda||[]).length}</span>${T.length>1?`<button type="button" class="g" style="padding:4px 12px" onclick="tdOrd=!tdOrd;draw()">${tdOrd?'تم':'↕ ترتيب'}</button>`:''}</span></div><div class="c">${T.map((x,i)=>tdOrd&&T.length>1?tdItemO(x,i,T.length):tdItem(x,'tdMk','tdDel')).join('')||'<div class="m">لا مهام بعد، أضف مهمتك الأولى</div>'}${tdForm('tdAdd','tdi')}</div><div class="m" style="padding:0 18px 8px">ضع ✓ أو ✗ على المهمة فتنتقل إلى الأرشيف بعد 5 ثوانٍ (اضغط العلامة نفسها لإلغاء)، ومنه تستطيع استرجاعها.</div>${goalCard()}${privCard()}`}
const kbKeep=id=>{const e=document.getElementById(id);if(e)e.focus({preventScroll:true})};
function tdAdd(){const v=$('#tdi').value.trim();if(!v)return;tdL().push({id:S.id++,t:v,s:0,c:Date.now()});save();draw();kbKeep('tdi')}
const tdCd={};
const tdBadge=(mk,id)=>{const c=tdCd[mk+id];return c?`<span class="tkc" id="tdc${mk+id}">${c.n}</span>`:''};
function tdPick(mk,mv,get,id,v){const key=mk+id,x=get(id);if(!x)return;const c=tdCd[key];if(c){clearInterval(c.iv);delete tdCd[key];if(x.s==v){x.s=0;save();draw();return}}
 x.s=v;save();tdCd[key]={n:5,iv:setInterval(()=>{const c=tdCd[key];if(!c)return;c.n--;if(c.n<=0){clearInterval(c.iv);delete tdCd[key];if(get(id))mv(id,v)}else{const e=document.getElementById('tdc'+key);if(e)e.textContent=c.n}},1000)};draw()}
const tdMk=(id,v)=>tdPick('tdMk',tdMove,i=>tdL().find(y=>y.id==i),id,v);
function tdMove(id,v){const x=tdL().find(y=>y.id==id);x.s=v;x.at=Date.now();S.td=tdL().filter(y=>y.id!=id);(S.tda=S.tda||[]).push(x);save();toast('نُقلت المهمة إلى الأرشيف');draw()}
function tdDel(id){S.td=tdL().filter(y=>y.id!=id);save();draw()}
/* ---------- الأهداف ---------- */
const GT=['أهداف الحياة','المدى الطويل','المدى القصير','سنوي','ربع سنوي','شهري','أسبوعي','يومي','أخرى'];
const glL=()=>S.goals=S.goals||[];
let glOpen=0,glDr=null,glOrd=false;
const glPr=g=>g.auto?((g.tasks||[]).length?Math.round(g.tasks.filter(x=>x.s).length/g.tasks.length*100):0):Math.max(0,Math.min(100,+g.p||0));
const glRing=(p,z)=>{const r=z/2-8,c=2*Math.PI*r,h=z/2;return `<svg width="${z}" height="${z}" viewBox="0 0 ${z} ${z}"><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="var(--bd)" stroke-width="9"/><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="var(--pri)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}" transform="rotate(-90 ${h} ${h})" style="transition:stroke-dashoffset .4s"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" fill="var(--pri)" font-weight="700" font-size="${z/5}">${p}%</text></svg>`};
const glDays=g=>Math.round((new Date(g.due+'T00:00')-new Date(ymd(new Date())+'T00:00'))/864e5);
const glLeft=g=>{const d=glDays(g);return d<0?'متأخر '+(-d)+' يوم':d==0?'اليوم':d==1?'غداً':'بعد '+d+' يوم'};
const goalCard=()=>{const L=glL(),a=L.length?Math.round(L.reduce((t,g)=>t+glPr(g),0)/L.length):0;return `<div class="c" onclick="go('gl')" style="cursor:pointer"><div class="row sp"><b>🎯 الأهداف</b><span class="ch">${svg('chev')}</span></div><div class="m">${L.length?L.length+' هدف • متوسط التقدم '+a+'%':'تابع أهدافك ومهامها ونسبة تقدمك'}</div></div>`};
const glRemHtml=()=>{const L=glL().filter(g=>g.rem&&g.due&&glPr(g)<100&&glDays(g)<=1);return L.length?`<div class="c" onclick="go('gl')" style="cursor:pointer;border-color:var(--gold)"><b>🔔 تذكير بالأهداف</b>${L.map(g=>`<div class="m">${esc(g.t)} — ${glLeft(g)}${glDays(g)<-30?' ('+g.due+')':''}</div>`).join('')}</div>`:''};
function glNew(){glDr={id:0,t:'',ty:'',start:ymd(new Date()),due:'',d:'',auto:true,rem:false};draw()}
function glEdit(id){const g=glL().find(x=>x.id==id);if(!g)return;glDr={id:g.id,t:g.t,ty:g.ty||'',start:g.start||'',due:g.due||'',d:g.d||'',auto:!!g.auto,rem:!!g.rem};draw()}
function glSave(){const d=glDr;if(!d.t.trim()){toast('اكتب عنوان الهدف');return}
 if(d.start&&d.due&&d.due<d.start){toast('تاريخ الاستحقاق قبل تاريخ البدء');return}
 if(d.id){const g=glL().find(x=>x.id==d.id);if(g){g.t=d.t.trim();g.ty=d.ty;g.start=d.start;g.due=d.due;g.d=d.d;g.auto=d.auto;g.rem=d.rem}glOpen=d.id}
 else{const g={id:S.id++,t:d.t.trim(),ty:d.ty,start:d.start,due:d.due,d:d.d,auto:d.auto,rem:d.rem,p:0,tasks:[],c:Date.now()};glL().push(g);glOpen=g.id}
 glDr=null;save();draw()}
function glDel(id){S.goals=glL().filter(x=>x.id!=id);glOpen=0;save();draw()}
function glTa(id){const g=glL().find(x=>x.id==id),v=($('#gti')||{value:''}).value.trim();if(!g||!v)return;(g.tasks=g.tasks||[]).push({id:S.id++,t:v,s:0});save();draw();kbKeep('gti')}
function glTk(id,tid){const g=glL().find(x=>x.id==id),x=g&&(g.tasks||[]).find(y=>y.id==tid);if(!x)return;x.s=x.s?0:1;save();draw()}
function glMv(id,tid,d){const g=glL().find(x=>x.id==id);if(!g)return;const L=g.tasks||[],i=L.findIndex(y=>y.id==tid),j=i+d;if(i<0||j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];save();const old={};document.querySelectorAll('[data-tid]').forEach(r=>old[r.dataset.tid]=r.getBoundingClientRect().top);draw();
 document.querySelectorAll('[data-tid]').forEach(r=>{const dy=(old[r.dataset.tid]||0)-r.getBoundingClientRect().top;if(dy){r.style.transition='none';r.style.transform='translateY('+dy+'px)';r.getBoundingClientRect();r.style.transition='transform .25s ease';r.style.transform=''}})}
function glTd(id,tid){const g=glL().find(x=>x.id==id);if(!g)return;g.tasks=(g.tasks||[]).filter(y=>y.id!=tid);save();draw()}
function glPv(id,v){const g=glL().find(x=>x.id==id);if(!g)return;g.p=+v;const p=glPr(g),r=document.getElementById('glr'),e=document.getElementById('glp');if(r)r.innerHTML=glRing(p,120);if(e)e.textContent=p+'%'}
const glSw=(t,k)=>`<div class="row sp" style="flex-wrap:nowrap;padding:8px 0"><span>${t}</span><span class="sw ${glDr[k]?'on':''}" onclick="glDr.${k}=!glDr.${k};draw()"></span></div>`;
function glForm(){const d=glDr;return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">${d.id?'تعديل الهدف':'هدف جديد'}</b><span class="row" style="gap:8px"><button type="button" class="g" style="padding:4px 12px" onclick="glDr=null;draw()">إلغاء</button><button type="button" style="padding:4px 14px" onclick="glSave()">حفظ</button></span></div>
 <div class="c"><div class="m">العنوان</div><input value="${esc(d.t)}" oninput="glDr.t=this.value" autocomplete="off">
 <div class="m" style="margin-top:8px">النوع</div><select onchange="glDr.ty=this.value"><option value="">إختر النوع</option>${GT.map(x=>`<option ${d.ty==x?'selected':''}>${x}</option>`).join('')}</select>
 <div class="m" style="margin-top:8px">تاريخ البدء</div><input type="date" value="${esc(d.start)}" onchange="glDr.start=this.value">
 <div class="m" style="margin-top:8px">تاريخ الاستحقاق</div><input type="date" value="${esc(d.due)}" onchange="glDr.due=this.value">
 <div class="m" style="margin-top:8px">الوصف (إختياري)</div><textarea rows="4" oninput="glDr.d=this.value">${esc(d.d)}</textarea>
 ${glSw('شريط التقدم تلقائي','auto')}${glSw('ذكّرني','rem')}${d.rem&&!d.due?'<div class="m">حدّد تاريخ الاستحقاق ليظهر التذكير</div>':''}</div>`}
function glDetail(g){const p=glPr(g),T=g.tasks||[],ok=T.filter(x=>x.s).length;
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">${esc(g.t)}</b><span class="row" style="gap:6px"><button type="button" class="g" style="padding:4px 12px" onclick="glEdit(${g.id})">تعديل</button><button type="button" class="g" style="padding:4px 12px" onclick="glOpen=0;glOrd=false;draw()">رجوع</button></span></div>
 <div class="c"><div class="row sp" style="flex-wrap:nowrap"><div id="glr">${glRing(p,120)}</div><div class="m" style="line-height:2">✅ ${ok} من ${T.length} مهام<br>${g.ty?'🏷 '+esc(g.ty)+'<br>':''}${g.start?'📅 تاريخ البدء: '+g.start+'<br>':''}${g.due?'📅 تاريخ الاستحقاق: '+g.due+' • '+glLeft(g)+'<br>':''}${g.rem?'🔔 التذكير مفعّل':''}</div></div>${g.d?`<div class="m" style="margin-top:8px;white-space:pre-wrap">${esc(g.d)}</div>`:''}</div>
 <div class="c"><div class="row sp"><b>تقدم الإنجازات</b><b id="glp" style="color:var(--pri)">${p}%</b></div>${g.auto?'':`<input type="range" min="0" max="100" value="${p}" oninput="glPv(${g.id},this.value)" onchange="save()" style="padding:0;margin:10px 0"><div class="m">بإمكانك ضبط نسبة تقدم الهدف يدوياً</div>`}</div>
 <div class="c"><div class="row sp"><b>مهام</b><span class="row" style="gap:8px"><span class="m">${ok}/${T.length}</span>${T.length>1?`<button type="button" class="g" style="padding:4px 12px" onclick="glOrd=!glOrd;draw()">${glOrd?'تم':'↕ ترتيب'}</button>`:''}</span></div>${T.map((x,i)=>glOrd&&T.length>1?`<div class="row" data-tid="${x.id}" style="flex-wrap:nowrap;padding:8px 0;border-top:1px solid var(--bd)"><span style="flex:1">${esc(x.t)}</span><button type="button" class="g" style="padding:2px 12px" ${i==0?'disabled':''} onclick="glMv(${g.id},${x.id},-1)">▲</button><button type="button" class="g" style="padding:2px 12px" ${i==T.length-1?'disabled':''} onclick="glMv(${g.id},${x.id},1)">▼</button></div>`:`<div class="row" style="flex-wrap:nowrap;padding:8px 0;border-top:1px solid var(--bd)"><span class="ck ${x.s?'on':''}" onclick="glTk(${g.id},${x.id})">${MKC}</span><span style="flex:1;${x.s?'text-decoration:line-through;color:var(--mut)':''}">${esc(x.t)}</span><button type="button" class="g" style="padding:2px 9px" onclick="ask('هل تريد حذف المهمة؟',()=>glTd(${g.id},${x.id}),'نعم','لا')">×</button></div>`).join('')||'<div class="m">لا مهام بعد</div>'}<div class="row" style="margin-top:8px;flex-wrap:nowrap"><input id="gti" placeholder="اكتب مهمة جديدة" autocomplete="off" onkeydown="if(event.key==='Enter')glTa(${g.id})" style="flex:1;margin:0;min-width:0"><button type="button" aria-label="إضافة" onmousedown="event.preventDefault()" onclick="glTa(${g.id})">${svg('plus')}</button></div></div>
 <div class="c"><button type="button" class="r" style="width:100%" onclick="ask('هل تريد حذف الهدف؟',()=>glDel(${g.id}),'نعم','لا')">حذف الهدف</button></div>`}
function goalsPage(){if(glDr)return glForm();const g=glL().find(x=>x.id==glOpen);if(g)return glDetail(g);
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">🎯 الأهداف</b><span class="row" style="gap:8px"><button type="button" style="padding:4px 12px" onclick="glNew()">+ هدف جديد</button><button type="button" class="g" style="padding:4px 12px" onclick="go('td')">رجوع</button></span></div>`+(glL().map(g=>{const p=glPr(g);return `<div class="c" onclick="glOpen=${g.id};draw()" style="cursor:pointer"><div class="row sp"><b>${esc(g.t)}</b><span class="m">${esc(g.ty||'')}</span></div><div style="height:8px;border-radius:6px;background:var(--bd);margin:10px 0 6px;overflow:hidden"><div style="height:100%;width:${p}%;background:var(--pri);border-radius:6px;transition:width .4s"></div></div><div class="row sp m"><span>${p}%</span><span>${g.start||g.due?'📅 '+(g.start&&g.due?g.start+' – '+g.due:g.start||g.due):''}${g.rem?' 🔔':''}</span></div></div>`}).join('')||'<div class="c m">لا أهداف بعد، اضغط «+ هدف جديد»</div>')}
/* ---------- تذكير تتبع الصلاة ---------- */
const prRem=()=>Object.assign({on:true,t:'21:00'},prP().rem||{});
function prRemSet(k,v){const P=prP();P.rem=Object.assign(prRem(),{[k]:v});save();draw()}
let prRemOpen=false;
const prRemCard=()=>{const R=prRem();return `<div class="c"><div class="row sp" style="flex-wrap:nowrap;align-items:center"><span onclick="prRemOpen=!prRemOpen;draw()" style="cursor:pointer;flex:1;display:flex;align-items:center;gap:8px"><b>تذكير تتبع الصلاة</b><span style="font-size:12px;color:var(--mut);display:inline-block;transition:transform .2s;transform:rotate(${prRemOpen?180:0}deg)">▾</span></span><span class="sw ${R.on?'on':''}" onclick="prRemSet('on',${!R.on})"></span></div>${prRemOpen?`<div class="m" style="margin-top:4px">يظهر في صفحة «اليوم» إذا بقيت صلوات بلا تسجيل</div>${R.on?`<div class="row sp" style="margin-top:8px"><span class="m">يبدأ التذكير من الساعة</span><input type="time" value="${R.t}" onchange="prRemSet('t',this.value||'21:00')" style="width:auto;margin:0"></div>`:''}`:''}</div>`};
const prRemHtml=()=>{const P=prP(),R=prRem(),now=new Date(),today=ymd(now);if(!R.on||!P.start||today<P.start)return '';
 const rec=P.days[today]||{},miss=PK.map((p,i)=>(!rec[p]||!rec[p].s)?PN[i]:'').filter(Boolean);let past=0;
 for(let i=1;i<=7;i++){const d=new Date(now);d.setDate(d.getDate()-i);const k=ymd(d);if(k<P.start)break;if(prQ(k))past++}
 const td=miss.length&&hm(now)>=R.t;if(!td&&!past)return '';
 return `<div class="c" onclick="prY=0;go('pr')" style="cursor:pointer;border-color:var(--gold)"><b>${svg('moon')} تذكير بتتبع الصلاة</b>${td?`<div class="m">لم تسجّل اليوم: ${miss.join('، ')}</div>`:''}${past?`<div class="m">${past} ${past==1?'يوم سابق':'أيام سابقة'} بلا تسجيل (آخر 7 أيام)</div>`:''}</div>`};
let pvOk=false,pvAfter='',arPvOpen=false;
const pvD=()=>S.pv||(S.pv={lock:null,items:[]});
const privCard=()=>`<div class="c" onclick="go('pv')" style="cursor:pointer"><div class="row sp"><b>${svg('lock')} المهام الخاصة</b><span class="ch">${svg('chev')}</span></div><div class="m">قائمة مهام محمية بكلمة سر</div></div>`;
function privPage(){const P=pvD(),hd=`<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">${svg('lock')} المهام الخاصة</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>`;
 if(!P.lock)return hd+`<div class="c"><b>إنشاء كلمة سر للمهام الخاصة</b><input id="pvp" type="password" dir="ltr" placeholder="كلمة السر (4 أحرف على الأقل)"><input id="pvp2" type="password" dir="ltr" placeholder="تأكيد كلمة السر">${qBox('pv')}<div id="pvm" class="m" style="color:var(--bad)"></div><button type="button" onclick="pvCreate()" style="width:100%">حفظ</button></div>`;
 if(!pvOk)return hd+`<div class="c"><b>${svg('lock')} أدخل كلمة السر</b><input id="pvp" type="password" dir="ltr" placeholder="كلمة السر" onkeydown="if(event.key==='Enter')pvCheck()"><div id="pvm" class="m" style="color:var(--bad)"></div><button type="button" onclick="pvCheck()" style="width:100%">فتح</button><button type="button" class="g" onclick="pvForgot()" style="width:100%;margin-top:6px">نسيت كلمة السر</button></div>`;
 const T=P.items,ok=T.filter(x=>x.s==1).length,no=T.filter(x=>x.s==2).length;
 return hd+`<div class="c"><div class="row sp"><span class="m">✓ ${ok} • ✗ ${no} • ${T.length}</span><button type="button" class="g" style="padding:4px 12px" onclick="pvOk=false;draw()">${svg('lock')} قفل الآن</button><button type="button" class="g" style="padding:4px 12px" onclick="pvRmSheet()">إزالة القفل</button></div>${T.map(x=>tdItem(x,'pvMk','pvDel')).join('')||'<div class="m" style="margin-top:6px">لا مهام خاصة بعد</div>'}${tdForm('pvAdd','pvi')}</div>`}
async function pvCreate(){const a=$('#pvp').value,b=$('#pvp2').value,q=qRead('pv');if(a.length<4||a!==b||!nrm(q.a)){$('#pvm').textContent=a.length<4?'⚠️ كلمة السر 4 أحرف على الأقل':a!==b?'⚠️ كلمتا السر غير متطابقتين':'⚠️ اكتب جواب سؤال الأمان';return}const P=pvD();P.lock=await hp(a);P.sq=q.q;P.sa=await hp(nrm(q.a));pvOk=true;save();draw()}
function pvForgot(){const P=pvD();if(!P.sq){$('#sh').innerHTML=noSq();return}$('#sh').innerHTML=shW(`<b>سؤال الأمان</b><div style="margin:8px 0">${esc(P.sq)}</div><input id="pva" placeholder="الجواب" autocomplete="off"><div id="pvm2" class="m" style="color:var(--bad)"></div><button type="button" onclick="pvForgotCheck()">تأكيد وإزالة القفل</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
async function pvForgotCheck(){const P=pvD();if(await hp(nrm($('#pva').value))===P.sa){P.lock=null;P.sq=null;P.sa=null;pvOk=false;save();$('#sh').innerHTML='';toast('أُزيل القفل، يمكنك إنشاء كلمة سر جديدة');draw()}else $('#pvm2').textContent='⚠️ الجواب غير صحيح'}
function pvRmSheet(){$('#sh').innerHTML=shW(`<b>إزالة قفل المهام الخاصة</b><div class="m" style="margin:6px 0">اكتب كلمة السر لإزالة القفل.</div><input id="pvr" type="password" dir="ltr" placeholder="كلمة السر"><div id="pvm2" class="m" style="color:var(--bad)"></div><button type="button" onclick="pvRmDo()">إزالة القفل</button><button type="button" class="g" onclick="pvForgot()">نسيت كلمة السر</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
async function pvRmDo(){const P=pvD();if(await hp($('#pvr').value)===P.lock){P.lock=null;P.sq=null;P.sa=null;pvOk=false;save();$('#sh').innerHTML='';toast('أُزيل القفل');draw()}else $('#pvm2').textContent='⚠️ كلمة السر غير صحيحة'}
async function pvCheck(){if(await hp($('#pvp').value)===pvD().lock){pvOk=true;if(pvAfter=='ar'){pvAfter='';arPvOpen=true;tab='ar'}draw()}else $('#pvm').textContent='⚠️ كلمة السر غير صحيحة'}
function pvAdd(){const v=$('#pvi').value.trim();if(!v)return;pvD().items.push({id:S.id++,t:v,s:0,c:Date.now()});save();draw();kbKeep('pvi')}
const pvMk=(id,v)=>tdPick('pvMk',pvMove,i=>pvD().items.find(y=>y.id==i),id,v);
function pvMove(id,v){const P=pvD(),x=P.items.find(y=>y.id==id);x.s=v;x.at=Date.now();P.items=P.items.filter(y=>y.id!=id);(P.arc=P.arc||[]).push(x);save();toast('نُقلت المهمة إلى الأرشيف');draw()}
function pvDel(id){pvD().items=pvD().items.filter(y=>y.id!=id);save();draw()}
function arPv(){const P=pvD();if(!P.lock){toast('أنشئ كلمة سر أولاً من «المهام الخاصة» في تبويب اليوم');return}if(!pvOk){pvAfter='ar';tab='pv';draw();return}arPvOpen=!arPvOpen;draw()}

Object.assign(EN,{'⏰ انتهى المؤقت':'⏰ Timer finished','⏳ انتهى الوقت':'⏳ Time is up','📖 وقت الحفظ':'📖 Time to memorize','🔁 وقت المراجعة':'🔁 Time to review','📌 تذكير: ':'📌 Reminder: '});

/* ---------- المتسابقون ---------- */
let ctTab='list',ctDraft={name:'',juz:[],min:''};const uLbl=u=>u[0]=='ج'?'جزء '+u.slice(1):u[0]=='ص'?'صفحة '+u.slice(1):'سورة '+u;const ctOpen={};
const ctL=c=>mLeft(c.tm);
function conts(){const C=S.cont=S.cont||[];
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">المتسابقون</b><button type="button" class="g" onclick="go('home')">رجوع</button></div><div style="padding:0 12px"><span class="chip ${ctTab=='list'?'on':''}" onclick="ctTab='list';draw()">المتسابقون</span><span class="chip ${ctTab=='st'?'on':''}" onclick="ctTab='st';draw()">إحصائيات المسابقة</span><span class="chip ${ctTab=='dt'?'on':''}" onclick="ctTab='dt';draw()">إحصائيات المسابقة / التفصيل</span></div>`+(ctTab=='st'?ctStats(allC()):ctTab=='dt'?ctDetail(allC()):ctList(C))}
function ctList(C){const d=ctDraft;
 const form=`<div class="c"><b>متسابق جديد</b><input placeholder="اسم المتسابق" value="${esc(d.name)}" oninput="ctDraft.name=this.value" autocomplete="off"><div class="row" style="flex-wrap:nowrap;gap:6px"><div class="m" style="flex:1">${d.juz.length?esc(d.juz.map(uLbl).join('، ')):'لم تُختر أجزاء أو سور أو صفحات'}</div><button type="button" onclick="ctPick('new')" style="padding:10px 14px">${svg('plus')} اختيار</button></div><input placeholder="مدة التايمر بالدقائق (اكتبها أنت)" value="${esc(d.min)}" oninput="ctDraft.min=this.value" autocomplete="off"><button type="button" onclick="ctAdd()" style="width:100%">إضافة المتسابق</button></div>`;
 return form+C.map(c=>{const open=ctOpen[c.id],m=c.tm,l=ctL(c);
  return `<div class="c"><div class="row sp"><b style="font-size:17px">${esc(c.name)}</b><span class="m">${c.fin?'✅ أنهى • '+fmt(c.el):(m.run?'يعمل...':'قيد المسابقة')}</span></div>
  <div class="m" style="margin-top:6px">الأجزاء — اضغط على الجزء لتحديد هل سمعه فعلاً</div><div>${c.juz.map(n=>`<span class="chip ${c.heard.includes(n)?'on':''}" onclick="ctHeard(${c.id},'${n}')">${n}</span>`).join('')}</div><div class="m">سمع ${c.heard.length} من ${c.juz.length} أجزاء</div>
  <div style="margin-top:8px;padding:8px;border:1px solid var(--bd);border-radius:12px"><div class="row sp" style="flex-wrap:nowrap"><button type="button" class="g" style="padding:6px 10px" onclick="ctAdj(${c.id},-1800)">−30</button><b id="ct${c.id}" style="font-size:28px;font-variant-numeric:tabular-nums;color:${mShow(m).red?'var(--bad)':'inherit'}">${mShow(m).t}</b><button type="button" class="g" style="padding:6px 10px" onclick="ctAdj(${c.id},1800)">+30</button><button type="button" onclick="ctToggle(${c.id})">${m.run?'⏸ إيقاف':'⏱ تشغيل'}</button><button type="button" class="g" onclick="ask('هل تريد إعادة البداية؟',()=>ctReset(${c.id}),'نعم، أعد','إلغاء')">↺</button></div><div class="row" style="margin-top:6px;flex-wrap:nowrap;gap:6px"><input id="cti${c.id}" type="text" autocomplete="off" placeholder="اكتب المدة: 25 أو 1:30" onkeydown="if(event.key==='Enter')ctSet(${c.id})" style="flex:1;margin:0;min-width:0"><button type="button" class="g" style="padding:8px 12px" onclick="ctSet(${c.id})">تعيين</button></div></div>
  <div class="row" style="margin-top:8px"><button type="button" class="g" onclick="ctStart(${c.id})">${c.s0?'⏱ بدأ '+hm(new Date(c.s0)):'▶ ابدأ'}</button>${c.s0?`<button type="button" class="g" onclick="ctRs(${c.id})">↺ البداية</button>`:''}<button type="button" class="g" style="flex:1" onclick="ctOpen[${c.id}]=!ctOpen[${c.id}];draw()">${open?'▴ إغلاق':'▾ تعديل الأجزاء'}</button><button type="button" style="flex:1" onclick="ctFinish(${c.id})">${c.fin?'↺ إعادة فتح':'✅ إنهاء'}</button><button type="button" class="g" onclick="ask('حذف المتسابق؟',()=>ctDel(${c.id}),'نعم، احذف')">🗑</button></div>
  ${open?`<div class="row" style="margin-top:8px"><button type="button" class="g" style="flex:1" onclick="ctPick(${c.id})">${svg('plus')} تعديل الأجزاء / السور / الصفحات</button></div>`:''}</div>`}).join('')}
function ctAdd(){const d=ctDraft;if(!d.name.trim()||!d.juz.length)return;const j=[...d.juz],dur=parseT(d.min)||0;
 S.cont.push({id:S.id++,name:d.name.trim(),juz:j,heard:[...j],tm:mkT(dur),fin:false,el:0,at:Date.now()});ctDraft={name:'',juz:[],min:''};save();draw()}
const ctG=id=>S.cont.find(x=>x.id==id);
function ctHeard(id,n){const c=ctG(id);c.heard=c.heard.includes(n)?c.heard.filter(x=>x!=n):[...c.heard,n];save();draw()}
const allC=()=>(S.cont||[]).concat(S.carc||[]);
function ctArch(c){(S.carc=S.carc||[]).push(c);S.cont=S.cont.filter(x=>x.id!=c.id)}
function ctDel(id){S.cont=S.cont.filter(x=>x.id!=id);save();draw()}
function ctSet(id){const c=ctG(id),v=parseT(($('#cti'+id)||{}).value);if(!(v>0))return;mSet(c.tm,v);save();draw()}
function ctAdj(id,d){mAdj(ctG(id).tm,d);save();draw()}
function ctToggle(id){const c=ctG(id),m=c.tm;if(m.run)mPause(m);else{if(!mStart(m,parseT(($('#cti'+id)||{}).value))){toast('اكتب مدة التايمر أولاً');return}c.fin=false;c.s0=c.s0||Date.now()}save();draw()}
function ctStart(id){const c=ctG(id),m=c.tm;if(!c.s0)c.s0=Date.now();if(!m.run){if(mStart(m,parseT(($('#cti'+id)||{}).value)))c.fin=false;else toast('اكتب مدة التايمر لتشغيل العدّاد')}save();draw()}
function ctRs(id){const c=ctG(id);if(!c)return;c.s0=0;save();draw()}
function ctReset(id){const c=ctG(id);mReset(c.tm);c.fin=false;c.el=0;c.s0=0;c.e0=0;save();draw()}
function ctFinish(id){const c=ctG(id),m=c.tm;if(m.run)mPause(m);c.fin=true;c.el=Math.round(m.used||0);c.e0=Date.now();ctArch(c);save();draw();toast('انتقل المتسابق إلى الأرشيف')}
function ctDetail(C){if(!C.length)return '<div class="c m">أضف متسابقين لتظهر المقارنة</div>';const G={};C.forEach(c=>(G[c.juz.length]=G[c.juz.length]||[]).push(c));const tt=ms=>ms?hm(new Date(ms)):'—',cs='style="padding:6px 4px;border-bottom:1px solid var(--bd);text-align:center;white-space:nowrap"';
 return Object.keys(G).map(Number).sort((a,b)=>a-b).map(k=>`<div class="c"><b>${k} ${k==1?'جزء':'أجزاء'}</b><div class="m">مقارنة المتسابقين الذين لديهم نفس عدد الأجزاء (وليس بالضرورة نفس الأجزاء)</div><div style="overflow-x:auto;margin-top:6px"><table style="width:100%;border-collapse:collapse;font-size:13px"><tr class="m"><td ${cs}>#</td><td ${cs}>الاسم</td><td ${cs}>الأجزاء</td><td ${cs}>الوقت المخصص</td><td ${cs}>المستهلك</td><td ${cs}>الزائد</td><td ${cs}>البداية</td><td ${cs}>النهاية</td></tr>${G[k].slice().sort((a,b)=>((a.fin?a.el:mUsed(a.tm))||9e9)-((b.fin?b.el:mUsed(b.tm))||9e9)).map((c,i)=>`<tr><td ${cs}><span class="rk ${i<3?'r'+(i+1):''}">${i+1}</span></td><td ${cs}><b>${esc(c.name)}</b></td><td ${cs}>${c.juz.join('،')}</td><td ${cs}>${hms(mOrig(c.tm))}</td><td ${cs}>${hms(c.fin?c.el:mUsed(c.tm))}</td><td ${cs}>${hms(mOver(c.tm))}</td><td ${cs}>${tt(c.s0)}</td><td ${cs}>${c.fin?tt(c.e0):'—'}</td></tr>`).join('')}</table></div></div>`).join('')}
function ctStats(C){if(!C.length)return '<div class="c m">أضف متسابقين لتظهر الإحصائيات</div>';
 const rk=(L,f)=>L.map((c,i)=>`<div class="row" style="padding:8px 0;border-top:1px solid var(--bd);flex-wrap:nowrap"><span class="rk ${i<3?'r'+(i+1):''}">${i+1}</span><b style="flex:1">${esc(c.name)}</b><span class="m" style="text-align:end">${f(c)}</span></div>`).join('');
 const most=[...C].sort((a,b)=>b.heard.length-a.heard.length||((a.el||9e9)-(b.el||9e9))),fast=C.filter(c=>c.fin&&c.el>0).sort((a,b)=>a.el-b.el||b.heard.length-a.heard.length),tot=C.reduce((a,c)=>a+c.heard.length,0);
 return `<div style="padding:8px 12px 0"><button type="button" class="g" onclick="printReport('ct')" style="width:100%">📄 حفظ إحصائيات المتسابقين كملف PDF</button></div><div class="row" style="padding:0 12px"><div class="c" style="flex:1;margin:10px 0">المتسابقون<br><b style="font-size:22px">${C.length}</b></div><div class="c" style="flex:1;margin:10px 0">إجمالي الأجزاء المسموعة<br><b style="font-size:22px">${tot}</b></div></div>
 <div class="c"><b>🏆 الأكثر استماعاً للأجزاء</b>${rk(most,c=>c.heard.length+' جزء من '+c.juz.length)}</div>
 <div class="c"><b>⏱ الأسرع وقتاً</b>${fast.length?rk(fast,c=>fmt(c.el)+'<br>'+c.heard.length+' جزء • '+fmt(Math.round(c.el/Math.max(1,c.heard.length)))+' للجزء'):'<div class="m" style="margin-top:6px">تظهر هنا بعد أن يُنهي المتسابقون (زر «إنهاء» أو انتهاء التايمر).</div>'}</div>`}
/* ---------- النسخ الاحتياطي والتقارير ---------- */
const bkJson=()=>JSON.stringify({app:'qmrm',v:1,at:Date.now(),data:S});
function exportData(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bkJson()],{type:'application/json'}));a.download='qmrm-backup-'+ymd(new Date())+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);S.lastBk=Date.now();save();toast('تم حفظ النسخة الاحتياطية');if(tab=='bk')draw()}
function importData(inp){const f=inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const o=JSON.parse(rd.result);if(o.app!=='qmrm'||!o.data||!Array.isArray(o.data.tasks))throw 0;ask('استبدال بياناتك الحالية بمحتوى هذه النسخة؟ سيُحفظ نسخة أمان من بياناتك الحالية للتراجع.',()=>{try{localStorage.setItem('qmrm_pre_import',JSON.stringify({at:Date.now(),s:S}))}catch(e){toast('تعذّر حفظ نسخة الأمان لامتلاء المساحة')}S=Object.assign(EMPTY(),o.data);migrate();S._u=Date.now();save();toast('تم استيراد البيانات');go('home')},'نعم، استبدل')}catch(e){toast('الملف غير صالح')}};rd.readAsText(f)}
const preGet=()=>{try{const t=localStorage.getItem('qmrm_pre_import');return t?JSON.parse(t):null}catch(e){return null}};
function undoImport(){const p=preGet();if(!p||!p.s)return;ask('التراجع عن آخر استيراد واسترجاع بياناتك قبله؟',()=>{S=Object.assign(EMPTY(),p.s);migrate();S._u=Date.now();save();try{localStorage.removeItem('qmrm_pre_import')}catch(e){dbg(e)}toast('تم التراجع عن الاستيراد');go('home')},'نعم، تراجع')}
function setBkf(v){S.bkf=v;save();draw()}
function bkCheck(){const f=S.bkf||'7';if(f=='off')return;if(!S.lastBk){S.lastBk=Date.now();save();return}
 if(Date.now()-S.lastBk>f*864e5&&!$('#ban').innerHTML.includes('bkb'))$('#ban').innerHTML+=`<div class="c bkb" style="border-color:var(--pri)"><b>${svg('download')} النسخة الاحتياطية</b><div class="m" style="margin:6px 0">حان وقت حفظ نسخة من بياناتك على جهازك.</div><div class="row"><button type="button" onclick="exportData();this.closest('.c').remove()">حفظ الآن</button><button type="button" class="g" onclick="this.closest('.c').remove()">لاحقاً</button></div></div>`}
setInterval(bkCheck,36e5);
function backup(){const f=S.bkf||'7',lb=S.lastBk?new Date(S.lastBk):null;
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">النسخ الاحتياطي والتقارير</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>
 <div class="c"><b>حفظ بياناتك على جهازك</b><div class="m" style="margin-top:4px">آخر نسخة: ${lb?ymd(lb)+' '+hm(lb):'لم تُحفظ بعد'}</div><button type="button" onclick="exportData()" style="width:100%;margin-top:8px">${svg('download')} حفظ نسخة احتياطية (ملف)</button><label style="display:block;text-align:center;margin-top:8px;padding:10px 14px;border-radius:10px;border:1px solid var(--pri);color:var(--pri);cursor:pointer">استيراد نسخة من ملف<input type="file" accept=".json,application/json" style="display:none" onchange="importData(this)"></label>${preGet()?`<button type="button" class="g" onclick="undoImport()" style="width:100%;margin-top:8px">↩ التراجع عن آخر استيراد (${ymd(new Date(preGet().at))})</button>`:''}</div>
 ${snapCard()}
 <div class="c"><b>تذكير النسخ الدوري</b><div style="margin-top:6px">${[['off','إيقاف'],['1','يومياً'],['7','أسبوعياً'],['30','شهرياً']].map(([k,t])=>`<span class="chip ${f==k?'on':''}" onclick="setBkf('${k}')">${t}</span>`).join('')}</div><div class="m" style="margin-top:6px">المتصفح لا يسمح بالكتابة التلقائية على ملفات جهازك، لذلك يظهر لك تنبيه في الموعد وتضغط «حفظ الآن» فيُحمَّل الملف.</div></div>
 <div class="c"><b>التقارير (PDF)</b>${[['all','إنجازاتي كاملة (كل التقارير في ملف واحد)'],['wk','تقرير أسبوعي للمعلم (آخر 7 أيام)'],['ach','سجل الإنجازات'],['juz','جدول الأجزاء'],['ct','المتسابقون'],['prw','متتبع الصلاة — الأسبوع'],['pr','متتبع الصلاة — الشهر'],['pry','متتبع الصلاة — السنة'],['td','قائمة المهمات'],['arc','الأرشيف']].map(([k,t])=>`<div class="row" style="flex-wrap:nowrap;padding:8px 0;border-top:1px solid var(--bd)"><span style="flex:1;${k=='all'?'font-weight:700':''}">${t}</span><button type="button" style="padding:6px 16px" onclick="printReport('${k}')">PDF</button></div>`).join('')}<div class="m" style="margin-top:6px">تفتح نافذة الطباعة فاختر «حفظ بصيغة PDF».</div></div>`}
const streak=()=>{const ds=new Set(S.logs.map(l=>l.date));let st=0,d=new Date();if(!ds.has(ymd(d)))d=new Date(d-864e5);while(ds.has(ymd(d))){st++;d=new Date(d-864e5)}return st};
function dlBlob(bytes,name,mime){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:mime}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800)}
/* ---------- التقارير (تصميم احترافي، PDF) ---------- */
const nbAcc=()=>{const t=th();return(t.acc<0&&t.custom)?t.custom:thPal(thCur(),false).pri};
const REPT={all:'إنجازاتي كاملة',ach:'سجل الإنجازات',juz:'جدول الأجزاء',ct:'إحصائيات المتسابقين',prw:'متتبع الصلاة — الأسبوع',pr:'متتبع الصلاة — الشهر',pry:'متتبع الصلاة — السنة',td:'قائمة المهمات',arc:'الأرشيف',wk:'تقرير أسبوعي للمعلم'};
function repHtml(k){const P=prof(),now=new Date(),AC=nbAcc(),who=(P.name?P.name+' • ':'')+ymd(now)+' • '+hij(now);
 const T=(h,rows)=>`<table style="width:100%;border-collapse:collapse;margin:6px 0 18px;font-size:12.5px"><thead><tr style="background:${AC};color:#fff">${h.map(x=>`<th style="padding:7px 8px;border:1px solid ${AC};font-weight:600">${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr style="background:${i%2?'#f4f7f5':'#fff'};page-break-inside:avoid">${r.map(x=>`<td style="padding:6px 8px;border:1px solid #d6dcd8;text-align:center">${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 const H=x=>`<h2 style="font-size:16px;margin:22px 0 8px;padding:7px 12px;border-inline-start:5px solid ${AC};background:#f1f5f2;border-radius:4px;color:#1c2a1f">${x}</h2>`;
 const K=it=>`<div style="display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 14px">${it.map(x=>`<div style="flex:1 1 28%;min-width:110px;padding:10px 12px;border-radius:10px;background:#f1f5f2;border:1px solid #d6e2d9;text-align:center"><div style="font-size:11px;color:#5c6b60">${x[0]}</div><div style="font-size:22px;font-weight:700;color:${AC}">${x[1]}</div></div>`).join('')}</div>`;
 let o=`<div dir="${S.lang=='en'?'ltr':'rtl'}" style="font-family:system-ui,Tahoma,sans-serif;color:#1c2a1f;background:#fff;padding:6px"><div style="background:linear-gradient(135deg,${AC},#0d3b16);color:#fff;border-radius:14px;padding:20px 22px;margin-bottom:8px"><div style="font-size:12px;opacity:.85">مُثبِّت القرآن</div><div style="font-size:26px;font-weight:700;margin:3px 0 6px">${REPT[k]||'تقرير'}</div><div style="font-size:12px;opacity:.92">${esc(who)}</div></div>`;
 if(k=='all'||k=='ach'){const c={mastered:0,light:0,hard:0};taskGroups().forEach(x=>c[x.r]++);
  o+=H('ملخص')+K([['عدد الجلسات',S.logs.length],['أيام الاستمرارية',streak()],['مهام ناجحة',c.mastered],['تحتاج مراجعة',c.light],['متعثرة',c.hard],['مراجعات الأجزاء',Object.values(S.juz||{}).reduce((a,j)=>a+(j.n||0),0)]]);
  o+=H('سجل الجلسات')+T(['#','التاريخ','اليوم','الوقت','المهمة','المدة (د)','التقييم'],S.logs.slice(-200).reverse().map((l,i)=>[i+1,l.date,l.day,l.time,esc(l.s||'—'),l.dur,(BADGE[l.r]||['','—'])[1]]))}
 if(k=='all'||k=='juz'){const J=S.juz||{};o+=H('جدول الأجزاء')+T(['الجزء','عدد المراجعات','آخر مراجعة'],[...Array(30)].map((_,i)=>{const j=J[i+1]||{};return[i+1,j.n||0,j.last?ymd(new Date(j.last)):'—']}))}
 if(k=='all'||k=='ct'){const C=allC();if(C.length)o+=H('المتسابقون')+T(['الاسم','الأجزاء المطلوبة','الأجزاء المسموعة','الوقت','المعدل لكل جزء'],C.map(c=>[esc(c.name),c.juz.map(uLbl).join('، '),c.heard.length+' ('+c.heard.map(uLbl).join('، ')+')',c.fin?fmt(c.el):'—',c.fin&&c.heard.length?fmt(Math.round(c.el/c.heard.length)):'—']))}
 if(k=='all'||k=='prw')o+=prRepW(T,H,K);if(k=='all'||k=='pr')o+=prRepM(T,H,K);if(k=='all'||k=='pry')o+=prRepY(T,H);if(k=='all'||k=='td')o+=repTd(T,H);if(k=='all'||k=='arc')o+=repArc(T,H);if(k=='wk')o+=repWk(T,H,K);
 return o+`<div style="text-align:center;font-size:11px;color:#7a877d;margin-top:22px;padding-top:8px;border-top:1px solid #d6dcd8">أُنشئ بواسطة تطبيق مُثبِّت القرآن • ${ymd(now)}</div></div>`}
function repTd(T,H){const L=(S.td||[]).concat(S.tda||[]),P=((S.pv||{}).items||[]).length;return L.length?H('قائمة المهمات')+T(['المهمة','الحالة','أُضيفت','أُنجزت'],L.map(x=>[esc(x.t),x.s==1?'✓ صح':x.s==2?'✗ غلط':'—',x.c?ymd(new Date(x.c)):'—',x.at?ymd(new Date(x.at)):'—']))+(P?'<div style="font-size:12px;color:#555">المهام الخاصة (محمية بكلمة سر) غير مضمّنة في التقرير.</div>':''):''}
function repArc(T,H){const A=(S.arc||[]).slice().reverse();return A.length?H('أرشيف المراجعة والحفظ')+T(['المهمة','النوع','التاريخ','المستغرق','الزائد','الأصلي'],A.map(a=>[esc(a.name),arTy(a)||'—',ymd(new Date(a.en))+' '+hm(new Date(a.en)),hms(a.us),hms(a.ov||0),a.og?hms(a.og):'—'])):''}
/* ---------- تصدير الدفتر (PDF) بشكل مطابق للصفحة: الخطوط والألوان والتمييز والصور ---------- */
function nbRunsOf(el,inh,out){[...el.childNodes].forEach(c=>{if(c.nodeType===3){if(c.nodeValue)out.push({t:c.nodeValue,c:inh.c,f:inh.f})}else if(c.nodeType===1){if(c.tagName==='BR'){out.push({br:1});return}const st=c.style||{};nbRunsOf(c,{c:st.color||(c.tagName==='A'?'#1565c0':inh.c),f:(st.fontFamily&&st.fontFamily.replace(/"/g,"'"))||inh.f},out)}});return out}
function nbAvail(n,row,lh,W,pad){let xl=pad,xr=W-pad;const y0=row*lh,y1=(row+1)*lh;(n.im||[]).forEach(o=>{const c=o.c||{l:0,t:0,r:0,b:0},cw=1-c.l-c.r,ch=1-c.t-c.b,h=o.w/(o.ar*cw/ch)*W,top=o.y*W,bot=top+h;if(y1>top&&y0<bot){if((o.x+o.w/2)<.5)xl=Math.max(xl,(o.x+o.w)*W+4);else xr=Math.min(xr,o.x*W-4)}});return[xl,xr]}
function nbWrap(runs,avail,meas,row0){const A=typeof avail=='function'?avail:()=>avail,lines=[];let row=row0||0,line=[],lw=0;const room=()=>{let w=A(row),g=0;while(w<40&&g++<80){row++;w=A(row)}return w};let cap=room();
 const flush=()=>{line.row=row;lines.push(line);line=[];lw=0;row++;cap=room()};
 runs.forEach(r=>{if(r.br){flush();return}r.t.split(/(\s+)/).forEach(tk=>{if(!tk)return;const w=meas(r.f,tk),sp=/^\s+$/.test(tk);if(!sp&&lw+w>cap&&line.some(x=>!/^\s+$/.test(x.t)))flush();if(sp&&!line.length)return;line.push({t:tk,c:r.c,f:r.f,w});lw+=w})});
 if(line.length||!lines.length){line.row=row;lines.push(line);row++}lines.next=row;return lines}
function nbRule(c,paper,W,H,lh,ln){c.strokeStyle=ln;c.fillStyle=ln;c.lineWidth=1;const hl=y=>{c.beginPath();c.moveTo(0,y+.5);c.lineTo(W,y+.5);c.stroke()};
 if(paper=='lined'||paper=='school'){for(let y=lh-1;y<=H;y+=lh)hl(y);if(paper=='school'){c.fillStyle='#e57373';c.fillRect(W-3,0,3,H)}}
 else if(paper=='grid'){for(let y=0;y<=H;y+=lh)hl(y);for(let x=0;x<=W;x+=lh){c.beginPath();c.moveTo(x+.5,0);c.lineTo(x+.5,H);c.stroke()}}
 else if(paper=='dot'){for(let y=lh/2;y<H;y+=lh)for(let x=lh/2;x<W;x+=lh){c.beginPath();c.arc(x,y,1.3,0,6.2832);c.fill()}}
 else if(paper=='en'){for(let y0=0;y0<H;y0+=lh){hl(y0+Math.round(lh*.18));hl(y0+lh-1);c.setLineDash([5,4]);hl(y0+Math.round(lh*.55));c.setLineDash([])}}}

const NBSH=[['','〰️ عادي'],['star','⭐ نجمة'],['spark','✨ لمعة'],['bow','🎀 فيونكة'],['heart','❤️ قلب'],['snow','❄️ ندفة'],['flower','🌸 زهرة'],['pac','🟡 نقاط'],['math','➕ رياضيات']];let nbShape='';
const nbHeart=(g,R)=>{g.moveTo(0,R*.8);g.bezierCurveTo(-R*1.3,-R*.1,-R*.7,-R*1,0,-R*.4);g.bezierCurveTo(R*.7,-R*1,R*1.3,-R*.1,0,R*.8);g.fill()},
 nbStar=(g,R,k)=>{g.beginPath();for(let j=0;j<10;j++){const r=j%2?R*k:R,a=-Math.PI/2+j*Math.PI/5;g[j?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill()};
const NBSHF={
 star:(g,i,z)=>{g.rotate(i%2?.3:-.3);nbStar(g,z/2,.45);return z*1.15},
 spark:(g,i,z)=>{const R=(i%2?z*.28:z*.5);g.moveTo(0,-R);g.quadraticCurveTo(0,0,R,0);g.quadraticCurveTo(0,0,0,R);g.quadraticCurveTo(0,0,-R,0);g.quadraticCurveTo(0,0,0,-R);g.fill();return R*2+z*.25},
 bow:(g,i,z)=>{if(i%5){g.arc(0,0,Math.max(1.2,z*.07),0,7);g.fill();return z*.4}const R=z*.55;g.moveTo(0,0);g.lineTo(-R,-R*.6);g.lineTo(-R,R*.6);g.closePath();g.moveTo(0,0);g.lineTo(R,-R*.6);g.lineTo(R,R*.6);g.closePath();g.fill();g.beginPath();g.arc(0,0,R*.28,0,7);g.fill();return z*1.1},
 heart:(g,i,z)=>{nbHeart(g,z*.45);g.save();g.translate(z*.5,z*.3);g.globalAlpha=.55;g.beginPath();nbHeart(g,z*.2);g.restore();return z*1.25},
 snow:(g,i,z)=>{const R=z*.5;g.lineWidth=Math.max(1.2,z*.08);for(let j=0;j<3;j++){g.save();g.rotate(j*Math.PI/3);g.moveTo(-R,0);g.lineTo(R,0);for(const sg of[-1,1]){g.moveTo(sg*R*.62,0);g.lineTo(sg*R*.82,-R*.22);g.moveTo(sg*R*.62,0);g.lineTo(sg*R*.82,R*.22)}g.restore()}g.stroke();return z*1.2},
 flower:(g,i,z)=>{const R=z*.5;for(let j=0;j<5;j++){const a=j*Math.PI*2/5-Math.PI/2;g.moveTo(Math.cos(a)*R*.55+R*.45,Math.sin(a)*R*.55);g.arc(Math.cos(a)*R*.55,Math.sin(a)*R*.55,R*.45,0,7)}g.fill();g.save();g.fillStyle='rgba(255,255,255,.92)';nbStar(g,R*.42,.5);g.restore();return z*1.2},
 pac:(g,i,z)=>{if(i%4){g.arc(0,0,z*.15,0,7);g.fill();return z*.85}g.moveTo(0,0);g.arc(0,0,z*.5,Math.PI+.5,Math.PI*3-.5);g.closePath();g.fill();return z*1.3},
 math:(g,i,z)=>{const R=z*.38,k=i%4;g.lineWidth=Math.max(1.5,z*.15);if(k==0){g.moveTo(-R,0);g.lineTo(R,0);g.moveTo(0,-R);g.lineTo(0,R)}else if(k==1){g.moveTo(-R,0);g.lineTo(R,0)}else if(k==2){g.moveTo(-R,-R);g.lineTo(R,R);g.moveTo(R,-R);g.lineTo(-R,R)}else{g.moveTo(-R,0);g.lineTo(R,0);g.moveTo(R*.02,-R*.85);g.lineTo(R*.02,-R*.85);g.moveTo(0,R*.85);g.lineTo(0,R*.85)}g.stroke();return z*1.1}};
function nbStamp(g,s,W){const P=s.p.map(([x,y])=>[x*W,y*W]),z=Math.max(12,s.w*5),F=NBSHF[s.sh];let i=0,adv=0;g.save();g.fillStyle=g.strokeStyle=s.c;g.lineCap=g.lineJoin='round';g.globalAlpha=1;
 const put=(x,y)=>{g.save();g.translate(x,y);g.beginPath();adv=Math.max(3,F(g,i++,z));g.restore()};
 put(P[0][0],P[0][1]);let need=adv;
 for(let k=1;k<P.length;k++){const[x0,y0]=P[k-1],[x1,y1]=P[k],L=Math.hypot(x1-x0,y1-y0);let pos=0;while(L-pos>=need){pos+=need;const t=pos/L;put(x0+(x1-x0)*t,y0+(y1-y0)*t);need=adv}need-=L-pos}
 g.restore()}

function nbStroke(g,s,W){if(s.sh&&NBSHF[s.sh])return nbStamp(g,s,W);g.beginPath();g.lineCap='round';g.lineJoin='round';g.strokeStyle=s.c;g.lineWidth=s.w;g.globalAlpha=1;s.p.forEach(([x,y],j)=>j?g.lineTo(x*W,y*W):g.moveTo(x*W,y*W));if(s.p.length==1)g.lineTo(s.p[0][0]*W+.1,s.p[0][1]*W);g.stroke()}
async function nbDrawText(c,b,n,f,lh,W,H,fg){const h=(n.h!=null&&n.h!=='')?nbClean(n.h):fromText(n.x),d=new DOMParser().parseFromString('<body>'+h+'</body>','text/html'),pad=12,avail=W-2*pad,rtl=S.lang!='en',base=f.ff,fs=f.fs,fam=new Set([base]);
 const blocks=[...d.body.children].map(el=>{const runs=nbRunsOf(el,{c:'',f:''},[]);runs.forEach(r=>{if(r.f)fam.add(r.f)});return{al:(el.style&&el.style.textAlign)||'start',runs}});
 try{await Promise.all([...fam].map(fm=>document.fonts.load(fs+'px '+fm,'اAa')))}catch(e){dbg(e)}
const meas=(ff,t)=>{c.font=fs+'px '+(ff||base);return c.measureText(t).width};let row=0;const AV=q=>{const a=nbAvail(n,q,lh,W,pad);return a[1]-a[0]};
 blocks.forEach(bl=>{const L=nbWrap(bl.runs,AV,meas,row);L.forEach(ln=>{const rr=ln.row,y=(rr+1)*lh-Math.round(lh*.3);if(y-lh>H)return;const[xl,xr]=nbAvail(n,rr,lh,W,pad),tw=ln.reduce((a,x)=>a+x.w,0),al=bl.al;
  let x=rtl?(al=='center'?(xl+xr+tw)/2:al=='end'?xl+tw:xr):(al=='center'?(xl+xr-tw)/2:al=='end'?xr-tw:xl);
  ln.forEach(sg=>{c.font=fs+'px '+(sg.f||base);c.fillStyle=sg.c||fg;c.direction=rtl?'rtl':'ltr';c.textAlign='left';if(rtl){x-=sg.w;c.fillText(sg.t,x,y)}else{c.fillText(sg.t,x,y);x+=sg.w}})});row=L.next})}
async function nbDrawObj(c,o,W){const im=new Image();await new Promise(r=>{im.onload=r;im.onerror=r;im.src=o.src});if(!im.width)return;const k=o.c||{l:0,t:0,r:0,b:0},cw=1-k.l-k.r,ch=1-k.t-k.b,vis=o.ar*cw/ch,w=o.w*W;c.drawImage(im,k.l*im.width,k.t*im.height,cw*im.width,ch*im.height,o.x*W,o.y*W,w,w/vis)}
let nbExpSc=4;/* دقة التصدير بحسب عدد الصفحات (5 أو 4 أو 3 أضعاف) حتى لا تتشبّع الذاكرة */
async function nbRenderPage(b,n){const f=nbF(b,n),lh=Math.round(f.fs*1.9),H=lh*17,W=b.pw||330,sc=nbExpSc,pp=nbPP(b,n),dk=pp.pc&&lum(pp.pc)<.4,fg=pp.pc?(dk?'#eceff1':'#222'):'#222',ln=pp.pc?(dk?'rgba(255,255,255,.22)':'rgba(0,0,0,.16)'):'#cfd8d2';
 const cv=document.createElement('canvas');cv.width=W*sc;cv.height=H*sc;const c=cv.getContext('2d');c.scale(sc,sc);c.fillStyle=pp.pc||'#ffffff';c.fillRect(0,0,W,H);nbRule(c,pp.paper,W,H,lh,ln);
 const hs=(n.sk||[]).filter(s=>s.k=='h');if(hs.length){const t=document.createElement('canvas');t.width=W*sc;t.height=H*sc;const g=t.getContext('2d');g.scale(sc,sc);hs.forEach(s=>nbStroke(g,s,W));c.globalAlpha=.42;c.drawImage(t,0,0,W,H);c.globalAlpha=1}
 await nbDrawText(c,b,n,f,lh,W,H,fg);for(const o of(n.im||[]))await nbDrawObj(c,o,W);(n.sk||[]).filter(s=>s.k!='h').forEach(s=>nbStroke(c,s,W));
 c.strokeStyle='#b7c2ba';c.lineWidth=1;c.strokeRect(.5,.5,W-1,H-1);return cv}
async function nbExport(){const b=nbK();toast('جارٍ تجهيز الملف...');try{await document.fonts.ready}catch(e){dbg(e)}
 nbExpSc=b.notes.length<=6?5:b.notes.length<=16?4:3;const cvs=[];for(const n of b.notes){const cv=await nbRenderPage(b,n);cvs.push(cv.toDataURL('image/png'));cv.width=cv.height=0}
 const cvImg=await nbCoverImg(b);
 {const v=$('#pv');v.innerHTML=`<div dir="${S.lang=='en'?'ltr':'rtl'}" style="font-family:system-ui,Tahoma,sans-serif"><div style="page-break-after:always;display:flex;flex-direction:column;align-items:center;padding-top:70px"><div style="width:300px">${cvImg?`<img alt="" src="${cvImg}" style="width:100%;border-radius:14px">`:''}</div><div style="font-size:22px;font-weight:700;margin-top:24px">${esc(b.name)}</div><div style="color:#666;margin-top:6px">${esc(b.desc||'')} • ${ymd(new Date())}</div></div>${cvs.map((c,i)=>`<div style="${i?'page-break-before:always;':''}text-align:center;padding-top:10px"><img alt="" src="${c}" style="width:100%;max-width:720px;border-radius:4px"><div style="font-size:11px;color:#777;margin-top:6px">${trL('صفحة '+(i+1)+' / '+cvs.length)}</div></div>`).join('')}</div>`;
  if(await qPrintHtml((()=>{const t=document.createElement('div');t.innerHTML=v.innerHTML;return t.innerHTML})(),b.name||'notebook')){v.innerHTML='';return}
  window.addEventListener('afterprint',()=>{v.innerHTML=''},{once:true});setTimeout(()=>window.print(),120)}}
/* طباعة/حفظ PDF: داخل التطبيق عبر نافذة الطباعة الأصلية في أندرويد (window.print لا تعمل في WebView) */
async function qPrintHtml(html,name){try{const N=typeof libNat=='function'?libNat():null;if(N&&N.printHtml&&natIs()){const doc='<!DOCTYPE html><html dir="'+(S.lang=='en'?'ltr':'rtl')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>@page{size:A4;margin:12mm}body{margin:0;font-family:sans-serif}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style></head><body>'+html+'</body></html>';await N.printHtml({html:doc,name:(name||'qmrm').replace(/[^\w\u0600-\u06FF\- ]/g,'_')});return true}}catch(e){dbg(e);try{toast('تعذّر فتح نافذة الطباعة')}catch(x){}return true}return false}
async function printReport(k){const v=$('#pv');v.innerHTML=trH(repHtml(k));if(await qPrintHtml(v.innerHTML,'qmrm-'+k+'-'+ymd(new Date()))){v.innerHTML='';return}window.addEventListener('afterprint',()=>{v.innerHTML=''},{once:true});setTimeout(()=>window.print(),80)}

/* ---------- متتبع الصلاة ---------- */
const PN=['الفجر','الظهر','العصر','المغرب','العشاء'],PK=['f','d','a','m','i'];let prY=0,prM=0,prD=1;
const prP=()=>S.pr||(S.pr={start:'',days:{}});
const dkey=(y,m,d)=>y+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
const prQ=k=>{const d=prP().days[k]||{};return PK.every(p=>!d[p]||!d[p].s)};
function prStreak(P){const ok=r=>r&&r.s&&r.s!='x';let fs=0;for(let i=0;i<90;i++){const k=ymd(new Date(Date.now()-i*864e5)),r=P.days[k]||{};if(PK.every(p=>ok(r[p])))fs++;else if(i>0)break;else continue}return fs}
let prTab='p',prNoteOpen=false;
let qyOpen=false,qyCalOpen=false,qyNoteOpen=false,qY=0,qM=0,qD=1;
const qy0=()=>{if(!qY){const n=new Date();qY=prY||n.getFullYear();qM=prY?prM:n.getMonth();qD=prY?prD:n.getDate()}};
function qyPage(P,today,MN,WD,ys){qy0();const dim=new Date(qY,qM+1,0).getDate(),fd=new Date(qY,qM,1).getDay();if(qD>dim)qD=dim;
 const ks=dkey(qY,qM,qD),q=(P.days[ks]||{}).q||{},s=q.s||'',qn=(P.days[ks]||{}).qn||'';let y=0,n=0,u=0,r=0,cells='<div></div>'.repeat(fd);
 for(let d=1;d<=dim;d++){const k=dkey(qY,qM,d),e=(P.days[k]||{}).q,tr=P.qs&&k>=P.qs&&k<=today;if(e&&e.s=='y'){y++;r+=+e.r||0}else if(e&&e.s=='n')n++;else if(tr)u++;
  cells+=`<div class="pd${P.qs===k?' qs':''}${e&&e.s=='y'?' qy':''}${e&&e.s=='n'?' qn':''}${(P.days[k]||{}).qn?' pn':''}${d===qD?' sel':''}${k>today?' fu':''}" onclick="qD=${d};draw()">${d}${(tr&&!e)?'<span class="pq">?</span>':''}</div>`}
 return `<div class="c"><div class="row sp" style="flex-wrap:nowrap"><button type="button" class="pbtn bk" aria-label="السابق" onclick="qyNav(-1)">${svg('chev')}</button><div class="row" style="flex-wrap:nowrap;gap:6px"><select onchange="qM=+this.value;draw()" style="margin:0">${MN.map((n,i)=>`<option value="${i}" ${i==qM?'selected':''}>${n}</option>`).join('')}</select><select onchange="qY=+this.value;draw()" style="margin:0">${ys.map(y=>`<option ${y==qY?'selected':''}>${y}</option>`).join('')}</select></div><button type="button" class="pbtn" aria-label="التالي" onclick="qyNav(1)">${svg('chev')}</button></div>
 <div class="row sp" style="margin-top:10px;cursor:pointer" onclick="qyCalOpen=!qyCalOpen;draw()"><span class="m">${qyCalOpen?'▴':'▾'} الأيام</span><span class="m">اليوم المحدد: ${qD}</span></div>${qyCalOpen?`<div class="pcal m" style="margin:6px 0 4px">${WD.map(x=>`<div>${x}</div>`).join('')}</div><div class="pcal">${cells}</div>`:''}
 <div class="row" style="margin-top:10px"><button type="button" style="flex:1" onclick="qyStart()">${P.qs===ks?'هذا يوم البداية':'تعيين هذا اليوم كيوم بداية'}</button></div><div class="m" style="margin-top:6px">${P.qs?'يوم البداية: '+P.qs:'اختر يوماً ثم اضغط «تعيين هذا اليوم كيوم بداية» ليبدأ التتبع.'}</div></div>
 <div class="c"><b>🌙 قيام الليل • ${D[new Date(qY,qM,qD).getDay()]} • ${ks}</b><table class="pt" style="margin-top:6px"><tr><th>قيام الليل</th><th>قمت ✓</th><th>لم أقم ✗</th></tr><tr><td><b>${D[new Date(qY,qM,qD).getDay()]} ${qD}</b></td><td class="pc ${s=='y'?'g':''}" onclick="qySet('y')">${s=='y'?svg('check'):''}</td><td class="pc ${s=='n'?'r':''}" onclick="qySet('n')">${s=='n'?svg('check'):''}</td></tr></table>
 ${s=='y'?`<div class="row sp" style="margin-top:10px;cursor:pointer;flex-wrap:nowrap" onclick="qyOpen=!qyOpen;draw()"><span class="m">${qyOpen?'▴':'▾'} عدد الركعات</span><span class="m">${q.r||0} ركعة</span></div>${qyOpen?`<input type="number" inputmode="numeric" min="0" max="99" id="qyr" value="${q.r||''}" placeholder="اكتب عدد الركعات" oninput="qyRak(this.value)" style="width:100%;margin:6px 0 0;text-align:center">`:''}`:''}
 <div class="row sp" style="margin-top:12px;cursor:pointer;flex-wrap:nowrap" onclick="qyNoteOpen=!qyNoteOpen;draw()"><span class="m">📝 ملاحظة قيام هذا اليوم${qn&&!qyNoteOpen?' ●':''}</span><span class="m">${qyNoteOpen?'▴':'▾'}</span></div>${qyNoteOpen?`<textarea id="qyn" class="prn" placeholder="اكتب ملاحظتك عن قيام هذا اليوم (مثلاً: ما قرأت به، أو سبب الترك...)" oninput="qyNote(this.value)">${esc(qn)}</textarea>`:''}
 <div class="row" style="margin-top:10px"><span class="chip" style="background:#2e7d32;color:#fff">قمت ${y}</span><span class="chip" style="background:#e53935;color:#fff">لم أقم ${n}</span><span class="chip">غير مسجّل ${u}</span></div><div class="m" style="margin-top:6px">مجموع ركعات ${MN[qM]} ${qY}: ${r}</div></div>`}
function qyNote(v){const P=prP(),k=dkey(qY,qM,qD),d=P.days[k]=P.days[k]||{};if(String(v).trim())d.qn=String(v).slice(0,2000);else{delete d.qn;if(!Object.keys(d).length)delete P.days[k]}
 try{const el=document.querySelector('.pd.sel');if(el&&el.classList)el.classList.toggle('pn',!!d.qn)}catch(e){dbg(e)}nbSv()}
function qyNav(d){qM+=d;if(qM<0){qM=11;qY--}else if(qM>11){qM=0;qY++}qD=1;draw()}
function qyStart(){const P=prP(),k=dkey(qY,qM,qD);if(P.qs===k)return;if(!P.qs){P.qs=k;save();draw();return}
 $('#sh').innerHTML=shW(`<b>تغيير يوم البداية</b><div class="m" style="margin:6px 0">يوم البداية الحالي ${P.qs} وسيصبح ${k}. هل تريد التغيير؟ اكتب (تأكيد) للتغيير.</div><input id="prc" placeholder="تأكيد" autocomplete="off"><div id="prm" class="m" style="color:var(--bad)"></div><button type="button" onclick="qyStartDo('${k}')">تغيير</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function qyStartDo(k){if(!isConf($('#prc').value)){$('#prm').textContent='اكتب كلمة: تأكيد';return}prP().qs=k;save();$('#sh').innerHTML='';draw()}
function qySet(v){const P=prP(),k=dkey(qY,qM,qD),d=P.days[k]=P.days[k]||{},old=(d.q||{}).s;chg(old,()=>{if(old==v){delete d.q;if(!Object.keys(d).length)delete P.days[k]}else d.q={s:v,r:v=='y'?((d.q||{}).r||0):0};save();draw()})}
function qyRak(v){const P=prP(),k=dkey(qY,qM,qD),d=P.days[k];if(!d||!d.q||d.q.s!='y')return;const n=Math.max(0,Math.min(99,parseInt(v,10)||0));d.q.r=n;nbSv()}
function prayer(){if(!prY){const n=new Date();prY=n.getFullYear();prM=n.getMonth();prD=n.getDate();qY=prY;qM=prM;qD=prD}
 const P=prP(),dim=new Date(prY,prM+1,0).getDate(),fd=new Date(prY,prM,1).getDay(),today=ymd(new Date()),cur=new Date().getFullYear();if(prD>dim)prD=dim;
 const en=S.lang=='en',MN=[...Array(12)].map((_,i)=>new Date(2000,i,1).toLocaleDateString(en?'en-US':'ar-SY',{month:'long'})),WD=en?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:D.map(x=>x.replace('ال','').slice(0,3)),ys=[];for(let y=Math.min(cur-10,prY);y<=Math.max(cur+30,prY);y++)ys.push(y);
 let cells='<div></div>'.repeat(fd),c={m:0,h:0,x:0,u:0,ot:0,ft:0};
 for(let d=1;d<=dim;d++){const k=dkey(prY,prM,d),rec=P.days[k]||{},tr=P.start&&k>=P.start&&k<=today,q=tr&&prQ(k),full=PK.every(p=>rec[p]&&rec[p].s&&rec[p].s!='x');
  if(tr)PK.forEach(p=>{const e=rec[p];if(!e||!e.s)c.u++;else{c[e.s]++;if(e.s!='x'){if(e.t==1)c.ot++;if(e.t==2)c.ft++}}});
  cells+=`<div class="pd${P.start===k?' st':''}${rec.note?' pn':''}${d===prD?' sel':''}${k>today?' fu':''}" onclick="prD=${d};draw()">${d}${q?'<span class="pq">?</span>':''}${(tr&&full&&!q)?'<span class="pk"></span>':''}</div>`}
 const dd=P.days[dkey(prY,prM,prD)]||{},ks=dkey(prY,prM,prD);
 return `<div class="row sp ptl"><b>متتبع الصلاة</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>
 <div class="seg" style="margin:10px 0"><span class="${prTab=='p'?'on':''}" onclick="prTab='p';draw()">الصلاة</span><span class="${prTab=='q'?'on':''}" onclick="prTab='q';draw()">قيام الليل</span></div>
${prTab=='q'?qyPage(P,today,MN,WD,ys):`
 ${prRemCard()} <div class="c"><div class="row sp" style="flex-wrap:nowrap"><button type="button" class="pbtn bk" aria-label="السابق" onclick="prNav(-1)">${svg('chev')}</button><div class="row" style="flex-wrap:nowrap;gap:6px"><select onchange="prM=+this.value;draw()" style="margin:0">${MN.map((n,i)=>`<option value="${i}" ${i==prM?'selected':''}>${n}</option>`).join('')}</select><select onchange="prY=+this.value;draw()" style="margin:0">${ys.map(y=>`<option ${y==prY?'selected':''}>${y}</option>`).join('')}</select></div><button type="button" class="pbtn" aria-label="التالي" onclick="prNav(1)">${svg('chev')}</button></div>
 <div class="row sp" style="margin-top:10px;cursor:pointer" onclick="prOpen=!prOpen;draw()"><span class="m">${prOpen?'▴':'▾'} الأيام</span><span class="m">اليوم المحدد: ${prD}</span></div>${prOpen?`<div class="pcal m" style="margin:6px 0 4px">${WD.map(x=>`<div>${x}</div>`).join('')}</div><div class="pcal">${cells}</div>`:''}
 <div class="row" style="margin-top:10px"><button type="button" style="flex:1" onclick="prStart()">${P.start===ks?'هذا يوم البداية':'تعيين هذا اليوم كيوم بداية'}</button></div><div class="m" style="margin-top:6px">${P.start?'يوم البداية: '+P.start+' • '+prStreak(P)+' يوم متتالٍ بصلوات كاملة':'اختر يوماً ثم اضغط «تعيين هذا اليوم كيوم بداية» ليبدأ التتبع.'}</div></div><div class="c"><b>${D[new Date(prY,prM,prD).getDay()]} • ${ks}</b><table class="pt" style="margin-top:6px"><tr><th>الصلاة</th><th>في الجامع</th><th>في البيت</th><th>لم أصلها</th><th>بوقتها؟</th></tr>${PK.map((p,i)=>{const e=dd[p]||{},s=e.s||'';return `<tr><td><b>${PN[i]}</b></td><td class="pc ${s=='m'?'g':''}" onclick="prSet('${p}','m')">${s=='m'?svg('check'):''}</td><td class="pc ${s=='h'?'y':''}" onclick="prSet('${p}','h')">${s=='h'?svg('check'):''}</td><td class="pc ${s=='x'?'r':''}" onclick="prSet('${p}','x')">${s=='x'?svg('check'):''}</td><td>${s&&s!='x'?mk2(e.t||0,`prT('${p}',1)`,`prT('${p}',2)`):'—'}</td></tr>`}).join('')}</table>
 <div class="row sp" style="margin-top:12px;cursor:pointer;flex-wrap:nowrap" onclick="prNoteOpen=!prNoteOpen;draw()"><span class="m">📝 ملاحظة هذا اليوم${dd.note&&!prNoteOpen?' ●':''}</span><span class="m">${prNoteOpen?'▴':'▾'}</span></div>${prNoteOpen?`<textarea id="prn" class="prn" placeholder="اكتب ملاحظتك عن هذا اليوم (مثلاً: صليت الفجر متأخراً بسبب...)" oninput="prNote(this.value)">${esc(dd.note||'')}</textarea>`:''}</div>
<div class="c"><b>ملخص ${MN[prM]} ${prY}</b><div class="row" style="margin-top:6px"><span class="chip" style="background:#2e7d32;color:#fff">جامع ${c.m}</span><span class="chip" style="background:#f9a825">بيت ${c.h}</span><span class="chip" style="background:#e53935;color:#fff">لم تُصلَّ ${c.x}</span><span class="chip">غير مسجّل ${c.u}</span></div><div class="m" style="margin-top:6px">بوقتها ${c.ot} • خارج الوقت ${c.ft}</div></div>`}
 <div class="c"><button type="button" onclick="printReport('prw')" style="width:100%">${svg('file')} تقرير الأسبوع PDF</button><button type="button" class="g" onclick="printReport('pr')" style="width:100%;margin-top:6px">تقرير الشهر PDF</button><button type="button" class="g" onclick="printReport('pry')" style="width:100%;margin-top:6px">تقرير السنة PDF</button></div>`}
function prNav(d){prM+=d;if(prM<0){prM=11;prY--}else if(prM>11){prM=0;prY++}prD=1;draw()}
let prOpen=false;
function prStart(){const P=prP(),k=dkey(prY,prM,prD);if(P.start===k)return;if(!P.start){P.start=k;save();draw();return}
 $('#sh').innerHTML=shW(`<b>تغيير يوم البداية</b><div class="m" style="margin:6px 0">يوم البداية الحالي ${P.start} وسيصبح ${k}. هل تريد التغيير؟ اكتب (تأكيد) للتغيير.</div><input id="prc" placeholder="تأكيد" autocomplete="off"><div id="prm" class="m" style="color:var(--bad)"></div><button type="button" onclick="prStartDo('${k}')">تغيير</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
const isConf=v=>{v=String(v).trim().toLowerCase();return v==='تأكيد'||v==='confirm'};
function prStartDo(k){if(!isConf($('#prc').value)){$('#prm').textContent='اكتب كلمة: تأكيد';return}prP().start=k;save();$('#sh').innerHTML='';draw()}
function prSet(p,s){const P=prP(),k=dkey(prY,prM,prD),d=P.days[k]=P.days[k]||{},old=(d[p]||{}).s;chg(old,()=>{const e=d[p]=d[p]||{};e.s=e.s==s?'':s;if(e.s=='x')e.t=0;if(!e.s)delete d[p];save();draw()})}
function prNote(v){const P=prP(),k=dkey(prY,prM,prD),d=P.days[k]=P.days[k]||{};if(String(v).trim())d.note=String(v).slice(0,2000);else{delete d.note;if(!Object.keys(d).length)delete P.days[k]}
 try{const el=document.querySelector('.pd.sel');if(el&&el.classList)el.classList.toggle('pn',!!d.note)}catch(e){dbg(e)}nbSv()}
const prNoteTbl=(T,H,title,days)=>{const P=prP(),rows=days.map(k=>[k,D[new Date(k+'T00:00:00').getDay()],esc((P.days[k]||{}).note||'').replace(/\n/g,'<br>')]).filter(r=>r[2]);return rows.length?H(title)+T(['التاريخ','اليوم','الملاحظة'],rows):''};
function prT(p,v){const e=((prP().days[dkey(prY,prM,prD)])||{})[p];if(!e||!e.s||e.s=='x')return;chg(e.t,()=>{e.t=e.t==v?0:v;save();draw()})}
const PSL={m:'<span style="display:block;background:#c8e6c9">جامع</span>',h:'<span style="display:block;background:#fff59d">بيت</span>',x:'<span style="display:block;background:#ffcdd2">لم تُصلَّ</span>'};
const QYS={y:'<span style="display:block;background:#c8e6c9">قمت</span>',n:'<span style="display:block;background:#ffcdd2">لم أقم</span>'};
function qyCnt(P,keys,today){const c={y:0,n:0,u:0,r:0};keys.forEach(k=>{const e=(P.days[k]||{}).q;if(e&&e.s=='y'){c.y++;c.r+=+e.r||0}else if(e&&e.s=='n')c.n++;else if(P.qs&&k>=P.qs&&k<=today)c.u++});return c}
function qyRepD(T,H,K,P,keys,today,title){const c=qyCnt(P,keys,today),rows=keys.map(k=>{const e=(P.days[k]||{}).q||{},d=new Date(k+'T00:00:00');return[d.getDate()+'/'+(d.getMonth()+1),D[d.getDay()],e.s?QYS[e.s]:'—',e.s=='y'&&e.r?e.r:'—']});
 const nt=keys.map(k=>[k,D[new Date(k+'T00:00:00').getDay()],esc((P.days[k]||{}).qn||'').replace(/\n/g,'<br>')]).filter(r=>r[2]);
 return H(title)+K([['قمت',c.y],['لم أقم',c.n],['غير مسجّل',c.u],['مجموع الركعات',c.r]])+T(['التاريخ','اليوم','قيام الليل','الركعات'],rows)+(nt.length?H('ملاحظات قيام الليل')+T(['التاريخ','اليوم','الملاحظة'],nt):'')}
function qyRepM(T,H,K,P,today){qy0();const dim=new Date(qY,qM+1,0).getDate(),MN=new Date(qY,qM,1).toLocaleDateString(S.lang=='en'?'en-US':'ar-SY',{month:'long'});return qyRepD(T,H,K,P,[...Array(dim)].map((_,i)=>dkey(qY,qM,i+1)),today,'قيام الليل — '+MN+' '+qY)}
function qyRepW(T,H,K,P,today){qy0();const b=new Date(qY,qM,qD),ws=new Date(b.getFullYear(),b.getMonth(),b.getDate()-b.getDay());return qyRepD(T,H,K,P,[...Array(7)].map((_,i)=>{const d=new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+i);return dkey(d.getFullYear(),d.getMonth(),d.getDate())}),today,'قيام الليل — الأسبوع من '+ymd(ws))}
function qyRepY(T,H,P,today){qy0();const q=[...Array(12)].map((_,m)=>{const dim=new Date(qY,m+1,0).getDate(),c=qyCnt(P,[...Array(dim)].map((_,i)=>dkey(qY,m,i+1)),today);return[new Date(qY,m,1).toLocaleDateString(S.lang=='en'?'en-US':'ar-SY',{month:'long'}),c.y,c.n,c.u,c.r]}),t=q.reduce((a,r)=>a.map((x,i)=>i?x+r[i]:x),['المجموع',0,0,0,0]);return H('قيام الليل — '+qY)+T(['الشهر','قمت','لم أقم','غير مسجّل','الركعات'],[...q,t.map(x=>'<b>'+x+'</b>')])}
function prRepM(T,H,K){const P=prP(),dim=new Date(prY,prM+1,0).getDate(),today=ymd(new Date()),MN=new Date(prY,prM,1).toLocaleDateString(S.lang=='en'?'en-US':'ar-SY',{month:'long'});
 const rows=[...Array(dim)].map((_,i)=>{const d=i+1,k=dkey(prY,prM,d),rec=P.days[k]||{},tr=P.start&&k>=P.start&&k<=today;return[d+(tr&&prQ(k)?' ؟':''),D[new Date(prY,prM,d).getDay()],...PK.map(p=>{const e=rec[p];return e&&e.s?PSL[e.s]+(e.s!='x'&&e.t?(e.t==1?'✓':'✗'):''):'—'})]});
 return H('تقرير الصلاة — '+MN+' '+prY)+T(['اليوم','','الفجر','الظهر','العصر','المغرب','العشاء'],rows)+'<div style="font-size:12px;color:#555">✓ بوقتها • ✗ خارج الوقت • ؟ يوم لم يُسجَّل فيه شيء</div>'+qyRepM(T,H,K,P,today)+prNoteTbl(T,H,'ملاحظات الشهر',[...Array(dim)].map((_,i)=>dkey(prY,prM,i+1)))}
function prRepW(T,H,K){const P=prP(),today=ymd(new Date()),b=new Date(prY,prM,prD),ws=new Date(b.getFullYear(),b.getMonth(),b.getDate()-b.getDay()),we=new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+6),c={m:0,h:0,x:0,u:0,ot:0,ft:0};
 const rows=[...Array(7)].map((_,i)=>{const d=new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+i),k=dkey(d.getFullYear(),d.getMonth(),d.getDate()),rec=P.days[k]||{},tr=P.start&&k>=P.start&&k<=today;
  return[ymd(d)+(tr&&prQ(k)?' ؟':''),D[d.getDay()],...PK.map(p=>{const e=rec[p];if(tr){if(!e||!e.s)c.u++;else{c[e.s]++;if(e.s!='x'){if(e.t==1)c.ot++;if(e.t==2)c.ft++}}}return e&&e.s?PSL[e.s]+(e.s!='x'&&e.t?(e.t==1?'✓':'✗'):''):'—'})]});
 return H('تقرير الصلاة — الأسبوع من '+ymd(ws)+' إلى '+ymd(we))+K([['في الجامع',c.m],['في البيت',c.h],['لم تُصلَّ',c.x],['غير مسجّل',c.u],['بوقتها',c.ot],['خارج الوقت',c.ft]])+T(['التاريخ','اليوم','الفجر','الظهر','العصر','المغرب','العشاء'],rows)+'<div style="font-size:12px;color:#555">✓ بوقتها • ✗ خارج الوقت • ؟ يوم لم يُسجَّل فيه شيء</div>'+qyRepW(T,H,K,P,today)+prNoteTbl(T,H,'ملاحظات الأسبوع',[...Array(7)].map((_,i)=>{const d=new Date(ws.getFullYear(),ws.getMonth(),ws.getDate()+i);return dkey(d.getFullYear(),d.getMonth(),d.getDate())}))}
function prRepY(T,H){const P=prP(),today=ymd(new Date());
 const rows=[...Array(12)].map((_,m)=>{const dim=new Date(prY,m+1,0).getDate(),c={m:0,h:0,x:0,u:0,ot:0,ft:0};for(let d=1;d<=dim;d++){const k=dkey(prY,m,d),rec=P.days[k]||{};if(!(P.start&&k>=P.start&&k<=today))continue;PK.forEach(p=>{const e=rec[p];if(!e||!e.s)c.u++;else{c[e.s]++;if(e.s!='x'){if(e.t==1)c.ot++;if(e.t==2)c.ft++}}})}return[new Date(prY,m,1).toLocaleDateString(S.lang=='en'?'en-US':'ar-SY',{month:'long'}),c.m,c.h,c.x,c.u,c.ot,c.ft]});
 const sm=rows.reduce((a,r)=>a.map((x,i)=>i?x+r[i]:x),['المجموع',0,0,0,0,0,0]);
 return H('تقرير الصلاة السنوي — '+prY)+T(['الشهر','في الجامع','في البيت','لم تُصلَّ','غير مسجّل','بوقتها','خارج الوقت'],[...rows,sm.map(x=>'<b>'+x+'</b>')])+qyRepY(T,H,P,today)}
/* ---------- القائمة الجانبية ---------- */
const prof=()=>S.profile||(S.profile={name:'',age:'',gender:''});
function menu(){const P=prof(),R=(f,i,t,x,d)=>`<a onclick="${f}"><span class="di">${svg(i)}</span><div><b>${t}${d?'<i class="mdot"></i>':''}</b><small>${x}</small></div><span class="ch">${svg('chev')}</span></a>`;
 $('#sh').innerHTML=`<div class="sh dr" onclick="if(event.target==this)$('#sh').innerHTML=''"><aside><div class="dh"><div class="av">${avatar()}</div><b style="font-size:18px">${esc(P.name||(fu&&fu.displayName)||'ضيف')}</b><div style="font-size:13px;opacity:.85;margin-top:3px" dir="ltr">${fu?esc(fu.email||''):'غير مسجّل الدخول'}</div></div>${accBar()}
  <div class="dsec">الحساب</div>${R("go2('se')",'user','معلومات الحساب','الملف الشخصي وتسجيل الدخول')}${R("go2('re')",'bell','التذكيرات','كل تذكيراتك ومنبّهاتك')}${R("go2('bk')",'download','النسخ الاحتياطي والتقارير','ملف على جهازك وتصدير PDF')}
 <div class="dsec">الحفظ</div>${R("go2('wr')",'book','الورد اليومي','كم تحفظ كل يوم')}${R("go2('kh')",'moon','ختمات','ختم القرآن بكمية يومية')}${R("go2('hp')",'pin','الصفحات الصعبة','صفحات تُراجَع أكثر')}
 <div class="dsec">المراجعة والمتابعة</div>${R("go2('jz')",'grid','الجداول','مراجعات كل جزء')}${R("go2('st')",'chart','الإحصائيات','تقدّمك وجلساتك')}${R("go2('tc')",'group','طالب ومعلم','رسائل وواجبات بين المعلم وطلابه',typeof tqNote=='function'&&tqNote()>0)}
 <div class="dsec">المسابقات</div>${R("go2('ct')",'trophy','المتسابقون','الأجزاء والتايمر والإحصائيات')}
 <div class="dsec">اللغة والمظهر</div>${R("go2('ap')",'palette','اللغة والمظهر','الوضع الليلي والألوان واللغة')}</aside></div>`}
function go2(t){$('#sh').innerHTML='';if(t=='nb')nbCur=0;go(t)}

Object.assign(EN,{'ملاحظة قيام هذا اليوم':'Note on tonight\'s prayer','ملاحظات قيام الليل':'Night prayer notes','اكتب ملاحظتك عن قيام هذا اليوم (مثلاً: ما قرأت به، أو سبب الترك...)':'Write a note about this day\'s night prayer (e.g. what you recited, or why you missed it...)','قيام الليل':'Night prayer (Qiyam)','قمت':'Prayed','لم أقم':'Missed','الركعات':'Rak\'ahs','هل قمت هذا اليوم؟':'Did you pray Qiyam today?','غير مسجّل':'Not recorded'});

/* ====================== EXAM-NOTES: دليل قسم «الاختبارات» ======================
 الغرض: قسم تدريبي مستقل (بلا حساب ولا سيرفر): أضف متسابقاً ← سحب مواضع من القرآن ← تقييم الأخطاء ← اعتماد العلامة.
 بعد الاعتماد تبقى المواضع والأخطاء محفوظة، ويمكن مراجعتها (وضع القراءة فقط exRO) أو إعادة فتحها للتعديل (exEdit).

 [1] الملفات والاستضافة
 - التطبيق ملف واحد: index.html (هذا الملف) على Firebase Hosting، ومرتبط بمستودع GitHub باسم quran-app.
 - صور المصحف (604 صورة WebP باسم 001.webp ... 604.webp، عرض كل صورة 600px) في مستودع GitHub منفصل اسمه quran-pages،
   ومنشورة بـ GitHub Pages. الرابط الأساسي هو الثابت EXIMG أدناه، ويقرأ التطبيق كل صفحة عند الحاجة فقط.
 - هذا المستودع غير موجود داخل الملف، لا يلزم معرفته: يكفي أن يبقى الرابط في EXIMG صحيحاً. إن نُقلت الصور غيّر EXIMG فقط.
   (إن تُرك EXIMG فارغاً يبحث التطبيق عن مجلد quran-pages بجانب الملف).
 - الصور مأخوذة من PDF مصحف المدينة (نسخة 604 صفحة): الصفحتان 1 و2 مزخرفتان (8 أسطر)، وباقي الصفحات 15 سطراً.

 [2] مصدر البيانات
 - نص الآيات وحدودها وأرقام الأسطر من واجهة quran.com المجانية: GET https://api.quran.com/api/v4/verses/by_page/{page}?words=true&word_fields=text_uthmani,line_number,page_number
   تحتاج إنترنت وقت السحب فقط. لا تعتمد على أي مفتاح.
 - مهم: لا نثق بأرقام الأسطر الخام من الواجهة (ترقيمها يختلف في العناوين والبسملة). دالة exSlots تعيد حسابها من ترتيب الأسطر الفعلي،
   وتضيف سطر العنوان وسطر البسملة عند بداية كل سورة (سورة التوبة والفاتحة: سطر العنوان فقط). لا تُبسّط هذه الدالة.

 [3] نموذج البيانات (يُحفظ في S.ex عبر save())
 S.ex={list:[...], seat:رقم الجلوس التالي, draws:عداد السحوبات}
 متسابق={id,name,seat,level,pos?,cur?,draw?,done?,score?}
 موضع={j:رقم الجزء, segs:[{p:رقم الصفحة,l1:أول سطر,l2:آخر سطر}] (واحدة أو اثنتان), fc,fv:من سورة/آية, tc,tv:إلى سورة/آية,
        words,lines, m:{h,l,t,r,c}:عدّاد الأخطاء, n:ملاحظة, d:1 إن انتهى الموضع}
 - مواضع قديمة بلا segs تُحوَّل تلقائياً عبر exN.
 - الخصم: حفظ 2 · لغة 2 · تجويد 1 · تردد 0.2 · تغيير موضع 10 (الثابت EXT). العلامة = 100 - مجموع الخصم (لا تقل عن 0).

 [4] خوارزمية السحب (exMake ← exBuild)
 - يُختار جزء ثم صفحة عشوائية منه بلا تكرار (exPick) بمولّد Web Crypto (exRnd)، ثم أول آية تبدأ في الصفحة عشوائياً.
 - يتوسع الموضع آية بآية حتى يبلغ 8 أسطر فأكثر وينتهي عند نهاية آية، وقد يمتد للصفحة التالية فيصير segs من عنصرين.
 - عنوان السورة والبسملة يدخلان في التظليل إذا بدأ الموضع من الآية 1.

 [5] هندسة المربع الأصفر (exGeo) — قياسات حقيقية من الصور
 - الصور بعرض أصلي 750: الصفحات 3 إلى 61 ارتفاعها 1177، والباقي 1072. الأسطر الخمسة عشر متساوية الارتفاع.
 - إطار بعض الصفحات مزاح أفقياً (زخرفة الحزب)، والسلسلة EXGC فيها حرف لكل صفحة (0 عادي · 1 مزاح يميناً · 2 مزاح يساراً)
   تقابل الإزاحات EXGX. الصفحتان 1 و2 لهما قياسات خاصة داخل exGeo. إن استُبدلت الصور بنسخة أخرى يجب إعادة قياس هذه القيم.

 [6] الواجهة
 - قائمة المتسابقين: exList. ورقة المواضع بعد السحب: exPaper (فيها طباعة/PDF). شاشة الاختبار: طبقة fixed واحدة #exOv
   (شريط علوي #exTop، دوائر المواضع #exStrip، المحتوى #exBody، شريط سفلي #exFoot) تُرسم مرة واحدة ثم تُحدَّث في مكانها
   (exUpd, exViewer, exTmUI) دون draw() كي لا تقفز الصفحة. لا تستدعِ draw() أثناء الاختبار.
 - لا تستخدم confirm() أو prompt(): تعرضان اسم الموقع. استخدم exDlg (نافذة من التطبيق، ترجع Promise).
 - زر الرجوع في الجوال مضبوط في bbStep: يغلق النافذة ثم الورقة ثم الاختبار.
 - الألوان من متغيرات الثيم (--pri و--card و--bd ...) فتعمل مع الوضع الليلي. تنسيقات القسم كلها تبدأ بـ .ex أو #ex قرب @media print.

 [7] ما اختُبر وما لم يُختبر
 - اختُبر في Chromium مع بيانات مقلَّدة: السحب، الامتداد لصفحتين، حساب الأسطر بثلاث طرق ترقيم، التحديث في المكان، التراجع،
   تغيير الموضع، المراجعة والاعتماد، الوضع الليلي، زر الرجوع.
 - لم يُختبر مع واجهة quran.com الحية، ولا طباعة PDF على جوال. عند أي تظليل منزاح راجع exSlots أولاً ثم exGeo.
 ================================================================================= */
/* ---------- الاختبارات: سحب المواضع وتقييم الأخطاء ---------- */
const EXJ=[1,22,42,62,82,102,122,142,162,182,202,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
const EXS=[1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,600,600,601,601,601,602,602,603,603,603,604,604,604,604];
const EXT=[['h','خطأ الحفظ',2,'#2e7d32'],['l','خطأ اللغة',2,'#1565c0'],['t','خطأ التجويد',1,'#f9a825'],['r','التردد',.2,'#6a1b9a'],['c','تغيير الموضع',10,'#c62828']];
/* رابط مجلد صور المصحف (GitHub Pages) */
const EXIMG='https://ammar078aleid.github.io/quran-pages/';
const exSrc=n=>(EXIMG?EXIMG.replace(/\/?$/,'/'):'quran-pages/')+String(n).padStart(3,'0')+'.webp';
/* إزاحة إطار كل صفحة (0: عادي · 1: مزاح يميناً · 2: مزاح يساراً) — مقاسة من صور المصحف نفسها */
const EXGC='??00202020200100202001010020200101002020010101002020010100200101002020010100202001010020200101002001010101002001010020202001010020010100200101010101002001010100010100200100202120200101002020010101002020010100200101002020010101010020200101000101002020210101002001010020010100202001010100202001202020200101010020010020202001010100200101010020210100200101010100200101202020200100202001010100200101010020010100200100202101010100210020202001002001210100202001010020010100202001010020210101010100202001002001002020010020202020010101012020010100200101002001002100010101010120200100202120010020212020010101010000';
const EXGX=[125,164,85];
let exCur=0,exDid=0,exSel={},exTm=null,exLeft=20,exRun=false,exDur=20,exZoom=100,exCrop=0,exSeg=0,exSnd=1,exHist=[],exBusy=0;
const exRnd=n=>{const b=new Uint32Array(1),lim=4294967296-4294967296%n;do crypto.getRandomValues(b);while(b[0]>=lim);return b[0]%n};
const exRound=x=>Math.round(x*100)/100;
const exLo=j=>EXJ[j-1],exHi=j=>j<30?EXJ[j]-1:604,exPages=j=>exHi(j)-exLo(j)+1;
const exSur=p=>{let k=0;for(let i=0;i<114;i++)if(EXS[i]<=p)k=i;return SUR[k]};
function exPick(j,used){const lo=exLo(j),n=exPages(j);let p,g=0;do{p=lo+exRnd(n)}while(used.has(p)&&used.size<n&&++g<500);used.add(p);return p}
function exShuf(a){for(let i=a.length-1;i>0;i--){const k=exRnd(i+1);[a[i],a[k]]=[a[k],a[i]]}return a}
const EXDEF={h:2,l:2,t:1,r:.2,c:10};
const exRt=e=>Object.assign({},EXDEF,(e&&e.rt)||{});
const exDed=(m,rt)=>{rt=rt||exRt(exCur&&exGet(exCur));return exRound(m.h*rt.h+m.l*rt.l+m.t*rt.t+m.r*rt.r+m.c*rt.c)};
const exTot=e=>exRound((e.pos||[]).reduce((s,x)=>s+exDed(x.m,exRt(e)),0));
const exMark=e=>Math.max(0,exRound(100-exTot(e)));
const exD=()=>S.ex=S.ex||{list:[],seat:1,draws:0};
const exGet=id=>exD().list.find(x=>x.id==id);
const exN=p=>{if(!p.segs)p.segs=[{p:p.p||1,l1:p.l1||1,l2:p.l2||15}];return p};
const exRng=p=>!p.fc?'سورة '+exSur(exN(p).segs[0].p):p.fc==p.tc?`${SUR[p.fc-1]} (${p.fv} - ${p.tv})`:`${SUR[p.fc-1]} (${p.fv}) إلى ${SUR[p.tc-1]} (${p.tv})`;
const exPgs=p=>{const s=exN(p).segs;return s.length>1?s[0].p+'–'+s[s.length-1].p:''+s[0].p};
const exLast=p=>p<=2?8:15;

/* ---- بيانات الصفحة من quran.com، مع حساب موضع كل سطر من ترتيبه الفعلي (لا من أرقام الواجهة) ---- */
const exCache=new Map();
function exSlots(vs,p){
 const raw=[...new Set(vs.flatMap(v=>v.w.map(w=>w.l)))].sort((a,b)=>a-b),slot=new Map();let off=0;
 raw.forEach((l,i)=>{vs.forEach(v=>{if(v.st&&v.n===1&&v.w[0].l===l)off+=1+(v.c!=1&&v.c!=9?1:0)});slot.set(l,i+1+off)});
 let k=(p<=2?8:15)-(raw.length+off);if(k<=0||(vs[0].st&&vs[0].n===1))k=0;
 vs.forEach(v=>v.w.forEach(w=>w.l=slot.get(w.l)+k))}
async function exPage(p){
 if(exCache.has(p))return exCache.get(p);
 const r=await fetch('https://api.quran.com/api/v4/verses/by_page/'+p+'?words=true&word_fields=text_uthmani,line_number,page_number&per_page=50');
 if(!r.ok)throw new Error('net');const j=await r.json();
 const vs=(j.verses||[]).map(v=>{const k=String(v.verse_key).split(':'),all=v.words||[],f=all[0],l=all[all.length-1];
  return{c:+k[0],n:+k[1],st:!f||f.page_number==null||f.page_number==p,en:!l||l.page_number==null||l.page_number==p,
   w:all.filter(w=>w.page_number==null||w.page_number==p).map(w=>({t:w.text_uthmani,l:w.line_number,e:w.char_type_name==='end'}))}}).filter(v=>v.w.length);
 if(!vs.length||vs.some(v=>v.w.some(w=>w.l==null)))throw new Error('empty');
 exSlots(vs,p);exCache.set(p,vs);return vs}
/* موضع دقيق: يبدأ من أول آية تبدأ في الصفحة، وينتهي عند نهاية آية، بطول 8 أسطر فأكثر، وقد يمتد لصفحتين */
async function exBuild(p){
 const A=await exPage(p),cand=A.map((v,i)=>i).filter(i=>A[i].st);if(!cand.length)return null;
 const a=cand[exRnd(cand.length)],first=A[a],segs=[];let last=first,total=0,words=0,page=p,vs=A,i=a,done=false;
 for(let g=0;g<3&&!done;g++){
  const seg={p:page,l1:g?1:null,l2:null};
  for(;i<vs.length;i++){const v=vs[i],ws=v.w;
   if(seg.l1===null)seg.l1=(v.st&&v.n===1)?Math.max(1,ws[0].l-(1+(v.c!=1&&v.c!=9?1:0))):ws[0].l;
   seg.l2=ws[ws.length-1].l;words+=ws.filter(w=>!w.e).length;last=v;
   if(v.en&&total+seg.l2-seg.l1+1>=8){done=true;i++;break}}
  if(seg.l1===null)break;
  if(!done&&page<604)seg.l2=exLast(page);
  segs.push(seg);total+=seg.l2-seg.l1+1;
  if(done||page>=604)break;
  page++;vs=await exPage(page);i=0}
 return{segs,fc:first.c,fv:first.n,tc:last.c,tv:last.n,words,lines:total}}
async function exMake(j,used,tries){let best=null;for(let k=0;k<(tries||8);k++){const p=exPick(j,used),r=await exBuild(p);
 if(r){const o={j,...r,m:{h:0,l:0,t:0,r:0,c:0},n:'',d:0};if(r.lines>=7)return o;if(!best||r.lines>best.lines)best=o}}return best}

/* ---- مكان المربع على صورة الصفحة (بكسل الصورة الأصلية، عرضها 750) ---- */
function exGeo(n,l1,l2){
 if(n<=2){const c=k=>k<=1?350:470+(k-2)*42.2,h=k=>k<=1?70:42.2,x=n==1?[105,545]:[245,645];return{H:1177,x0:x[0],x1:x[1],y0:c(l1)-h(l1)/2,y1:c(l2)+h(l2)/2}}
 const H=n<=61?1177:1072,top=n<=61?192:146,pt=n<=61?52.85:52.4,xl=EXGX[+EXGC[n-1]||0];
 return{H,x0:xl+3,x1:xl+498,y0:top+(l1-1)*pt,y1:top+l2*pt}}

/* ---- نوافذ حوار خاصة بالتطبيق (بدل نوافذ المتصفح التي تعرض اسم الموقع) ---- */
function exDlg(o){return new Promise(ok=>{const d=document.createElement('div');d.className='exdg';
 d.innerHTML=`<div class="exdb"><b class="exdt">${o.t||''}</b><div class="exdm">${o.m||''}</div>${o.inp?`<input id="exdi" type="number" inputmode="numeric" min="1" value="${o.v||''}">`:''}<div class="exda"><button type="button" class="g" data-k="0">${o.no||'إلغاء'}</button><button type="button" data-k="1" class="${o.bad?'r':''}">${o.ok||'تأكيد'}</button></div></div>`;
 const fin=v=>{d.remove();ok(v)};
 d.onclick=ev=>{const b=ev.target.closest('button');if(b)fin(b.dataset.k==='1'?(o.inp?d.querySelector('#exdi').value:true):false);else if(ev.target===d)fin(false)};
 document.body.appendChild(d);const i=d.querySelector('#exdi');if(i){i.focus();i.select()}})}

/* ---- قائمة المتسابقين ---- */
function examPage(){return exList()}
function exList(){const D=exD();
 return `<div class="row sp" style="padding:4px 14px"><b style="font-size:18px">الاختبارات</b><button type="button" class="g" onclick="go('home')">رجوع</button></div>
 <div class="m" style="padding:0 16px 8px;line-height:1.7">أضف متسابقاً، اختر أجزاءه وعدد المواضع، ثم قيّمه واعتمد علامته. ويمكنك مراجعة أخطائه بعد الاعتماد.</div>
 <div style="padding:0 14px"><button type="button" style="width:100%" onclick="exAddOpen()">${svg('plus')} متسابق جديد</button></div>
 ${D.list.length?D.list.map(exCard).join(''):'<div class="m" style="text-align:center;padding:30px">لا يوجد متسابقون بعد</div>'}`}
function exCard(e){const st=e.done?`<span class="exb ok">العلامة ${exRound(e.score)}</span>`:e.pos?`<span class="exb">قيد الاختبار · ${e.pos.length} مواضع</span>`:`<span class="exb mu">لم يُسحب بعد</span>`;
 return `<div class="c exlc"><div class="row sp"><b style="font-size:17px">${esc(e.name)}</b>${st}</div><div class="m">رقم الجلوس ${esc(e.seat)}${e.level?' · المستوى: '+esc(e.level):''}${e.cnt?' · المواضع: '+e.cnt:''}</div>
 <div class="row" style="margin-top:10px;gap:6px">${e.done?`${e.pos?`<button type="button" onclick="exResult(${e.id})">🖨 النتيجة</button><button type="button" class="g" onclick="exOpen(${e.id},0,1)">مراجعة الأخطاء</button><button type="button" class="g" onclick="exPaper(${e.id})">ورقة المواضع</button>`:''}<button type="button" class="g" onclick="exRedo(${e.id})">↺ إعادة اختبار</button>`:e.pos?`<button type="button" onclick="exOpen(${e.id})">متابعة الاختبار</button><button type="button" class="g" onclick="exPaper(${e.id})">ورقة المواضع</button><button type="button" class="g" onclick="exDrawOpen(${e.id})">سحب جديد</button>`:`<button type="button" onclick="exDrawOpen(${e.id})">${svg('target')} سحب الأجزاء والمواضع</button>`}<button type="button" class="g" style="color:var(--bad);border-color:var(--bad)" onclick="exDel(${e.id})">حذف</button></div></div>`}
const exNextSeat=()=>{const D=exD();let m=0;D.list.forEach(x=>{const n=parseInt(String(x.seat).replace(/\D/g,''),10);if(n>m)m=n});return String(m+1).padStart(3,'0')};
function exAddOpen(){const D=exD();$('#sh').innerHTML=shW(`<b>إضافة متسابق</b><div class="m" style="margin-top:8px">اسم المتسابق</div><input id="exN" autocomplete="off"><div class="m">رقم الجلوس</div><input id="exSt" value="${exNextSeat()}" autocomplete="off"><div class="m">المستوى</div><input id="exLv" placeholder="مثال: 10 أجزاء" autocomplete="off"><div class="m">عدد المواضع</div><input id="exCn" type="number" inputmode="numeric" min="1" placeholder="مثال: 10"><div class="row" style="margin-top:10px;gap:6px"><button type="button" class="g" style="flex:1" onclick="$('#sh').innerHTML=''">إلغاء</button><button type="button" style="flex:1" onclick="exAdd()">حفظ المتسابق</button></div>`);setTimeout(()=>{const i=$('#exN');i&&i.focus()},60)}
function exAdd(){const n=$('#exN').value.trim();if(!n){toast('اكتب اسم المتسابق');return}const D=exD();D.list.unshift({id:S.id++,name:n,seat:$('#exSt').value.trim()||exNextSeat(),level:$('#exLv').value.trim(),cnt:Math.max(0,Math.floor(+$('#exCn').value)||0),...(D.rt?{rt:{...D.rt}}:{})});D.seat++;save();$('#sh').innerHTML='';draw()}
async function exDel(id){if(!await exDlg({t:'حذف المتسابق',m:'سيُحذف هذا المتسابق وكل ما يخصه. هل تريد المتابعة؟',ok:'حذف',bad:1}))return;const D=exD();D.list=D.list.filter(x=>x.id!=id);save();draw()}
async function exRedo(id){if(!await exDlg({t:'إعادة الاختبار',m:'ستُمسح العلامة وأخطاء المتسابق ويبدأ الاختبار من جديد.',ok:'إعادة',bad:1}))return;const e=exGet(id);delete e.done;delete e.score;delete e.pos;delete e.cur;delete e.draw;save();draw()}

/* ---- السحب ---- */
async function exDrawOpen(id){const e=exGet(id);if(e.pos&&!await exDlg({t:'سحب جديد',m:'سيحلّ السحب الجديد محلّ المواضع الحالية وتقييمها.',ok:'متابعة',bad:1}))return;
 exDid=id;exSel={};exLim=exLevelMax(e);exWant=e.cnt||0;$('#sh').innerHTML=shW(`<b>إعداد السحب — ${esc(e.name)}</b><div class="m" style="margin:8px 0">${exWant?`اختر الأجزاء${exLim?' (حتى '+exLim+' أجزاء حسب المستوى)':''}، وتُوزَّع المواضع عليها عشوائياً، وقد لا يظهر موضع من كل جزء مختار.`:`اختر الأجزاء${exLim?' (حتى '+exLim+' أجزاء حسب المستوى)':''} وحدّد عدد المواضع داخل كل جزء.`}</div><div id="exDw"></div>`);exDw()}
let exLim=0,exWant=0;
const exLevelMax=e=>{const m=String(e.level||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/\d+/);return m?Math.min(30,+m[0]):0};
function exDw(){const ks=Object.keys(exSel).map(Number),tot=ks.reduce((s,k)=>s+exSel[k],0);
 $('#exDw').innerHTML=`<div class="exg">${[...Array(30)].map((_,i)=>{const j=i+1,c=exSel[j];if(exWant)return `<div class="exj${c?' on':''}" style="cursor:pointer" onclick="exTog(${j})">${j}</div>`;return c?`<div class="exj on"><b>${j}</b><div class="exs"><button type="button" onclick="exAdj(${j},1)">+</button><span>${c}</span><button type="button" onclick="exAdj(${j},-1)">−</button></div></div>`:`<div class="exj" onclick="exTog(${j})">${j}</div>`}).join('')}</div>
 ${exWant?`<div style="margin:10px 0;padding:10px;border:1px dashed var(--bd);border-radius:12px"><b>عدد المواضع</b><input id="exWn" type="number" inputmode="numeric" min="1" value="${exWant}" oninput="exWant=Math.max(0,Math.floor(+this.value)||0)" style="margin:6px 0 0"></div><div class="m">${ks.length}${exLim?' من '+exLim:''} جزء مختار · ${exWant} موضعاً توزَّع عشوائياً</div>`:`<div style="margin:10px 0;padding:10px;border:1px dashed var(--bd);border-radius:12px"><b>توحيد عدد المواضع لكل الأجزاء المختارة</b><div class="row" style="flex-wrap:nowrap;gap:6px;margin-top:6px"><input id="exU" type="number" min="1" placeholder="مثال: 3" style="margin:0"><button type="button" class="g" onclick="exUni()">تطبيق</button></div></div>
 <div class="m">${ks.length}${exLim?' من '+exLim:''} جزء مختار · ${tot} موضعاً بالمجموع</div>`}
 <div class="row" style="margin-top:10px;gap:6px"><button type="button" class="g" style="flex:1" onclick="$('#sh').innerHTML=''">إلغاء</button><button type="button" style="flex:1" onclick="exRun_()">✨ تنفيذ السحب</button></div>`}
function exTog(j){if(exSel[j]){if(exWant){delete exSel[j];exDw()}return}if(exLim&&Object.keys(exSel).length>=exLim){toast('المستوى يسمح باختيار '+exLim+' أجزاء فقط');return}exSel[j]=1;exDw()}
function exAdj(j,d){const n=(exSel[j]||1)+d;if(n<1)delete exSel[j];else exSel[j]=Math.min(n,exPages(j));exDw()}
function exUni(){const v=Math.floor(+$('#exU').value);if(!v||v<1){toast('اكتب رقماً صحيحاً');return}Object.keys(exSel).forEach(j=>exSel[j]=Math.min(v,exPages(+j)));exDw()}
async function exRun_(){const ks=Object.keys(exSel).map(Number).sort((a,b)=>a-b);if(!ks.length){toast('اختر جزءاً واحداً على الأقل');return}if(exBusy)return;if(exWant&&!(exWant>0)){toast('اكتب عدد المواضع');return}exBusy=1;
 let plan=exSel;
 if(exWant){const cap=ks.reduce((a,j)=>a+exPages(j),0);if(exWant>cap){exBusy=0;toast('الأجزاء المختارة تتسع لـ '+cap+' موضعاً فقط');return}
  plan={};ks.forEach(j=>plan[j]=0);for(let i=0;i<exWant;i++){const el=ks.filter(j=>plan[j]<exPages(j));plan[el[exRnd(el.length)]]++}}
 const tasks=[];ks.forEach(j=>{const u=new Set();for(let i=0;i<plan[j];i++)tasks.push({j,u})});
 let done=0;const out=[],prog=()=>{const b=$('#exDw');if(b)b.innerHTML=`<div style="text-align:center;padding:26px 6px"><div class="exspin"></div><b>جارٍ السحب العشوائي…</b><div class="m" style="margin-top:6px">${done} / ${tasks.length}</div></div>`};
 prog();
 try{for(let i=0;i<tasks.length;i+=4){const part=await Promise.all(tasks.slice(i,i+4).map(t=>exMake(t.j,t.u)));part.forEach(r=>{if(r)out.push(r)});done=Math.min(tasks.length,i+4);prog()}}
 catch(er){exBusy=0;toast('تعذّر تحميل بيانات المصحف — تأكد من الإنترنت وأعد المحاولة');exDw();return}
 exBusy=0;if(!out.length){toast('تعذّر السحب، أعد المحاولة');exDw();return}
 exShuf(out);const e=exGet(exDid),D=exD(),b=new Uint8Array(6);crypto.getRandomValues(b);
 e.pos=out;e.cur=0;delete e.done;delete e.score;e.draw={no:String(++D.draws).padStart(4,'0'),code:[...b].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase(),at:Date.now()};
 save();$('#sh').innerHTML='';draw();exPaper(e.id)}

/* ---- ورقة مواضع الاختبار ---- */
function exPaper(id){const e=exGet(id);if(!e||!e.pos)return;e.pos.forEach(exN);const juz=[...new Set(e.pos.map(p=>p.j))].sort((a,b)=>a-b),dr=e.draw||{no:'—',code:'—'};
 const row=(i,p)=>`<div class="exrw"><div class="exrn">${i+1}</div><div class="exri"><b>${esc(exRng(p))}</b><div class="m">الجزء ${p.j} · ${p.lines||''} أسطر${p.words?' · '+p.words+' كلمة':''}${p.fc?' · '+p.fc+':'+p.fv+' إلى '+p.tc+':'+p.tv:''}</div></div><div class="exrp"><small>الصفحة</small><b>${exPgs(p)}</b></div><button type="button" class="g exrdb" onclick="exRedrawPos(${e.id},${i})" aria-label="سحب جديد لهذا الموضع">🔄</button></div>`;
 const o=document.createElement('div');o.className='exov2';o.id='exPp';
 o.innerHTML=`<div class="expaper"><div id="expp"><div class="expph"><div class="row sp" style="align-items:flex-start"><div><small>الاختبارات</small><h3>ورقة مواضع الاختبار</h3></div><div style="text-align:left"><small>رقم السحب</small><b style="display:block;font-size:20px">${dr.no}</b><small dir="ltr">${dr.code}</small></div></div></div>
 <div class="exfl"><div><small>اسم المتسابق</small><b>${esc(e.name)}</b></div><div><small>رقم الجلوس</small><b>${esc(e.seat)}</b></div><div><small>المستوى</small><b>${esc(e.level||'—')}</b></div><div><small>أرقام الأجزاء المشاركة</small><b>${juz.join('، ')}</b></div></div>
 <div class="exrh"><span>الرقم</span><span>الموضع المختار</span><span>الصفحة</span></div>${e.pos.map((p,i)=>row(i,p)).join('')}
 <div class="exnote">تم تثبيت هذه المواضع لهذا السحب.</div></div>
 <div class="exac"><div class="row" style="gap:8px"><button type="button" class="g" style="flex:1" onclick="exPaperX()">إغلاق</button><button type="button" style="flex:2" onclick="exPaperX();exOpen(${e.id})">بدء التقييم الإلكتروني</button></div><div class="row" style="gap:8px;margin-top:8px"><button type="button" class="g" style="flex:1" onclick="exRedrawAll(${e.id})">🎲 سحب جديد</button><button type="button" class="g" style="flex:1" onclick="exPrint()">🖨 طباعة / PDF</button></div><div class="m" style="margin-top:8px;text-align:center">لسحب موضع واحد فقط اضغط 🔄 بجانبه</div></div></div>`;
 document.body.appendChild(o);document.body.classList.add('exlock')}
async function exRedrawAll(id){const e=exGet(id);if(!e||!e.pos||exBusy)return;
 if(!await exDlg({t:'سحب جديد',m:`سيُسحَب ${e.pos.length} مواضع جديدة من نفس الأجزاء وبنفس العدد، وتُصفَّر الأخطاء${e.done?' ويُلغى اعتماد العلامة':''}.`,ok:'سحب جديد',bad:1}))return;
 exBusy=1;toast('جارٍ السحب…');const plan={},old={};e.pos.forEach(p=>{exN(p);plan[p.j]=(plan[p.j]||0)+1;(old[p.j]=old[p.j]||new Set());p.segs.forEach(g=>old[p.j].add(g.p))});
 const tasks=[];Object.keys(plan).map(Number).forEach(j=>{const u=exPages(j)-old[j].size>=plan[j]?new Set(old[j]):new Set();for(let i=0;i<plan[j];i++)tasks.push({j,u})});
 const out=[];try{for(let i=0;i<tasks.length;i+=4){const part=await Promise.all(tasks.slice(i,i+4).map(t=>exMake(t.j,t.u)));part.forEach(r=>{if(r)out.push(r)})}}
 catch(er){exBusy=0;toast('تعذّر تحميل بيانات المصحف — تأكد من الإنترنت');return}
 exBusy=0;if(!out.length){toast('تعذّر السحب، أعد المحاولة');return}
 exShuf(out);const D=exD(),b=new Uint8Array(6);crypto.getRandomValues(b);
 e.pos=out;e.cur=0;delete e.done;delete e.score;e.draw={no:String(++D.draws).padStart(4,'0'),code:[...b].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase(),at:Date.now()};
 save();exPaperX();draw();exPaper(id);toast('تم سحب مواضع جديدة')}
async function exRedrawPos(id,i){const e=exGet(id);if(!e||!e.pos||exBusy)return;const p=exN(e.pos[i]);
 if(!await exDlg({t:'سحب جديد لهذا الموضع',m:`سيُستبدل الموضع ${i+1} بموضع جديد من الجزء ${p.j} وتُصفَّر أخطاؤه${e.done?'، وسيُلغى اعتماد العلامة لإعادة التقييم':''}.`,ok:'سحب',bad:1}))return;
 exBusy=1;try{const u=new Set();e.pos.forEach((x,k)=>exN(x).segs.forEach(g=>{if(x.j==p.j)u.add(g.p)}));const n=await exMake(p.j,u,12);if(!n){toast('تعذّر اختيار موضع جديد');return}
  e.pos[i]=n;if(e.done){delete e.done;delete e.score}e.draw=Object.assign({},e.draw,{at:Date.now()});save();exPaperX();draw();exPaper(id);toast('تم سحب موضع جديد')}
 catch(er){toast('تعذّر تحميل بيانات المصحف — تأكد من الإنترنت')}finally{exBusy=0}}
function exResult(id){const e=exGet(id);if(!e||!e.pos)return;e.pos.forEach(exN);const rt=exRt(e),dr=e.draw||{no:'—',code:'—'},sc=e.done?exRound(e.score):exMark(e),tot=exTot(e),
 rows=e.pos.map((p,i)=>`<tr><td>${i+1}</td><td class="exrsn">${esc(exRng(p))}<small>الجزء ${p.j} · ص ${exPgs(p)}</small></td>${EXT.map(([k])=>`<td>${p.m[k]||'·'}</td>`).join('')}<td><b>${exDed(p.m,rt)}</b></td></tr>`).join(''),
 notes=e.pos.filter(p=>p.n).map(p=>`<div class="exnote">الموضع ${e.pos.indexOf(p)+1}: ${esc(p.n)}</div>`).join(''),
 o=document.createElement('div');o.className='exov2';o.id='exPp';
 o.innerHTML=`<div class="expaper"><div id="expp"><div class="expph"><div class="row sp" style="align-items:flex-start"><div><small>الاختبارات</small><h3>نتيجة الاختبار</h3></div><div style="text-align:left"><small>رقم السحب</small><b style="display:block;font-size:20px">${dr.no}</b><small dir="ltr">${dr.code}</small></div></div></div>
 <div class="exfl"><div><small>اسم المتسابق</small><b>${esc(e.name)}</b></div><div><small>رقم الجلوس</small><b>${esc(e.seat)}</b></div><div><small>المستوى</small><b>${esc(e.level||'—')}</b></div><div><small>تاريخ الاعتماد</small><b>${e.done?new Date(e.done).toLocaleDateString(S.lang=='en'?'en-GB':'ar-SY'):'غير معتمد بعد'}</b></div></div>
 <div class="exbigm"><div><small>العلامة النهائية</small><b>${sc}</b><span>من 100</span></div><div><small>إجمالي الخصم</small><b style="color:#c62828">${tot}</b></div></div>
 <div style="overflow-x:auto;padding:0 12px"><table class="exrs"><tr><th>#</th><th>الموضع</th>${EXT.map(([k,n])=>`<th>${n.replace('خطأ ','')}</th>`).join('')}<th>الخصم</th></tr>${rows}<tr class="exrsf"><td colspan="${EXT.length+2}">المجموع</td><td><b>${tot}</b></td></tr></table></div>
 <div class="m" style="padding:8px 18px">قيمة الخصم لكل مرة: ${EXT.map(([k,n])=>n+' '+rt[k]).join(' · ')}</div>${notes}</div>
 <div class="exac"><div class="row" style="gap:8px"><button type="button" class="g" style="flex:1" onclick="exPaperX()">إغلاق</button><button type="button" style="flex:2" onclick="exPrint()">🖨 طباعة / حفظ PDF</button></div></div></div>`;
 document.body.appendChild(o);document.body.classList.add('exlock')}
function exPaperX(){const o=$('#exPp');if(o)o.remove();if(!$('#exOv'))document.body.classList.remove('exlock')}
async function exPrint(){const el=$('#expp');if(!el)return;const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';document.body.appendChild(f);const d=f.contentWindow.document;d.open();
 d.write('<html dir="'+(S.lang=='en'?'ltr':'rtl')+'"><head><meta charset="utf-8"><style>body{font-family:sans-serif;margin:18px;color:#111}.expph{background:#1a237e;color:#fff;padding:14px;border-radius:10px}h3{margin:4px 0}small{opacity:.75;font-size:12px}.exfl{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}.exfl small,.exfl b{display:block}.exrh{display:flex;justify-content:space-between;border-bottom:2px solid #ccc;padding:6px 0;font-size:12px;color:#666}.exrw{display:flex;gap:10px;align-items:center;border-bottom:1px solid #ddd;padding:8px 0}.exrn{background:#e8eaf6;border-radius:8px;padding:4px 10px;font-weight:700}.exri{flex:1}.m{color:#666;font-size:12px}.exrp{text-align:center}.exrp b{display:block;font-size:18px}.exnote{margin-top:12px;background:#fff8e1;padding:8px;border-radius:8px;font-size:13px}.exrdb,.exac{display:none}.exbigm{display:flex;gap:12px;margin:8px 0}.exbigm>div{flex:1;border:2px solid #1a237e;border-radius:12px;padding:10px;text-align:center}.exbigm small,.exbigm span{display:block;color:#666;font-size:12px}.exbigm b{font-size:34px;color:#1a237e}.exrs{width:100%;border-collapse:collapse;font-size:12px}.exrs th,.exrs td{border:1px solid #ccc;padding:5px 3px;text-align:center}.exrs th{background:#e8eaf6}.exrsn{text-align:right!important}.exrsn small{display:block;color:#666}.exrsf td{background:#f5f5f5}</style></head><body>'+el.innerHTML+'</body></html>');d.close();
 if(await qPrintHtml('<style>'+((d.querySelector('style')||{}).textContent||'')+'</style>'+el.innerHTML,'exam')){f.remove();return}
 setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(er){dbg(er)}setTimeout(()=>f.remove(),2000)},300)}

/* ---- شاشة الاختبار: شريط علوي وسفلي ثابتان، والتحديث في مكانه دون إعادة رسم ---- */
let exPh=0,exRO=0,exRz=null;try{exPh=+(localStorage.getItem('qmrm_exph')||0)}catch(er){dbg(er)}
const exLand=()=>innerWidth>innerHeight&&innerHeight<600;
const exPin=()=>{const o=$('#exOv');return !!o&&(o.classList.contains('ls')||o.classList.contains('ph'))};
const exScr=()=>exPin()?document.querySelector('#exBody .exrest'):$('#exBody');
function exCls(){const o=$('#exOv');if(!o)return;const l=exLand();o.classList.toggle('ls',l);o.classList.toggle('ph',!l&&!!exPh);o.classList.toggle('ro',!!exRO)}
function exOpen(id,pi,ro){exEd=0;const e=exGet(id);if(!e||!e.pos)return;exCur=id;exRO=ro?1:0;e.pos.forEach(exN);exHist=[];exSeg=0;exZoom=100;exStop();exLeft=exDur;
 e.cur=Math.min(pi!=null?pi:(e.cur||0),e.pos.length-1);
 let ov=$('#exOv');if(!ov){ov=document.createElement('div');ov.id='exOv';document.body.appendChild(ov)}
 ov.innerHTML='<div id="exTop"></div><div id="exStrip"></div><div id="exBody"></div><div id="exFoot"></div>';document.body.classList.add('exlock');
 if(exLand()||exPh)exCrop=1;
 exCls();exTopR();exStripR();exBodyR();exFootR()}
function exClose(){exStop();exLockOri(0);exCur=0;exRO=0;const ov=$('#exOv');if(ov)ov.remove();document.body.classList.remove('exlock');draw()}
const exE=()=>exGet(exCur),exP=()=>{const e=exE();return e.pos[e.cur||0]};
let exLk=0;
function exLockOri(on){try{
 if(!on){if(exLk){exLk=0;try{screen.orientation.unlock()}catch(er){dbg(er)}try{if(document.fullscreenElement)document.exitFullscreen()}catch(er){dbg(er)}}return}
 const t=(screen.orientation&&screen.orientation.type)||(innerWidth>innerHeight?'landscape-primary':'portrait-primary'),fail=()=>{exLk=0;toast('لم يسمح الجهاز بتثبيت الاتجاه من المتصفح، استعمل قفل التدوير في الهاتف')};
 exLk=1;const r=screen.orientation.lock(t);
 if(r&&r.catch)r.catch(()=>{const el=document.documentElement;(el.requestFullscreen?el.requestFullscreen():Promise.reject()).then(()=>screen.orientation.lock(t)).catch(fail)})
}catch(er){exLk=0;try{toast('لم يسمح الجهاز بتثبيت الاتجاه من المتصفح، استعمل قفل التدوير في الهاتف')}catch(x){dbg(x)}}}
function exPhone(){exPh=exPh?0:1;try{localStorage.setItem('qmrm_exph',exPh)}catch(er){dbg(er)}if(exPh)exCrop=1;exLockOri(exPh);exCls();exTopR();exViewer()}
function exTopR(){const e=exE();$('#exTop').innerHTML=`<div class="exh"><button type="button" class="exx" onclick="exClose()" aria-label="إغلاق">✕</button><div class="exw"><b>${esc(e.name)}</b><small>${exRO?'مراجعة الأخطاء · ':''}رقم الجلوس ${esc(e.seat)} · ${e.pos.length} مواضع</small><button type="button" class="exphb${exPh?' on':''}" onclick="exPhone()">${exPh?'🔒':'📱'} وضع الهاتف${exPh?' · مثبّت':''}</button></div><div class="exmk"><small>العلامة</small><b id="exMk">${exMark(e)}</b></div></div>`}
function exStripR(){const e=exE(),s=$('#exStrip');s.innerHTML=e.pos.map((p,i)=>`<button type="button" class="exc${i==(e.cur||0)?' on':''}${p.d?' dn':''}${exDed(p.m)>0?' er':''}" onclick="exGoTo(${i})">${i+1}</button>`).join('');
 const on=s.querySelector('.on');if(on){const x=on.offsetLeft-(s.clientWidth-on.clientWidth)/2;try{s.scrollTo({left:x,behavior:'smooth'})}catch(er){s.scrollLeft=x}}}
function exFootR(){const e=exE(),i=e.cur||0,nav=`<button type="button" class="g" onclick="exGoTo(${i-1})" ${i<1?'disabled':''}>→ السابق</button><button type="button" class="g" onclick="exGoTo(${i+1})" ${i>=e.pos.length-1?'disabled':''}>التالي ←</button>`;
 $('#exFoot').innerHTML=exRO
  ?`<div class="row sp" style="margin-bottom:8px"><div><small class="m">إجمالي الخصم</small><b id="exTd" class="extd">${exTot(e)}</b></div><button type="button" class="g" onclick="exEdit()">✎<span class="exlbl"> تعديل التقييم</span></button></div><div class="exbt">${nav}<button type="button" onclick="exClose()">إغلاق</button></div>`
  :`<div class="row sp" style="margin-bottom:8px"><div><small class="m">إجمالي الخصم</small><b id="exTd" class="extd">${exTot(e)}</b></div><button type="button" class="g" id="exUn" onclick="exUndo()" ${exHist.length?'':'disabled'}>↶<span class="exlbl"> تراجع عن آخر تسجيل</span></button></div><div class="exbt">${nav}<button type="button" onclick="exReview()">مراجعة واعتماد</button></div>`}
let exEd=0;
function exGridH(e,p){const rt=exRt(e),ro=exRO?' disabled':'';return EXT.map(([k,n,w0,c])=>{const w=rt[k];return `<div class="exr" style="--ec:${c}"><div class="exrr"><div class="exrl"><b>${n}</b>${exEd&&!exRO?`<input type="number" inputmode="decimal" step="0.1" min="0" max="100" class="exri" value="${w}" oninput="exRtSet('${k}',this.value)" aria-label="الخصم لكل ${n}">`:`<span class="exrt">${w}</span>`}<div class="m">${exEd?'':'الواحدة: '+w+' · '}الخصم: <span id="exd${k}">${exRound(p.m[k]*w)}</span></div></div><b class="exn" id="exn${k}">${p.m[k]}</b>${k=='c'?`<button type="button" class="exq pl" onclick="exChange()" aria-label="تغيير الموضع"${ro}>${svg('refresh')}</button>`:`<button type="button" class="exq pl" onclick="exBump('${k}',1)"${ro}>+</button>`}<button type="button" class="g exq mn" onclick="exBump('${k}',-1)"${ro}>−</button></div></div>`}).join('')}
const exRtbH=()=>{if(exRO)return '';const e=exE(),rt=exRt(e),dflt=EXT.every(([k])=>rt[k]==EXDEF[k]);return `<button type="button" class="g${exEd?' on':''}" onclick="exRtEdit()">${exEd?'✔ تم':'✎ تعديل النسب'}</button>${exEd||!dflt?`<button type="button" class="g" onclick="exRtReset()"${dflt?' disabled':''}>↺ الأصلية</button>`:''}`};
function exRtRefresh(){const g=$('#exGr'),b=$('#exRtb');if(g)g.innerHTML=exGridH(exE(),exP());if(b)b.innerHTML=exRtbH()}
function exRtEdit(){if(exRO)return;exEd=exEd?0:1;exRtRefresh()}
function exRtSet(k,v){if(exRO)return;const e=exE();let n=parseFloat(String(v).replace(',','.'));if(!(n>=0))n=0;n=Math.min(100,n);e.rt={...exRt(e),[k]:n};exD().rt={...e.rt};save();exUpd(k);const b=$('#exRtb');if(b)b.innerHTML=exRtbH()}
async function exRtReset(){if(exRO)return;if(!await exDlg({t:'الأرقام الأصلية',m:'ستعود نسب الخصم إلى: حفظ 2 · لغة 2 · تجويد 1 · تردد 0.2 · تغيير الموضع 10.',ok:'استرجاع'}))return;const e=exE();delete e.rt;delete exD().rt;save();exRtRefresh();exUpd()}
function exBodyR(fade){const e=exE(),i=e.cur||0,p=e.pos[i],f=fade?' exfade':'',ro=exRO?' disabled':'';
 $('#exBody').innerHTML=`<div class="c exc1 exvc${f}"><div class="row sp exhd"><b>الموضع ${i+1} من ${e.pos.length}</b><span class="m" id="exPD">خصم الموضع: ${exDed(p.m)}</span></div>
 <div class="exttl">${esc(exRng(p))}</div><div class="m exsub" style="text-align:center">الجزء ${p.j} · الصفحة ${exPgs(p)}${p.lines?' · '+p.lines+' أسطر':''}</div><div id="exVw"></div></div>
 <div class="exrest${f}"><div class="exrtb" id="exRtb">${exRtbH()}</div><div class="exgr" id="exGr">${exGridH(e,p)}</div>
 ${exRO?'':`<div class="c"><div class="row sp" style="flex-wrap:nowrap"><div class="extm"><b id="exT">${exLeft}</b><span class="m">ثانية</span></div><div class="row" style="gap:6px;flex-wrap:nowrap"><button type="button" id="exTb" onclick="exTimer()">${svg('play')} تشغيل</button><button type="button" class="g" onclick="exReset()" aria-label="تصفير">${svg('reset')}</button><button type="button" class="g" id="exBl" onclick="exSound()" aria-label="تجربة الصوت">${svg('bell')}</button><button type="button" class="g" onclick="exDurSet()" aria-label="المدة">${svg('timer')}</button></div></div></div>`}
 ${(!exRO||p.n)?`<div class="c"><b>ملاحظات الموضع</b><textarea rows="3" placeholder="ملاحظة اختيارية عن أداء المتسابق" oninput="exNote(this.value)" style="margin-top:6px"${exRO?' readonly':''}>${esc(p.n||'')}</textarea>${exRO?'':`<button type="button" class="g" id="exFp" style="width:100%;margin-top:8px" onclick="exFinPos()">${p.d?'✅ تم إنهاء الموضع':'○ إنهاء هذا الموضع'}</button>`}</div>`:''}</div>`;
 exViewer();exPre()}
function exPre(){try{const e=exE(),i=e.cur||0,p=e.pos[i],list=[];p.segs.forEach(s=>list.push(s.p));[e.pos[i+1],e.pos[i-1]].forEach(q=>{if(q)list.push(exN(q).segs[0].p)});list.forEach(n=>{const im=new Image();im.src=exSrc(n)})}catch(er){dbg(er)}}
function exViewer(){const p=exP(),k=Math.min(exSeg,p.segs.length-1),s=p.segs[k],g=exGeo(s.p,s.l1,s.l2),src=exSrc(s.p),pc=v=>(Math.round(v*1000)/1000)+'%',many=p.segs.length>1,pin=exPin();
 const ctl=`<div class="exct"><button type="button" class="g" onclick="exZm(-25)" aria-label="تصغير">−</button><b>${exZoom}%</b><button type="button" class="g" onclick="exZm(25)" aria-label="تكبير">+</button><button type="button" class="g" onclick="exZm(0)">إعادة</button><button type="button" class="${exCrop?'':'g'}" onclick="exCropT()">قص الأسطر فقط</button></div>`;
 const err=`onerror="this.closest('#exVw').classList.add('bad')" onload="this.classList.add('ok')"`;
 let box;
 if(exCrop){const cw=g.x1-g.x0+40,ch=g.y1-g.y0+20;box=`<div class="exim crop" data-r="${cw/ch}" style="aspect-ratio:${cw}/${ch};${pin?'':'width:'+exZoom+'%'}"><img ${err} src="${src}" alt="صفحة ${s.p}" style="width:${pc(750/cw*100)};left:${pc(-(g.x0-20)/cw*100)};top:${pc(-(g.y0-10)/ch*100)}"></div>`}
 else box=`<div class="exim" data-r="${750/g.H}" style="${pin?'':'width:'+exZoom+'%;'}aspect-ratio:750/${g.H}"><img ${err} src="${src}" alt="صفحة ${s.p}"><div class="exhl" style="left:${pc(g.x0/750*100)};width:${pc((g.x1-g.x0)/750*100)};top:${pc(g.y0/g.H*100)};height:${pc((g.y1-g.y0)/g.H*100)}"></div></div>`;
 const nav=`<div class="exsn2"><button type="button" class="g" onclick="exSg(-1)" ${k<1?'disabled':''} aria-label="الصفحة السابقة">›</button><div style="flex:1;text-align:center"><b>صفحة ${s.p}</b><div class="m">${s.l1===s.l2?'السطر '+s.l1:'الأسطر '+s.l1+'–'+s.l2}${many?' · صفحة '+(k+1)+' من '+p.segs.length+' لهذا الموضع':''}</div></div><button type="button" class="g" onclick="exSg(1)" ${k>=p.segs.length-1?'disabled':''} aria-label="الصفحة التالية">‹</button></div>`;
 $('#exVw').classList.remove('bad');
 const side=`<div class="exside"><button type="button" class="g" onclick="exZm(25)" aria-label="تكبير">+</button><b>${exZoom}%</b><button type="button" class="g" onclick="exZm(-25)" aria-label="تصغير">−</button><button type="button" class="g" onclick="exZm(0)" aria-label="إعادة الحجم">↺</button><button type="button" class="${exCrop?'':'g'}" onclick="exCropT()" aria-label="قص الأسطر فقط">✂</button></div>`;
 $('#exVw').innerHTML=(pin?`<div class="exvr"><div class="exfit">${box}</div>${side}</div>`:ctl+`<div class="exfit">${box}</div>`)+nav+`<div class="exbadm m">تعذّر تحميل صورة الصفحة — تأكد من الاتصال بالإنترنت.<br><button type="button" class="g" style="margin-top:8px" onclick="exViewer()">إعادة المحاولة</button></div>`;
 if(pin)exFit()}
/* في وضع الهاتف والعرض الأفقي: تُقاس الصورة لتناسب المساحة المتاحة فتظهر الصفحة كاملة مع الأزرار */
function exFit(){const f=document.querySelector('#exVw .exfit'),m=f&&f.querySelector('.exim');if(!m)return;const bw=f.clientWidth,bh=f.clientHeight,r=+m.dataset.r;if(!bw||!bh)return;let w=Math.min(bw,bh*r);w*=exZoom/100;m.style.width=Math.floor(w)+'px'}
/* يحفظ مكان التمرير (الصفحة والحاوية) ويعيده بعد أي تحديث، فلا ينزل الموقع ولا يقفز */
function exKeep(fn){const a=exScr(),b=$('#exBody'),y=window.scrollY,sa=a?a.scrollTop:0,sb=b?b.scrollTop:0;
 const back=()=>{const a2=exScr(),b2=$('#exBody');if(a2)a2.scrollTop=sa;if(b2)b2.scrollTop=sb;if(Math.abs(window.scrollY-y)>1){try{window.scrollTo({top:y,behavior:'instant'})}catch(er){window.scrollTo(0,y)}}};
 fn();back();requestAnimationFrame(back);setTimeout(back,80)}
function exZm(d){exKeep(()=>{exZoom=d?Math.max(100,Math.min(300,exZoom+d)):100;exViewer()})}
function exCropT(){exKeep(()=>{exCrop=exCrop?0:1;exViewer()})}
function exSg(d){const p=exP();exKeep(()=>{exSeg=Math.max(0,Math.min(p.segs.length-1,exSeg+d));exViewer()})}
/* التنقل بين المواضع: لا يتحرك التمرير ولا يقفز المحتوى */
function exGoTo(i){const e=exE();if(i<0||i>=e.pos.length)return;exStop();exKeep(()=>{e.cur=i;exSeg=0;exLeft=exDur;save();exStripR();exBodyR(1);exFootR()});const sc=null,st=0,s2=null;if(s2)s2.scrollTop=st}
/* تسجيل الأخطاء: تحديث الأرقام في مكانها فقط، بلا إعادة رسم ولا قفز */
function exBump(k,d){if(exRO)return;const e=exE(),p=exP(),n=p.m[k]+d;if(n<0)return;p.m[k]=n;if(d>0)exHist.push([e.cur||0,k]);save();exUpd(k)}
function exUpd(k){const e=exE(),p=exP(),rt=exRt(e);
 if(k){const n=$('#exn'+k);n.textContent=p.m[k];n.classList.remove('bmp');void n.offsetWidth;n.classList.add('bmp');$('#exd'+k).textContent=exRound(p.m[k]*rt[k])}
 if(!k){EXT.forEach(([q])=>{const d=$('#exd'+q);if(d)d.textContent=exRound(p.m[q]*rt[q])})}
 $('#exPD').textContent='خصم الموضع: '+exDed(p.m);$('#exMk').textContent=exMark(e);$('#exTd').textContent=exTot(e);const u=$('#exUn');if(u)u.disabled=!exHist.length;
 const c=$('#exStrip').children[e.cur||0];if(c)c.classList.toggle('er',exDed(p.m)>0)}
function exUndo(){if(exRO||!exHist.length)return;const[pi,k]=exHist.pop(),e=exE();if(pi!==(e.cur||0)){exGoTo(pi)}const p=exP();if(p.m[k]>0){p.m[k]--;save();exUpd(k)}const u=$('#exUn');if(u)u.disabled=!exHist.length}
async function exChange(){if(exRO)return;const e=exE(),p=exP();if(!await exDlg({t:'تغيير الموضع',m:'سيُسحب موضع جديد من الجزء نفسه، وتُخصم 10 علامات.',ok:'تغيير الموضع'}))return;
 try{const u=new Set();e.pos.forEach(x=>{if(x.j==p.j)exN(x).segs.forEach(s=>u.add(s.p))});const n=await exMake(p.j,u,12);if(!n){toast('تعذّر اختيار موضع جديد');return}n.m={...p.m,c:p.m.c+1};n.n=p.n;e.pos[e.cur||0]=n;exHist.push([e.cur||0,'c']);save();exSeg=0;exStripR();exBodyR(1);exFootR();exTopR()}
 catch(er){toast('تعذّر تحميل بيانات المصحف — تأكد من الإنترنت')}}
function exNote(v){if(exRO)return;exP().n=v;save()}
function exFinPos(){if(exRO)return;const p=exP();p.d=p.d?0:1;save();$('#exFp').textContent=p.d?'✅ تم إنهاء الموضع':'○ إنهاء هذا الموضع';const c=$('#exStrip').children[exE().cur||0];if(c)c.classList.toggle('dn',!!p.d)}
try{if(screen.orientation&&screen.orientation.unlock)screen.orientation.unlock()}catch(er){dbg(er)}
addEventListener('orientationchange',()=>{setTimeout(()=>{try{window.dispatchEvent(new Event('resize'))}catch(er){dbg(er)}},250)});
addEventListener('resize',()=>{if(!$('#exOv'))return;clearTimeout(exRz);exRz=setTimeout(()=>{exCls();const e=exCur&&exGet(exCur);if(e&&e.pos){if(exLand()&&!$('#exOv').dataset.ls){$('#exOv').dataset.ls=1;exCrop=1}exKeep(()=>exViewer())}},120)});
/* المؤقت */
function exStop(){clearInterval(exTm);exTm=null;exRun=false}
function exTmUI(){const t=$('#exT');if(t){t.textContent=exLeft;t.classList.toggle('over',exLeft<0)}const b=$('#exTb');if(b)b.innerHTML=exRun?svg('pause')+' إيقاف':svg('play')+' تشغيل'}
function exTimer(){if(exRun){exStop();exTmUI();return}exRun=true;exTm=setInterval(()=>{exLeft--;exTmUI();if(exLeft===0)exBeep()},1000);exTmUI()}
function exReset(){exStop();exLeft=exDur;exTmUI()}
function exSound(){exSnd=1;exBeep()}
async function exDurSet(){const v=parseInt(await exDlg({t:'مدة المؤقت',m:'اكتب المدة بالثواني',inp:1,v:exDur,ok:'حفظ'}));if(v>0){exDur=v;exStop();exLeft=v;exTmUI()}}
function exBeep(){if(!exSnd)return;try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.value=.25;o.start();setTimeout(()=>{o.stop();a.close()},500)}catch(er){dbg(er)}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(er){dbg(er)}}
/* مراجعة واعتماد: تبقى التفاصيل محفوظة ويمكن مراجعتها لاحقاً */
async function exReview(){const e=exE(),rows=e.pos.map((p,i)=>`<div class="row sp exrv"><span>الموضع ${i+1} · ${esc(exRng(p))}</span><b>${exDed(p.m)}</b></div>`).join('');
 const ok=await exDlg({t:'مراجعة واعتماد العلامة',m:`<div class="exrvl">${rows}</div><div class="row sp" style="margin-top:10px"><span>إجمالي الخصم</span><b>${exTot(e)}</b></div><div class="row sp"><span>العلامة النهائية</span><b style="font-size:24px;color:var(--pri)">${exMark(e)}</b></div>`,ok:'اعتماد العلامة',no:'رجوع'});
 if(!ok)return;e.score=exMark(e);e.done=Date.now();save();exStop();exLockOri(0);exCur=0;exRO=0;const ov=$('#exOv');if(ov)ov.remove();document.body.classList.remove('exlock');draw();toast('تم اعتماد العلامة');exResult(e.id)}
async function exEdit(){const e=exE();if(!await exDlg({t:'تعديل التقييم',m:'سيُعاد فتح الاختبار لتعديل الأخطاء، ثم تعتمد العلامة من جديد.',ok:'تعديل'}))return;delete e.done;delete e.score;save();exOpen(e.id,e.cur||0)}

/* ---------- الإعدادات ---------- */
const CC="AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(' ');
const ARAB='DZ BH KM DJ EG IQ JO KW LB LY MR MA OM PS QA SA SO SD SY TN AE YE'.split(' '),ISL='AF AL AZ BD BF BN BA TD GM GN ID IR KZ XK KG MY MV ML NE NG PK SN SL TJ TR TM UZ'.split(' '),GN=['الدول العربية','الدول الإسلامية','دول أخرى'];
const _cn={};function cntries(){const l=S.lang=='en'?'en':'ar';if(!_cn[l]){let dn,de;try{dn=new Intl.DisplayNames([l],{type:'region'});de=new Intl.DisplayNames(['en'],{type:'region'})}catch(e){dbg(e)}
 _cn[l]=CC.map(c=>[c,c=='PS'?(l=='en'?'Palestine':'فلسطين'):(dn?(dn.of(c)||c):c),String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0))),ARAB.includes(c)?0:ISL.includes(c)?1:2,c=='PS'?'Palestine':(de?(de.of(c)||c):c)]).sort((a,b)=>a[3]-b[3]||a[1].localeCompare(b[1],l))}return _cn[l]}
const nrm=x=>(x||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();
function ctryList(q){q=nrm(q);let g=-1,o='';cntries().forEach(([c,n,f,gp,en])=>{if(q&&!(nrm(n).includes(q)||en.toLowerCase().includes(q)||c.toLowerCase()==q))return;if(gp!==g){g=gp;o+=`<div class="dsec" style="padding:10px 4px 4px">${GN[gp]}</div>`}o+=`<div onclick="setCountry('${c}')" style="padding:10px 6px;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between"><span>${f} ${n}</span><b style="color:var(--pri)">${prof().country==c?'✓':''}</b></div>`});return o||'<div class="m" style="padding:10px">لا نتائج</div>'}
function ctrySheet(){$('#sh').innerHTML=shW(`<b>${svg('globe')} اختر بلد الإقامة</b><input id="cq" placeholder="ابحث عن دولة..." autocomplete="off" oninput="$('#cql').innerHTML=ctryList(this.value)" style="margin-top:8px"><div id="cql" style="max-height:55vh;overflow-y:auto">${ctryList('')}</div>`)}
const pgNorm=x=>typeof x!='string'?x:x.replace(/صفحات: ([\d–]+(?:\s*[،و]\s*[\d–]+)*)/g,(m,l)=>{const p=l.split(/\s*[،و]\s*/).filter(Boolean);return p.length==1&&!p[0].includes('–')?'صفحة '+p[0]:'صفحات: '+p.join(' و ')});
function migPg(){(S.tasks||[]).forEach(t=>{t.s=pgNorm(t.s)});(S.logs||[]).forEach(l=>{l.s=pgNorm(l.s)});(S.arc||[]).forEach(a=>{a.name=pgNorm(a.name);a.sub=pgNorm(a.sub);if(a.tk)a.tk.s=pgNorm(a.tk.s)})}
function migrate(){migPg();if(!S.tdm){S.td=S.td||[];(S.nbs||[]).forEach(b=>{(b.todos||[]).forEach(x=>S.td.push({...x,s:x.s===undefined?(x.d?1:0):x.s}));delete b.todos});S.tdm=1}
 (S.cont||[]).forEach(c=>{c.juz=(c.juz||[]).map(x=>typeof x=='number'?'ج'+x:x);c.heard=(c.heard||[]).map(x=>typeof x=='number'?'ج'+x:x)});
 S.td=S.td||[];S.td.filter(x=>x.s).forEach(x=>(S.tda=S.tda||[]).push(x));S.td=S.td.filter(x=>!x.s);
 const P=S.pv;if(P&&P.items){P.arc=P.arc||[];P.items.filter(x=>x.s).forEach(x=>P.arc.push(x));P.items=P.items.filter(x=>!x.s)}
 if(S.cont){S.cont.filter(c=>c.fin).forEach(c=>(S.carc=S.carc||[]).push(c));S.cont=S.cont.filter(c=>!c.fin)}}
function setCountry(c){prof().country=c;save();$('#sh').innerHTML='';draw()}
const cName=c=>{const x=cntries().find(y=>y[0]==c);return x?x[2]+' '+x[1]:(c||'—')};
const ageOf=P=>{if(P.bd){const b=new Date(P.bd),n=new Date();let a=n.getFullYear()-b.getFullYear();if(n<new Date(n.getFullYear(),b.getMonth(),b.getDate()))a--;return a>=0?a:''}return P.age||''};
let pe={on:false};
const avatar=()=>{const P=prof(),src=P.photo||(fu&&fu.photoURL)||'';return src?`<img src="${esc(src)}" referrerpolicy="no-referrer" alt="">`:svg('user')};
const handle=()=>prof().user?'@'+prof().user:(fu&&fu.email?'@'+fu.email.split('@')[0]:'@guest');
function toast(m){const d=document.createElement('div');d.textContent=trL(m);d.setAttribute('role','status');d.style.cssText='position:fixed;bottom:calc(104px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);background:#1d2036;color:#fff;padding:11px 20px;border-radius:16px;z-index:90;font-size:14px;font-weight:600;box-shadow:0 12px 30px -8px #0008;border:1px solid #ffffff22;max-width:88vw;text-align:center';document.body.appendChild(d);setTimeout(()=>d.remove(),1400)}
function cp(v){try{navigator.clipboard.writeText(v)}catch(e){dbg(e)}toast('تم النسخ')}
function pickPhoto(inp){const f=inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),z=256,m=Math.min(im.width,im.height);c.width=c.height=z;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,z,z);prof().photo=c.toDataURL('image/jpeg',.82);save();draw()};im.src=rd.result};rd.readAsDataURL(f)}
function chPass(){if(!fu)return;const has=(fu.providerData||[]).some(x=>x.providerId==='password');
 $('#sh').innerHTML=shW(`<b>${has?'تغيير كلمة المرور':'إنشاء كلمة مرور'}</b><div class="m" style="margin:6px 0">${has?'اكتب كلمة المرور الجديدة.':'يبقى حسابك مرتبطاً بـ Google، وتضيف كلمة مرور ليصبح الدخول ممكناً أيضاً بالبريد أو اسم المستخدم.'}</div><input id="cpw" type="password" dir="ltr" placeholder="كلمة المرور الجديدة (6 أحرف على الأقل)" autocomplete="new-password"><input id="cpw2" type="password" dir="ltr" placeholder="تأكيد كلمة المرور" autocomplete="new-password"><div id="cpm" class="m" style="color:var(--bad)"></div><button type="button" onclick="chPassDo()">حفظ</button><button type="button" class="g" onclick="chPassMail()">أو أرسل لي رابطاً على بريدي</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function chPassMail(){if(!fu)return;fa.sendPasswordResetEmail(fu.email).then(()=>{$('#sh').innerHTML='';sync('✅ أرسلنا رابط تغيير كلمة المرور إلى بريدك')}).catch(er)}
async function chPassDo(){const a=$('#cpw').value,b=$('#cpw2').value,m=$('#cpm');if(a.length<6){m.textContent='⚠️ كلمة المرور 6 أحرف على الأقل';return}if(a!==b){m.textContent='⚠️ كلمتا المرور غير متطابقتين';return}
 const pv=(fu.providerData||[]).map(x=>x.providerId),has=pv.includes('password');
 const run=async h=>{if(h)await fu.updatePassword(a);else await fu.linkWithCredential(firebase.auth.EmailAuthProvider.credential(fu.email,a))};
 try{await run(has)}catch(e){
  if(e.code==='auth/provider-already-linked'){try{await run(true)}catch(e3){m.textContent='⚠️ '+(ERR[e3.code]||e3.message||'تعذّر الحفظ');return}}
  else if(e.code==='auth/requires-recent-login'){if(!pv.includes('google.com')){m.textContent='⚠️ سجّل الخروج ثم ادخل من جديد وأعد المحاولة';return}
   try{await fu.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider());await run(has)}catch(e2){m.textContent='⚠️ '+(ERR[e2.code]||e2.message||'تعذّر الحفظ');return}}
  else{m.textContent='⚠️ '+(ERR[e.code]||e.message||'تعذّر الحفظ');return}}
 $('#sh').innerHTML='';sync(has?'✅ تم تغيير كلمة المرور':'✅ أُضيفت كلمة مرور لحسابك، يمكنك الدخول بـ Google أو بالبريد/اسم المستخدم');draw()}
/* ===== شاشة المزامنة واسترجاع البيانات ===== */
function dtF(t){if(!t)return'—';try{return new Date(t).toLocaleString(S.lang=='en'?'en-GB':'ar-JO',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return'—'}}
const dStat=o=>({nb:(o.nbs||[]).length,td:(o.td||[]).length,lg:(o.logs||[]).length});
async function syncSheet(){
 if(!fu)return;
 const L=dStat(S),kb=Math.max(1,Math.round(JSON.stringify(S).length/1024)),fmtKb=v=>v>=1024?(v/1024).toFixed(1)+' م.ب':v+' ك.ب';
 const cell=(l,a,id)=>`<div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:8px;padding:10px 0;border-bottom:1px solid var(--bd);align-items:center;font-size:14.5px"><span class="m">${l}</span><b style="text-align:center">${a}</b><b id="sc-${id}" style="text-align:center;color:var(--mut)">…</b></div>`;
 $('#sh').innerHTML=shW(`<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px"><span style="width:46px;height:46px;border-radius:15px;background:color-mix(in srgb,var(--pri) 14%,transparent);color:var(--pri);display:flex;align-items:center;justify-content:center;flex:none"><span style="width:26px;height:26px;display:block">${svg('cloud')}</span></span><div style="min-width:0"><b style="font-size:18px;display:block">المزامنة واسترجاع البيانات</b><div class="m" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:ltr;text-align:right">${esc(fu.email||prof().name||'')}</div></div></div>
 <div id="sc-st" style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:color-mix(in srgb,#2e7d32 12%,transparent);color:#2e7d32;font-size:14px;font-weight:600"><span style="width:9px;height:9px;border-radius:50%;background:#2e7d32;flex:none"></span><span>المزامنة التلقائية مفعّلة</span></div>
 <div style="margin-top:14px;border:1px solid var(--bd);border-radius:16px;padding:4px 14px 0;background:var(--bg)">
  <div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:8px;padding:10px 0;border-bottom:1px solid var(--bd);font-size:13px;color:var(--mut);font-weight:700"><span></span><span style="text-align:center">هذا الجهاز</span><span style="text-align:center">حسابك</span></div>
  ${cell('الدفاتر',L.nb,'nb')}${cell('المهمات',L.td,'td')}${cell('سجل المراجعة',L.lg,'lg')}${cell('الحجم',fmtKb(kb),'kb')}
  <div style="display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:8px;padding:10px 0;align-items:center;font-size:13px"><span class="m">آخر تحديث</span><b style="text-align:center;font-size:12.5px;line-height:1.5">${dtF(S._u)}</b><b id="sc-up" style="text-align:center;color:var(--mut);font-size:12.5px;line-height:1.5">…</b></div>
 </div>
 <div class="m" style="margin:12px 2px;line-height:1.7">تُرفع تغييراتك إلى حسابك تلقائياً وتتحدّث الأجهزة الأخرى من تلقاء نفسها. استخدم الاسترجاع إذا لم تجد بياناتك على هذا الجهاز.</div>
 <button type="button" id="sc-rs" disabled style="opacity:.5;width:100%" onclick="syncRestore()">استرجاع بيانات الحساب</button>
 ${prevGet()?'<button type="button" class="g" style="width:100%" onclick="restorePrev()">استعادة بيانات الجهاز السابقة</button>':''}
 <button type="button" class="g" style="width:100%" onclick="$('#sh').innerHTML=''">إغلاق</button>`);
 const set=(id,t)=>{const e=document.getElementById('sc-'+id);if(e){e.textContent=t;e.style.color='var(--tx)'}};
 try{const c=await readCloud(fu.uid);
  if(!c){set('nb','—');set('td','—');set('lg','—');set('kb','—');set('up','—');const st=document.getElementById('sc-st');if(st)st.lastElementChild.textContent='لا توجد نسخة في حسابك بعد، ستُرفع تلقائياً';return}
  const o=JSON.parse(c.d),C=dStat(o);
  set('nb',C.nb);set('td',C.td);set('lg',C.lg);set('kb',fmtKb(Math.max(1,Math.round(c.d.length/1024))));set('up',dtF(c.u));
  const st=document.getElementById('sc-st');if(st){st.lastElementChild.textContent=c.u>(S._u||0)?'حسابك يحتوي على نسخة أحدث':c.u<(S._u||0)?'تعديلاتك الأخيرة قيد الرفع':'البيانات محدّثة ومتطابقة'}
  const b=document.getElementById('sc-rs');if(b){b.disabled=false;b.style.opacity=1}
 }catch(e){['nb','td','lg','kb','up'].forEach(i=>set(i,'؟'));const st=document.getElementById('sc-st');if(st)st.lastElementChild.textContent='تعذّر الاتصال بحسابك، حاول لاحقاً'}}
function syncRestore(){
 ask('سيتم استبدال بيانات هذا الجهاز ببيانات حسابك المحفوظة في السحابة. نحتفظ بنسخة من بيانات الجهاز الحالية لتتمكن من استعادتها لاحقاً.',async()=>{
  try{const c=await readCloud(fu.uid);if(!c){toast('لا توجد نسخة في حسابك');return}
   const cl=JSON.parse(c.d);let saved=false;
   try{localStorage.setItem('qmrm_prev_'+fu.uid,JSON.stringify({at:Date.now(),s:S}));saved=true}catch(e){dbg(e)}
   if(!saved&&localExtra(cl)){synBar('تعذّر حفظ نسخة احتياطية من بيانات الجهاز بسبب امتلاء المساحة، لذلك لم يتم الاسترجاع.',1);setTimeout(()=>synBar(''),9000);return}
   adopt(cl,0);toast('تم استرجاع بيانات حسابك')
  }catch(e){toast('تعذّر الاسترجاع، تأكد من الاتصال')}},'نعم، استرجع','إلغاء')}
function settings(){const P=prof(),E=pe.on,u=fu;
 const row=(i,l,v,x)=>`<div class="prow"><span class="pi">${svg(i)}</span><span class="pl">${l}</span><span class="pv">${v}</span>${x||''}</div>`;
 const act=(i,l,f,bad)=>`<div class="prow act" onclick="${f}"><span class="pi" ${bad?'style="background:#e5393522;color:var(--bad)"':''}>${svg(i)}</span><span class="pl" ${bad?'style="color:var(--bad)"':''}>${l}</span><span class="ch">${svg('chev')}</span></div>`;
 const copy=v=>v?`<a class="cpb" data-v="${esc(v)}" onclick="cp(this.dataset.v)">${svg('copy')}</a>`:'';
 const inp=(k,ph,t)=>`<input type="${t||'text'}" placeholder="${ph}" value="${esc(P[k]||'')}" oninput="prof().${k}=this.value;save()" style="margin:0;max-width:150px;padding:6px 8px">`;
 return `<div class="pg"><div class="row sp" style="padding:14px 16px"><button type="button" class="pbtn bk" aria-label="الرئيسية" onclick="go('home')">${svg('chev')}</button><b style="font-size:19px">الملف الشخصي</b><button type="button" class="pbtn" aria-label="${E?'تم':'تعديل'}" onclick="pe.on=!pe.on;draw()">${svg(E?'check':'edit')}</button></div>
 <div style="text-align:center;padding:4px 0 14px"><div style="position:relative;width:112px;margin:0 auto"><div class="pav">${avatar()}</div>${E?`<label class="pbtn" style="position:absolute;bottom:-2px;inset-inline-end:-2px;width:36px;height:36px;background:var(--pri);color:#fff;cursor:pointer">${svg('camera')}<input type="file" accept="image/*" style="display:none" onchange="pickPhoto(this)"></label>`:''}</div>
 ${E?`<input value="${esc(P.name||'')}" placeholder="الاسم" oninput="prof().name=this.value;save()" style="text-align:center;max-width:240px;margin:12px auto 0;font-weight:700">`:`<div style="font-size:24px;font-weight:700;margin-top:12px">${esc(P.name||(u&&u.displayName)||'ضيف')}</div>`}
 <div class="m" dir="ltr" style="margin-top:2px">${esc(handle())}</div></div>
 <div class="ph">معلومات الحساب</div><div class="pcard">
 ${row('idcard','اسم المستخدم',(E&&u)?`<input id="unin" value="${esc(P.user||'')}" placeholder="اسم المستخدم" dir="ltr" style="margin:0;max-width:120px;padding:6px 8px"><button type="button" class="g" style="padding:6px 10px" onclick="unSave()">حفظ</button>`:`<span dir="ltr">${esc(P.user||'—')}</span>`,copy(P.user))}
 ${row('mail','البريد الإلكتروني',u?`<span dir="ltr">${esc(u.email||'')}</span>`:'غير مسجّل',copy(u&&u.email))}
 ${row('hourglass',E?'تاريخ الميلاد':'العمر',E?`<input type="date" value="${esc(P.bd||'')}" max="${ymd(new Date())}" onchange="prof().bd=this.value;save()" style="margin:0;padding:6px 8px">`:(ageOf(P)!==''?ageOf(P)+' سنة':'—'))}
 ${row('users','الجنس',E?`<select onchange="prof().gender=this.value;save()" style="margin:0;padding:6px 8px"><option value="">—</option><option ${P.gender=='ذكر'?'selected':''}>ذكر</option><option ${P.gender=='أنثى'?'selected':''}>أنثى</option></select>`:(P.gender||'—'))}
 ${row('globe','بلد الإقامة',E?`<button type="button" class="g" onclick="ctrySheet()" style="padding:6px 10px">${cName(P.country)} ▾</button>`:cName(P.country))}
 ${row('calendar','عضو منذ',esc(S.since||'—'))}</div>
 ${accCard()}<div class="ph">إعدادات الحساب</div><div class="pcard">
 ${act('lock',lkRowL(),'lkSheet()')}${u?act('lock',((u&&u.providerData||[]).some(x=>x.providerId==='password'))?'تغيير كلمة المرور':'إنشاء كلمة مرور','chPass()')+act('cloud','المزامنة واسترجاع البيانات','syncSheet()')+act('logout','تسجيل الخروج',"ask('تسجيل الخروج يمسح البيانات من هذا الهاتف وتبقى محفوظة في حسابك. متابعة؟',out,'نعم، اخرج')"):''}
 ${u?act('userx','حذف الحساب نهائياً',"typedAsk('حذف الحساب نهائياً','سيُحذف حسابك واسم المستخدم وكل بياناتك السحابية نهائياً ولا يمكن التراجع.','delAcc')",1):act('trash','حذف بياناتي من الجهاز',"typedAsk('حذف بيانات الجهاز','ستُحذف كل بياناتك المحفوظة في هذا الجهاز ولا يمكن التراجع.','wipe')",1)}</div>
 <div id="sm" aria-live="polite" style="padding:10px 24px;min-height:24px;font-size:14px">${esc(sm)}</div>
 <div style="text-align:center;font-size:12px;color:var(--mut);padding:26px 12px 8px;opacity:.85">صُمّم وطُوّر بواسطة عمار العيد<div style="margin-top:6px"><a href="privacy.html" style="color:inherit">الخصوصية</a> · <a href="terms.html" style="color:inherit">الشروط</a> · © 2026 عمار العيد</div></div></div>`}

/* ===== جودة الكود: تسجيل الأخطاء بدل إخفائها ===== */
const QERR=[];function dbg(e,w){try{QERR.push({t:Date.now(),w:w||'',m:String(e&&e.message||e)});if(QERR.length>30)QERR.shift();if(typeof qlog=='function')qlog('err:'+(w||''),String(e&&e.message||e).slice(0,160));console.warn('[مثبّت]',w||'',e&&e.message||e)}catch(_){}}
window.addEventListener('error',e=>dbg(e.error||e.message,'window'));window.addEventListener('unhandledrejection',e=>dbg(e.reason,'promise'));
/* ===== إمكانية الوصول: أسماء للأزرار الأيقونية وتنقّل بالكيبورد ===== */
(function(){const N={chev:'رجوع',edit:'تعديل',check:'تم',camera:'تغيير الصورة',copy:'نسخ',plus:'إضافة',trash:'حذف',bell:'التنبيهات',dots:'المزيد',refresh:'تحديث',download:'تنزيل',play:'تشغيل',pause:'إيقاف مؤقت',reset:'إعادة',volume:'الصوت',sun:'الوضع النهاري',moon:'الوضع الليلي',lock:'قفل',unlock:'فتح',lines:'القائمة',grid:'الأقسام',cloud:'المزامنة',user:'الحساب',users:'المعلّم والطلاب',logout:'تسجيل الخروج',mail:'البريد'};
let q=0;function fix(){q=0;document.querySelectorAll('button,[onclick]').forEach(b=>{if(b.tagName!='BUTTON'){if(!b.getAttribute('role'))b.setAttribute('role','button');if(!b.hasAttribute('tabindex'))b.tabIndex=0}
if(!b.getAttribute('aria-label')&&!(b.textContent||'').trim()){const i=b.querySelector('.ic'),l=N[i&&i.dataset.k]||b.title;if(l)b.setAttribute('aria-label',S.lang=='en'?trs(l):l)}});
document.querySelectorAll('input,select,textarea').forEach(i=>{if(!i.getAttribute('aria-label')&&!i.id.startsWith('x')){const l=i.placeholder||i.title;if(l)i.setAttribute('aria-label',l)}});
const nv=document.getElementById('nav');if(nv){nv.setAttribute('role','navigation');nv.setAttribute('aria-label',S.lang=='en'?'Main navigation':'التنقل الرئيسي');nv.querySelectorAll('button').forEach(b=>b.classList.contains('on')?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'))}}
new MutationObserver(()=>{if(!q){q=1;requestAnimationFrame(fix)}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('keydown',e=>{const x=e.target;if((e.key=='Enter'||e.key==' ')&&x.getAttribute&&x.getAttribute('role')=='button'&&x.tagName!='BUTTON'){e.preventDefault();x.click()}});fix()})();

/* ===== TEACH: وضع المعلّم والطالب =====
 invites/{CODE}: {uid,name,exp}  — كود الطالب الدائم (يُنشأ مرة واحدة فقط)
 links/{studentUid_teacherUid}: {s,t,sn,tn,code,as:[{id,t,d,c}],dn:{id:{v:1|0|null,n,t}},sum}
   sum = ملخص + تفاصيل إنجازات الطالب (للقراءة فقط عند المعلّم): st,wk,n,m,last,ps,pr,lg,jz
   الطالب يكتب: sum,dn,sn   —   المعلّم يكتب: as,tn   (القواعد كما هي) */
let tcM='s',tcSel=null,tcL=[],tcBusy=0,tcLast=0,tcAt=0,tcOp=null,tcTb='pr',tcEns=0,tcPd=0;
const TCFAR=4102444800000;
let tcChWant=null,tcMsgs={},tcChU=null,tcChId=null,tcChE=0;
(function(){const s=document.createElement('style');s.textContent=`
.tcT{overflow-x:auto}.tcT div{flex:1 0 auto;padding:9px 10px}
.tcMs{display:flex;flex-direction:column;gap:6px;max-height:340px;min-height:90px;overflow-y:auto;padding:8px 2px;margin-top:6px}
.tcMg{max-width:82%;padding:8px 12px;border-radius:16px;white-space:pre-wrap;word-break:break-word;line-height:1.5}
.tcMg small{display:block;font-size:10px;opacity:.7;margin-top:2px}
.tcMg.me{align-self:flex-start;background:var(--pri);color:var(--on);border-end-start-radius:4px}
.tcMg.ot{align-self:flex-end;background:color-mix(in srgb,var(--pri) 10%,var(--card));border:1px solid var(--bd);border-end-end-radius:4px}
`;document.head.appendChild(s)})();
(function(){const s=document.createElement('style');s.textContent=`
.tcT{display:flex;gap:4px;margin:10px 12px 0;padding:4px;background:color-mix(in srgb,var(--pri) 8%,transparent);border-radius:14px}
.tcT div{flex:1;text-align:center;padding:9px 2px;border-radius:11px;font-size:13px;color:var(--mut);cursor:pointer;white-space:nowrap}
.tcT div.on{background:var(--card);color:var(--pri);font-weight:700;box-shadow:0 1px 6px rgba(0,0,0,.14)}
.tcH{display:flex;align-items:center;gap:12px;cursor:pointer}
.tcH>div:nth-child(2){flex:1;min-width:0}
.tcAv{width:44px;height:44px;border-radius:50%;background:var(--pri);color:var(--on);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:19px;flex:none}
.tcCd{font-size:34px;font-weight:800;letter-spacing:8px;text-align:center;direction:ltr;padding:16px 8px;margin:10px 0 4px;border:2px dashed var(--gold);border-radius:16px;cursor:pointer;color:var(--pri);user-select:all}
.tcK{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 4px}
.tcK div{background:color-mix(in srgb,var(--pri) 7%,transparent);border-radius:12px;padding:10px 4px;text-align:center}
.tcK b{display:block;font-size:20px}.tcK span{font-size:11px;color:var(--mut)}
.tcDot{width:20px;height:20px;border-radius:50%;display:inline-block;background:var(--bd);vertical-align:middle}
.tcDot.m{background:#2e7d32}.tcDot.h{background:#f9a825}.tcDot.x{background:#c62828}
.tcP{width:100%;border-collapse:collapse;text-align:center;font-size:12px}
.tcP th{color:var(--mut);font-weight:600;padding:4px 0}.tcP td{padding:5px 0;border-top:1px solid var(--bd)}
.tcP td:first-child{text-align:start;font-weight:600;white-space:nowrap}.tcP small{display:block;font-size:10px;line-height:1;margin-top:2px;color:var(--mut)}
.tcA{border:1px solid var(--bd);border-inline-start:4px solid var(--bd);border-radius:14px;padding:12px;margin:8px 0;background:var(--card)}
.tcA.ok{border-inline-start-color:#2e7d32}.tcA.no{border-inline-start-color:#c62828}
.tcB{display:flex;gap:8px;margin:10px 0 8px}
.tcB button{flex:1;padding:10px 6px;border-radius:12px;border:1.5px solid var(--bd);background:var(--card);color:var(--tx);font-weight:700;font-size:15px}
.tcB button.y.on{background:#2e7d32;border-color:#2e7d32;color:#fff}.tcB button.n.on{background:#c62828;border-color:#c62828;color:#fff}
.tcNote{background:color-mix(in srgb,var(--gold) 14%,transparent);border-radius:10px;padding:8px 10px;margin-top:8px;font-size:13px}
.tcS{display:inline-block;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:700;background:var(--bd);color:var(--mut)}
.tcS.ok{background:#2e7d32;color:#fff}.tcS.no{background:#c62828;color:#fff}
.tcIm{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.tcTh{width:72px;height:72px;border-radius:10px;overflow:hidden;background:var(--bd);display:flex;align-items:center;justify-content:center;cursor:pointer}.tcTh img{width:100%;height:100%;object-fit:cover}
#tcLb{position:fixed;inset:0;z-index:30;background:#000e;display:flex;align-items:center;justify-content:center}#tcLb img{max-width:96%;max-height:92%}
.tcCol{display:flex;align-items:center;gap:8px;padding:10px 12px;cursor:pointer;opacity:.85}.tcCol b{flex:1;font-weight:600;font-size:15px}.tcDot{width:10px;height:10px;border-radius:50%;background:#e53935;animation:tcP 1s infinite}@keyframes tcP{50%{opacity:.3}}#tcRb .ic{color:#fff}
.tcTh{position:relative}.tcC{display:flex;align-items:center;justify-content:center;width:100%;height:100%}.tcX{position:absolute;top:2px;left:2px;background:#000a;color:#fff;border-radius:50%;width:20px;height:20px;font-size:12px;display:flex;align-items:center;justify-content:center;z-index:2}
.tcTh.tcAu{width:100%;height:auto;background:none;overflow:visible;cursor:default}.tcAu audio{width:100%}
#tcRb{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:40;background:#222;color:#fff;padding:10px 14px;border-radius:30px;display:flex;gap:10px;align-items:center;box-shadow:0 4px 20px #0006}#tcRb button{padding:6px 12px;margin:0}
.tcBadge{min-width:22px;height:22px;border-radius:11px;background:var(--gold);color:#fff;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;padding:0 6px}
`;document.head.appendChild(s)})();
const tcMe=()=>prof().name||(fu&&fu.displayName)||'';
const TCE={'tc-bad':'الكود غير صحيح','tc-self':'لا يمكنك ربط نفسك','tc-dup':'هذا الطالب مرتبط بك مسبقاً','permission-denied':'لا توجد صلاحية: حدّث قواعد Firestore (انظر الملف المرفق)'};
const tcErr=e=>{dbg(e,'tc');toast('⚠️ '+(TCE[e.code]||'حدث خطأ، حاول لاحقاً'))};
const tcSt=(l,a)=>{const d=(l.dn||{})[a];return typeof d=='number'?{v:1,t:d,n:''}:(d||{})};
const tcIn=n=>(String(n||'').trim()[0]||'؟');
function tcSum(){const ds=new Set(S.logs.map(l=>l.date));let st=0,d=new Date();if(!ds.has(ymd(d)))d=new Date(d-864e5);while(ds.has(ymd(d))){st++;d=new Date(d-864e5)}
 const P=S.pr||{days:{}},pr={};
 for(let i=0;i<30;i++){const k=ymd(new Date(Date.now()-i*864e5)),r=(P.days||{})[k];if(!r)continue;const a=PK.map(p=>r[p]&&r[p].s||'-').join('');if(a=='-----')continue;pr[k]=a+PK.map(p=>r[p]&&r[p].s&&r[p].s!='x'?(r[p].t||0):0).join('')}
 const qy={};for(let i=0;i<30;i++){const k=ymd(new Date(Date.now()-i*864e5)),e=((P.days||{})[k]||{}).q;if(e&&e.s)qy[k]=e.s=='y'?'y'+(+e.r||0):'n'}
 let jz=[];try{jz=[...Array(30)].map((_,i)=>{const j=i+1,a=jmAge(j);return jmSt(j)+','+(a===null?'':a)+','+(((S.juz||{})[j]||{}).n||0)})}catch(e){dbg(e,'tcSum')}
 const lg=S.logs.slice(-40).reverse().map(l=>({d:l.date||'',s:String(l.s||'').slice(0,40),r:l.r||'',tm:l.time||'',m:l.dur||0}));
 let wd=null;try{const c=wrdCalc(),q=c&&wrdJz(c);if(c)wd={j:q?q.j:0,jp:q?q.pct:0,a:q?q.from.p:0,b:q?q.to.p:0,d:q?q.done:0,L:q?q.L:0,pct:c.pct,dl:c.dToday,dy:c.daily,fin:q&&q.fin?1:0}}catch(e){dbg(e,'tcSum.wd')}
 return{wd,st,wk:[...Array(7)].map((_,i)=>S.logs.filter(l=>l.date==ymd(new Date(Date.now()-(6-i)*864e5))).length),n:S.logs.length,m:S.logs.filter(l=>l.r=='mastered').length,last:S.logs.reduce((a,l)=>l.date>a?l.date:a,''),ps:P.start||'',pr,qy,qs:P.qs||'',lg,jz,u:Date.now()}}
/* خصوصية الطالب: pm = {pr,qy,lg,jz,ov,ch} — القيمة 0 تعني ممنوع، وغيابها يعني مسموح. البيانات الممنوعة لا تُرفع للمعلّم أصلاً */
const tcPmOn=(l,k)=>!(l&&l.pm&&l.pm[k]===0);
const TCPM=[['pr','متتبع الصلاة'],['qy','قيام الليل'],['lg','سجل المراجعات'],['jz','حالة الأجزاء'],['ov','النظرة العامة والإحصاءات'],['wd','ورد الحفظ'],['ch','المحادثة']];
function tcFilt(sm,pm){pm=pm||{};const o=Object.assign({},sm);if(pm.pr===0){o.pr={};o.ps=''}if(pm.qy===0){o.qy={};o.qs=''}if(pm.lg===0)o.lg=[];if(pm.jz===0)o.jz=[];if(pm.wd===0)o.wd=null;if(pm.ov===0){o.st=0;o.wk=[0,0,0,0,0,0,0];o.n=0;o.m=0}return o}
let tcPmOpen=false;
async function tcPmSet(i,k){const l=tcG(i);if(!l||l.r!='s')return;const pm=Object.assign({},l.pm||{});pm[k]=pm[k]===0?1:0;const sm=tcFilt(tcSum(),pm);try{await fs.collection('links').doc(i).update({pm,sum:sm,sn:tcMe()});l.pm=pm;l.sum=sm;draw()}catch(e){tcErr(e)}}
const tcPmH=l=>{const off=TCPM.filter(([k])=>!tcPmOn(l,k)).length;return `<div class="tqCard"><div class="row sp" style="cursor:pointer;flex-wrap:nowrap" onclick="tcPmOpen=!tcPmOpen;draw()"><b>🔒 ما يستطيع المعلّم رؤيته</b><span class="m">${off?off+' ممنوع ':''}${tcPmOpen?'▴':'▾'}</span></div>${tcPmOpen?`<div class="m" style="margin:6px 0">اختر الأقسام التي يراها هذا المعلّم. الأقسام الممنوعة لا تُرسَل إليه أصلاً، ويمكنك تغيير ذلك في أي وقت.</div>${TCPM.map(([k,t])=>{const on=tcPmOn(l,k);return `<div class="row sp" style="flex-wrap:nowrap;padding:8px 0;border-top:1px solid var(--bd)"><span>${t}</span><button type="button" class="${on?'':'g'}" style="width:auto;margin:0;padding:6px 14px" data-i="${esc(l.id)}" data-k="${k}" onclick="tcPmSet(this.dataset.i,this.dataset.k)">${on?'مسموح ✓':'ممنوع ✗'}</button></div>`}).join('')}`:''}</div>`};
async function tcLoad(){if(!fbOK||!fu)return;try{const[a,b]=await Promise.all([fs.collection('links').where('s','==',fu.uid).get(),fs.collection('links').where('t','==',fu.uid).get()]);tcL=[...a.docs.map(d=>Object.assign({id:d.id,r:'s'},d.data())),...b.docs.map(d=>Object.assign({id:d.id,r:'t'},d.data()))]}catch(e){tcErr(e)}}
async function tcPub(force){if(!fbOK||!fu||(!force&&Date.now()-tcLast<6e5))return;tcLast=Date.now();try{const q=await fs.collection('links').where('s','==',fu.uid).get();if(q.empty)return;const sm=tcSum(),sn=tcMe();await Promise.all(q.docs.map(d=>{const v=d.data();return v.off?(v.sum?d.ref.update({sum:null}):0):d.ref.update({sum:tcFilt(sm,v.pm),sn})}))}catch(e){dbg(e,'tcPub')}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')tcPub()});
/* كود الطالب: يُنشأ مرة واحدة ويبقى ثابتاً */
const tcCode=()=>(S.tcCode&&S.tcCode.c)||'';
async function tcEnsure(){if(tcBusy||!fbOK||!fu)return;tcBusy=1;
 try{const col=fs.collection('invites'),val=()=>({uid:fu.uid,name:tcMe(),exp:TCFAR});let c=tcCode(),ok=false;
  await tcLoad();
  if(c){const used=tcL.some(l=>l.r=='s'&&l.code==c),r=col.doc(c),d=await r.get(),mine=d.exists&&d.data().uid==fu.uid;
   if(used){if(mine)await r.delete().catch(dbg)}else if(mine)ok=true}
  if(!ok){const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
   for(let t=0;t<8&&!ok;t++){c='';for(let i=0;i<6;i++)c+=A[Math.floor(Math.random()*A.length)];const r=col.doc(c);if((await r.get()).exists)continue;
    try{await r.set(val());ok=true}catch(e){if(e.code!='permission-denied'||t==7)throw e}}
   if(ok){S.tcCode={c};save()}}
 }catch(e){if(Date.now()-tcEE>6e4){tcEE=Date.now();tcErr(e)}tcEns=1;setTimeout(()=>{tcEns=0},6e4)}tcBusy=0}
async function tcRegen(){const c=tcCode();try{if(c)await fs.collection('invites').doc(c).delete()}catch(e){dbg(e)}S.tcCode=null;save();tcEns=0;draw()}
async function tcJoin(){const c=($('#tcc').value||'').trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(c)){toast('الكود 6 خانات');return}if(tcBusy)return;tcBusy=1;
 try{const inv=fs.collection('invites').doc(c),d=await inv.get();if(!d.exists||d.data().exp<Date.now())throw{code:'tc-bad'};const v=d.data();if(v.uid==fu.uid)throw{code:'tc-self'};
  const ref=fs.collection('links').doc(v.uid+'_'+fu.uid),sn=await ref.get(),old=sn.exists?sn.data():null;if(old&&!old.off)throw{code:'tc-dup'};
  const run=async del=>{const bt=fs.batch();if(old)bt.update(ref,{off:false,code:c,tn:tcMe()});else bt.set(ref,{s:v.uid,t:fu.uid,sn:v.name||'',tn:tcMe(),code:c,as:[],dn:{},sum:null,c:Date.now(),off:false});if(del)bt.delete(inv);await bt.commit()};
  try{await run(true)}catch(e){if(e.code=='permission-denied')await run(false);else throw e}
  await tcLoad();toast(old?'أُعيد ربط الطالب وعادت واجباته السابقة ✅':'تم ربط الطالب ✅')}catch(e){tcErr(e)}tcBusy=0;draw()}
/* ---- الصور: تُضغط ثم تُحفظ في links/{id}/files/{fid} ---- */
let tcPend=[],tcDraft={t:'',d:'',all:false,sel:[]},tcUnId='';const tcImC={};
const tcOkU=u=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u||'');
const tcCmp=f=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{let k=Math.min(1,1280/Math.max(im.width,im.height)),q=.72,u;const c=document.createElement('canvas');for(let n=0;n<5;n++){c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);u=c.toDataURL('image/jpeg',q);if(u.length<600000)break;k*=.75;q-=.08}ok(u)};im.src=r.result};r.readAsDataURL(f)});
const tcPick=cb=>{const x=document.createElement('input');x.type='file';x.accept='image/*';x.multiple=true;x.onchange=async()=>{const fl=[...x.files].slice(0,4);if(!fl.length)return;toast('جارٍ تجهيز الصور…');try{cb(await Promise.all(fl.map(tcCmp)))}catch(e){dbg(e,'img');toast('⚠️ تعذّر قراءة الصورة')}};x.click()};
async function tcUp(i,u,o){const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);await fs.collection('links').doc(i).collection('files').doc(id).set({d:u,u:fu.uid,o,c:Date.now()});tcImC[id]=u;return id}
function tcSelTg(i){const s=tcDraft.sel||[];tcDraft={t:($('#tct')||{}).value||'',d:($('#tcd')||{}).value||'',all:!!($('#tcall')||{}).checked,sel:s.includes(i)?s.filter(x=>x!=i):[...s,i]};draw()}
(function(){const st=document.createElement('style');st.textContent='.tqPk{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}.tqPkB{background:transparent;color:var(--tx);border:1.5px solid var(--bd);border-radius:20px;padding:8px 14px;width:auto;margin:0}.tqPkB.on{background:var(--pri);color:var(--on);border-color:var(--pri)}.tqMx{display:inline-flex;vertical-align:middle;margin-inline-start:10px;opacity:.8;cursor:pointer;padding:2px}.tqMx .ic{width:15px;height:15px}';document.head.appendChild(st)})();
const tcAddPend=us=>{tcDraft={t:($('#tct')||{}).value||'',d:($('#tcd')||{}).value||'',all:!!($('#tcall')||{}).checked,sel:tcDraft.sel||[]};tcPend=[...tcPend,...us].slice(0,4);draw()};
const tcOkA=u=>/^data:audio\/(webm|ogg|mp4|mpeg|aac|x-m4a)(;codecs=[\w.,-]+)?;base64,[A-Za-z0-9+\/=]+$/.test(u||'');
let tcEE=0;
const tcIn1=f=>{const u=tcImC[f];return tcOkU(u)?`<img alt="" src="${u}">`:tcOkA(u)?`<audio controls preload="none" src="${u}"></audio>`:u=='-'?'—':'⏳'};
const tcCl=f=>tcOkA(tcImC[f])?' tcAu':'',tcOk=f=>tcImC[f]?' data-ok="1"':'';
const tcThs=(i,ids,rm)=>(ids&&ids.length)?`<div class="tcIm">${ids.map(f=>`<div class="tcTh${tcCl(f)}"${tcOk(f)} data-l="${esc(i)}" data-f="${esc(f)}" onclick="tcView(this)"><span class="tcC">${tcIn1(f)}</span>${rm?`<span class="tcX" data-i="${esc(i)}" data-a="${esc(rm)}" data-f="${esc(f)}" onclick="event.stopPropagation();tcRmAsk(this.dataset.i,this.dataset.a,this.dataset.f)">✕</span>`:''}</div>`).join('')}</div>`:'';
async function tcHyd(){for(const e of document.querySelectorAll('.tcTh[data-f]:not([data-ok])')){e.dataset.ok=1;const f=e.dataset.f,c=e.querySelector('.tcC');try{let u=tcImC[f];if(!u){const d=await fs.collection('links').doc(e.dataset.l).collection('files').doc(f).get();u=d.exists?d.data().d:'-';tcImC[f]=u}c.textContent='';if(tcOkU(u)){const im=new Image();im.src=u;c.appendChild(im)}else if(tcOkA(u)){e.classList.add('tcAu');const au=document.createElement('audio');au.controls=true;au.preload='none';au.src=u;c.appendChild(au)}else c.textContent='—'}catch(er){dbg(er);c.textContent='⚠️'}}}
function tcView(e){const u=tcImC[e.dataset.f];if(!tcOkU(u))return;const o=document.createElement('div'),im=new Image();o.id='tcLb';o.onclick=()=>o.remove();im.src=u;o.appendChild(im);document.body.appendChild(o)}
/* تسجيل صوتي (حتى 60 ثانية) */
let tcRc=null;
async function tcRecord(cb){if(tcRc)return;try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),mr=new MediaRecorder(st,{audioBitsPerSecond:24000}),ch=[];let n=0,cancel=false;
 const bar=document.createElement('div');bar.id='tcRb';bar.innerHTML='<span class="tcDot"></span><span id="tcRt">0:00</span><button type="button" id="tcRs">'+svg('stop')+' إرسال</button><button type="button" id="tcRx">'+svg('xmark')+'</button>';document.body.appendChild(bar);
 const end=()=>{clearInterval(iv);st.getTracks().forEach(t=>t.stop());bar.remove();tcRc=null};
 mr.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
 mr.onstop=()=>{end();if(cancel)return;const r=new FileReader();r.onload=()=>{if(r.result.length>780000){toast('⚠️ التسجيل طويل، اجعله أقصر');return}cb(r.result)};r.readAsDataURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}))};
 const iv=setInterval(()=>{n++;const t=$('#tcRt');if(t)t.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(n>=60)mr.stop()},1000);
 $('#tcRs').onclick=()=>mr.stop();$('#tcRx').onclick=()=>{cancel=true;mr.stop()};tcRc=mr;mr.start()}catch(e){dbg(e);toast('⚠️ لا يمكن الوصول للميكروفون')}}
async function tcPush(i,a,us){const l=tcG(i);if(!l)return;const o=tcSt(l,a),cur=o.im||[];if(cur.length+us.length>5){toast('الحد الأقصى 5 مرفقات للواجب');return}
 try{toast('جارٍ الرفع…');const ids=[];for(const u of us)ids.push(await tcUp(i,u,'s'));const e={v:o.v==null?null:o.v,t:Date.now(),n:o.n||'',im:[...cur,...ids],...tcSK(o)};await fs.collection('links').doc(i).update({['dn.'+a]:e});(l.dn=l.dn||{})[a]=e;toast('تم الإرسال ✅');draw()}catch(er){tcErr(er);draw()}}
const tcSend=(i,a)=>tcPick(us=>tcPush(i,a,us)),tcSendA=(i,a)=>tcRecord(u=>tcPush(i,a,[u]));
const tcSK=o=>o.sent===undefined?(o.v==null?{sent:0}:{}):{sent:o.sent};
const tcSent=(l,id)=>{const o=tcSt(l,id);return o.v!=null&&(o.sent===undefined||o.sent>0)};
function tcSendHw(i,a){const l=tcG(i);if(!l)return;const o=tcSt(l,a),k=i+'|'+a,dr=hwDG()[k],txt=String(dr!==undefined?dr:(o.n||'')).trim().slice(0,1500);
 ask('إرسال الواجب للمعلّم؟ ستجده في تبويب «مُرسَلة» حتى يقيّمه.',async()=>{const e={v:o.v==null?1:o.v,t:Date.now(),n:txt,im:o.im||[],sent:Date.now()};try{await fs.collection('links').doc(i).update({['dn.'+a]:e});(l.dn=l.dn||{})[a]=e;hwDS(k,'');toast('تم إرسال الواجب ✅');draw()}catch(er){tcErr(er)}},'نعم، أرسل')}
const tcReopenAsk=(i,a)=>ask('إعادة الواجب إلى القائمة لتعديله؟',async()=>{const l=tcG(i);if(!l)return;const o=tcSt(l,a),e={v:o.v,t:Date.now(),n:o.n||'',im:o.im||[],sent:0};try{await fs.collection('links').doc(i).update({['dn.'+a]:e});l.dn[a]=e;draw()}catch(er){tcErr(er)}});
/* قسم «الواجبات» في الأرشيف */
let tcArT=0;
function tcArc(){setTimeout(tcHyd,80);
 if(!fbOK||!fu)return '<div class="c m">سجّل الدخول لعرض الواجبات.</div>';
 if(Date.now()-tcArT>3e4){tcArT=Date.now();const sg=JSON.stringify(tcL);tcLoad().then(()=>{if(sg!==JSON.stringify(tcL)&&tab=='ar'&&arSec=='w'){const a=document.activeElement;if(!(a&&/INPUT|TEXTAREA/.test(a.tagName)))draw()}})}
 const dtf=ms=>ms?dt(new Date(ms).toISOString()):'—';
 const row=(l,a,x,stu)=>{const nm=stu?(l.tn||'معلّم'):(l.sn||'طالب'),d=`data-i="${esc(l.id)}" data-a="${esc(a.id)}"`,w=x.sent||x.t||0;
  const det=`${a.d?'<div>موعد التسليم: '+esc(a.d)+'</div>':''}<div>أُرسل: ${dtf(w)}</div>${tcThs(l.id,a.im)}${x.n?`<div class="tcNote">${esc(x.n)}</div>`:''}${(x.im||[]).length?'<div>مرفقات الحل</div>'+tcThs(l.id,x.im):''}${stu?tcFbH(a):''}`;
  const btn=stu?`<button type="button" class="g" style="padding:5px 12px" ${d} onclick="tcReopenAsk(this.dataset.i,this.dataset.a)">إعادة للقائمة</button>`:tcFbT(l,a)+`<button type="button" class="r" style="padding:5px 12px;margin-top:8px" ${d} onclick="tcAsAsk(this.dataset.i,this.dataset.a)">حذف الواجب</button>`;
  return{t:w,h:arCard('w'+l.id+a.id,esc(a.t),x.v===1?'✓ صح':'✗ غلط',esc(nm)+' • '+dtf(w),det,btn)}};
 const mk=role=>{const out=[];tcL.filter(l=>l.r==role&&!l.off).forEach(l=>(l.as||[]).forEach(a=>{if(tcSent(l,a.id))out.push(row(l,a,tcSt(l,a.id),role=='s'))}));return out.sort((x,y)=>y.t-x.t).map(x=>x.h).join('')};
 const st=mk('s'),tc=mk('t');
 return (tc?'<div class="ph">واجبات طلابي المُرسَلة</div>'+tc:'')+(st?'<div class="ph">واجباتي المُرسَلة</div>'+st:'')||'<div class="c m">لا واجبات مُرسَلة بعد. تظهر هنا الواجبات بعد أن يضغط الطالب «إرسال الواجب».</div>'}
Object.assign(EN,{"إرسال الواجب ونقله للأرشيف":"Send homework & archive","الواجبات":"Homework","إعادة للقائمة":"Move back to list","واجبات طلابي المُرسَلة":"Homework sent by my students","واجباتي المُرسَلة":"My sent homework"});
const tcEx={};const tcTog=k=>{tcEx[k]=!tcEx[k];draw()};
const tcFDel=(i,ids)=>Promise.all((ids||[]).map(f=>fs.collection('links').doc(i).collection('files').doc(f).delete().catch(dbg)));
const tcFileIds=l=>[...(l.as||[]).flatMap(a=>a.im||[]),...Object.values(l.dn||{}).flatMap(x=>(x&&x.im)||[])];
async function tcRm(i,a,f){const l=tcG(i);if(!l)return;const o=tcSt(l,a),e={v:o.v==null?null:o.v,t:Date.now(),n:o.n||'',im:(o.im||[]).filter(x=>x!=f),...tcSK(o)};try{await fs.collection('links').doc(i).update({['dn.'+a]:e});l.dn[a]=e;tcFDel(i,[f]);draw()}catch(er){tcErr(er)}}
const tcRmAsk=(i,a,f)=>ask('حذف هذا المرفق؟',()=>tcRm(i,a,f));
const tcPendRm=k=>{tcDraft={t:($('#tct')||{}).value||'',d:($('#tcd')||{}).value||'',all:!!($('#tcall')||{}).checked,sel:tcDraft.sel||[]};tcPend=tcPend.filter((_,j)=>j!=k);draw()};
/* ردّ المعلّم على الواجب */
async function tcFb(i,a,v,txt){const l=tcG(i);if(!l)return;const as=(l.as||[]).map(x=>{if(x.id!=a)return x;const f=x.fb||{};return{...x,fb:{v:v===undefined?(f.v||null):(f.v===v?null:v),n:txt===undefined?(f.n||''):String(txt).trim().slice(0,300),t:Date.now()}}});
 try{await fs.collection('links').doc(i).update({as});l.as=as;draw()}catch(e){tcErr(e)}}
const tcFbH=a=>{const f=a.fb;return f&&(f.v||f.n)?`<div class="tcNote" style="margin:6px 0">${svg('grad')} ${f.v=='ok'?'⭐ ممتاز ':f.v=='redo'?'🔁 يُعاد ':''}${esc(f.n||'')}</div>`:''};
const tcFbT=(l,a)=>{const f=a.fb||{},d=`data-i="${esc(l.id)}" data-a="${esc(a.id)}"`;return `<div class="tcB" style="margin-top:8px"><button type="button" class="y ${f.v=='ok'?'on':''}" ${d} onclick="tcFb(this.dataset.i,this.dataset.a,'ok')">⭐ ممتاز</button><button type="button" class="n ${f.v=='redo'?'on':''}" ${d} onclick="tcFb(this.dataset.i,this.dataset.a,'redo')">🔁 يُعاد</button></div><input placeholder="ردّ على الطالب (اختياري)" maxlength="300" value="${esc(f.n||'')}" ${d} onchange="tcFb(this.dataset.i,this.dataset.a,undefined,this.value)" style="margin:6px 0 0">`};
/* علامة «جديد» (محفوظة على الجهاز) */
const tcSnG=()=>{try{return JSON.parse(localStorage.getItem('tcSeen')||'{}')}catch(e){return{}}};
const tcSnS=i=>{try{const o=tcSnG();o[i]=Date.now();localStorage.setItem('tcSeen',JSON.stringify(o))}catch(e){}};
const tcNew=l=>{const o=tcSnG();if(!(l.id in o)){tcSnS(l.id);return 0}const sn=o[l.id];return l.r=='s'?(l.as||[]).filter(a=>(a.c||0)>sn||((a.fb||{}).t||0)>sn).length:Object.values(l.dn||{}).filter(x=>x&&typeof x=='object'&&(x.sent===undefined||x.sent>0)&&(x.sent||x.t||0)>sn).length};
Object.assign(EN,{"حذف المعلّم":"Remove teacher","🔄 كود جديد":"🔄 New code","📷 إرسال صورة الواجب":"📷 Send a photo","🎙️ تسجيل صوتي":"🎙️ Voice recording","⭐ ممتاز":"⭐ Excellent","🔁 يُعاد":"🔁 Redo","جديد":"New","📎 صور الطالب":"📎 Student attachments","إرسال لجميع طلابي":"Send to all my students","📷 إرفاق صورة":"📷 Attach photo","🎙️ تسجيل":"🎙️ Record","⏹ إرسال":"⏹ Send","ملاحظة لمعلّمك (اختياري)":"Note to your teacher (optional)","ردّ على الطالب (اختياري)":"Reply to student (optional)","اضغط على الكود لنسخه":"Tap the code to copy it","كودك يُستعمل مرة واحدة فقط، وبعد أن يضيفك المعلّم يتغيّر تلقائياً. أعطه لمعلّمك ليضيفك ويرسل لك الواجبات.":"Your code works once only and changes automatically after your teacher adds you. Give it to your teacher so they can add you and send you assignments."});
const tcG=i=>tcL.find(x=>x.id==i);
const tcFirst=i=>{const l=tcG(i);return ['pr','qy','as','ch','lg','jz','ov'].find(k=>!l||!(['pr','qy','lg','jz','ov','ch','wd'].includes(k)&&!tcPmOn(l,k)))||'as'};
/* المعلّم: إضافة/حذف واجب وفصل الطالب */
async function tcAs(i){const l=tcG(i),t=($('#tct').value||'').trim(),d=$('#tcd').value,all=!!($('#tcall')||{}).checked;if(!l||(!t&&!tcPend.length))return;
 const sel=tcDraft.sel||[],tg=all?tcL.filter(x=>x.r=='t'&&!x.off):[l,...tcL.filter(x=>x.r=='t'&&!x.off&&x.id!=l.id&&sel.includes(x.id))];
 try{toast('جارٍ الإرسال…');for(const x of tg){const im=[];for(const u of tcPend)im.push(await tcUp(x.id,u,'t'));const as=[...(x.as||[]),{id:Date.now().toString(36)+Math.random().toString(36).slice(2,4),t:(t||'واجب بصورة').slice(0,200),d,c:Date.now(),im}];await fs.collection('links').doc(x.id).update({as,tn:tcMe()});x.as=as}
  tcPend=[];tcDraft={t:'',d:'',all:false,sel:[]};toast('أُضيف الواجب ✅'+(tg.length>1?' لـ '+tg.length+' طلاب':''));draw()}catch(e){tcErr(e)}}
async function tcAsDel(i,a){const l=tcG(i);if(!l)return;const x=(l.as||[]).find(y=>y.id==a),ids=[...((x&&x.im)||[]),...(tcSt(l,a).im||[])],as=(l.as||[]).filter(y=>y.id!=a);try{await fs.collection('links').doc(i).update({as});l.as=as;tcFDel(i,ids);draw()}catch(e){tcErr(e)}}
const tcAsAsk=(i,a)=>{const l=tcG(i),x=((l&&l.as)||[]).find(y=>y.id==a),t=String((x&&x.t)||'').replace(/[<>&]/g,'').slice(0,40);ask('حذف الواجب «'+t+'»؟ سيُحذف نهائياً مع إجابة الطالب وتقييمه ومرفقاته.',()=>tcAsDel(i,a),'نعم، احذف')};
function tcUnAsk(i){const l=tcG(i);if(!l||l.r!='t')return;ask('فصل هذا الطالب؟ تبقى واجباته محفوظة وتظهر من جديد إذا أعاد ربطك بكود جديد.',async()=>{try{await fs.collection('links').doc(i).update({off:true});l.off=true;tcSel=null;draw()}catch(e){tcErr(e)}},'نعم، افصل')}
function tcUnAskS(i){tcUnId=i;const l=tcG(i);typedAsk('حذف المعلّم','سيُفصل '+esc((l&&l.tn)||'المعلّم')+' ولن يرى إنجازاتك. تبقى الواجبات السابقة محفوظة وتظهر من جديد إذا أعدتَ ربطه بكود جديد.','tcUnS')}
async function tcUnS(){const i=tcUnId,l=tcG(i);if(!l)return;try{await fs.collection('links').doc(i).update({off:true,sum:null});l.off=true;tcOp=null;toast('تم حذف المعلّم');draw()}catch(e){tcErr(e)}}
/* الطالب: صح / غلط + ملاحظة */
async function tcMark(i,a,v){const l=tcG(i);if(!l)return;const o=tcSt(l,a),e={v:o.v===v?null:v,t:Date.now(),n:o.n||'',im:o.im||[],...tcSK(o)};try{await fs.collection('links').doc(i).update({['dn.'+a]:e});(l.dn=l.dn||{})[a]=e;draw()}catch(er){tcErr(er);draw()}}
async function tcNote(i,a,txt){const l=tcG(i);if(!l)return;const o=tcSt(l,a),e={v:o.v==null?null:o.v,t:Date.now(),n:String(txt||'').trim().slice(0,1500),im:o.im||[],...tcSK(o)};try{await fs.collection('links').doc(i).update({['dn.'+a]:e});(l.dn=l.dn||{})[a]=e;toast('حُفظت الملاحظة ✅');draw()}catch(er){tcErr(er);draw()}}
async function tcCleanup(){if(!fu)return;const c=tcCode();if(c)await fs.collection('invites').doc(c).delete().catch(dbg);await tcLoad();await Promise.all(tcL.map(async l=>{await tcFDel(l.id,tcFileIds(l));await tcChDel(l.id);await fs.collection('links').doc(l.id).delete().catch(dbg)}))}

/* ---- واجهة الطالب ---- */


/* ---- واجهة المعلّم ---- */



function tcJzT(s){const J=s.jz||[];if(J.length<30)return '<div class="c m">لا توجد بيانات أجزاء بعد (تظهر عند فتح الطالب للتطبيق).</div>';
 const P=J.map(x=>x.split(',')),cnt=ks=>P.filter(p=>ks.includes(p[0])).length;
 const tile=(p,i)=>{const k0=p[0],k=(k0&&'yr'.includes(k0))?'g':k0,c=(JMC[k]||JMC['0'])[0],a=p[1]===''?null:+p[1],sm=k=='0'||k=='1'?JMC[k][1]:a===null?'لم تُراجع':a==0?'اليوم':'قبل '+a+' ي';return `<div class="exj" style="border-color:${c};background:color-mix(in srgb,${c} 18%,transparent);cursor:default;min-height:62px;padding:8px 0"><b style="font-size:18px">${i+1}</b><small style="font-size:10px;opacity:.85">${sm}</small></div>`};
 return `<div class="c"><div class="tcK"><div><b>${cnt('gyr')}</b><span>محفوظ من 30</span></div><div><b>${cnt('1')}</b><span>قيد الحفظ</span></div><div><b>${cnt('0')}</b><span>لم يُحفظ</span></div></div></div><div class="c"><div class="exg">${P.map(tile).join('')}</div><div style="margin-top:10px">${['0','1','g'].map(k=>`<div class="m" style="padding:2px 0"><span style="display:inline-block;width:12px;height:12px;border-radius:4px;background:${JMC[k][0]};vertical-align:middle;margin-inline-end:6px"></span>${JMC[k][1]}</div>`).join('')}</div></div>`}




(function(){const s=document.createElement('style');s.textContent=`
:root{--ok:#1e8e5a;--no:#d33f49;--wa:#e0a100}
.tqHd{display:flex;align-items:center;gap:12px;padding:14px 16px 6px}.tqHd b{font-size:21px;flex:1}
.tqSeg{display:flex;gap:4px;margin:8px 14px;padding:4px;border-radius:16px;background:color-mix(in srgb,var(--pri) 11%,var(--card))}
.tqSeg>div{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:12px 6px;border-radius:12px;font-weight:600;color:var(--mut);cursor:pointer}
.tqSeg>div.on{background:var(--pri);color:var(--on);box-shadow:0 4px 14px color-mix(in srgb,var(--pri) 38%,transparent)}
.tqCard{background:var(--card);border-radius:20px;margin:12px 14px;padding:16px;box-shadow:0 2px 14px color-mix(in srgb,var(--pri) 12%,transparent)}
.tqCard>b{font-size:16px}
.tqKp{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 14px}.tqKp.tq3{grid-template-columns:repeat(3,1fr)}
.tqKp>div{background:var(--card);border-radius:18px;padding:14px 8px;text-align:center;box-shadow:0 2px 14px color-mix(in srgb,var(--pri) 10%,transparent)}
.tqKp b{display:block;font-size:28px;line-height:1.25;font-weight:800}.tqKp span{font-size:12.5px;color:var(--mut)}
.tqSec{display:flex;align-items:center;gap:8px;margin:18px 18px 4px;font-weight:700;font-size:16px}
.tqSec em,.tqTabs em{font-style:normal;min-width:22px;height:22px;padding:0 7px;border-radius:11px;background:var(--gold);color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center}
.tqPf{display:flex;align-items:center;gap:14px;margin:8px 14px;padding:16px;border-radius:22px;color:#fff;background:linear-gradient(135deg,var(--h1),var(--h2));box-shadow:0 8px 22px color-mix(in srgb,var(--h1) 30%,transparent)}
.tqPf b{font-size:19px}.tqPf button{background:#ffffff22;color:#fff;border:1px solid #ffffff55;padding:8px 14px}
.tqSub{display:flex;align-items:center;gap:6px;font-size:13px;opacity:.92}
.tqAv{width:52px;height:52px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;background:color-mix(in srgb,var(--pri) 14%,var(--card));color:var(--pri);border:3px solid color-mix(in srgb,var(--pri) 30%,transparent)}
.tqPf .tqAv{background:#ffffff26;color:#fff;border-color:var(--gold)}
.tqAv.ok{border-color:var(--ok)}.tqAv.wa{border-color:var(--wa)}.tqAv.no{border-color:var(--no)}.tqAv.sm{width:38px;height:38px;font-size:16px;border-width:2px}
.tqDot{width:10px;height:10px;border-radius:50%;flex:none;display:inline-block;background:var(--bd)}.tqDot.ok{background:var(--ok)}.tqDot.wa{background:var(--wa)}.tqDot.no{background:var(--no)}
.tqPf .tqDot{box-shadow:0 0 0 2px #fff6}
.tqTabs{display:flex;gap:8px;overflow-x:auto;padding:8px 14px;position:sticky;top:0;z-index:4;background:var(--bg);scrollbar-width:none}.tqTabs::-webkit-scrollbar{display:none}
.tqTabs button{display:flex;align-items:center;gap:6px;white-space:nowrap;background:var(--card);color:var(--mut);border:1px solid var(--bd);border-radius:20px;padding:9px 14px;font-weight:600}.tqTabs button.on{background:var(--pri);color:var(--on);border-color:var(--pri)}
.tqSt{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:20px;margin:10px 14px;padding:14px;cursor:pointer;box-shadow:0 2px 14px color-mix(in srgb,var(--pri) 12%,transparent)}
.tqSt b{font-size:16.5px}.tqTg2{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.tqSp{display:flex;align-items:flex-end;gap:3px;height:24px}.tqSp i{width:6px;border-radius:3px;background:var(--pri);opacity:.75}
.tqPl{display:inline-block;padding:3px 11px;border-radius:14px;font-size:12px;font-weight:700;--c:var(--mut);background:color-mix(in srgb,var(--c) 15%,transparent);color:var(--c)}
.tqPl.ok{--c:var(--ok)}.tqPl.wa{--c:var(--wa)}.tqPl.no{--c:var(--no)}
.tqCh{display:flex;flex-direction:column;height:calc(100dvh - 330px);min-height:440px;margin:10px 14px;background:var(--card);border-radius:24px;overflow:hidden;box-shadow:0 2px 14px color-mix(in srgb,var(--pri) 14%,transparent)}
.tqChH{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--bd);font-size:16px}
.tqMs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:color-mix(in srgb,var(--pri) 4%,var(--bg))}
.tqMg{max-width:82%;padding:10px 14px;border-radius:20px;font-size:16px;line-height:1.65;white-space:pre-wrap;word-break:break-word}
.tqMg small{display:block;font-size:11px;opacity:.7;margin-top:3px}
.tqMg.me{align-self:flex-start;background:linear-gradient(135deg,var(--h1),var(--h2));color:#fff;border-end-start-radius:6px}
.tqMg.ot{align-self:flex-end;background:var(--card);border:1px solid var(--bd);border-end-end-radius:6px}
.tqDs{align-self:center;font-size:12px;color:var(--mut);background:color-mix(in srgb,var(--pri) 9%,transparent);padding:3px 12px;border-radius:12px;margin:6px 0}
.tqCp{display:flex;gap:8px;align-items:flex-end;padding:10px;border-top:1px solid var(--bd);background:var(--card)}
.tqCp textarea{flex:1;min-height:48px;max-height:120px;border-radius:24px;padding:12px 18px;margin:0;resize:none;font-size:16px}
.tqSnd{width:48px;height:48px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;flex:none}.tqSnd .ic{width:22px;height:22px;transform:scaleX(-1)}
.tqHw{background:var(--card);border-radius:20px;margin:10px 14px;padding:16px;border-inline-start:5px solid var(--bd);box-shadow:0 2px 14px color-mix(in srgb,var(--pri) 12%,transparent)}
.tqHw.ok{border-inline-start-color:var(--ok)}.tqHw.no{border-inline-start-color:var(--no)}
.tqHwT{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.tqHwT b{font-size:17px;line-height:1.5}
.tqDue{display:inline-flex;align-items:center;gap:5px;white-space:nowrap;font-size:12.5px;padding:4px 10px;border-radius:14px;background:color-mix(in srgb,var(--pri) 10%,transparent);color:var(--mut)}.tqDue.late{background:color-mix(in srgb,var(--no) 14%,transparent);color:var(--no);font-weight:700}
.tqLb{font-size:13px;color:var(--mut);margin-top:10px}
.tqYN{display:flex;gap:10px;margin:6px 0}.tqYN button{flex:1;padding:14px;font-size:17px;font-weight:700;background:var(--card);color:var(--tx);border:2px solid var(--bd);border-radius:14px}
.tqYN button.y.on{background:var(--ok);border-color:var(--ok);color:#fff}.tqYN button.n.on{background:var(--no);border-color:var(--no);color:#fff}
.tqAt{display:flex;gap:8px;margin:8px 0}.tqAt button{flex:1;display:flex;gap:6px;align-items:center;justify-content:center;padding:11px 6px}
.tqGo{width:100%;margin-top:10px;padding:14px;font-weight:700;font-size:16px;border-radius:14px}
.tqTg{display:flex;gap:10px;align-items:center;margin:8px 0}.tqTg input{width:22px;height:22px;margin:0}
.tqCode{display:flex;gap:8px;margin-top:8px}.tqCode input{margin:0;text-align:center;letter-spacing:5px;font-weight:700;font-size:18px}.tqCode button{padding:0 24px}
.tqEmp{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;color:var(--mut);padding:36px 20px}.tqEmp .ic{width:40px;height:40px;opacity:.5}.tqEmp b{color:var(--tx)}
.tqWk{display:flex;align-items:flex-end;justify-content:space-between;gap:6px;height:130px;margin-top:12px}.tqWk>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:100%}
.tqWk i{width:70%;max-width:30px;border-radius:8px 8px 3px 3px;background:linear-gradient(var(--pri),color-mix(in srgb,var(--pri) 55%,var(--gold)))}.tqWk i.z{background:var(--bd)}.tqWk span{font-size:12px;font-weight:700}.tqWk small{font-size:11px;color:var(--mut)}
.tqAl,.tqLr{display:flex;gap:10px;align-items:center;padding:11px 0;border-top:1px solid var(--bd)}.tqCard>b+.tqAl{border:0}
.tqDt{width:22px;height:22px;border-radius:50%;display:inline-block;background:var(--bd)}.tqDt.m{background:var(--ok)}.tqDt.h{background:var(--wa)}.tqDt.x{background:var(--no)}
.tcCd{background:linear-gradient(135deg,color-mix(in srgb,var(--pri) 8%,var(--card)),var(--card));margin:14px 0 10px}
.tcNote{border-radius:12px;font-size:14px;padding:10px 12px}.tcTh{width:84px;height:84px;border-radius:14px}
`;document.head.appendChild(s)})();
Object.assign(IC,{send:'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/>'});
let tqSTb='hw';
const tqTd=()=>ymd(new Date());
const tqDiff=s=>s?Math.round((new Date(tqTd()+'T12:00:00')-new Date(s+'T12:00:00'))/864e5):99;
const tqAgo=s=>{const d=tqDiff(s);return d>=99?'لم يبدأ':d<=0?'اليوم':d==1?'أمس':'قبل '+d+' أيام'};
const tqSt=l=>{const d=tqDiff(l.sum&&l.sum.last);return d<=1?'ok':d<=4?'wa':'no'};
const tqOpen=l=>(l.as||[]).filter(a=>!tcSent(l,a.id));
const tqLate=l=>tqOpen(l).filter(a=>a.d&&a.d<tqTd()&&tcSt(l,a.id).v==null).length;
const tqRev=l=>(l.as||[]).filter(a=>tcSent(l,a.id)&&!(a.fb&&(a.fb.v||a.fb.n))).length;
const tqHd=(t,back)=>`<div class="tqHd"><button type="button" class="pbtn bk" aria-label="رجوع" onclick="${back}">${svg('chev')}</button><b>${t}</b></div>`;
const tqSeg=(it,cur,fn)=>`<div class="tqSeg">${it.map(([k,t,ic,b])=>`<div class="${cur==k?'on':''}" role="button" onclick="${fn}('${k}')">${svg(ic)}${t}${b||''}</div>`).join('')}</div>`;
const tqSetM=k=>{tcM=k;tcSel=null;tcOp=null;draw()},tqSetTb=k=>{tcTb=k;draw()},tqSetSt=k=>{tqSTb=k;draw()};
const tqEmp=(ic,t,s)=>`<div class="tqEmp">${svg(ic)}<b>${t}</b>${s?'<span>'+s+'</span>':''}</div>`;
Object.assign(EN,{"المعلّم والطلاب":"Teacher & students","أنا طالب":"I'm a student","أنا معلّم":"I'm a teacher","نظرة عامة":"Overview","المحادثة":"Chat","يحتاج انتباهك":"Needs attention","نسخ الكود":"Copy code","بانتظار الإجابة":"Awaiting answer","جاهزة للإرسال":"Ready to send","ابدأ المحادثة":"Start the chat"});
function tqPr(s){const pr=s.pr||{},td=tqTd(),ps=s.ps||'';let m=0,h=0,x=0,ot=0,ft=0,tr=0;for(let i=0;i<30;i++){const k=ymd(new Date(Date.now()-i*864e5)),r=pr[k];if(ps&&k>=ps&&k<=td)tr++;if(!r)continue;for(let j=0;j<5;j++){const c=r[j];if(c=='m')m++;else if(c=='h')h++;else if(c=='x')x++;if(c=='m'||c=='h'){if(r[5+j]=='1')ot++;if(r[5+j]=='2')ft++}}}return{m,h,x,ot,ft,tr}}
function tcPrT(s){const pr=s.pr||{},P=tqPr(s),days=[...Array(7)].map((_,i)=>ymd(new Date(Date.now()-i*864e5)));
 const rows=days.map(k=>{const r=pr[k],wd=D[new Date(k+'T12:00:00').getDay()];return `<tr><td>${esc(wd)}<small>${esc(k.slice(5))}</small></td>${PK.map((p,j)=>{const c=r?r[j]:'-',t=r?r[5+j]:'0',cl='mhx'.includes(c)?c:'';return `<td><span class="tqDt ${cl}"></span>${(c=='m'||c=='h')&&t=='1'?'<small>✓</small>':(c=='m'||c=='h')&&t=='2'?'<small>✗</small>':'<small>&nbsp;</small>'}</td>`}).join('')}</tr>`}).join('');
 return `<div class="tqKp tq3"><div><b style="color:var(--ok)">${P.m}</b><span>في الجامع</span></div><div><b style="color:var(--wa)">${P.h}</b><span>في البيت</span></div><div><b style="color:var(--no)">${P.x}</b><span>لم تُصلَّ</span></div></div><div class="tqKp tq3" style="margin-top:0"><div><b>${P.ot}</b><span>بوقتها</span></div><div><b>${P.ft}</b><span>خارج الوقت</span></div><div><b>${P.tr?Math.max(0,P.tr*5-P.m-P.h-P.x):'—'}</b><span>غير مسجّل</span></div></div><div class="tqCard"><b>آخر 7 أيام</b><table class="tcP" style="margin-top:8px"><tr><th></th>${PN.map(n=>`<th>${n}</th>`).join('')}</tr>${rows}</table><div class="m" style="margin-top:10px">🟢 في الجامع • 🟡 في البيت • 🔴 لم تُصلَّ • ⚪ غير مسجّل — ✓ بوقتها / ✗ خارج الوقت</div>${s.ps?`<div class="m">بدأ التتبّع في ${esc(s.ps)}</div>`:'<div class="m">لم يحدّد الطالب يوم بداية بعد.</div>'}</div>`}
function tcQyT(s){const q=s.qy||{},qs=s.qs||'',td=tqTd();let y=0,n=0,u=0,r=0;
 for(let i=0;i<30;i++){const k=ymd(new Date(Date.now()-i*864e5)),v=q[k];if(v&&v[0]=='y'){y++;r+=+v.slice(1)||0}else if(v=='n')n++;else if(qs&&k>=qs&&k<=td)u++}
 const rows=[...Array(7)].map((_,i)=>{const k=ymd(new Date(Date.now()-i*864e5)),v=q[k],c=v?v[0]=='y'?'ok':'no':'',rk=v&&v[0]=='y'?+v.slice(1)||0:0;return `<div class="tqLr"><i class="tqDot ${c}"></i><div style="flex:1;min-width:0"><b>${esc(D[new Date(k+'T12:00:00').getDay()])}</b><div class="m">${esc(k)}</div></div><span class="tqPl ${c}">${v?v[0]=='y'?'قام'+(rk?' • '+rk+' ركعة':''):'لم يقم':'غير مسجّل'}</span></div>`}).join('');
 return `<div class="tqKp tq3"><div><b style="color:var(--ok)">${y}</b><span>أيام قام</span></div><div><b style="color:var(--no)">${n}</b><span>أيام لم يقم</span></div><div><b>${qs?u:'—'}</b><span>غير مسجّل</span></div></div><div class="tqKp"><div><b>${r}</b><span>مجموع الركعات</span></div><div><b>${y?Math.round(r/y):'—'}</b><span>متوسط الركعات</span></div></div><div class="tqCard" style="padding:6px 16px"><div class="m" style="padding:8px 0">آخر 7 أيام (الإحصاء لآخر 30 يوماً)</div>${rows}</div>${qs?`<div class="m" style="margin:0 18px">بدأ التتبّع في ${esc(qs)}</div>`:'<div class="m" style="margin:0 18px">لم يحدّد الطالب يوم بداية بعد.</div>'}`}
function tcLgT(s){const L=s.lg||[],RL={mastered:['ok','أتقن'],light:['wa','مراجعة خفيفة'],hard:['no','صعوبة']};if(!L.length)return tqEmp('book','لا توجد مراجعات مسجّلة بعد');
 const k={mastered:0,light:0,hard:0};L.forEach(l=>{if(k[l.r]!==undefined)k[l.r]++});
 return `<div class="tqKp tq3"><div><b style="color:var(--ok)">${k.mastered}</b><span>أتقن</span></div><div><b style="color:var(--wa)">${k.light}</b><span>مراجعة خفيفة</span></div><div><b style="color:var(--no)">${k.hard}</b><span>صعوبة</span></div></div><div class="tqCard" style="padding:6px 16px"><div class="m" style="padding:8px 0">آخر ${L.length} مراجعة</div>${L.map(l=>{const r=RL[l.r]||['',''];return `<div class="tqLr"><i class="tqDot ${r[0]}"></i><div style="flex:1;min-width:0"><b>${esc(l.s||'—')}</b><div class="m">${esc(l.d)} ${esc(l.tm)}${l.m?' • '+l.m+' د':''}</div></div><span class="tqPl ${r[0]}">${r[1]}</span></div>`}).join('')}</div>`}
function tqOv(l){const s=l.sum;if(!s)return tqEmp('hourglass','لم يبدأ التتبّع بعد','يظهر تقدّم الطالب بعد فتحه التطبيق');
 const mx=Math.max(1,...s.wk),P=tqPr(s),den=P.tr?P.tr*5:P.m+P.h+P.x,pc=den?Math.round((P.m+P.h)/den*100):0,mr=s.n?Math.round(s.m/s.n*100):0,d=tqDiff(s.last),late=tqLate(l),rev=tqRev(l),jl=(s.jz||[]).filter(x=>'yr'.includes(x[0]||'-')).length,al=[];
 if(d>=3&&d<99)al.push(['no','لم يسجّل نشاطاً منذ '+d+' أيام']);if(late)al.push(['no',late+' واجب متأخر عن موعده']);if(rev)al.push(['wa',rev+' واجب مُرسَل بانتظار ردّك']);if(jl)al.push(['wa',jl+' جزءاً متأخراً عن دورة المراجعة']);
 return `<div class="tqKp"><div><b>🔥 ${s.st}</b><span>أيام متتالية</span></div><div><b>${s.n}</b><span>مراجعة مسجّلة</span></div><div><b>${mr}%</b><span>نسبة الإتقان</span></div><div><b>${pc}%</b><span>الصلاة آخر 30 يوماً</span></div></div>
<div class="tqCard"><div class="row sp"><b>النشاط آخر 7 أيام</b><span class="m">المجموع ${s.wk.reduce((a,b)=>a+b,0)}</span></div><div class="tqWk">${s.wk.map((v,i)=>`<div><span>${v||''}</span><i class="${v?'':'z'}" style="height:${Math.max(4,v/mx*84)}px"></i><small>${esc(D[new Date(Date.now()-(6-i)*864e5).getDay()].replace('ال',''))}</small></div>`).join('')}</div></div>
<div class="tqCard"><b>يحتاج انتباهك</b>${al.length?al.map(a=>`<div class="tqAl"><i class="tqDot ${a[0]}"></i>${a[1]}</div>`).join(''):'<div class="tqAl"><i class="tqDot ok"></i>لا ملاحظات، التقدّم منتظم</div>'}</div>`}
/* ===== تصميم الواجبات (عرض فقط؛ البيانات كما هي) ===== */
let hwF={s:'todo',t:'open'},hwOpen='',hwNew=null;
const hwSetS=k=>{hwF.s=k;draw()},hwSetT=k=>{hwF.t=k;draw()},hwTg=k=>{hwOpen=hwOpen===k?'':k;draw()};
const hwKey=(l,a)=>l.id+'|'+a.id;
const hwDays=d=>Math.round((new Date(d+'T12:00:00')-new Date(tqTd()+'T12:00:00'))/864e5);
const hwDue=(a,done)=>{if(!a.d)return '';const n=hwDays(a.d);let t=a.d,c='';if(!done){if(n<0){t='متأخر '+(-n)+(-n==1?' يوم':' أيام');c='late'}else if(n==0){t='يُسلَّم اليوم';c='soon'}else if(n==1){t='يُسلَّم غداً';c='soon'}else if(n<=3){t='بعد '+n+' أيام';c='soon'}}return `<span class="hwDue ${c}">${svg('calendar')}${esc(t)}</span>`};
const hwAgo=ms=>{if(!ms)return '';const n=Math.floor((Date.now()-ms)/864e5);return n<1?'اليوم':n==1?'أمس':'قبل '+n+' أيام'};
const hwHasFb=a=>!!(a.fb&&(a.fb.v||a.fb.n));
const hwKind=(l,a)=>!tcSent(l,a.id)?'todo':hwHasFb(a)?'done':'sent';
const hwByDue=(x,y)=>(x.d||'9999')<(y.d||'9999')?-1:(x.d||'9999')>(y.d||'9999')?1:0;
const hwTabs=(it,cur,fn)=>`<div class="hwTabs">${it.map(([k,t,c,w])=>`<button type="button" class="${cur==k?'on':''}" onclick="${fn}('${k}')"><b>${c}</b>${t}${w?`<i>${w}</i>`:''}</button>`).join('')}</div>`;
const hwFbH=a=>{const f=a.fb;return hwHasFb(a)?`<div class="hwFb ${f.v||''}"><b>${f.v=='ok'?'⭐ ممتاز':f.v=='redo'?'🔁 يُعاد':'💬 ردّ المعلّم'}</b>${f.n?`<div>${esc(f.n)}</div>`:''}</div>`:''};
const hwRes=(v,me)=>v==null?'':`<span class="hwRes ${v==1?'y':'n'}">${v==1?(me?'✓ أنجزته':'✓ أنجزه'):(me?'✗ أحتاج مساعدة':'✗ يحتاج مساعدة')}</span>`;
function hwCardS(l,a,k){const s=tcSt(l,a.id),key=hwKey(l,a),op=hwOpen===key,d=`data-i="${esc(l.id)}" data-a="${esc(a.id)}"`,late=k=='todo'&&a.d&&a.d<tqTd(),f=a.fb||{};
 const nw=tqAsIds(l).includes(a.id),pill=(nw?'<span class="hwPill nw">جديد</span>':'')+(k=='todo'?(s.v!=null?'<span class="hwPill rd">✓ جاهز للإرسال</span>':'<span class="hwPill wt">بانتظار إجابتك</span>'):k=='sent'?'<span class="hwPill sn">⏳ بانتظار تقييم المعلّم</span>':f.v=='redo'?'<span class="hwPill rp">🔁 يُعاد</span>':f.v=='ok'?'<span class="hwPill ok">⭐ ممتاز</span>':'<span class="hwPill ok">💬 ردّ المعلّم</span>');
 let body='';
 if(op){const ta=tcThs(l.id,a.im);body=`<div class="hwB">${ta?'<div class="hwSt">مرفقات المعلّم</div>'+ta:''}`+(k=='todo'
  ?`<div class="hwStep"><i>1</i><div><div class="hwSt">اكتب إجابتك</div><textarea class="hwTa" maxlength="1500" placeholder="اكتب إجابتك هنا…" ${d} oninput="hwType(this.dataset.i,this.dataset.a,this.value)">${esc(hwDraft(l,a,s))}</textarea><div class="m" style="font-size:11.5px">تُحفظ مسودتك تلقائياً</div></div></div>
   <div class="hwStep"><i>2</i><div><div class="hwSt">أرفق صورة أو صوتاً <small>(اختياري)</small></div>${tcThs(l.id,s.im,a.id)}<div class="tqAt"><button type="button" class="g" ${d} onclick="tcSend(this.dataset.i,this.dataset.a)">${svg('camera')} صورة</button><button type="button" class="g" ${d} onclick="tcSendA(this.dataset.i,this.dataset.a)">${svg('mic')} صوت</button></div></div></div>
   <div class="hwStep"><i>3</i><div><div class="hwSt">حالتك <small>(اختياري)</small></div><div class="hwYN"><button type="button" class="y ${s.v===1?'on':''}" ${d} onclick="tcMark(this.dataset.i,this.dataset.a,1)">✓ أنجزته</button><button type="button" class="n ${s.v===0?'on':''}" ${d} onclick="tcMark(this.dataset.i,this.dataset.a,0)">✗ أحتاج مساعدة</button></div><div class="m" style="font-size:11.5px;margin-top:4px">«أحتاج مساعدة» يُظهر لمعلّمك تنبيهاً ليساعدك.</div></div></div>
   <button type="button" class="hwGo ${s.v==null?'g':''}" ${d} onclick="tcSendHw(this.dataset.i,this.dataset.a)">إرسال للمعلّم ›</button>`
  :`<div class="hwAns"><div class="hwSt">إجابتك ${hwRes(s.v,1)} <small>${s.sent?'• أُرسلت '+hwAgo(s.sent):''}</small></div>${s.n?`<div class="tcNote">${esc(s.n)}</div>`:''}${tcThs(l.id,s.im)}</div>${hwFbH(a)}<button type="button" class="g hwGo" ${d} onclick="tcReopenAsk(this.dataset.i,this.dataset.a)">${f.v=='redo'?'🔁 إعادة الحل':'إعادة للقائمة'}</button>`)+'</div>'}
 return `<div class="hwC ${late?'late':k}"><div class="hwH" role="button" data-k="${esc(key)}" onclick="hwTg(this.dataset.k)"><div style="flex:1;min-width:0"><b>${esc(a.t)}</b><div class="hwMeta">${pill}${hwDue(a,k!='todo')}</div></div><span class="hwCv">${op?'▴':'▾'}</span></div>${body}</div>`}
/* مسودة إجابة الطالب: تُحفظ محلياً أثناء الكتابة وتبقى حتى بعد الخروج من التطبيق */
const hwDG=()=>{try{return JSON.parse(localStorage.getItem('hwDraft')||'{}')}catch(e){return{}}};
const hwDS=(k,t)=>{try{const o=hwDG();if(t)o[k]=t;else delete o[k];localStorage.setItem('hwDraft',JSON.stringify(o))}catch(e){}};
const hwDraft=(l,a,s)=>{const d=hwDG()[hwKey(l,a)];return d!==undefined?d:(s.n||'')};
function hwType(i,a,v){hwDS(i+'|'+a,v)}
/* نقاط الإشعار لكل قسم: «الواجبات» لها وقت اطّلاع خاص بها (المحادثة لها نظامها tqUn) */
const tqASG=()=>{try{return JSON.parse(localStorage.getItem('tcAsSeen')||'{}')}catch(e){return{}}};
const tqASS=i=>{try{const o=tqASG();o[i]=Date.now();localStorage.setItem('tcAsSeen',JSON.stringify(o))}catch(e){}};
const tqAsSn=l=>{const o=tqASG();return l.id in o?o[l.id]:(tcSnG()[l.id]||Date.now())};
const tqAsIds=l=>{const sn=tqAsSn(l);if(l.r=='s')return(l.as||[]).filter(a=>!tcSent(l,a.id)?(a.c||0)>sn:((a.fb||{}).t||0)>sn).map(a=>a.id);return Object.entries(l.dn||{}).filter(([id,x])=>x&&typeof x=='object'&&x.sent>sn&&!hwHasFb((l.as||[]).find(a=>a.id==id)||{})).map(x=>x[0])};
const tqAsNew=l=>{if(!fu||l.off)return 0;try{return tqAsIds(l).length}catch(e){return 0}};
const tqAsView=l=>{setTimeout(()=>{tqASS(l.id);tqNavDots()},1500)};
let hwFbD={};
const hwFbT=(l,a)=>{const k=hwKey(l,a),f=a.fb||{},dr=hwFbD[k]||(hwFbD[k]={v:f.v||null,n:f.n||''}),d=`data-i="${esc(l.id)}" data-a="${esc(a.id)}"`,saved=hwHasFb(a),ch=dr.v!==(f.v||null)||dr.n!==(f.n||'');
 return `<div class="tcB" style="margin-top:8px"><button type="button" class="y ${dr.v=='ok'?'on':''}" ${d} onclick="hwFbV(this.dataset.i,this.dataset.a,'ok')">⭐ ممتاز</button><button type="button" class="n ${dr.v=='redo'?'on':''}" ${d} onclick="hwFbV(this.dataset.i,this.dataset.a,'redo')">🔁 يُعاد</button></div><input placeholder="ردّ على الطالب (اختياري)" maxlength="300" value="${esc(dr.n)}" ${d} oninput="hwFbN(this.dataset.i,this.dataset.a,this.value)" style="margin:6px 0 0"><button type="button" class="hwGo ${ch||!saved?'':'g'}" ${d} onclick="tcFbSend(this.dataset.i,this.dataset.a)">${saved?'تحديث التقييم':'إرسال التقييم'} ›</button>${saved&&!ch?'<div class="m" style="margin-top:6px;text-align:center">وصل هذا التقييم للطالب</div>':''}`};
function hwFbV(i,a,v){const k=i+'|'+a,dr=hwFbD[k]||(hwFbD[k]={v:null,n:''});dr.v=dr.v===v?null:v;draw()}
function hwFbN(i,a,t){const k=i+'|'+a;(hwFbD[k]=hwFbD[k]||{v:null,n:''}).n=t}
async function tcFbSend(i,a){const l=tcG(i),k=i+'|'+a,dr=hwFbD[k];if(!l||!dr)return;if(!dr.v&&!String(dr.n||'').trim()){toast('اختر تقييماً أو اكتب ردّاً أولاً');return}
 const as=(l.as||[]).map(x=>x.id!=a?x:{...x,fb:{v:dr.v||null,n:String(dr.n||'').trim().slice(0,300),t:Date.now()}});
 try{await fs.collection('links').doc(i).update({as});l.as=as;delete hwFbD[k];toast('تم إرسال التقييم ✅');draw()}catch(e){tcErr(e)}}
/* تنقّل سريع بين الطلاب (للمعلّم) أو المعلّمين (للطالب) */
const tcNavH=l=>{const T=tcL.filter(x=>x.r==l.r&&!x.off);if(T.length<2)return '';const nm=x=>x.r=='t'?(x.sn||'طالب'):(x.tn||'معلّم');
 return `<div class="tqNav">${T.map(x=>`<button type="button" class="${x.id==l.id?'on':''}" data-i="${esc(x.id)}" onclick="tcGo(this.dataset.i)"><span class="tqAv">${esc(tcIn(nm(x)))}</span><b>${esc(nm(x))}</b>${x.id!=l.id&&tqUn(x)?`<em>${tqUn(x)}</em>`:''}</button>`).join('')}</div>`};
function tcGo(i){const l=tcG(i);if(!l)return;tcSnS(i);if(l.r=='t')tcSel=i;else tcOp=i;hwOpen='';draw()}
function tcMine(l){const all=(l.as||[]).slice().reverse(),g={todo:[],sent:[],done:[]};all.forEach(a=>g[hwKind(l,a)].push(a));g.todo.sort(hwByDue);
 if(!all.length)return tqEmp('clipcheck','لا توجد واجبات حالياً','سيظهر هنا ما يرسله لك معلّمك');
 const cur=hwF.s,late=g.todo.filter(a=>a.d&&a.d<tqTd()).length,em={todo:['check','أنجزت كل واجباتك 🎉','لا يوجد شيء بانتظارك الآن'],sent:['clipcheck','لا واجبات بانتظار التقييم','الواجبات التي ترسلها تظهر هنا حتى يقيّمها معلّمك'],done:['grad','لا واجبات مُقيَّمة بعد','يظهر هنا تقييم معلّمك وردّه']};
 return hwTabs([['todo','للإنجاز',g.todo.length,late?late+' متأخر':''],['sent','مُرسَلة',g.sent.length,''],['done','مُقيَّمة',g.done.length,'']],cur,'hwSetS')+(g[cur].length?g[cur].map(a=>hwCardS(l,a,cur)).join(''):tqEmp(...em[cur]))}
function hwCardT(l,a,k){const s=tcSt(l,a.id),key=hwKey(l,a),op=k=='rev'||hwOpen===key,f=a.fb||{},late=k=='open'&&a.d&&a.d<tqTd();
 const nw=tqAsIds(l).includes(a.id),pill=(nw?'<span class="hwPill nw">جديد</span>':'')+(k=='rev'&&s.v===0?'<span class="hwPill hp">✗ يحتاج مساعدة</span>':'')+(k=='open'?'<span class="hwPill wt">⏳ بانتظار الطالب</span>':k=='rev'?'<span class="hwPill rp">📥 بانتظار تقييمك</span>':f.v=='redo'?'<span class="hwPill rp">🔁 يُعاد</span>':f.v=='ok'?'<span class="hwPill ok">⭐ ممتاز</span>':'<span class="hwPill ok">💬 تم الرد</span>');
 let body='';if(op){const ta=tcThs(l.id,a.im);body=`<div class="hwB">${ta?'<div class="hwSt">مرفقات الواجب</div>'+ta:''}${k!='open'?`<div class="hwAns"><div class="hwSt">إجابة الطالب ${hwRes(s.v,0)} <small>${s.sent?'• أُرسلت '+hwAgo(s.sent):''}</small></div>${s.n?`<div class="tcNote">${esc(s.n)}</div>`:''}${tcThs(l.id,s.im)}</div><div class="hwSt" style="margin-top:12px">تقييمك</div>${hwFbT(l,a)}`:''}<button type="button" class="hwDel" data-i="${esc(l.id)}" data-a="${esc(a.id)}" onclick="tcAsAsk(this.dataset.i,this.dataset.a)">🗑 حذف هذا الواجب</button></div>`}
 return `<div class="hwC ${late?'late':k=='rev'?'sent':k=='done'?'done':'todo'}"><div class="hwH" role="button" data-k="${esc(key)}" onclick="hwTg(this.dataset.k)"><div style="flex:1;min-width:0"><b>${esc(a.t)}</b><div class="hwMeta">${pill}${hwDue(a,k!='open')}</div></div><span class="hwCv">${op?'▴':'▾'}</span></div>${body}</div>`}
function tqStDet(l){const pend=tqOpen(l).length,nm=l.tn||'معلّم',n=(l.as||[]).length;
 return `${tcNavH(l)}<div class="tqPf"><div class="tqAv">${esc(tcIn(nm))}</div><div style="flex:1;min-width:0"><b>${esc(nm)}</b><div class="tqSub">${n?n+' واجب • '+(pend?pend+' بانتظار إجابتك':'تمت الإجابة على الكل'):'لا توجد واجبات'}</div></div></div>${tcPmH(l)}${tqSeg([['hw','الواجبات','clipcheck',tqSTb!='hw'&&tqAsNew(l)?`<em class="tqEm">${tqAsNew(l)}</em>`:pend?`<em class="tqEm" style="background:var(--gold)">${pend}</em>`:''],['ch','المحادثة','chat',tqSTb!='ch'&&tqUn(l)?`<em class="tqEm">${tqUn(l)}</em>`:'']],tqSTb,'tqSetSt')}${tqSTb=='ch'?(tcPmOn(l,'ch')?'':'<div class="m" style="margin:8px 18px">🔒 المحادثة مخفية عن هذا المعلّم حالياً، ويمكنك السماح بها من «ما يستطيع المعلّم رؤيته».</div>')+tcChatH(l):(tqAsView(l),tcMine(l))}<div style="padding:8px 14px"><button type="button" class="g" style="width:100%;color:var(--bad);border-color:var(--bad)" data-i="${esc(l.id)}" onclick="tcUnAskS(this.dataset.i)">حذف المعلّم</button></div>`}
function tcStuPage(){const M=tcL.filter(x=>x.r=='s'&&!x.off),cd=tcCode();
 const code=`<div class="tqCard"><b>كود الربط الخاص بك</b><div class="m">أعطه لمعلّمك ليضيفك ويرسل لك الواجبات. يتغيّر تلقائياً بعد أن يضيفك.</div>${cd?`<div class="tcCd" role="button" onclick="cp('${cd}')">${cd}</div><div class="row" style="flex-wrap:nowrap"><button type="button" class="g" style="flex:1" onclick="cp('${cd}')">${svg('copy')} نسخ الكود</button><button type="button" class="g" style="flex:1" onclick="tcRegen()">${svg('refresh')} كود جديد</button></div>`:'<div class="m" style="text-align:center;padding:18px 0">جارٍ إنشاء كودك…</div>'}</div>`;
 const ms=M.map(l=>{const pend=tqOpen(l).length,nw=tqAsNew(l);return `<div class="tqSt" role="button" data-i="${esc(l.id)}" onclick="tcOpen(this.dataset.i)"><div class="tqAv">${esc(tcIn(l.tn))}</div><div style="flex:1;min-width:0"><b>${esc(l.tn||'معلّم')}</b><div class="m">${(l.as||[]).length?pend?pend+' واجب بانتظار إجابتك':'تمت الإجابة على الكل':'لا توجد واجبات بعد'}</div></div>${nw?'<span class="tcBadge">جديد</span>':''}${tqCnt(l)}${pend?`<span class="tcBadge">${pend}</span>`:''}<span class="m">‹</span></div>`}).join('');
 return code+`<div class="tqSec">معلّموني <em>${M.length}</em></div>`+(ms||tqEmp('users','لا يوجد معلّم مرتبط بعد','أعطِ كودك لمعلّمك ليضيفك'))}
const tcOpen=i=>{tqSTb='hw';if(tcOp==i)tcSnS(i);tcOp=tcOp==i?null:i;if(tcOp)tcSnS(i);draw()};
function tcAsPanel(l){const all=(l.as||[]).slice().reverse(),g={open:[],rev:[],done:[]};all.forEach(a=>{const k=hwKind(l,a);g[k=='todo'?'open':k=='sent'?'rev':'done'].push(a)});g.open.sort(hwByDue);g.rev.sort((x,y)=>((tcSt(l,x.id).v===0?0:1)-(tcSt(l,y.id).v===0?0:1))||((tcSt(l,y.id).sent||0)-(tcSt(l,x.id).sent||0)));g.done.sort((x,y)=>((y.fb||{}).t||0)-((x.fb||{}).t||0));
 const late=g.open.filter(a=>a.d&&a.d<tqTd()).length,cur=hwF.t,nw=hwNew===null?!all.length:hwNew,em={open:['clipcheck','لا توجد واجبات مفتوحة','اضغط «واجب جديد» لإرسال واجب'],rev:['check','لا شيء بانتظار تقييمك','ستظهر هنا واجبات الطالب بعد إرسالها'],done:['grad','لا واجبات مُقيَّمة بعد','']};
 const FORM=`<div class="tqCard"><b>✏️ تفاصيل الواجب</b><input id="tct" oninput="tcDraft.t=this.value" placeholder="مثال: حفظ صفحة 50" maxlength="200" value="${esc(tcDraft.t)}"><div class="tqLb">موعد التسليم</div><input id="tcd" onchange="tcDraft.d=this.value" type="date" value="${esc(tcDraft.d)}"><div class="tqAt"><button type="button" class="g" onclick="tcPick(tcAddPend)">${svg('camera')} إرفاق صورة${tcPend.length?' ('+tcPend.length+')':''}</button><button type="button" class="g" onclick="tcRecord(u=>tcAddPend([u]))">${svg('mic')} تسجيل</button></div><label class="tqTg"><input type="checkbox" id="tcall" ${tcDraft.all?'checked':''}><span>إرسال لجميع طلابي</span></label>${(()=>{const o=tcL.filter(x=>x.r=='t'&&!x.off&&x.id!=l.id),sl=tcDraft.sel||[];return o.length?`<div class="tqLb">أو أرسله أيضاً لطلاب محددين</div><div class="tqPk">${o.map(x=>`<button type="button" class="tqPkB ${sl.includes(x.id)?'on':''}" data-i="${esc(x.id)}" onclick="tcSelTg(this.dataset.i)">${esc(x.sn||'طالب')}</button>`).join('')}</div>`:''})()}${tcPend.length?`<div class="tcIm">${tcPend.map((u,k)=>`<div class="tcTh"><span class="tcC">${u.startsWith('data:image')?`<img alt="" src="${u}">`:'🎙️'}</span><span class="tcX" onclick="tcPendRm(${k})">✕</span></div>`).join('')}</div>`:''}<button type="button" class="tqGo" data-i="${esc(l.id)}" onclick="tcAs(this.dataset.i)">إرسال الواجب</button></div>`;
 return `<div class="hwAdd" role="button" onclick="hwNew=${!nw};draw()"><b>＋ واجب جديد</b><span class="hwCv">${nw?'▴':'▾'}</span></div>${nw?FORM:''}`+hwTabs([['open','مفتوحة',g.open.length,late?late+' متأخر':''],['rev','للتقييم',g.rev.length,''],['done','مُقيَّمة',g.done.length,'']],cur,'hwSetT')+(g[cur].length?g[cur].map(a=>hwCardT(l,a,cur)).join(''):tqEmp(...em[cur]))}

function tqTList(){const T=tcL.filter(x=>x.r=='t'&&!x.off),rk={no:0,wa:1,ok:2};T.sort((a,b)=>rk[tqSt(a)]-rk[tqSt(b)]);
 const act=T.filter(l=>tqSt(l)=='ok').length,need=T.reduce((a,l)=>a+tqRev(l)+tqLate(l),0);
 const kp=`<div class="tqKp tq3"><div><b>${T.length}</b><span>طلابي</span></div><div><b style="color:var(--ok)">${act}</b><span>نشطون</span></div><div><b style="color:var(--${need?'wa':'ok'})">${need}</b><span>تحتاج متابعتك</span></div></div>`;
 const add=`<div class="tqCard"><b>إضافة طالب</b><div class="m">اطلب من الطالب كود الربط من صفحته (أنا طالب).</div><div class="tqCode"><input id="tcc" placeholder="كود الطالب" maxlength="6" dir="ltr" autocapitalize="characters"><button type="button" onclick="tcJoin()">ربط</button></div></div>`;
 const rows=T.map(l=>{const nm=l.sn||'طالب',s=l.sum,st=tqSt(l),mx=s?Math.max(1,...s.wk):1,lt=tqLate(l),rv=tqRev(l),op=tqOpen(l).length;
  return `<div class="tqSt" role="button" data-i="${esc(l.id)}" onclick="tcSnS(this.dataset.i);tcSel=this.dataset.i;tcTb=tcFirst(this.dataset.i);draw()"><div class="tqAv ${st}">${esc(tcIn(nm))}</div><div style="flex:1;min-width:0"><b>${esc(nm)}</b><div class="m">${s?'🔥 '+s.st+' • '+tqAgo(s.last):'لم يبدأ بعد'}</div><div class="tqTg2">${lt?`<span class="tqPl no">${lt} متأخر</span>`:''}${rv?`<span class="tqPl wa">${rv} بانتظار ردّك</span>`:''}${op&&!lt?`<span class="tqPl">${op} مفتوح</span>`:''}</div></div>${s?`<div class="tqSp">${s.wk.map(v=>`<i style="height:${Math.max(4,v/mx*24)}px"></i>`).join('')}</div>`:''}${tqAsNew(l)?`<span class="tcBadge">${tqAsNew(l)} جديد</span>`:''}${tqCnt(l)}<span class="m">‹</span></div>`}).join('');
 return kp+add+`<div class="tqSec">طلابي <em>${T.length}</em></div>`+(rows||tqEmp('users','لا يوجد طلاب بعد','أضف أول طالب بكوده'))}
function tcPage(){tcChWant=null;setTimeout(tcHyd,80);setTimeout(tcChSync,90);
 if(!fbOK||!fu)return tqHd('المعلّم والطلاب',"go('home')")+tqEmp('lock','سجّل الدخول أولاً','لاستخدام ميزة المعلّم والطلاب');
 if(Date.now()-tcAt>3e4){tcAt=Date.now();const sg=JSON.stringify(tcL);tcLoad().then(()=>{const ch=sg!==JSON.stringify(tcL);if(tcCode()&&tcL.some(l=>l.r=='s'&&l.code==tcCode()))tcEns=0;tcPub(tcPd?0:(tcPd=1));if((ch||!tcEns)&&tab=='tc'){const a=document.activeElement;if(!(a&&/INPUT|TEXTAREA/.test(a.tagName))&&![...document.querySelectorAll('audio')].some(x=>!x.paused))draw()}})}
 const seg=tqSeg([['s','أنا طالب','user'],['t','أنا معلّم','users']],tcM,'tqSetM');
 if(tcM=='t'){const sel=tcG(tcSel);if(sel&&sel.r=='t'&&!sel.off)return tqHd('ملف الطالب',"tqBack()")+tcStu(sel);return tqHd('المعلّم والطلاب',"go('home')")+seg+tqTList()}
 if(!tcEns&&tcM=='s'){tcEns=1;tcEnsure().then(()=>{if(tab=='tc')draw()})}
 const op=tcG(tcOp);if(op&&op.r=='s'&&!op.off)return tqHd('معلّمي',"tqBack()")+tqStDet(op);
 return tqHd('المعلّم والطلاب',"go('home')")+seg+tcStuPage()}




(function(){const s=document.createElement('style');s.textContent=`
#mbtn{position:relative}#mbtn.hasdot2::after{content:"";position:absolute;top:1px;inset-inline-end:0;width:12px;height:12px;border-radius:50%;background:#e53935;border:2px solid var(--bg)}.dr a .mdot{display:inline-block;vertical-align:middle;width:10px;height:10px;border-radius:50%;background:#e53935;margin-inline-start:8px}
.tqEm{font-style:normal;min-width:22px;height:22px;padding:0 7px;border-radius:11px;background:var(--no);color:#fff;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
.tqTabs em.r{background:var(--no)}
.tqBd{display:inline-flex;align-items:center;gap:4px;background:var(--no);color:#fff;border-radius:14px;padding:3px 9px;font-size:12.5px;font-weight:700}.tqBd .ic{width:14px;height:14px}
.tqIb{width:44px;height:44px;border-radius:50%;padding:0;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--pri) 12%,transparent);color:var(--pri)}.tqIb .ic{width:22px;height:22px}
.tqMg .tcIm{margin:2px 0 4px}.tqMg .tcTh{width:180px;height:180px;border-radius:14px}.tqMg .tcTh.tcAu{width:230px;max-width:100%;height:auto;background:none}.tqMg audio{width:100%}
`;document.head.appendChild(s)})();
const tqMW={};let tqLW=null,tqLs=[],tqLt=[],tqU='';
const tqCSG=()=>{try{return JSON.parse(localStorage.getItem('tcChSeen')||'{}')}catch(e){return{}}};
const tqCSS=(i,t)=>{try{const o=tqCSG();o[i]=Math.max(o[i]||0,t||0);localStorage.setItem('tcChSeen',JSON.stringify(o))}catch(e){}};
const tqUn=l=>{if(!fu||l.off)return 0;const sn=tqCSG()[l.id]||0;return(tcMsgs[l.id]||[]).filter(m=>m.u!=fu.uid&&(m.c||0)>sn).length};
const tqSeen=id=>{tqCSS(id,(tcMsgs[id]||[]).filter(m=>m.u!=fu.uid).reduce((a,m)=>Math.max(a,m.c||0),0));tqNavDots()};
const tqCnt=l=>{const n=tqUn(l);return n?`<span class="tqBd" aria-label="رسائل جديدة">${svg('chat')}${n}</span>`:''};
const tqBusy=()=>{const a=document.activeElement;return !!(a&&/INPUT|TEXTAREA/.test(a.tagName))||[...document.querySelectorAll('audio')].some(x=>!x.paused)};
function tqNote(){try{if(!fbOK||!fu)return 0;let n=0;tcL.forEach(l=>{if(l.off)return;n+=tqUn(l);if(!(tab=='tc'&&((tcSel==l.id&&tcTb=='as')||(tcOp==l.id&&tqSTb=='hw'))))n+=tqAsNew(l)});return n}catch(e){return 0}}
function tqNavDots(){try{const m=document.getElementById('mbtn');if(m)m.classList.toggle('hasdot2',tqNote()>0)}catch(e){}}
{const _d=draw;draw=function(){const r=_d.apply(this,arguments);tqNavDots();return r}}
const tqBack=()=>{const i=tcM=='t'?tcSel:tcOp;if(i)tcSnS(i);if(tcM=='t')tcSel=null;else tcOp=null;draw()};
function tqMsgUpd(id){tqNavDots();const b=document.getElementById('tcMsgs');if(tab=='tc'&&tcChId===id&&b){b.innerHTML=tcMsgsH(id);b.scrollTop=b.scrollHeight;tcHyd();tqSeen(id)}else if(tab=='tc'&&!tqBusy())draw()}
function tqMWatch(){const ids=new Set(tcL.filter(l=>!l.off).map(l=>l.id));
 Object.keys(tqMW).forEach(id=>{if(!ids.has(id)){try{tqMW[id]()}catch(e){}delete tqMW[id];delete tcMsgs[id]}});
 ids.forEach(id=>{if(tqMW[id])return;try{tqMW[id]=fs.collection('links').doc(id).collection('files').where('k','==','m').onSnapshot(sn=>{tcMsgs[id]=sn.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(a.c||0)-(b.c||0));tcChE=0;tqMsgUpd(id)},e=>{dbg(e);tcChE=1;const b=document.getElementById('tcMsgs');if(b&&tcChId===id)b.innerHTML=tcMsgsH(id)})}catch(e){dbg(e)}})}
function tqStop(){(tqLW||[]).forEach(f=>{try{f()}catch(e){}});tqLW=null;Object.keys(tqMW).forEach(k=>{try{tqMW[k]()}catch(e){}delete tqMW[k]});tcMsgs={};tqLs=[];tqLt=[];tcL=[];tqU='';tqNavDots()}
function tqLinks(){tcL=[...tqLs,...tqLt];tqMWatch();tqNavDots();if(tab=='tc'&&!tqBusy())draw()}
function tqBoot(){try{if(!fbOK)return;if(!fu){if(tqLW)tqStop();return}if(tqLW&&tqU==fu.uid)return;if(tqLW)tqStop();tqU=fu.uid;
 const mk=(f,r)=>fs.collection('links').where(f,'==',fu.uid).onSnapshot(sn=>{const a=sn.docs.map(d=>Object.assign({id:d.id,r},d.data()));if(r=='s')tqLs=a;else tqLt=a;tqLinks()},e=>dbg(e,'tqL'));
 tqLW=[mk('s','s'),mk('t','t')]}catch(e){dbg(e)}}
setInterval(tqBoot,4000);setTimeout(tqBoot,1500);
const tcChClose=()=>{tcChId=null};
function tcChSync(){tcChId=(tab=='tc'&&tcChWant)?tcChWant:null;const b=document.getElementById('tcMsgs');if(tcChId&&b){b.scrollTop=b.scrollHeight;tqSeen(tcChId)}}
async function tqChFile(i,us){const l=tcG(i);if(!l)return;try{toast('جارٍ الإرسال…');for(const u of us){const f=await tcUp(i,u,l.r);const id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);await fs.collection('links').doc(i).collection('files').doc(id).set({k:'m',d:'@'+f,u:fu.uid,o:l.r,x:'',c:Date.now()})}}catch(e){tcErr(e)}}
const tqChPhoto=i=>tcPick(us=>tqChFile(i,us)),tqChVoice=i=>tcRecord(u=>tqChFile(i,[u]));
async function tcChDel(i){try{const c=fs.collection('links').doc(i).collection('files'),q=await c.where('k','==','m').get();await Promise.all(q.docs.map(async d=>{const v=d.data().d;if(typeof v=='string'&&v[0]=='@')await c.doc(v.slice(1)).delete().catch(dbg);return d.ref.delete().catch(dbg)}))}catch(e){dbg(e)}}
function tcMsgsH(id){const M=tcMsgs[id];if(tcChE)return tqEmp('alert','تعذّر تحميل المحادثة','تأكد من الاتصال وصلاحيات Firestore');if(!M)return tqEmp('hourglass','جارٍ التحميل…');if(!M.length)return tqEmp('chat','ابدأ المحادثة','اكتب رسالة أو أرسل صورة أو تسجيلاً صوتياً');
 let last='';return M.map(m=>{const dd=new Date(m.c||0),k=ymd(dd),sep=k!=last?(last=k,`<div class="tqDs">${k==tqTd()?'اليوم':esc(dd.toLocaleDateString(S.lang=='en'?'en-US':'ar',{day:'numeric',month:'long'}))}</div>`):'',at=typeof m.d=='string'&&m.d[0]=='@'?tcThs(id,[m.d.slice(1)]):'';return sep+`<div class="tqMg ${m.u==fu.uid?'me':'ot'}">${at}${m.x?`<div>${esc(m.x)}</div>`:''}<small>${esc(dd.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}))}${m.u==fu.uid?`<span class="tqMx" role="button" aria-label="حذف الرسالة" data-i="${esc(id)}" data-m="${esc(m.id)}" onclick="tcMsgDelAsk(this.dataset.i,this.dataset.m)">${svg('trash')}</span>`:''}</small></div>`}).join('')}
function tcChatH(l){tcChWant=l.id;const nm=(l.r=='t'?l.sn:l.tn)||'',d=`data-i="${esc(l.id)}"`;return `<div class="tqCh"><div class="tqChH"><div class="tqAv sm">${esc(tcIn(nm))}</div><b>${esc(nm)}</b></div><div id="tcMsgs" class="tqMs">${tcMsgsH(l.id)}</div><div class="tqCp"><button type="button" class="tqIb" aria-label="إرسال صورة" ${d} onclick="tqChPhoto(this.dataset.i)">${svg('camera')}</button><button type="button" class="tqIb" aria-label="تسجيل صوتي" ${d} onclick="tqChVoice(this.dataset.i)">${svg('mic')}</button><textarea id="tcmi" rows="1" placeholder="اكتب رسالة…" maxlength="1000" autocomplete="off" ${d} oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,120)+'px'" onkeydown="if(event.key=='Enter'&&!event.shiftKey){event.preventDefault();tcChSend(this.dataset.i)}"></textarea><button type="button" class="tqSnd" aria-label="إرسال" ${d} onclick="tcChSend(this.dataset.i)">${svg('send')}</button></div></div>`}
function tcWdT(s){const w=s&&s.wd;if(!w)return tqEmp('hourglass','لا توجد خطة حفظ','لم يضع الطالب خطة ورد بعد');
 const R=(p,z)=>`<div class="wxr0"><svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="42" r="36" fill="none" stroke="var(--bd)" stroke-width="9"/><circle cx="42" cy="42" r="36" fill="none" stroke="var(--pri)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(226.2*p/100).toFixed(1)} 226.2" transform="rotate(-90 42 42)"/></svg><b>${p}%</b></div>`;
 return `<div class="tqCard"><b>📖 الجزء الذي يحفظه</b>${w.j?`<div class="row" style="flex-wrap:nowrap;gap:14px;align-items:center;margin-top:10px">${R(w.jp)}<div><div style="font-size:18px;font-weight:800">الجزء ${w.j}</div><div class="m">${w.fin?'أتمّه ✓':'وصل إلى صفحة '+w.a}</div><div class="m">حفظ ${wrdPg(w.d)} من ${wrdPg(w.L)} صفحة</div></div></div>${w.fin?'':`<div class="m" style="margin-top:8px">ورد اليوم: صفحة ${w.a}${w.b!=w.a?' إلى '+w.b:''} • أنجز ${wrdTxt(w.dl)} من ${wrdTxt(w.dy)}</div>`}`:'<div class="m" style="margin-top:8px">لم يحدد جزءاً بعد</div>'}</div>
 <div class="tqCard"><b>🕌 إنجاز حفظ القرآن</b><div style="background:var(--bd);border-radius:10px;height:12px;margin-top:10px;overflow:hidden"><div style="width:${w.pct}%;height:100%;background:var(--pri)"></div></div><div class="m" style="margin-top:6px">${w.pct}% من القرآن</div></div>`}
function tcStu(l){const s=l.sum,nm=l.sn||'طالب',st=tqSt(l),nop=tqOpen(l).length,un=tqUn(l);
 const top=`<div class="tqPf"><div class="tqAv">${esc(tcIn(nm))}</div><div style="flex:1;min-width:0"><b>${esc(nm)}</b><div class="tqSub"><i class="tqDot ${st}"></i>${s?'آخر نشاط: '+tqAgo(s.last):'لم يرسل تقدمه بعد'}</div></div><button type="button" data-i="${esc(l.id)}" onclick="tcUnAsk(this.dataset.i)">فصل</button></div>`;
 const T=[['pr','الصلاة','moon'],['qy','قيام الليل','moon'],['as','الواجبات','clipcheck'],['ch','المحادثة','chat'],['lg','المراجعة','book'],['jz','الأجزاء','grid'],['wd','الورد','book'],['ov','نظرة عامة','chart']];
 const tcLk=k=>['pr','qy','lg','jz','ov','ch','wd'].includes(k)&&!tcPmOn(l,k);T.sort((a,b)=>tcLk(a[0])-tcLk(b[0]));
 const tabs=`<div class="tqTabs">${T.map(([k,t,ic])=>`<button type="button" class="${tcTb==k?'on':''}" onclick="tqSetTb('${k}')">${svg(ic)}${t}${k=='as'&&tqAsNew(l)&&tcTb!='as'?`<em class="r">${tqAsNew(l)}</em>`:k=='as'&&nop?`<em>${nop}</em>`:''}${k=='ch'&&un&&tcTb!='ch'&&tcPmOn(l,'ch')?`<em class="r">${un}</em>`:''}${['pr','qy','lg','jz','ov','ch','wd'].includes(k)&&!tcPmOn(l,k)?' 🔒':''}</button>`).join('')}</div>`;
 let body;if(['pr','qy','lg','jz','ov','ch','wd'].includes(tcTb)&&!tcPmOn(l,tcTb))body=tqEmp('lock','أخفى الطالب هذا القسم','يظهر لك فقط إذا سمح الطالب بذلك من إعدادات الخصوصية عنده');else if(tcTb=='ch')body=tcChatH(l);else if(tcTb=='as'){body=tcAsPanel(l);tqAsView(l)}else if(!s)body=tqEmp('hourglass','لم يبدأ التتبّع بعد','يظهر تقدّم الطالب بعد فتحه التطبيق');else body=tcTb=='wd'?tcWdT(s):tcTb=='ov'?tqOv(l):tcTb=='pr'?tcPrT(s):tcTb=='qy'?tcQyT(s):tcTb=='lg'?tcLgT(s):tcJzT(s);
 return tcNavH(l)+top+tabs+body}

const tcMsgDelAsk=(i,m)=>ask('حذف هذه الرسالة؟',()=>tcMsgDel(i,m));
async function tcMsgDel(i,mid){const m=(tcMsgs[i]||[]).find(x=>x.id==mid);if(!m||m.u!=fu.uid)return;try{await fs.collection('links').doc(i).collection('files').doc(mid).delete();if(typeof m.d=='string'&&m.d[0]=='@')tcFDel(i,[m.d.slice(1)]);tcMsgs[i]=(tcMsgs[i]||[]).filter(x=>x.id!=mid);const b=document.getElementById('tcMsgs');if(b)b.innerHTML=tcMsgsH(i);toast('حُذفت الرسالة')}catch(e){tcErr(e)}}
async function tcChSend(i){const l=tcG(i),el=document.getElementById('tcmi');if(!l||!el)return;const x=el.value.trim().slice(0,1000);if(!x)return;el.value='';el.style.height='';const id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);try{await fs.collection('links').doc(i).collection('files').doc(id).set({k:'m',d:'',u:fu.uid,o:l.r,x,c:Date.now()})}catch(e){el.value=x;tcErr(e)}}

function acct(){
 if(!fbOK)return '<b>الحساب والمزامنة</b><p class="m">المزامنة السحابية غير مفعّلة في هذه النسخة. تعمل فقط على نسخة GitHub.</p>';
 return `<button type="button" class="g" onclick="aGoogle()" style="width:100%;margin:0 0 8px"><b>G</b> الدخول بحساب Google</button><div class="m" style="text-align:center">أو بالبريد / اسم المستخدم وكلمة المرور</div><input id="ae" type="text" placeholder="البريد الإلكتروني أو اسم المستخدم" dir="ltr" autocapitalize="off"><input id="au" type="text" placeholder="اسم المستخدم (عند إنشاء حساب جديد)" dir="ltr" autocapitalize="off"><input id="ap" type="password" placeholder="كلمة المرور (6 أحرف على الأقل)" dir="ltr"><div class="row"><button type="button" onclick="aIn()" style="flex:1">دخول</button><button type="button" class="g" onclick="aUp()" style="flex:1">إنشاء حساب</button></div><button type="button" class="g" onclick="aRs()" style="width:100%;margin-top:6px">نسيت كلمة المرور</button>`}
function danger(){return fu?`<p class="m">يحذف حسابك وبياناتك السحابية نهائياً.</p><button type="button" class="r" style="width:100%" onclick="ask('حذف حسابك وكل بياناتك نهائياً؟ لا يمكن التراجع.',delAcc,'نعم، احذف حسابي')">حذف الحساب</button>`:`<p class="m">يحذف كل بياناتك المحفوظة في هذا الجهاز.</p><button type="button" class="r" style="width:100%" onclick="ask('حذف كل بياناتك من هذا الجهاز؟',wipe,'نعم، احذف')">حذف بياناتي من الجهاز</button>`}
function wipe(){S=EMPTY();clearTimeout(idbT);idb.del('S').catch(()=>{});try{localStorage.removeItem('qmrm')}catch(e){dbg(e)}go('home')}
async function delAcc(){const uid0=fu.uid;accQuiet=1;
 try{await tcCleanup()}catch(x){dbg(x)}try{const un=prof().user;if(un){try{await fs.collection('usernames').doc(un).delete()}catch(x){dbg(x)}}await fs.collection('users').doc(fu.uid).delete();await fu.delete()}
 catch(e){accQuiet=0;tab='se';draw();sync(e.code=='auth/requires-recent-login'?'⚠️ لأمانك: سجّل الخروج ثم ادخل من جديد وأعد حذف الحساب':'⚠️ تعذّر الحذف ('+(e.code||e.message)+')');return}
 accRemove(uid0);const o=accNext();
 if(o){accQuiet=0;await accSwitch(o.uid,true);return}
 fa=firebase.auth();fs=firebase.firestore();fu=null;wipe();accQuiet=0;if(!awG()){awMode='in';awShow()}}
const TA={tcUnS:()=>tcUnS(),delAcc:()=>delAcc(),wipe:()=>wipe(),nbDelB:()=>nbDelB()};
function typedAsk(t,m,fn){$('#sh').innerHTML=shW(`<b>${t}</b><div class="m" style="margin:6px 0">${m}</div><div class="m">اكتب كلمة (تأكيد) للمتابعة:</div><input id="tac" placeholder="تأكيد" autocomplete="off"><div id="tam" class="m" style="color:var(--bad)"></div><button type="button" class="r" onclick="typedDo('${fn}')">${t}</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function typedDo(fn){if(!isConf($('#tac').value)){$('#tam').textContent='اكتب كلمة: تأكيد';return}$('#sh').innerHTML='';TA[fn]()}
let awMode='in';const awV={e:'',u:''};
const awG=()=>{try{return localStorage.getItem('qmrm_guest')==='1'}catch(e){return false}};
const awGv=id=>{const e=document.getElementById(id);return e?String(e.value||''):''};
const AWI={mail:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#3b3b55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>',
 user:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#3b3b55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
 lock:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#3b3b55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4" fill="#3b3b55"/></svg>',
 eye:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#3b3b55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
 g:'<svg viewBox="0 0 48 48" width="22" height="22"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 7l7.2 5.6c4.3-4 6.8-9.9 6.8-17.1z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.2-5.6c-2 1.4-4.6 2.2-8.7 2.2-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>'};
const awLogo='<svg viewBox="0 0 64 64" width="58" height="58"><path d="M32 18c-5-4-13-5-22-4v32c9-1 17 0 22 4 5-4 13-5 22-4V14c-9-1-17 0-22 4Z" style="fill:var(--gold)"/><path d="M32 18v32" stroke="currentColor" stroke-width="2.2" opacity=".55"/><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".55"><path d="M38 24h10M38 30h10M38 36h10"/></g></svg>';
function awSplash(){window.qSplHold=1}
function awHide(){const a=document.getElementById('aw');if(a){a.style.display='none';a.innerHTML=''}try{window.qSplRel&&window.qSplRel()}catch(e){}}
function awKeep(){awV.e=awGv('awe');awV.u=awGv('awu')}
function awShow(){const a=document.getElementById('aw');if(!a)return;const up=awMode=='up',en=S.lang=='en';a.style.display='block';try{window.qSplRel&&window.qSplRel()}catch(e){}
 a.innerHTML=`<div class="awb"><div class="awlogo">${awLogo}</div><h1>مُثبِّت القرآن</h1><div class="awcard"><h2>${up?'إنشاء حساب':'تسجيل الدخول'}</h2>
 <div class="awf"><input id="awe" type="text" dir="ltr" autocapitalize="off" autocomplete="username" placeholder="${up?'البريد الإلكتروني':'البريد الإلكتروني أو اسم المستخدم'}" value="${esc(awV.e)}" oninput="awV.e=this.value"><span class="awi">${AWI.mail}</span></div>
 ${up?`<div class="awf"><input id="awu" type="text" dir="ltr" autocapitalize="off" placeholder="اسم المستخدم (إنجليزي)" value="${esc(awV.u)}" oninput="awV.u=this.value"><span class="awi">${AWI.user}</span></div>`:''}
 <div class="awf"><input id="awp" type="password" dir="ltr" autocomplete="${up?'new-password':'current-password'}" placeholder="كلمة المرور" onkeydown="if(event.key==='Enter')${up?'awUp()':'awIn()'}"><span class="awi">${AWI.lock}</span><span class="awey" onclick="awEye()">${AWI.eye}</span></div>
 ${up?`<div class="awf"><input id="awp2" type="password" dir="ltr" autocomplete="new-password" placeholder="تأكيد كلمة المرور"><span class="awi">${AWI.lock}</span></div>`:''}
 <div id="awm" class="awm">${esc(sm||'')}</div>
 <button type="button" class="awbtn" onclick="${up?'awUp()':'awIn()'}">${up?'إنشاء حساب':'تسجيل الدخول'}</button>
 <div class="awor"><span>أو</span></div>
 <button type="button" class="awg" onclick="awGoogle()">${AWI.g}<span>الدخول بحساب Google</span></button>
 <div class="awl">${up?'<span></span>':'<a onclick="awRs()">نسيت كلمة المرور</a>'}<a onclick="awSet('${up?'in':'up'}')">${up?'لدي حساب':'إنشاء حساب'}</a></div></div>
 <div class="awfoot">${awAdd?'<a onclick="accCancelAdd()">إلغاء</a>':'<a onclick="awGuest()">المتابعة بدون حساب</a>'}<a onclick="setLang('${en?'ar':'en'}')">🌐 ${en?'العربية':'English'}</a></div></div>`}
function awSet(m){awKeep();awMode=m;sync('');awShow()}
function awEye(){const i=document.getElementById('awp');if(i)i.type=i.type==='password'?'text':'password'}
async function awIn(){await doIn(awGv('awe').trim(),awGv('awp'))}
async function awUp(){if(awGv('awp')!==awGv('awp2')){sync('⚠️ كلمتا المرور غير متطابقتين');return}await doUp(awGv('awe').trim(),awGv('awu').trim().toLowerCase(),awGv('awp'))}
async function awRs(){await doRs(awGv('awe').trim())}
async function awGoogle(){await aGoogle()}
function awGuest(){try{localStorage.setItem('qmrm_guest','1')}catch(e){dbg(e)}awHide();if(tab=='se')go('home')}
/* الصق هنا Web client ID من: Firebase > Authentication > Sign-in method > Google > Web SDK configuration */
const GCID='353485701859-rk57jeo543fsn0rs5sk9vjpildm1mta3.apps.googleusercontent.com';
let gsiP=null;
function gUnstick(){if(!busy)return;setTimeout(()=>{if(busy&&!fu){busy=0;sync('')}},1800)}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')gUnstick()});window.addEventListener('focus',gUnstick);
function gsiLoad(){return gsiP||(gsiP=new Promise((ok,no)=>{if(window.google&&google.accounts&&google.accounts.id)return ok();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=ok;s.onerror=()=>no(new Error('gsi'));document.head.appendChild(s)}))}
async function gPopup(){const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await fa.signInWithPopup(p)}
let got=0;
async function fedcmTry(){
 if(!('IdentityCredential' in window)||!navigator.credentials)return null;
 const t0=Date.now();
 try{const c=await navigator.credentials.get({mediation:'required',identity:{mode:'active',providers:[{configURL:'https://accounts.google.com/gsi/fedcm.json',clientId:GCID,params:{response_type:'id_token',scope:'email profile openid'}}]}});
  return c&&c.token?{token:c.token}:null}
 catch(e){return{cancel:Date.now()-t0>1500}}}
async function aGoogle(){if(busy)return;busy=1;got=0;sync('⏳ جارٍ فتح حسابات Google...');
 const fin=()=>{busy=0};
 if(typeof libNat=='function'&&libNat()){try{const r=await libNat().googleSignIn({clientId:GCID});await fa.signInWithCredential(firebase.auth.GoogleAuthProvider.credential(r.idToken));sync('✅ تم تسجيل الدخول')}catch(e){sync('');if(!(e&&(e.code==='cancelled'||/cancel/i.test(String(e.message||e))))){try{er(e)}catch(x){}toast('تعذّر الدخول: '+String((e&&e.message)||e).slice(0,140))}}return fin()}
 try{
  if(!GCID){await gPopup();sync('✅ تم تسجيل الدخول');return fin()}
  /* الوضع المباشر (FedCM active) كان يفتح نافذة جوجل بخطأ response_type، لذلك نبدأ بنافذة اختيار الحساب العادية ثم نرجع للنافذة المنبثقة المجرّبة */
  await gsiLoad();
  google.accounts.id.initialize({client_id:GCID,use_fedcm_for_prompt:true,cancel_on_tap_outside:false,auto_select:false,itp_support:true,
   callback:async r=>{got=1;try{await fa.signInWithCredential(firebase.auth.GoogleAuthProvider.credential(r.credential));sync('✅ تم تسجيل الدخول')}catch(e){er(e)}fin()}});
  google.accounts.id.prompt(async n=>{try{
   if(n.isDismissedMoment&&n.isDismissedMoment()){if(n.getDismissedReason()!=='credential_returned'&&!got){sync('');fin()}return}
   if(n.isNotDisplayed()||n.isSkippedMoment()){
    const why=(n.isNotDisplayed()?n.getNotDisplayedReason():n.getSkippedReason())||'';
    if(/user_cancel|tap_outside|cancel_called|flow_restarted/.test(why)){sync('');fin();return}
    await new Promise(r=>setTimeout(r,1500));
    if(got||!busy)return;
    try{await gPopup();sync('✅ تم تسجيل الدخول')}catch(e){er(e)}fin()}
  }catch(e){fin()}});
  setTimeout(fin,20000)
 }catch(e){try{await gPopup();sync('✅ تم تسجيل الدخول')}catch(e2){er(e2)}fin()}}

Object.assign(EN,{'قيام الليل':'Night prayer (Qiyam)','ما يستطيع المعلّم رؤيته':'What the teacher can see','مسموح ✓':'Allowed ✓','ممنوع ✗':'Blocked ✗','أخفى الطالب هذا القسم':'The student hid this section'});

/* كرت الإنجاز كصورة PNG (1080×1350) للمشاركة: بألوان ثيم التطبيق، يُرسم على canvas بلا مكتبات.
   نوعان: كرت طالب (من ملف الطالب، حسب الفترة المعروضة) وكرت قراءة (من نافذة إحصاءات القراءة).
   المواصفة sp = {kicker,title,lines:[..],stats:[{v,l}],foot,icon:'star|trophy|flame|book'} */
const AC_W=1080,AC_H=1350;
let acB=null,acU='',acNm='';
function acMix(h,k){const m=/^#([0-9a-f]{6})$/i.exec(String(h||'').trim());if(!m)return h;const n=parseInt(m[1],16),c=v=>Math.max(0,Math.min(255,Math.round(v*k)));return'#'+[n>>16&255,n>>8&255,n&255].map(v=>c(v).toString(16).padStart(2,'0')).join('')}
function acCol(){const R=getComputedStyle(document.documentElement),g=n=>R.getPropertyValue(n).trim();const a=g('--sp1')||g('--h2')||'#27918a',b=g('--sp2')||g('--h1')||'#156653';return{a,b,c:g('--sp3')||acMix(b,.55),gold:g('--spg')||'#f0b44c'}}
const acIcon=(name,col)=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${IC[name]||IC.star}</svg>`)});
function acStar(x,cx,cy,r){for(let k=0;k<2;k++){x.beginPath();for(let i=0;i<4;i++){const a=Math.PI/2*i+Math.PI/4*k+Math.PI/4,px=cx+r*Math.cos(a),py=cy+r*Math.sin(a);i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.stroke()}}
function acRR(x,l,t,w,h,r){x.beginPath();x.moveTo(l+r,t);x.arcTo(l+w,t,l+w,t+h,r);x.arcTo(l+w,t+h,l,t+h,r);x.arcTo(l,t+h,l,t,r);x.arcTo(l,t,l+w,t,r);x.closePath()}
function acWrap(x,t,w,max){const ws=String(t).split(/\s+/).filter(Boolean),L=[];let cur='';for(const wd of ws){const tt=cur?cur+' '+wd:wd;if(x.measureText(tt).width>w&&cur){L.push(cur);cur=wd}else cur=tt}if(cur)L.push(cur);if(L.length>max){L.length=max;L[max-1]=L[max-1].replace(/\s*\S*$/,'')+'…'}return L}
async function acRender(sp){const cv=document.createElement('canvas');cv.width=AC_W;cv.height=AC_H;const x=cv.getContext('2d'),C=acCol(),ff=getComputedStyle(document.body).fontFamily||'sans-serif',en=S.lang=='en';
 try{await Promise.race([Promise.all([document.fonts.load('700 48px '+ff),document.fonts.load('400 32px '+ff)]),new Promise(r=>setTimeout(r,1500))])}catch(e){}
 const F=(w,px)=>`${w} ${px}px ${ff}`;x.direction=en?'ltr':'rtl';x.textAlign='center';x.textBaseline='alphabetic';
 const g=x.createLinearGradient(0,0,AC_W*.35,AC_H);g.addColorStop(0,C.a);g.addColorStop(.55,C.b);g.addColorStop(1,C.c);x.fillStyle=g;x.fillRect(0,0,AC_W,AC_H);
 x.save();x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=2;const s=96;for(let r=0,yy=0;yy<AC_H+s;yy+=s,r++)for(let xx=r%2?s/2:0;xx<AC_W+s;xx+=s)acStar(x,xx,yy,s*.36);x.restore();
 const v=x.createRadialGradient(AC_W/2,AC_H*.42,AC_H*.18,AC_W/2,AC_H*.42,AC_H*.85);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.38)');x.fillStyle=v;x.fillRect(0,0,AC_W,AC_H);
 /* الشارة */
 const bn=hqT('مُثبِّت القرآن','Quran Keeper');x.font=F(700,40);const bw=x.measureText(bn).width,bl=(AC_W-(bw+54))/2;x.save();x.strokeStyle=C.gold;x.lineWidth=3;acStar(x,bl+18,104,18);x.restore();
 x.fillStyle='rgba(255,255,255,.92)';x.textAlign='left';x.fillText(bn,bl+54,118);x.textAlign='center';
 const cy=345;x.beginPath();x.arc(AC_W/2,cy,150,0,Math.PI*2);x.fillStyle='rgba(255,255,255,.10)';x.fill();x.lineWidth=6;x.strokeStyle=C.gold;x.stroke();x.beginPath();x.arc(AC_W/2,cy,128,0,Math.PI*2);x.lineWidth=2;x.strokeStyle='rgba(240,180,76,.4)';x.stroke();
 const ic=await acIcon(sp.icon||'star',C.gold);if(ic)x.drawImage(ic,AC_W/2-80,cy-80,160,160);
 let y=cy+235;x.fillStyle=C.gold;x.font=F(700,46);if(sp.kicker){x.fillText(sp.kicker,AC_W/2,y);y+=34}
 x.fillStyle='#fff';let fs=82,L;do{x.font=F(700,fs);L=acWrap(x,sp.title||'',900,2);fs-=4}while(fs>46&&(L.length>2||L.some(t=>x.measureText(t).width>900)));
 y+=fs+30;L.forEach(t=>{x.fillText(t,AC_W/2,y);y+=fs*1.3});y-=fs*.3;
 x.font=F(400,40);x.fillStyle='rgba(255,255,255,.88)';for(const t of (sp.lines||[]).slice(0,4)){const w=acWrap(x,t,900,2);if(y+54*w.length>950)break;w.forEach(u=>{y+=54;x.fillText(u,AC_W/2,y)})}
 const st=(sp.stats||[]).slice(0,3);if(st.length){const gp=22,w=(900-gp*(st.length-1))/st.length,top=1000,h=170;st.forEach((c,i)=>{const l=(AC_W-900)/2+(en?i:st.length-1-i)*(w+gp);acRR(x,l,top,w,h,28);x.fillStyle='rgba(255,255,255,.12)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.22)';x.stroke();
  x.fillStyle='#fff';x.font=F(700,62);x.fillText(String(c.v),l+w/2,top+82);let lf=30;x.font=F(400,lf);while(lf>20&&x.measureText(c.l).width>w-24){lf-=2;x.font=F(400,lf)}x.fillStyle='rgba(255,255,255,.8)';x.fillText(c.l,l+w/2,top+132)})}
 x.strokeStyle='rgba(240,180,76,.45)';x.lineWidth=2;x.beginPath();x.moveTo(240,1232);x.lineTo(AC_W-240,1232);x.stroke();
 x.fillStyle='rgba(255,255,255,.72)';x.font=F(400,30);x.fillText(sp.foot||ymd(new Date()),AC_W/2,1282);
 return new Promise(r=>cv.toBlob(b=>r(b),'image/png'))}
async function acShare(blob,name){const N=typeof libNat=='function'?libNat():null;
 if(N&&N.cacheBegin&&N.cacheAppend&&N.shareFile&&natIs()){try{const u=new Uint8Array(await blob.arrayBuffer()),r=await N.cacheBegin({id:'ach_'+Date.now(),size:u.length});if(!r.ready)for(let o=0;o<u.length;o+=393216)await N.cacheAppend({path:r.path,data:libU2B(u.subarray(o,o+393216))});await N.shareFile({path:r.path,name,mime:'image/png'});return true}catch(e){dbg(e,'acshare')}}
 try{const f=new File([blob],name,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return true}}catch(e){if(e&&e.name=='AbortError')return true}
 try{dlBlob(new Uint8Array(await blob.arrayBuffer()),name,'image/png');return true}catch(e){dbg(e);return false}}
async function acOpen(sp){toast(hqT('جارٍ تجهيز الكرت…','Preparing the card…'));let b=null;try{b=await acRender(sp)}catch(e){dbg(e,'ac')}
 if(!b){toast(hqT('تعذّر إنشاء الكرت','Could not create the card'));return}
 if(acU)try{URL.revokeObjectURL(acU)}catch(e){}acB=b;acU=URL.createObjectURL(b);acNm='quran-keeper-'+ymd(new Date())+'.png';
 $('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)acClose()"><div class="lbS"><div class="lbSh"><b>${hqT('كرت الإنجاز','Achievement card')}</b></div><img class="acImg" src="${acU}" alt="${hqT('كرت الإنجاز','Achievement card')}"><button type="button" onclick="acGo()">${svg('share')} ${hqT('مشاركة الصورة','Share image')}</button></div></div>`}
function acClose(){$('#sh').innerHTML='';if(acU){try{URL.revokeObjectURL(acU)}catch(e){}acU=''}acB=null}
async function acGo(){if(!acB)return;if(!await acShare(acB,acNm))toast(hqT('تعذّرت المشاركة','Sharing failed'))}
/* كرت الطالب: الفترة المعروضة حالياً في ملفه (hqV.per) */
function acStudent(gid,sid){const g=hqGrp(gid),s=g&&hqStu(g,sid);if(!s)return;const per=hqV.per,x=hqSum(s,per),d=hqPer(s,per),wk=(g.st||[]).map(t=>hqSum(t,'7').pg),mx=Math.max(0,...wk),me=hqSum(s,'7').pg,star=me>0&&me==mx&&!hqV.rv;
 const pl={'1':hqT('اليوم','today'),'7':hqT('هذا الأسبوع','this week'),'30':hqT('هذا الشهر','this month'),all:hqT('في المجمل','in total')}[per]||hqT('خلال الفترة','in this period');
 const lines=[];if(d.S.length)lines.push(d.S.length==1?hqT('أتمّ سورة ','Completed Surah ')+hqSn(d.S[0]):hqT('أتمّ '+d.S.length+' '+hqLb(d.S.length,'s'),'Completed '+d.S.length+' '+hqLb(d.S.length,'s')));
 if(d.J.length)lines.push(d.J.length==1?hqT('أتمّ الجزء ','Completed Juz ')+d.J[0]:hqT('أتمّ '+d.J.length+' '+hqLb(d.J.length,'j'),'Completed '+d.J.length+' '+hqLb(d.J.length,'j')));
 lines.push((hqV.rv?hqT('راجع ','Reviewed '):hqT('أنجز ','Achieved '))+hqN(x.pg,x.ap)+' '+hqLb(x.pg,'p')+' '+pl);if(g.n)lines.push(hqT('المجموعة: ','Group: ')+g.n);
 acOpen({icon:star?'star':(d.S.length||d.J.length)?'trophy':'book',kicker:star?hqT('نجم الأسبوع','Star of the week'):hqT('ما شاء الله','MashaAllah'),title:s.n,lines,
  stats:[{v:Math.round(x.pg*10)/10,l:hqLb(x.pg,'p')},{v:x.sr,l:hqLb(x.sr,'s')},{v:x.nd||x.n,l:hqT('أيام','Days')}],foot:ymd(new Date())})}
/* كرت القراءة الشخصي (من نافذة إحصاءات القراءة) */
function acReading(){const o=rdLoad(),st=rdStreak(o),wk=rdWeek(o),t=rdSecs(o,0);
 acOpen({icon:st>0?'flame':'book',kicker:hqT('ما شاء الله','MashaAllah'),title:st>0?hqT(st+(st==1?' يوم':' أيام')+' متتالية من القراءة',st+'-day reading streak'):hqT('قراءة اليوم','Reading today'),
  lines:[hqT('قرأتُ '+rdDur(wk)+' خلال آخر 7 أيام','I read '+rdDur(wk)+' in the last 7 days')],stats:[{v:rdDur(t),l:hqT('اليوم','Today')},{v:rdDur(wk),l:hqT('آخر 7 أيام','Last 7 days')},{v:rdBest(o),l:hqT('أطول سلسلة','Best streak')}],foot:ymd(new Date())})}

/* قفل التطبيق برمز (4 أو 6 أرقام) + رمز استعادة يُعرض مرة واحدة.
   - قفل للواجهة لمنع من يمسك الجهاز من فتح التطبيق، وليس تشفيراً للبيانات (يُذكر هذا للمستخدم).
   - الرمز لا يُخزَّن أبداً: يُخزَّن فقط PBKDF2-SHA256 (100 ألف دورة) مع ملح عشوائي في localStorage.qmLk
     {on,n:طول الرمز,s:ملح,h:تجزئة,rs,rh:ملح وتجزئة رمز الاستعادة,t:ثوانٍ قبل القفل بعد الخروج,f:محاولات فاشلة,u:وقت انتهاء الحظر}
   - يُقفل عند كل تشغيل بارد، وبعد الخروج من التطبيق لمدة t، وبعد 5 محاولات فاشلة يبدأ حظر متزايد (30 ثانية حتى 15 دقيقة)
   - هذا الملف يُحمَّل قبل ملفات 12-students/12-lib: لذلك تُستعمل remL (من 06) فقط ولا تُستعمل hqT عند الإقلاع */
Object.assign(IC,{lkDel:'<path d="M20 5H9l-7 7 7 7h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z"/><path d="m18 9-6 6M12 9l6 6"/>'});
const LK_K='qmLk',LK_IT=100000;
let lkMode='',lkBuf='',lkTmp='',lkCb=null,lkSetN=4,lkBusy=0,lkPend=null,lkHideT=0,lkTm=0,lkInert=[];
const lkCrypto=()=>!!(window.crypto&&crypto.subtle&&crypto.getRandomValues);
function lkCfg(){try{const o=JSON.parse(localStorage.getItem(LK_K)||'null');return o&&o.on&&o.h&&o.s?o:null}catch(e){return null}}
function lkWrite(o){try{if(o)localStorage.setItem(LK_K,JSON.stringify(o));else localStorage.removeItem(LK_K)}catch(e){dbg(e)}}
const lkHex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const lkRand=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return a};
async function lkHash(p,saltHex){const salt=new Uint8Array(saltHex.match(/../g).map(h=>parseInt(h,16))),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);return lkHex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:LK_IT},k,256))}
function lkNewRc(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=lkRand(8);let s='';for(const x of r)s+=A[x%32];return s}
const lkRcFmt=s=>s.slice(0,4)+'-'+s.slice(4),lkRcNorm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const lkN=()=>lkMode=='new1'||lkMode=='new2'?lkSetN:((lkCfg()||{}).n||4);
const lkWait=()=>{const c=lkCfg();return c&&c.u?Math.ceil((c.u-Date.now())/1000):0};
function lkTitle(){return({unlock:remL('التطبيق مقفل','App locked'),verify:remL('تأكيد الهوية','Confirm it\'s you'),new1:remL('رمز جديد','New code'),new2:remL('تأكيد الرمز','Confirm code'),rc:remL('رمز الاستعادة','Recovery code'),fg:remL('استعادة الدخول','Recover access')})[lkMode]||''}
function lkSub(){return({unlock:remL('أدخل الرمز للمتابعة','Enter your code to continue'),verify:remL('أدخل الرمز الحالي للمتابعة','Enter your current code to continue'),new1:remL('اختر رمزاً من '+lkSetN+' أرقام','Choose a '+lkSetN+'-digit code'),new2:remL('أعد إدخال الرمز نفسه للتأكيد','Enter the same code again to confirm')})[lkMode]||''}
function lkRender(msg){const o=document.getElementById('lk');if(!o)return;const m=lkMode,n=lkN();
 let h=`<div class="lkW"><div class="lkI">${svg('lock')}</div><h2>${lkTitle()}</h2>`;
 if(m=='rc'){const rc=lkPend?lkRcFmt(lkPend.rc):'';
  h+=`<p class="lkS">${remL('احتفظ بهذا الرمز في مكان آمن. هو الطريقة الوحيدة لاستعادة الدخول إن نسيت رمز القفل، ولن يظهر مرة أخرى.','Keep this code somewhere safe. It is the only way to get back in if you forget your lock code, and it will not be shown again.')}</p><div class="lkRc" dir="ltr">${rc}</div><button type="button" class="lkL" onclick="lkCopyRc()">${remL('نسخ الرمز','Copy code')}</button><label class="lkCk"><input type="checkbox" id="lkCk" onchange="document.getElementById('lkOk').disabled=!this.checked"><span>${remL('حفظت رمز الاستعادة','I saved the recovery code')}</span></label><button type="button" class="lkB" id="lkOk" disabled onclick="lkSave()">${remL('تفعيل القفل','Turn on lock')}</button><button type="button" class="lkL" onclick="lkCancel()">${remL('إلغاء','Cancel')}</button>`}
 else if(m=='fg'){h+=`<p class="lkS" id="lkMsg">${msg||remL('أدخل رمز الاستعادة الذي حفظته عند تفعيل القفل. سيُلغى القفل بعدها ويمكنك تفعيله من جديد.','Enter the recovery code you saved when you turned on the lock. The lock will then be removed and you can turn it on again.')}</p><input id="lkRc" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="XXXX-XXXX" onkeydown="if(event.key=='Enter')lkFg()"><button type="button" class="lkB" onclick="lkFg()">${remL('استعادة الدخول','Recover access')}</button><button type="button" class="lkL" onclick="lkBack()">${remL('رجوع','Back')}</button>`}
 else{const keys=[1,2,3,4,5,6,7,8,9].map(d=>`<button type="button" class="lkK" aria-label="${d}" onclick="lkDigit('${d}')">${d}</button>`).join('');
  h+=`<p class="lkS${msg?' er':''}" id="lkMsg" role="status">${msg||lkSub()}</p><div class="lkD" id="lkD" aria-hidden="true">${lkDotsH(n)}</div><div class="lkG" dir="ltr">${keys}<span class="lkK e"></span><button type="button" class="lkK" aria-label="0" onclick="lkDigit('0')">0</button><button type="button" class="lkK" aria-label="${remL('حذف','Delete')}" onclick="lkDel()">${svg('lkDel')}</button></div>`;
  h+=m=='unlock'?(lkCfg()&&lkCfg().rh?`<button type="button" class="lkL" onclick="lkForgot()">${remL('نسيت الرمز؟','Forgot code?')}</button>`:''):`<button type="button" class="lkL" onclick="lkCancel()">${remL('إلغاء','Cancel')}</button>`}
 o.innerHTML=h+'</div>';if(m=='fg'){const i=document.getElementById('lkRc');if(i)setTimeout(()=>i.focus(),50)}
 if(m=='unlock'||m=='verify')lkLoCheck()}
const lkDotsH=n=>Array.from({length:n},(_,i)=>`<i class="${i<lkBuf.length?'on':''}"></i>`).join('');
function lkDots(){const e=document.getElementById('lkD');if(e)e.innerHTML=lkDotsH(lkN())}
function lkMsg(t,er){const e=document.getElementById('lkMsg');if(e){e.textContent=t;e.classList.toggle('er',!!er)}}
function lkLoCheck(){clearInterval(lkTm);lkTm=0;const w=lkWait();if(w<=0)return;const f=()=>{const r=lkWait();if(r<=0){clearInterval(lkTm);lkTm=0;lkMsg(lkSub());return}lkMsg(remL('محاولات كثيرة. حاول بعد '+r+' ثانية','Too many attempts. Try again in '+r+' s'),1)};f();lkTm=setInterval(f,1000)}
function lkShow(mode,cb){if(!lkCrypto())return;lkMode=mode;lkCb=cb||null;lkBuf='';lkTmp='';lkBusy=0;
 let o=document.getElementById('lk');if(!o){o=document.createElement('div');o.id='lk';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',remL('قفل التطبيق','App lock'));document.body.appendChild(o);
  [...document.body.children].forEach(e=>{if(e!==o&&e.tagName!='SCRIPT'&&e.id!='splash'&&!e.inert){e.inert=true;lkInert.push(e)}});document.addEventListener('keydown',lkKeyEv,true)}
 lkRender()}
function lkHide(){const o=document.getElementById('lk');if(o)o.remove();lkInert.forEach(e=>{e.inert=false});lkInert=[];document.removeEventListener('keydown',lkKeyEv,true);lkMode='';lkCb=null;lkBuf='';lkTmp='';lkBusy=0;clearInterval(lkTm);lkTm=0}
function lkKeyEv(e){if(!lkMode)return;const t=e.target;if(t&&(t.tagName=='INPUT'||t.tagName=='BUTTON'&&(e.key=='Enter'||e.key==' ')))return;e.stopImmediatePropagation();
 if(lkMode=='rc'||lkMode=='fg')return;if(/^[0-9]$/.test(e.key)){lkDigit(e.key);e.preventDefault()}else if(e.key=='Backspace'){lkDel();e.preventDefault()}else if(e.key=='Escape'&&lkMode!='unlock')lkCancel()}
function lkDigit(d){if(lkBusy||!(lkMode=='unlock'||lkMode=='verify'||lkMode=='new1'||lkMode=='new2'))return;if((lkMode=='unlock'||lkMode=='verify')&&lkWait()>0)return;const n=lkN();if(lkBuf.length>=n)return;lkBuf+=d;lkDots();if(lkBuf.length==n)setTimeout(lkDone,90)}
function lkDel(){if(lkBusy||!lkBuf)return;lkBuf=lkBuf.slice(0,-1);lkDots()}
async function lkDone(){if(lkBusy||!lkMode)return;lkBusy=1;const m=lkMode,b=lkBuf;
 try{
  if(m=='new1'){lkTmp=b;lkBuf='';lkMode='new2';lkBusy=0;lkRender();return}
  if(m=='new2'){if(b!==lkTmp){lkTmp='';lkBuf='';lkMode='new1';lkBusy=0;lkRender(remL('الرمزان غير متطابقين، حاول من جديد','The codes do not match, try again'));return}
   const s=lkHex(lkRand(16)),rc=lkNewRc(),rs=lkHex(lkRand(16));lkPend={n:b.length,s,h:await lkHash(b,s),rs,rh:await lkHash(rc,rs),rc};lkBuf='';lkTmp='';lkMode='rc';lkBusy=0;lkRender();return}
  const c=lkCfg();if(!c){lkHide();return}
  if((await lkHash(b,c.s))===c.h){c.f=0;c.u=0;lkWrite(c);const cb=lkCb,m0=lkMode;lkHide();if(m0=='unlock'){try{sessionStorage.setItem('qmLkOK','1')}catch(e){}}if(cb)cb();return}
  c.f=(c.f||0)+1;if(c.f>=5)c.u=Date.now()+Math.min(900,30*Math.pow(2,c.f-5))*1000;lkWrite(c);lkBuf='';lkBusy=0;lkRender(remL('الرمز غير صحيح','Incorrect code'));lkLoCheck()
 }catch(e){dbg(e,'lk');lkBusy=0;lkBuf='';if(lkMode)lkRender()}}
function lkForgot(){lkMode='fg';lkBuf='';lkRender()}
function lkBack(){if(lkMode=='fg'){lkMode='unlock';lkRender()}}
function lkCancel(){if(lkMode=='unlock'||!lkMode)return;lkPend=null;lkHide()}
async function lkCopyRc(){if(!lkPend)return;toast(await hqCopyTxt(lkRcFmt(lkPend.rc))?remL('تم نسخ الرمز','Code copied'):remL('تعذّر النسخ','Copy failed'))}
function lkSave(){if(!lkPend||lkMode!='rc')return;const p=lkPend,c=lkCfg();lkPend=null;lkWrite({on:1,n:p.n,s:p.s,h:p.h,rs:p.rs,rh:p.rh,t:c?c.t:60,f:0,u:0});try{sessionStorage.setItem('qmLkOK','1')}catch(e){}lkHide();toast(remL('تم تفعيل القفل','Lock is on'));if(typeof tab!='undefined'&&tab=='se')draw()}
async function lkFg(){const i=document.getElementById('lkRc'),c=lkCfg();if(!i||!c||!c.rh||lkBusy)return;lkBusy=1;const v=lkRcNorm(i.value);let ok=false;try{ok=v.length==8&&(await lkHash(v,c.rs))===c.rh}catch(e){dbg(e,'lk')}lkBusy=0;
 if(ok){lkWrite(null);try{sessionStorage.setItem('qmLkOK','1')}catch(e){}lkHide();toast(remL('أُلغي القفل. يمكنك تفعيله من جديد من الإعدادات','Lock removed. You can turn it on again in Settings'));if(typeof tab!='undefined'&&tab=='se')draw();return}
 lkMsg(remL('رمز الاستعادة غير صحيح','Incorrect recovery code'),1)}
/* دورة الحياة */
function lkResume(){const c=lkCfg();if(!c||lkMode||!lkHideT)return;if(Date.now()-lkHideT>=(c.t||0)*1000)lkShow('unlock')}
document.addEventListener('visibilitychange',()=>{if(document.hidden){lkHideT=Date.now();try{sessionStorage.setItem('qmLkT',String(lkHideT))}catch(e){}}else lkResume()});
window.addEventListener('pagehide',()=>{try{sessionStorage.setItem('qmLkT',String(Date.now()))}catch(e){}});
function lkBoot(){const c=lkCfg();if(!c||!lkCrypto())return;let ok=false;try{const t=+sessionStorage.getItem('qmLkT')||0;ok=!!sessionStorage.getItem('qmLkOK')&&t>0&&Date.now()-t<Math.max(c.t||0,15)*1000}catch(e){}if(!ok)lkShow('unlock')}
/* الإعدادات */
function lkRowL(){const c=lkCfg();return remL('قفل التطبيق','App lock')+(c?` <small class="m">• ${remL('مفعّل','On')}</small>`:'')}
function lkSheet(){if(!lkCrypto()){toast(remL('القفل غير متاح في هذا المتصفح','Lock is not available in this browser'));return}
 const c=lkCfg(),to=[[0,remL('فوراً عند مغادرة التطبيق','As soon as I leave the app')],[60,remL('بعد دقيقة','After 1 minute')],[300,remL('بعد 5 دقائق','After 5 minutes')],[900,remL('بعد 15 دقيقة','After 15 minutes')]];let b;
 if(!c)b=`<div class="m lkNt">${remL('يمنع أي شخص يمسك جهازك من فتح التطبيق دون رمز. هذا قفل للواجهة وليس تشفيراً لبياناتك. ستحصل على رمز استعادة تحفظه في مكان آمن.','Stops anyone holding your device from opening the app without a code. This locks the interface; it does not encrypt your data. You will get a recovery code to keep somewhere safe.')}</div><div class="lkH">${remL('عدد أرقام الرمز','Code length')}</div>${[4,6].map(n=>`<button type="button" class="lbSb ${lkSetN==n?'cur':''}" onclick="lkSetN=${n};lkSheet()">${svg('check')} ${n} ${remL('أرقام','digits')}</button>`).join('')}<button type="button" style="margin-top:14px" onclick="lkStart()">${svg('lock')} ${remL('تفعيل القفل','Turn on lock')}</button>`;
 else b=`<div class="lkH">${remL('القفل تلقائياً','Lock automatically')}</div>${to.map(([s,t])=>`<button type="button" class="lbSb ${(c.t||0)==s?'cur':''}" onclick="lkTO(${s})">${svg('check')} ${t}</button>`).join('')}<div class="lkH"></div><button type="button" class="lbSb" onclick="lkNow()">${svg('lock')} ${remL('قفل الآن','Lock now')}</button><button type="button" class="lbSb" onclick="lkChange()">${svg('edit')} ${remL('تغيير الرمز','Change code')}</button><button type="button" class="lbSb bad" onclick="lkOff()">${svg('unlock')} ${remL('إيقاف القفل','Turn off lock')}</button>`;
 $('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)libSX()"><div class="lbS"><div class="lbSh"><b>${remL('قفل التطبيق','App lock')}</b></div>${b}</div></div>`}
function lkStart(){$('#sh').innerHTML='';lkShow('new1')}
function lkTO(s){const c=lkCfg();if(!c)return;c.t=s;lkWrite(c);lkSheet()}
function lkNow(){$('#sh').innerHTML='';lkShow('unlock')}
function lkChange(){const c=lkCfg();if(!c)return;$('#sh').innerHTML='';lkShow('verify',()=>{lkSetN=c.n||4;lkShow('new1')})}
function lkOff(){if(!lkCfg())return;$('#sh').innerHTML='';lkShow('verify',()=>{lkWrite(null);try{sessionStorage.removeItem('qmLkOK')}catch(e){}toast(remL('أُوقف القفل','Lock turned off'));if(typeof tab!='undefined'&&tab=='se')draw()})}
try{lkBoot()}catch(e){dbg(e,'lkboot')}

/* سجل الحضور السنوي للطالب (صفحة كاملة تُفتح من قسم الحضور في ملف الطالب):
   - 12 شهراً، كل شهر شبكة أيام (السبت أولاً مثل بقية التطبيق) ملوّنة: حاضر أخضر • متأخر برتقالي • بعذر أزرق • غائب أحمر
   - يوم دوام بلا تسجيل (بعد أول تسجيل للطالب) = إطار منقّط • يوم خارج الدوام بلا تسجيل = باهت • المستقبل = باهت وغير قابل للضغط
   - الضغط على يوم يفتح نافذة لتغيير حالته (نفس hqAtSet: الضغط على الحالة الحالية مرة ثانية يزيلها)
   - الحساب يعتمد hqAtOf/hqIsWork نفسها (الطالب الذي سمّع في اليوم يُعدّ حاضراً تلقائياً) والنسبة = (حاضر+متأخر) ÷ (حاضر+متأخر+غائب) */
const AY_WA=['أحد','إثن','ثلا','أرب','خمي','جمع','سبت'];
let ayS=null,ayPulse='';
const ayP2=n=>(n<10?'0':'')+n;
const ayMName=(y,m)=>new Date(y,m,15,12).toLocaleDateString(S.lang=='en'?'en-US':'ar-JO-u-nu-latn',{month:'long'});
/* أول تاريخ فيه بيانات للطالب (تسميع أو حضور مسجّل) أو '' */
function ayStart(g,s){let m='';(s.log||[]).forEach(e=>{if(e&&e.d&&(!m||e.d<m))m=e.d});Object.keys(g.att||{}).forEach(d=>{if(g.att[d]&&g.att[d][s.id]&&(!m||d<m))m=d});return m}
/* بيانات سنة كاملة (دالة نقية): أشهر → أيام، مع العدّادات */
function ayData(g,s,y,td){td=td||ymd(new Date());const ds=new Set((s.log||[]).map(e=>e.d)),C={g,ds:{[s.id]:ds}},st0=ayStart(g,s),M=[],T={p:0,l:0,e:0,a:0,u:0};
 for(let m=0;m<12;m++){const n=new Date(y,m+1,0).getDate(),c={p:0,l:0,e:0,a:0,u:0},D=[];
  for(let k=1;k<=n;k++){const d=y+'-'+ayP2(m+1)+'-'+ayP2(k),f=d>td,o=f?{s:'',auto:0}:hqAtOf(C,s,d),w=hqIsWork(g,d);let cls;
   if(f)cls='f';else if(o.s){cls='s'+o.s;c[o.s]++}else if(w&&st0&&d>=st0){cls='w';if(d<td){c.u++}}else cls='o';
   D.push({d,k,s:o.s,auto:o.auto,w,f,cls:cls+(d==td?' t':'')})}
  M.push({m,n,first:HQ_DO.indexOf(new Date(y,m,1,12).getDay()),c,D});Object.keys(T).forEach(q=>{T[q]+=c[q]})}
 const den=T.p+T.l+T.a;return{y,M,T,rate:den?Math.round((T.p+T.l)/den*100):null}}
function ayMinY(g,s){const m=ayStart(g,s);return m?+m.slice(0,4):new Date().getFullYear()}
/* ===== الشاشة ===== */
function ayOpen(gid,sid,y){const g=hqGrp(gid),s=g&&hqStu(g,sid);if(!s)return;ayS={gid,sid,y:Math.max(ayMinY(g,s),Math.min(new Date().getFullYear(),+y||new Date().getFullYear()))};ayMount()}
function ayMount(){let o=document.getElementById('ay');if(!o){o=document.createElement('div');o.id='ay';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);document.body.classList.add('ayOn')}ayRender(1)}
function ayClose(){const o=document.getElementById('ay');if(o)o.remove();document.body.classList.remove('ayOn');ayS=null}
function ayYr(n){if(!ayS)return;const g=hqGrp(ayS.gid),s=g&&hqStu(g,ayS.sid);if(!s)return;const y=ayS.y+n;if(y<ayMinY(g,s)||y>new Date().getFullYear())return;ayS.y=y;ayRender(1)}
function ayCell(x){const lbl=x.d+' — '+(x.f?'':x.s?hqT(HQ_AS.find(a=>a[0]==x.s)[1],HQ_AS.find(a=>a[0]==x.s)[2]):hqT('بلا تسجيل','Not marked'));
 return x.f?`<span class="ayD ${x.cls}">${x.k}</span>`:`<button type="button" class="ayD ${x.cls}${x.d==ayPulse?' pop':''}" onclick="ayDay('${x.d}')" aria-label="${lbl}">${x.k}</button>`}
function ayRender(sc){const o=document.getElementById('ay');if(!o||!ayS)return;const g=hqGrp(ayS.gid),s=g&&hqStu(g,ayS.sid);if(!s){ayClose();return}
 const old=o.querySelector('.ayB'),top=old?old.scrollTop:0,en=S.lang=='en',cy=new Date().getFullYear(),D=ayData(g,s,ayS.y),T=D.T,miny=ayMinY(g,s),cm=new Date().getMonth();
 const lg=[['sp','حاضر','Present'],['sl','متأخر','Late'],['se','بعذر','Excused'],['sa','غائب','Absent'],['w','بلا تسجيل','Not marked']].map(a=>`<span><i class="ayD ${a[0]}"></i>${hqT(a[1],a[2])}</span>`).join('');
 const months=D.M.map(M=>{const cc=['p','l','e','a'].filter(k=>M.c[k]).map(k=>`<em class="s${k}">${M.c[k]}</em>`).join('');
  return `<section class="ayM" id="aym${M.m}"><div class="ayMh"><b>${esc(ayMName(D.y,M.m))}</b><span class="ayMc">${cc}</span></div><div class="ayW">${HQ_DO.map(w=>`<span>${en?HQ_DNE[w].slice(0,3):AY_WA[w]}</span>`).join('')}</div><div class="ayG">${'<i></i>'.repeat(M.first)}${M.D.map(ayCell).join('')}</div></section>`}).join('');
 o.innerHTML=`<div class="ayH"><button type="button" class="g ayX" aria-label="${hqT('إغلاق','Close')}" onclick="ayClose()">${svg('x')}</button><div class="ayHt"><b>${esc(s.n)}</b><span>${hqT('سجل الحضور السنوي','Yearly attendance')} • ${esc(g.n)}</span></div></div>
 <div class="ayN"><button type="button" class="g ayP pv" aria-label="${hqT('السنة السابقة','Previous year')}"${ayS.y<=miny?' disabled':''} onclick="ayYr(-1)">${svg('chev')}</button><b>${D.y}</b><button type="button" class="g ayP nx" aria-label="${hqT('السنة التالية','Next year')}"${ayS.y>=cy?' disabled':''} onclick="ayYr(1)">${svg('chev')}</button></div>
 <div class="ayB${sc?' mo':''}"><div class="ayS"><span class="hvring" style="--p:${D.rate==null?0:D.rate}"><b>${D.rate==null?'—':D.rate+'%'}</b></span><span class="hvstt"><span class="sp2"><b>${T.p}</b>${hqT('حاضر','Present')}</span><span class="sl"><b>${T.l}</b>${hqT('متأخر','Late')}</span><span class="se"><b>${T.e}</b>${hqT('بعذر','Excused')}</span><span class="sa"><b>${T.a}</b>${hqT('غائب','Absent')}</span></span></div>
 ${T.u?`<div class="ayU">${T.u} ${hqT('يوم دوام بلا تسجيل حضور','class day(s) with no attendance mark')}</div>`:''}<div class="ayLg">${lg}</div>${months}</div>`;
 const b=o.querySelector('.ayB');if(!b)return;if(sc){const t=D.y==cy?document.getElementById('aym'+cm):null;b.scrollTop=t?Math.max(0,t.offsetTop-b.offsetTop-6):0}else b.scrollTop=top}
/* ===== نافذة اليوم ===== */
function ayDay(d){const g=ayS&&hqGrp(ayS.gid),s=g&&hqStu(g,ayS.sid);if(!s||d>ymd(new Date()))return;const en=S.lang=='en',C={g,ds:{[s.id]:new Set((s.log||[]).map(e=>e.d))}},o=hqAtOf(C,s,d),
  ttl=new Date(d+'T12:00:00').toLocaleDateString(en?'en-US':'ar-JO-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),off=(g.off||[]).find(x=>x&&x.d==d);
 $('#sh').innerHTML=shW(`<b>${esc(ttl)}</b><div class="m" style="margin-top:4px">${esc(s.n)} • ${esc(g.n)}</div><div style="margin:6px 0">${hqAtDayChip(g,d)}</div>
 ${o.auto?`<div class="m">${hqT('محسوب حاضراً تلقائياً لأن لديه تسميعاً في هذا اليوم.','Counted present automatically because a session is logged on this day.')}</div>`:''}${off?`<div class="m">${hqT('الدوام معطّل في هذا اليوم.','Class is cancelled on this day.')}</div>`:''}
 <div class="ayBt">${HQ_AS.map(a=>`<button type="button" class="ayK s${a[0]}${o.s==a[0]?' on':''}" onclick="ayMark('${d}','${a[0]}')">${svg(a[3])} ${hqT(a[1],a[2])}</button>`).join('')}</div>
 <div class="m" style="margin-top:8px">${hqT('اضغط الحالة المحدّدة مرة ثانية لإزالتها.','Tap the selected status again to clear it.')}</div><button type="button" class="g" onclick="$('#sh').innerHTML=''">${hqT('إغلاق','Close')}</button>`)}
function ayMark(d,st){if(!ayS)return;const gid=ayS.gid,sid=ayS.sid;$('#sh').innerHTML='';hqAtSet(gid,sid,d,st);if(ayS){ayPulse=d;ayRender();ayPulse=''}}

/* وضع الحصة: مسار موحّد للمعلم من صفحة المجموعة (زر «بدء الحصة»):
   1) حضور بضغطة واحدة لكل طالب (يستعمل hqAtSet نفسه: حاضر/متأخر/بعذر/غائب)
   2) مؤقّت تسميع لكل طالب (واحد فقط يعمل في آن واحد)، وزر «تسميع» (تسجيل الأخطاء بالكلمة mk*) وزر «إنجاز» (hqEntOpen)
   3) «إنهاء الحصة» ⇒ ملخص: عدّادات الحضور والصفحات والأخطاء ووقت كل طالب + نسخ/مشاركة + تقرير ولي الأمر لكل طالب (hqPrOpen)
   لا بيانات جديدة تُحفظ في S: كل شيء مشتق من الحضور والإنجازات والأخطاء المسجّلة اليوم؛ تُحفظ حالة الحصة المؤقتة فقط في localStorage.qmCm
   كي لا تضيع إن أُغلق التطبيق خلال الحصة. تُعاد رسم القائمة تلقائياً كلما تغيّر شيء (مؤقّت كل ثانية يقارن توقيعاً خفيفاً). */
let cmS=null,cmTm=0,cmSig='';
const cmFmt=s=>{s=Math.max(0,Math.round(s));const m=Math.floor(s/60);return String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const cmDur=s=>{const m=Math.round(s/60);return m<1?hqT('أقل من دقيقة','under 1 min'):m+hqT(' د',' min')};
function cmSave(){try{if(cmS)localStorage.setItem('qmCm',JSON.stringify({gid:cmS.gid,d:cmS.d,t0:cmS.t0,tm:cmS.tm,u:Date.now()}));else localStorage.removeItem('qmCm')}catch(e){}}
function cmSecs(sid){let s=cmS.tm[sid]||0;if(cmS.run&&cmS.run.sid==sid)s+=(Date.now()-cmS.run.at)/1000;return s}
function cmStop(){if(!cmS||!cmS.run)return;cmS.tm[cmS.run.sid]=(cmS.tm[cmS.run.sid]||0)+(Date.now()-cmS.run.at)/1000;cmS.run=null;cmSave()}
function cmDay(s,d){const L=(s.log||[]).filter(e=>e.d==d&&!e.v);let pg=0;L.forEach(e=>{pg+=hqEv(e).pg});return{n:L.length,pg:Math.round(pg*10)/10}}
function cmErr(s,d){const c={h:0,t:0,d:0,all:0};(s.err||[]).forEach(e=>{if(e.d==d&&c[e.k]!==undefined){c[e.k]++;c.all++}});return c}
function cmAt(g,s,d){const C=hqCtx(g,1);return hqAtOf(C,s,d).s}
function cmSigOf(){const g=hqGrp(cmS.gid);if(!g)return'';return(g.st||[]).map(s=>{const e=cmErr(s,cmS.d),y=cmDay(s,cmS.d);return s.id+':'+cmAt(g,s,cmS.d)+':'+y.n+':'+y.pg+':'+e.all}).join('|')}
function cmOpen(gid){const g=hqGrp(gid);if(!g||!(g.st||[]).length){toast(hqT('أضف طلاباً للمجموعة أولاً','Add students to the group first'));return}const d=ymd(new Date());let tm={},t0=Date.now();
 try{const o=JSON.parse(localStorage.getItem('qmCm')||'null');if(o&&o.gid==gid&&o.d==d&&o.u&&Date.now()-o.u<10800000){tm=o.tm||{};t0=o.t0||t0}}catch(e){}
 cmS={gid,d,t0,tm,run:null,ph:'run'};document.body.classList.add('cmOn');cmMount()}
function cmMount(){let o=document.getElementById('cm');if(!o){o=document.createElement('div');o.id='cm';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o)}
 cmRender();clearInterval(cmTm);cmTm=setInterval(cmTick,1000)}
function cmTick(){if(!cmS||!document.getElementById('cm')){clearInterval(cmTm);cmTm=0;return}if(cmS.ph!='run')return;
 document.querySelectorAll('#cm [data-cmt]').forEach(e=>{e.textContent=cmFmt(cmSecs(+e.dataset.cmt))});const el=document.getElementById('cmEl');if(el)el.textContent=cmFmt((Date.now()-cmS.t0)/1000);
 const sg=cmSigOf();if(sg!==cmSig&&!document.querySelector('#sh .sh')&&!document.getElementById('mk')){const b=document.querySelector('#cm .cmL'),y=b?b.scrollTop:0;cmRender();const b2=document.querySelector('#cm .cmL');if(b2)b2.scrollTop=y}}
function cmRow(g,s){const d=cmS.d,st=cmAt(g,s,d),y=cmDay(s,d),e=cmErr(s,d),run=cmS.run&&cmS.run.sid==s.id;
 const seg=HQ_AS.map(([k,a,b,ic])=>`<button type="button" class="s${k}${st==k?' on':''}" onclick="cmAtSet(${s.id},'${k}')" aria-pressed="${st==k}">${svg(ic)}<span>${hqT(a,b)}</span></button>`).join('');
 const ab=st=='a'||st=='e';
 return `<div class="cmR${run?' run':''}"><div class="cmN">${hqAv(s)}<span class="cmNm"><b>${esc(s.n)}</b><span>${y.n?hqN(y.pg)+' '+hqT('صفحة اليوم','pages today'):hqT('لا إنجاز اليوم','Nothing today')}${e.all?' • '+e.all+' '+hqT('أخطاء','mistakes'):''}</span></span><button type="button" class="cmT${run?' on':''}" onclick="cmTog(${s.id})" aria-label="${hqT('مؤقّت التسميع','Recitation timer')}" ${ab?'disabled':''}>${svg(run?'pause':'timer')}<span data-cmt="${s.id}">${cmFmt(cmSecs(s.id))}</span></button></div>
 <div class="cmS">${seg}</div>
 <div class="cmA"><button type="button" class="g" onclick="cmRec(${s.id})" ${ab?'disabled':''}>${svg('edit')} ${hqT('تسميع','Recite')}</button><button type="button" class="g" onclick="cmEnt(${s.id})" ${ab?'disabled':''}>${svg('plus')} ${hqT('إنجاز','Entry')}</button></div></div>`}
function cmRender(){const o=document.getElementById('cm');if(!o||!cmS)return;const g=hqGrp(cmS.gid);if(!g){cmClose();return}cmSig=cmSigOf();
 if(cmS.ph=='sum'){o.innerHTML=cmSumHtml(g);return}
 const C=hqCtx(g,1),ct=hqAtCnt(C,cmS.d),L=g.st||[];
 o.innerHTML=`<div class="cmH"><button type="button" class="g cmX" aria-label="${hqT('إغلاق','Close')}" onclick="cmQuit()">${svg('x')}</button><div class="cmHt"><b>${esc(g.n)}</b><span>${hqT('وضع الحصة','Class mode')} • <i id="cmEl">${cmFmt((Date.now()-cmS.t0)/1000)}</i></span></div><button type="button" class="cmEnd" onclick="cmEnd()">${hqT('إنهاء الحصة','End class')}</button></div>
 <div class="cmQ"><span>${svg('check')} ${ct.p+ct.l}/${L.length} ${hqT('حضور','present')}</span><button type="button" class="g" onclick="cmAll()">${hqT('الجميع حاضر','All present')}</button></div>
 <div class="cmL">${L.map(s=>cmRow(g,s)).join('')}</div>`}
function cmAtSet(sid,k){if(!cmS)return;if(cmS.run&&cmS.run.sid==sid&&(k=='a'||k=='e'))cmStop();hqAtSet(cmS.gid,sid,cmS.d,k);cmRender()}
function cmAll(){if(!cmS)return;const g=hqGrp(cmS.gid);if(!g)return;g.att=g.att||{};const a=g.att[cmS.d]=g.att[cmS.d]||{};(g.st||[]).forEach(s=>{if(!a[s.id])a[s.id]='p'});save();cmRender()}
function cmTog(sid){if(!cmS)return;const same=cmS.run&&cmS.run.sid==sid;cmStop();if(!same)cmS.run={sid,at:Date.now()};cmSave();cmRender()}
function cmRec(sid){if(!cmS)return;if(cmAt(hqGrp(cmS.gid),hqStu(hqGrp(cmS.gid),sid),cmS.d)=='')cmMarkP(sid);mkOpen(cmS.gid,sid)}
function cmMarkP(sid){const g=hqGrp(cmS.gid);if(!g)return;g.att=g.att||{};const a=g.att[cmS.d]=g.att[cmS.d]||{};if(!a[sid]){a[sid]='p';save()}}
function cmEnt(sid){if(!cmS)return;cmMarkP(sid);hqEntOpen(cmS.gid,sid,0)}
function cmQuit(){if(cmS&&cmS.run)cmStop();cmSave();cmClose()}
function cmClose(done){clearInterval(cmTm);cmTm=0;const o=document.getElementById('cm');if(o)o.remove();document.body.classList.remove('cmOn');cmS=null;cmSig='';if(done){try{localStorage.removeItem('qmCm')}catch(e){}}if(tab=='hq')draw()}
function cmEnd(){if(!cmS)return;cmStop();cmS.ph='sum';cmS.t1=Date.now();cmSave();cmRender()}
/* ===== الملخص ===== */
function cmStats(g){const d=cmS.d,c={p:0,l:0,e:0,a:0,u:0},rows=(g.st||[]).map(s=>{const st=cmAt(g,s,d),y=cmDay(s,d),e=cmErr(s,d);c[st||'u']++;return{s,st,y,e,t:cmS.tm[s.id]||0}});
 return{c,rows,pg:Math.round(rows.reduce((a,r)=>a+r.y.pg,0)*10)/10,er:rows.reduce((a,r)=>a+r.e.all,0),dur:((cmS.t1||Date.now())-cmS.t0)/1000}}
function cmText(g){const X=cmStats(g),T=hqT,L=[T('ملخص حصة '+g.n+' — '+cmS.d,'Class summary: '+g.n+' — '+cmS.d),T('المدة: '+cmDur(X.dur),'Duration: '+cmDur(X.dur)),
 T('الحضور: حاضر '+X.c.p+' • متأخر '+X.c.l+' • بعذر '+X.c.e+' • غائب '+X.c.a+(X.c.u?' • غير مسجّل '+X.c.u:''),'Attendance: present '+X.c.p+' • late '+X.c.l+' • excused '+X.c.e+' • absent '+X.c.a+(X.c.u?' • not marked '+X.c.u:'')),T('مجموع الإنجاز: '+hqN(X.pg)+' صفحة','Total achieved: '+hqN(X.pg)+' pages'),''];
 const nm={p:T('حاضر','present'),l:T('متأخر','late'),e:T('بعذر','excused'),a:T('غائب','absent'),'':'—'};
 X.rows.forEach(r=>{const bits=[nm[r.st]];if(r.y.n)bits.push(hqN(r.y.pg)+' '+T('صفحة','pages'));if(r.e.all)bits.push(r.e.all+' '+T('أخطاء','mistakes'));if(r.t>=20)bits.push(cmDur(r.t));L.push('• '+r.s.n+': '+bits.join(' • '))});return L.join('\n')}
function cmSumHtml(g){const X=cmStats(g),chip=(k,n)=>`<span class="cmC s${k}">${svg(HQ_AS.find(a=>a[0]==k)[3])}<b>${n}</b><i>${hqT(HQ_AS.find(a=>a[0]==k)[1],HQ_AS.find(a=>a[0]==k)[2])}</i></span>`;
 const rows=X.rows.map(r=>`<div class="cmY"><span class="cmYn">${hqAv(r.s)}<span><b>${esc(r.s.n)}</b><span>${r.st?hqT(HQ_AS.find(a=>a[0]==r.st)[1],HQ_AS.find(a=>a[0]==r.st)[2]):hqT('غير مسجّل','Not marked')}${r.y.n?' • '+hqN(r.y.pg)+' '+hqT('صفحة','pages'):''}${r.e.all?' • '+r.e.all+' '+hqT('أخطاء','mistakes'):''}${r.t>=20?' • '+cmDur(r.t):''}</span></span></span>${r.e.all?`<button type="button" class="g cmWa" onclick="cmRepMk(${r.s.id})" aria-label="${hqT('أخطاء التسميع لولي الأمر','Recitation mistakes for the parent')}">${svg('book')}</button>`:''}<button type="button" class="g cmWa" onclick="cmRep(${r.s.id})" aria-label="${hqT('تقرير ولي الأمر','Parent report')}">${svg('mail')}</button></div>`).join('');
 return `<div class="cmH"><button type="button" class="g cmX" aria-label="${hqT('رجوع','Back')}" onclick="cmBack()">${svg('x')}</button><div class="cmHt"><b>${hqT('ملخص الحصة','Class summary')}</b><span>${esc(g.n)} • ${cmDur(X.dur)}</span></div></div>
 <div class="cmL"><div class="cmCs">${['p','l','e','a'].map(k=>chip(k,X.c[k])).join('')}</div><div class="cmTot"><div><b>${hqN(X.pg)}</b><span>${hqT('صفحة أُنجزت','pages achieved')}</span></div><div><b>${X.er}</b><span>${hqT('أخطاء مسجّلة','mistakes logged')}</span></div></div>
 <div class="cmBt"><button type="button" class="g" onclick="cmShare('copy')">${svg('copy')} ${hqT('نسخ الملخص','Copy summary')}</button><button type="button" onclick="cmShare('share')">${svg('share')} ${hqT('مشاركة','Share')}</button></div>
 <div class="cmRh">${hqT('الطلاب — الرسالة: تقرير اليوم لولي الأمر • الكتاب: أخطاء التسميع','Students — envelope: today\'s report to the parent • book: recitation mistakes')}</div>${rows}
 <button type="button" class="g cmFin" onclick="cmClose(1)">${hqT('إغلاق','Close')}</button></div>`}
function cmBack(){if(!cmS)return;cmS.ph='run';cmRender()}
function cmRep(sid){if(!cmS)return;hqPrOpen(cmS.gid,sid,'wk',{k:'d'})}
function cmRepMk(sid){if(!cmS)return;mkROpen(cmS.gid,sid,'d')}
async function cmShare(kind){const g=hqGrp(cmS&&cmS.gid);if(!g)return;const t=cmText(g);if(kind=='copy'){toast(await hqCopyTxt(t)?hqT('تم نسخ الملخص','Summary copied'):hqT('تعذّر النسخ','Copy failed'));return}
 if(!await hqShareTxt(t,'class-'+cmS.d+'.txt'))toast(hqT('تعذّرت المشاركة','Sharing failed'))}
const cmBtn=gid=>`<div class="cmGo"><button type="button" class="hvgo" onclick="cmOpen(${gid})">${svg('play')} ${hqT('بدء الحصة','Start class')}</button></div>`;

/* تنبيهات المعلم الذكية (داخل التطبيق فقط) في صفحة «متابعة الطلاب» الرئيسية:
   - quiet: طالب لم يُسمّع منذ HI_Q أيام أو أكثر (وللمجموعة نشاط خلال آخر 14 يوماً، وللطالب إنجاز سابق)
   - abs: غاب HI_AB مرات أو أكثر خلال آخر 14 يوماً
   - trend: تراجع إنجاز المجموعة (صفحات الحفظ الجديد) عبر 3 فترات أسبوعية متتالية بنسبة ≥ 25%
   - star: نجم الأسبوع (إيجابي) مع اختصار لكرت الإنجاز
   «تجاهل أسبوعاً» يحفظ المفتاح في S.hq.dis (يتزامن مع بقية بيانات الطلاب)، وتُحذف المفاتيح القديمة تلقائياً. */
const HI_Q=7,HI_AB=3,HI_SNZ=7*864e5,HI_TOP=4;
let hiAll=0;
const hiAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return ymd(d)};
const hiGap=(a,b)=>Math.round((Date.parse(a+'T12:00:00')-Date.parse(b+'T12:00:00'))/864e5);
const hiLast=s=>{let m='';(s.log||[]).forEach(e=>{if(e.d>m)m=e.d});return m};
function hiPg(g,from,to,sid){let t=0;(g.st||[]).forEach(s=>{if(sid&&s.id!=sid)return;(s.log||[]).forEach(e=>{if(!e.v&&e.d>=from&&e.d<=to)t+=hqEv(e).pg})});return Math.round(t*10)/10}
function hiScan(){const D=hqD(),td=ymd(new Date()),out=[],dis=D.dis||{},now=Date.now();
 Object.keys(dis).forEach(k=>{if(now-dis[k]>HI_SNZ*2)delete dis[k]});
 D.g.forEach(g=>{const sts=g.st||[];if(!sts.length)return;const f14=hiAgo(14),act=sts.some(s=>(s.log||[]).some(e=>e.d>=f14));
  sts.forEach(s=>{const last=hiLast(s);
   if(last&&act){const n=hiGap(td,last);if(n>=HI_Q)out.push({k:'quiet',sev:n>=14?3:2,g,s,n,key:'q'+g.id+'_'+s.id})}
   const ab=hqAbsDates(g,s.id,14).filter(q=>q.k=='a').length;if(ab>=HI_AB)out.push({k:'abs',sev:ab>=5?3:2,g,s,n:ab,key:'a'+g.id+'_'+s.id})});
  sts.forEach(s=>{const r=mkRep(s,30)[0];if(r&&r.cnt>=3)out.push({k:'rep',sev:2,g,s,n:r.cnt,o:r,key:'r'+g.id+'_'+s.id+'_'+r.k})});
  const w0=hiPg(g,hiAgo(6),td),w1=hiPg(g,hiAgo(13),hiAgo(7)),w2=hiPg(g,hiAgo(20),hiAgo(14));
  if(w2>0&&w2>w1&&w1>w0&&w0<=w2*.75)out.push({k:'trend',sev:2,g,n:[w2,w1,w0],key:'t'+g.id});
  let best=null,bp=0;sts.forEach(s=>{const p=hiPg(g,hiAgo(6),td,s.id);if(p>bp){bp=p;best=s}});
  if(best&&bp>0)out.push({k:'star',sev:0,g,s:best,n:bp,key:'s'+g.id+'_'+best.id+'_'+hiAgo(new Date().getDay())})});
 return out.filter(o=>!dis[o.key]||now-dis[o.key]>HI_SNZ).sort((a,b)=>b.sev-a.sev||(typeof b.n=='number'?b.n:0)-(typeof a.n=='number'?a.n:0))}
function hiText(o){const nm=o.s?esc(o.s.n):'',gn=esc(o.g.n||'');
 if(o.k=='quiet')return[hqT(nm+' — لم يُسمّع منذ '+o.n+' يوماً',nm+' — no recitation for '+o.n+' days'),gn];
 if(o.k=='abs')return[hqT(nm+' — غاب '+o.n+' مرات خلال 14 يوماً',nm+' — absent '+o.n+' times in 14 days'),gn];
 if(o.k=='rep')return[hqT(nm+' — يكرّر الخطأ في «'+esc(o.o.t)+'» (ص '+o.o.p+') '+o.n+' مرات',nm+' — keeps missing «'+esc(o.o.t)+'» (p. '+o.o.p+') '+o.n+' times'),gn];
 if(o.k=='trend')return[hqT('تراجع إنجاز المجموعة: '+o.n.join(' ← ')+' صفحة أسبوعياً','Group progress is dropping: '+o.n.join(' → ')+' pages per week'),gn];
 return[hqT('نجم الأسبوع: '+nm+' ('+o.n+' صفحة)','Star of the week: '+nm+' ('+o.n+' pages)'),gn]}
function hiCard(){const D=hqD();if(!D.g.length)return '';const all=hiScan();if(!all.length)return '';const top=hiAll?all:all.slice(0,HI_TOP);
 const rows=top.map(o=>{const[t,sub]=hiText(o),i=all.indexOf(o);return `<div class="hiR s${o.sev}"><button type="button" class="hiG" onclick="hiGo(${i})"><span class="hiI">${svg(o.k=='star'?'star':'alert')}</span><span class="hiT"><b>${t}</b><span>${sub}</span></span></button>${o.k=='star'?`<button type="button" class="hiX hiK" aria-label="${hqT('كرت إنجاز','Achievement card')}" onclick="hiCard1(${i})">${svg('trophy')}</button>`:''}<button type="button" class="hiX" aria-label="${hqT('تجاهل أسبوعاً','Dismiss for a week')}" onclick="hiDis(${i})">${svg('x')}</button></div>`}).join('');
 hiCur=all;const more=all.length>HI_TOP?`<button type="button" class="g hiM" onclick="hiAll=${hiAll?0:1};draw()">${hiAll?hqT('عرض أقل','Show less'):hqT('عرض الكل','Show all')+' ('+all.length+')'}</button>`:'';
 return `<div class="hiC"><div class="hiH">${svg('bell')}<b>${hqT('تنبيهات اليوم','Today\'s alerts')}</b><span class="hiN">${all.length}</span></div>${rows}${more}</div>`}
let hiCur=[];
function hiGo(i){const o=hiCur[i];if(!o)return;if(o.k=='trend'){hqOpenG(o.g.id);return}if(o.k=='rep'){mkOpen(o.g.id,o.s.id,o.o.p);return}hqV.v='s';hqV.g=o.g.id;hqV.s=o.s.id;hqV.po=0;if(o.k=='star')hqV.per='7';draw();window.scrollTo(0,0)}
function hiCard1(i){const o=hiCur[i];if(!o||!o.s)return;hqV.per='7';acStudent(o.g.id,o.s.id)}
function hiDis(i){const o=hiCur[i];if(!o)return;const D=hqD();D.dis=D.dis||{};D.dis[o.key]=Date.now();save();draw()}

/* ===== عارض Word/DOCX ===== */


/* ---------- ملفات Word (.docx): محوّل داخلي إلى HTML نظيف + قارئ ---------- */
async function libZip(buf){const u=new Uint8Array(buf),dv=new DataView(buf);let e=u.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw new Error('zip');const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const files={},td=new TextDecoder();
 for(let i=0;i<n;i++){if(dv.getUint32(p,true)!==0x02014b50)throw new Error('zip');const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true);files[td.decode(u.subarray(p+46,p+46+nl))]={meth,csz,off};p+=46+nl+el+cl}
 return{async get(name){const f=files[name];if(!f)return null;const o=f.off,nl=dv.getUint16(o+26,true),el=dv.getUint16(o+28,true),st=o+30+nl+el,raw=u.subarray(st,st+f.csz);if(f.meth==0)return raw;if(typeof DecompressionStream=='undefined')throw new Error('nods');const r=new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw')));return new Uint8Array(await r.arrayBuffer())}}}
var libDU=[];
function libObjU(by,mt){const u=URL.createObjectURL(new Blob([by],{type:mt}));libDU.push(u);return u}
function libDocFree(){libDU.forEach(u=>{try{URL.revokeObjectURL(u)}catch(e){}});libDU=[]}
const libB64=u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const LD_HL={yellow:'#ffff00',green:'#00ff00',cyan:'#00ffff',magenta:'#ff00ff',blue:'#6699ff',red:'#ff6666',darkBlue:'#000080',darkCyan:'#008080',darkGreen:'#008000',darkMagenta:'#800080',darkRed:'#800000',darkYellow:'#808000',darkGray:'#808080',lightGray:'#c0c0c0',black:'#000000'};
const ldRoman=n=>{const m=[[1000,'m'],[900,'cm'],[500,'d'],[400,'cd'],[100,'c'],[90,'xc'],[50,'l'],[40,'xl'],[10,'x'],[9,'ix'],[5,'v'],[4,'iv'],[1,'i']];let r='';m.forEach(([v,t])=>{while(n>=v){r+=t;n-=v}});return r};
const ldFmt=(f,n)=>f=='decimal'||!f?String(n):f=='lowerLetter'?String.fromCharCode(96+(n-1)%26+1):f=='upperLetter'?String.fromCharCode(64+(n-1)%26+1):f=='lowerRoman'?ldRoman(n):f=='upperRoman'?ldRoman(n).toUpperCase():f=='arabicAlpha'?'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'[(n-1)%28]||String(n):String(n);
async function libDocxHtml(buf){
 const z=await libZip(buf),td=new TextDecoder(),px=t=>new DOMParser().parseFromString(t,'application/xml'),txt=async n=>{const b=await z.get(n);return b?td.decode(b):null};
 const dx=await txt('word/document.xml');if(!dx)throw new Error('nodoc');const doc=px(dx);if(doc.getElementsByTagName('parsererror').length)throw new Error('xml');
 const ch=(e,t)=>e&&[...e.children].find(c=>c.tagName===t)||null,av=(e,t,a)=>{const c=ch(e,t);return c?c.getAttribute(a||'w:val'):null},on=(e,t)=>{const c=ch(e,t);if(!c)return null;const v=c.getAttribute('w:val');return !(v=='0'||v=='false'||v=='off')};
 const rels={};const rx=await txt('word/_rels/document.xml.rels');if(rx)[...px(rx).getElementsByTagName('Relationship')].forEach(r=>rels[r.getAttribute('Id')]={t:r.getAttribute('Target')||'',m:r.getAttribute('TargetMode')});
 const st={};const sx=await txt('word/styles.xml');if(sx)[...px(sx).getElementsByTagName('w:style')].forEach(e=>{st[e.getAttribute('w:styleId')]={name:(av(e,'w:name')||'').toLowerCase(),base:av(e,'w:basedOn'),r:ch(e,'w:rPr'),p:ch(e,'w:pPr')}});
 const chain=id=>{const a=[];let n=0;while(id&&st[id]&&n++<10){a.unshift(st[id]);id=st[id].base}return a};
 const absN={},numM={};const nx=await txt('word/numbering.xml');if(nx){const nd=px(nx);[...nd.getElementsByTagName('w:abstractNum')].forEach(a=>{const lv={};[...a.getElementsByTagName('w:lvl')].forEach(l=>{lv[l.getAttribute('w:ilvl')]={f:av(l,'w:numFmt'),t:av(l,'w:lvlText')||'',s:+(av(l,'w:start')||1)}});absN[a.getAttribute('w:abstractNumId')]=lv});[...nd.getElementsByTagName('w:num')].forEach(n=>{numM[n.getAttribute('w:numId')]=av(n,'w:abstractNumId')})}
 const cnt={};let bidiN=0,paraN=0;
 const applyR=(o,e)=>{if(!e)return;let v;if((v=on(e,'w:b'))!=null)o.b=v;if((v=on(e,'w:i'))!=null)o.i=v;if((v=on(e,'w:strike'))!=null)o.s=v;const u=av(e,'w:u');if(u!=null)o.u=u!='none';const c=av(e,'w:color');if(c)o.c=c=='auto'?null:c;const sz=av(e,'w:sz');if(sz)o.z=+sz/2;const h=av(e,'w:highlight');if(h)o.h=h=='none'?null:h;const sh=ch(e,'w:shd'),fl=sh&&sh.getAttribute('w:fill');if(fl&&fl!='auto')o.h2=fl;const f=ch(e,'w:rFonts');if(f)o.f=f.getAttribute('w:ascii')||f.getAttribute('w:cs')||o.f;const va=av(e,'w:vertAlign');if(va)o.va=va;if((v=on(e,'w:caps'))!=null)o.cp=v};
 const img=async c=>{const b=c.getElementsByTagName('a:blip')[0]||c.getElementsByTagName('v:imagedata')[0];if(!b)return '';const rl=rels[b.getAttribute('r:embed')||b.getAttribute('r:id')];if(!rl||rl.m=='External')return '';let pa=rl.t.replace(/^\//,'');pa=pa.startsWith('word/')?pa:'word/'+pa;const by=await z.get(pa);if(!by)return '';const mt={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',bmp:'image/bmp'}[(pa.split('.').pop()||'').toLowerCase()];if(!mt)return '';const ex=c.getElementsByTagName('wp:extent')[0];return `<img alt="" src="${libObjU(by,mt)}" style="${ex?'width:'+Math.round(ex.getAttribute('cx')/9525)+'px;':''}max-width:100%;height:auto">`};
 const run=async(r,base)=>{const o={};base.forEach(e=>applyR(o,e));const rp=ch(r,'w:rPr');if(rp){const rs=av(rp,'w:rStyle');chain(rs).forEach(s=>applyR(o,s.r));applyR(o,rp)}
  let h='';for(const c of r.children){const t=c.tagName;if(t=='w:t'||t=='w:delText')h+=esc(c.textContent);else if(t=='w:tab')h+='&emsp;';else if(t=='w:br')h+=c.getAttribute('w:type')=='page'?'<hr class="pb">':'<br>';else if(t=='w:noBreakHyphen')h+='‑';else if(t=='w:drawing'||t=='w:pict')h+=await img(c)}
  if(!h)return '';const sty=[];if(o.c&&/^[0-9a-f]{6}$/i.test(o.c))sty.push('color:#'+o.c);if(o.z)sty.push('font-size:'+(o.z/11).toFixed(3)+'em');const hl=o.h?LD_HL[o.h]:(o.h2&&/^[0-9a-f]{6}$/i.test(o.h2)?'#'+o.h2:null);if(hl)sty.push('background:'+hl);if(o.f&&/^[\w \-]+$/.test(o.f))sty.push(`font-family:"${o.f}",${/times|traditional|naskh|simplified|serif|amiri|scheherazade/i.test(o.f)?'serif':/courier|mono|consolas/i.test(o.f)?'monospace':'sans-serif'}`);if(o.cp)sty.push('text-transform:uppercase');
  if(o.b)h=`<b>${h}</b>`;if(o.i)h=`<i>${h}</i>`;if(o.u)h=`<u>${h}</u>`;if(o.s)h=`<s>${h}</s>`;if(o.va=='superscript')h=`<sup>${h}</sup>`;if(o.va=='subscript')h=`<sub>${h}</sub>`;return sty.length?`<span style="${sty.join(';')}">${h}</span>`:h};
 const inl=async(el,base)=>{let h='';for(const c of el.children){const t=c.tagName;if(t=='w:r')h+=await run(c,base);else if(t=='w:hyperlink'){const rl=rels[c.getAttribute('r:id')],href=rl?rl.t:(c.getAttribute('w:anchor')?'':'');const inner=await inl(c,base);h+=/^(https?:|mailto:)/i.test(href||'')?`<a href="${esc(href)}" target="_blank" rel="noopener">${inner}</a>`:inner}else if(t=='w:fldSimple'||t=='w:smartTag'||t=='w:ins'||t=='w:sdtContent'||t=='w:sdt'||t=='w:customXml')h+=await inl(t=='w:sdt'?(ch(c,'w:sdtContent')||c):c,base)}return h};
 const para=async p=>{const pp=ch(p,'w:pPr'),ps=av(pp,'w:pStyle'),sch=chain(ps);let jc=null,bd=null,ni=null,nl=null;const ap=e=>{if(!e)return;const j=av(e,'w:jc');if(j)jc=j;if(ch(e,'w:bidi'))bd=on(e,'w:bidi');const np=ch(e,'w:numPr');if(np){const a=av(np,'w:numId'),b=av(np,'w:ilvl');if(a!=null)ni=a;if(b!=null)nl=b}};sch.forEach(x=>ap(x.p));ap(pp);
  const nm=sch.length?sch[sch.length-1].name:'';let tag='p',cls='';const hm=/^heading (\d)/.exec(nm);if(hm)tag='h'+Math.min(6,+hm[1]);else if(nm=='title'){tag='h1';cls='ttl'}else if(nm=='subtitle'){tag='h2';cls='sub'}
  const body=await inl(p,sch.map(x=>x.r));paraN++;if(bd)bidiN++;
  let pre='';if(ni!=null&&ni!=='0'){const ab=absN[numM[ni]]||{},lv=ab[nl||'0']||{f:'bullet',t:'•',s:1},k=ni+'_'+(nl||0);cnt[ni]=cnt[ni]||{};const lvn=+(nl||0);cnt[ni][lvn]=(cnt[ni][lvn]==null?lv.s-1:cnt[ni][lvn])+1;Object.keys(cnt[ni]).forEach(x=>{if(+x>lvn)delete cnt[ni][x]});
   let tx;if(lv.f=='bullet')tx=lvn%2?'◦':'•';else tx=(lv.t||'%1.').replace(/%(\d)/g,(_,d)=>ldFmt((ab[+d-1]||{}).f,(cnt[ni][+d-1]!=null?cnt[ni][+d-1]:1)));pre=`<span class="nm">${esc(tx)}</span> `;cls+=' li';}
  const sty=[];if(jc)sty.push('text-align:'+({left:'start',start:'start',right:'end',end:'end',center:'center',both:'justify',distribute:'justify'}[jc]||'start'));if(ni!=null&&ni!=='0')sty.push('margin-inline-start:'+(((+(nl||0))+1)*1.6)+'em');
  const dir=bd?'rtl':(bd===false?'ltr':'auto');if(!body.replace(/<[^>]*>/g,'').trim()&&!/<img|<hr/.test(body))return `<${tag} class="${cls}" dir="${dir}">&nbsp;</${tag}>`;return `<${tag}${cls.trim()?` class="${cls.trim()}"`:''} dir="${dir}"${sty.length?` style="${sty.join(';')}"`:''}>${pre}${body}</${tag}>`};
 const blocks=async el=>{let h='';for(const c of el.children){const t=c.tagName;if(t=='w:p')h+=await para(c);else if(t=='w:tbl')h+=await table(c);else if(t=='w:sdt')h+=await blocks(ch(c,'w:sdtContent')||c)}return h};
 const table=async t=>{const tp=ch(t,'w:tblPr'),tb=ch(tp,'w:tblBorders');let bd=false;if(tb)[...tb.children].forEach(b=>{const v=b.getAttribute('w:val');if(v&&v!='nil'&&v!='none')bd=true});const ts=av(tp,'w:tblStyle');if(ts&&st[ts]&&/grid/.test(st[ts].name))bd=true;
  const rows=[...t.children].filter(c=>c.tagName=='w:tr'),M=rows.map(r=>{let col=0;return[...r.children].filter(c=>c.tagName=='w:tc').map(tc=>{const pr=ch(tc,'w:tcPr'),vm=ch(pr,'w:vMerge'),gs=+(av(pr,'w:gridSpan')||1),sh=ch(pr,'w:shd'),o={tc,col,gs,vm:vm?(vm.getAttribute('w:val')=='restart'?'r':'c'):null,rs:1,fill:sh&&sh.getAttribute('w:fill')};col+=gs;return o})});
  M.forEach((r,ri)=>r.forEach(c=>{if(c.vm=='r'){for(let k=ri+1;k<M.length;k++){const n=M[k].find(x=>x.col==c.col&&x.vm=='c');if(!n)break;n.skip=1;c.rs++}}}));
  let h=`<div class="tw"><table class="${bd?'bd':''}"${ch(tp,'w:bidiVisual')?' dir="rtl"':''}><tbody>`;for(const r of M){h+='<tr>';for(const c of r){if(c.skip)continue;h+=`<td${c.gs>1?` colspan="${c.gs}"`:''}${c.rs>1?` rowspan="${c.rs}"`:''}${c.fill&&c.fill!='auto'&&/^[0-9a-f]{6}$/i.test(c.fill)?` style="background:#${c.fill}"`:''}>${await blocks(c.tc)}</td>`}h+='</tr>'}return h+'</tbody></table></div>'};
 const body=doc.getElementsByTagName('w:body')[0];if(!body)throw new Error('nobody');const html=await blocks(body);return{html,rtl:paraN>0&&bidiN/paraN>.5}}
let LD=null;
async function libDocView(id,fr){const m=libM_(id);if(!m||LV||LD)return;libDocFree();const P=lvPrefs(),L=LD={m,fs:+(localStorage.getItem('libDfs')||17),bg:P.bg=='night'?'night':P.bg=='paper'?'paper':'orig',find:false,marks:[],mi:-1,st:0,raf:0};
 try{sessionStorage.setItem('qmLV',JSON.stringify({id,p:fr||0}))}catch(e){}
 const o=document.createElement('div');o.id='libV';o.className='lv lvdoc bg-'+L.bg;
 o.innerHTML=`<div class="lvpr" id="lvPr"><i></i></div><div class="lvs ld" id="lvS" tabindex="-1"><article class="lvdx" id="lvDx" style="--fs:${L.fs}px"></article></div>
 <div class="lvt"><button type="button" class="lvx" onclick="ldClose()" aria-label="إغلاق">${svg('x')}</button><div class="lvn"><b>${esc(libTitle(m))}</b><span id="lvSub">وثيقة Word</span></div></div>
 <div class="lvfb" id="lvFb"><input id="ldQ" type="search" placeholder="ابحث في الوثيقة…" enterkeyhint="search" onkeydown="if(event.key=='Enter')ldSearch(this.value,event.shiftKey?-1:1)"><span id="ldC"></span><button type="button" onclick="ldStep(-1)" aria-label="السابق">${svg('lbChev')}</button><button type="button" onclick="ldStep(1)" aria-label="التالي">${svg('lbChev')}</button><button type="button" onclick="ldFind(0)" aria-label="إغلاق">${svg('x')}</button></div>
 <div class="lvb"><div class="lvsc"><span id="ldP">0%</span><input type="range" id="ldR" min="0" max="1000" value="0" dir="rtl" aria-label="التقدم" oninput="ldSeek(this.value)"><span></span></div>
  <div class="lvdk"><button type="button" onclick="ldFind(1)">${svg('lbSearch')}<span>بحث</span></button><button type="button" onclick="ldFs(-1)">${svg('lbA2')}<span>أصغر</span></button><button type="button" onclick="ldFs(1)">${svg('lbA1')}<span>أكبر</span></button><button type="button" onclick="ldTheme()">${svg('lbMoon')}<span>الوضع</span></button><button type="button" class="lvfs" onclick="lvFull()">${svg('lbFull')}<span>ملء الشاشة</span></button></div></div>
 <div class="lvld" id="lvLd"><div class="lvsp"></div><b>${esc(libTitle(m))}</b><span>جارٍ تجهيز الوثيقة…</span><button type="button" class="lvcn" onclick="ldClose()">إلغاء</button></div>`;
 document.body.appendChild(o);ldPads();document.addEventListener('keydown',ldKey);
 const b=await libBlob(m);if(LD!==L)return;if(!b){ldClose();return}
 let r;try{r=await libDocxHtml(await b.arrayBuffer())}catch(e){dbg(e);if(LD!==L)return;ldClose();toast(e&&e.message=='nods'?'المتصفح لا يدعم فتح ملفات Word — حدّثه':'تعذّر قراءة ملف Word — قد يكون تالفاً أو محمياً أو بصيغة قديمة (.doc)');return}
 if(LD!==L)return;const dx=$('#lvDx'),S=$('#lvS');dx.innerHTML=r.html;if(r.rtl)dx.dir='rtl';m.lo=Date.now();
 const ld=$('#lvLd');if(ld){ld.classList.add('out');setTimeout(()=>ld.remove(),300)}
 S.addEventListener('scroll',ldScroll,{passive:true});requestAnimationFrame(()=>{const f=fr!=null&&fr!==0?fr:(m.lp>1?(m.lp-1)/100:0);S.scrollTop=f*Math.max(0,S.scrollHeight-S.clientHeight);ldScroll()});
 S.addEventListener('click',e=>{if(!LD)return;if(e.target.closest('a'))return;if(window.getSelection&&String(getSelection()))return;$('#libV').classList.toggle('lvh')})}
function ldPads(){const o=$('#libV'),t=$('.lvt'),b=$('.lvb');if(!o||!t||!b)return;o.style.setProperty('--pt',Math.round(t.offsetHeight+(parseFloat(getComputedStyle(t).top)||0))+6+'px');o.style.setProperty('--pb',Math.round(b.offsetHeight+(parseFloat(getComputedStyle(b).bottom)||0))+6+'px')}
function ldScroll(){if(!LD||LD.raf)return;LD.raf=requestAnimationFrame(()=>{if(!LD)return;LD.raf=0;const S=$('#lvS'),mx=Math.max(1,S.scrollHeight-S.clientHeight),f=Math.min(1,Math.max(0,S.scrollTop/mx)),pc=Math.round(f*100),pr=$('#lvPr i'),sb=$('#lvSub'),pp=$('#ldP'),rg=$('#ldR');if(pr)pr.style.width=pc+'%';if(sb)sb.textContent='وثيقة Word • '+pc+'%';if(pp)pp.textContent=pc+'%';if(rg&&document.activeElement!==rg)rg.value=Math.round(f*1000);
  try{sessionStorage.setItem('qmLV',JSON.stringify({id:LD.m.id,p:f}))}catch(e){}clearTimeout(LD.st);LD.st=setTimeout(()=>{if(!LD)return;const m=LD.m,lp=1+pc;if(m.lp!=lp||m.np!=101){m.lp=lp;m.np=101;libPut(m)}},900)})}
function ldSeek(v){const S=$('#lvS');S.scrollTop=(+v/1000)*Math.max(0,S.scrollHeight-S.clientHeight)}
function ldFs(d){if(!LD)return;LD.fs=Math.max(12,Math.min(34,LD.fs+d*2));try{localStorage.setItem('libDfs',LD.fs)}catch(e){}const S=$('#lvS'),f=S.scrollTop/Math.max(1,S.scrollHeight-S.clientHeight);$('#lvDx').style.setProperty('--fs',LD.fs+'px');S.scrollTop=f*Math.max(0,S.scrollHeight-S.clientHeight)}
function ldTheme(){if(!LD)return;LD.bg=LD.bg=='orig'?'paper':LD.bg=='paper'?'night':'orig';lvPrefSet({bg:LD.bg});const o=$('#libV');o.className=o.className.replace(/bg-\w+/,'bg-'+LD.bg)}
function ldFind(on){if(!LD)return;LD.find=!!on;$('#lvFb').classList.toggle('open',!!on);if(on){setTimeout(()=>{const i=$('#ldQ');if(i){i.focus();i.select()}},60)}else ldClear()}
function ldClear(){const dx=$('#lvDx');if(!dx)return;dx.querySelectorAll('mark.lvmk').forEach(m=>{const p=m.parentNode;p.replaceChild(document.createTextNode(m.textContent),m);p.normalize()});LD.marks=[];LD.mi=-1;const c=$('#ldC');if(c)c.textContent=''}
function ldSearch(q,dir){if(!LD)return;ldClear();q=(q||'').trim();if(q.length<2)return;let rx;try{rx=new RegExp(libRx(q).source,'gi')}catch(e){return}const dx=$('#lvDx'),w=document.createTreeWalker(dx,NodeFilter.SHOW_TEXT),ns=[];let n;while(n=w.nextNode())ns.push(n);let tot=0;
 for(const t of ns){if(tot>=600)break;const tx=t.nodeValue;rx.lastIndex=0;let m,last=0,fr=null;while((m=rx.exec(tx))&&m[0].length){if(!fr)fr=document.createDocumentFragment();fr.appendChild(document.createTextNode(tx.slice(last,m.index)));const k=document.createElement('mark');k.className='lvmk';k.textContent=m[0];fr.appendChild(k);LD.marks.push(k);last=m.index+m[0].length;tot++;if(tot>=600)break}if(fr){fr.appendChild(document.createTextNode(tx.slice(last)));t.parentNode.replaceChild(fr,t)}}
 const c=$('#ldC');if(c)c.textContent=LD.marks.length?'1/'+LD.marks.length:'لا نتائج';if(LD.marks.length){LD.mi=-1;ldStep(1)}}
function ldStep(d){if(!LD||!LD.marks.length)return;if(LD.mi>=0)LD.marks[LD.mi].classList.remove('cur');LD.mi=(LD.mi+d+LD.marks.length)%LD.marks.length;const k=LD.marks[LD.mi];k.classList.add('cur');k.scrollIntoView({block:'center',behavior:'smooth'});const c=$('#ldC');if(c)c.textContent=(LD.mi+1)+'/'+LD.marks.length}
function ldKey(e){if(!LD)return;const t=e.target&&e.target.tagName;if(t=='INPUT'&&e.key!='Escape')return;if(e.key=='Escape'){lvBack();e.preventDefault()}else if((e.ctrlKey||e.metaKey)&&e.key=='f'){ldFind(1);e.preventDefault()}}
function ldClose(){if(!LD)return;const v=LD;LD=null;libDocFree();clearTimeout(v.st);document.removeEventListener('keydown',ldKey);try{sessionStorage.removeItem('qmLV')}catch(e){}const o=document.getElementById('libV');if(o)o.remove();if(tab=='lb')draw()}
(function(){let dg=0,dt=0;const has=e=>e.dataTransfer&&[...(e.dataTransfer.types||[])].includes('Files');
 addEventListener('dragover',e=>{if(!has(e))return;e.preventDefault();if(!dg){dg=1;document.body.classList.add('lbDrop')}clearTimeout(dt);dt=setTimeout(()=>{dg=0;document.body.classList.remove('lbDrop')},250)});
 addEventListener('drop',e=>{if(!has(e))return;e.preventDefault();clearTimeout(dt);dg=0;document.body.classList.remove('lbDrop');libPick(e.dataTransfer.files)});
 const b=()=>{try{if(/[?&]share=1/.test(location.search)){history.replaceState(null,'',location.pathname);libShareIn()}else libLoad().then(()=>{if(tab=='lb')draw();libResume();libNatBoot()}).catch(dbg)}catch(e){dbg(e)}};if(document.readyState=='complete')setTimeout(b,800);else addEventListener('load',()=>setTimeout(b,800))})();

/* ===== جسر أندرويد الأصلي للمكتبة: الفحص، الإشعارات، الودجت، وضع الابتعاد ===== */

/* ---------- تطبيق أندرويد (Capacitor): فحص ملفات PDF على الجهاز + استقبال المشاركة و«فتح باستخدام» ---------- */
let libNP=null,libScn=0,libLast=0,libNB=0,libAcc=null;
const natIs=()=>{try{const C=window.Capacitor;return !!(C&&((C.isNativePlatform&&C.isNativePlatform())||(C.getPlatform&&C.getPlatform()!='web')||C.platform=='android'))}catch(e){return false}};
/* الجسر الأصلي بدون أداة بناء: registerPlugin إن وُجدت، وإلا Capacitor.Plugins، وإلا nativePromise مباشرة */
const natPlug=name=>{try{const C=window.Capacitor;if(!natIs())return null;if(C.registerPlugin)return C.registerPlugin(name);if(C.Plugins&&C.Plugins[name])return C.Plugins[name];if(C.nativePromise)return new Proxy({},{get:(t,m)=>(typeof m!='string'||m=='then')?undefined:(o=>C.nativePromise(name,m,o||{}))})}catch(e){dbg(e)}return null};
const libNat=()=>{if(!libNP)libNP=natPlug('PdfScan');return libNP};
const libDiag=()=>'وضع التطبيق: '+(libNat()?'أندرويد ✓':(window.Capacitor?'ويب (الجسر موجود لكن الإضافة غير متاحة)':'ويب'));
const libFileUrl=p=>(window.WEBVIEW_SERVER_URL||location.origin)+'/_capacitor_file_'+String(p).split('/').map(encodeURIComponent).join('/');
async function libDevBlob(m){const r=await fetch(libFileUrl(m.dev));if(!r.ok)throw new Error('dev '+r.status);const b=await r.blob();return b.type?b:new Blob([b],{type:'application/pdf'})}
const libGetB=m=>m.dev?libDevBlob(m).catch(()=>null):libDB.getBlob(m.id).catch(()=>null);
const libIgn=()=>{try{return new Set(JSON.parse(localStorage.getItem('libIgn')||'[]'))}catch(e){return new Set()}};
const libIgnAdd=p=>{try{const a=[...libIgn()];if(!a.includes(p)){a.push(p);localStorage.setItem('libIgn',JSON.stringify(a.slice(-5000)))}}catch(e){}};
function libAskAccess(){const N=libNat();if(!N)return;ask('لعرض ملفات PDF الموجودة على جهازك يحتاج التطبيق إذن «الوصول إلى كل الملفات». سيفتح إعدادات النظام: فعّل الخيار ثم ارجع إلى التطبيق.',()=>{N.requestAccess().catch(dbg)},'فتح الإعدادات','لاحقاً')}
async function libScan(manual){const N=libNat();if(!N||libScn)return;if(!manual&&Date.now()-libLast<45000)return;
 let a;try{a=await N.hasAccess()}catch(e){dbg(e);return}
 libAcc=!!a.granted;if(!a.granted&&a.unsupported){if(manual)toast('الفحص التلقائي غير متاح في هذه النسخة — أضف كتبك بزر «مجلد» أو «رفع ملف»');return}if(!a.granted){if(tab=='lb')draw();let asked=0;try{asked=localStorage.getItem('libAsk')}catch(e){}if(manual||!asked){try{localStorage.setItem('libAsk','1')}catch(e){}libAskAccess()}return}
 libScn=1;if(tab=='lb')draw();
 try{const r=await N.scan(),n=await libMerge(r.files||[]);libLast=Date.now();if(manual||n)toast(n?'تمت إضافة '+n+' ملف من الجهاز ✅':'لا توجد ملفات جديدة')}catch(e){dbg(e);toast('تعذّر فحص الجهاز')}
 libScn=0;libFill();draw()}
async function libMerge(list){if(!libLoaded)await libLoad();const ign=libIgn(),by=new Map(libM.filter(m=>m.dev).map(m=>[m.dev,m])),seen=new Set();let add=0;
 for(const f of list){if(!f||!f.path||ign.has(f.path))continue;seen.add(f.path);const ex=by.get(f.path);
  if(ex){if(ex.size!=f.size||ex.lm!=f.lm){ex.size=f.size;ex.lm=f.lm;ex.th='';libThDrop(ex.id);ex.np=0;ex._tq=0;ex._tf=0;ex.dl=true;await libPut(ex)}else if(ex.dl===false){ex.dl=true;await libPut(ex)}continue}
  const m={id:libUid(),name:f.name||'ملف.pdf',size:f.size||0,type:'application/pdf',at:f.lm||Date.now(),lm:f.lm||Date.now(),lo:f.lm||Date.now(),trashAt:0,th:'',lp:1,np:0,fav:false,bk:[],dl:true,dev:f.path};
  await libPut(m);libM.push(m);add++}
 for(const m of [...libM]){if(!m.dev||seen.has(m.dev))continue;const keep=m.fav||(m.bk||[]).length||(m.an&&Object.keys(m.an).length)||m.lp>1;if(keep){if(m.dl!==false){m.dl=false;await libPut(m)}}else{await libDB.del(m.id).catch(dbg);libM=libM.filter(x=>x!==m)}}
 return add}
async function libNatShared(){const N=libNat();if(!N)return;try{const r=await N.getShared(),fs=[];for(const f of (r.files||[])){try{const res=await fetch(libFileUrl(f.path));if(!res.ok)continue;const b=await res.blob();fs.push(new File([b],f.name,{type:b.type||(/\.pdf$/i.test(f.name)?'application/pdf':'')}))}catch(e){dbg(e)}}if(fs.length)libPick(fs)}catch(e){dbg(e)}}
function libNatBoot(){if(!libNat()||libNB)return;libNB=1;natInit();libNatShared().then(()=>libScan(0));setTimeout(()=>{natRefresh().then(()=>natBatOnce())},6000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'){libNatShared();libScan(0);natRefresh().then(ch=>{if(ch){natSync(true);try{draw()}catch(e){}}setTimeout(natBatOnce,1200)})}})}

/* ---------- إشعارات أندرويد الأصلية: منبّهات النظام (AlarmManager) تعمل والتطبيق مغلق ---------- */
var natPerm='',natBat=null,natSig='',natT=0,natD=null;
const natOn=()=>!!libNat();
async function natRefresh(){const N=libNat();if(!N)return false;const a=natPerm,b=natBat;
 try{const s=await N.notifState();natPerm=s.state}catch(e){dbg(e)}
 try{const x=await N.batteryState();natBat=!!x.ignoring}catch(e){}
 const d0=JSON.stringify(natD);try{if(N.diag)natD=await N.diag()}catch(e){dbg(e)}
 try{if(natD&&natD.widget)widQ();if(natD&&natD.widget2)widPull()}catch(e){dbg(e)}
 return a!==natPerm||b!==natBat||d0!==JSON.stringify(natD)}
async function natInit(){const N=libNat();if(!N)return;await natRefresh();
 if(natPerm=='prompt'){try{await N.requestNotif()}catch(e){dbg(e)}setTimeout(async()=>{await natRefresh();natSync(true);try{draw()}catch(e){}},1500)}
 natSync(true);try{draw()}catch(e){}}
async function natAsk(){const N=libNat();if(!N)return;
 try{await natRefresh();if(natPerm=='granted'){toast('الإشعارات مفعّلة ✅');return}
  if(natPerm=='prompt'){await N.requestNotif();setTimeout(async()=>{await natRefresh();try{draw()}catch(e){}},1500)}
  else{await N.openNotifSettings();toast('فعّل «السماح بالإشعارات» ثم ارجع للتطبيق')}}catch(e){dbg(e)}}
/* طلب «العمل في الخلفية» (تجاهل تحسين البطارية) مرة واحدة بشرح واضح، بعد إذن الملفات وبلا تداخل نوافذ */
function natBatOnce(){if(!natOn()||natBat!==false)return;let d=0;try{d=localStorage.getItem('batAsk')}catch(e){}if(d)return;
 const sh=$('#sh');if(sh&&sh.innerHTML.trim())return;if(typeof libAcc!='undefined'&&libAcc===false){let a=0;try{a=localStorage.getItem('libAsk')}catch(e){}if(!a)return}
 try{localStorage.setItem('batAsk','1')}catch(e){}
 ask('لضمان وصول المنبّهات والتذكيرات والمؤقتات حتى بعد إغلاق التطبيق، اسمح للتطبيق بالعمل في الخلفية (تجاهل توفير البطارية).',()=>{natBatAsk()},'السماح','لاحقاً')}
async function natOpenNotif(){const N=libNat();if(!N)return;try{await N.openNotifSettings();toast('فعّل «السماح بالإشعارات» وكل القنوات ثم ارجع للتطبيق')}catch(e){dbg(e)}}
async function natExactAsk(){const N=libNat();if(!N)return;try{await N.requestExact();toast('فعّل «المنبّهات والتذكيرات» ثم ارجع للتطبيق')}catch(e){dbg(e)}}
async function natTest(sec){const N=libNat();if(!N||!N.testNotify)return;try{await natRefresh();await N.testNotify({delay:sec});toast(sec?'سيصلك إشعار بعد '+sec+' ثانية — أغلق التطبيق من قائمة التطبيقات وانتظر':'أُرسل إشعار تجريبي')}catch(e){dbg(e);toast('تعذّر إرسال الإشعار التجريبي')}}
/* بطاقة حالة الإشعارات: تُظهر ما يمنع وصولها والتطبيق مغلق، وزر إصلاح لكل بند */
function natDiagHtml(){const d=natD;if(!natOn()||!d)return '';
 const row=(ok,t,fix)=>`<div class="row" style="flex-wrap:nowrap;gap:8px;margin:7px 0;align-items:center"><span style="flex:1;line-height:1.5">${ok?'✅':'⚠️'} ${t}</span>${ok||!fix?'':`<button type="button" class="g" style="margin:0;width:auto;padding:7px 12px" onclick="${fix}">إصلاح</button>`}</div>`;
 const sam=/samsung/i.test(d.brand||''),nx=d.next?new Date(d.next).toLocaleString(S.lang=='en'?'en-US':'ar',{weekday:'short',hour:'2-digit',minute:'2-digit'}):'';
 return `<div class="c"><b>حالة الإشعارات والمنبّهات</b>
 ${row(d.notif,'إذن الإشعارات','natAsk()')}${row(d.channels,'قنوات الإشعار غير مكتومة','natOpenNotif()')}${row(d.exact,'السماح بالمنبّهات الدقيقة','natExactAsk()')}${row(d.battery,'العمل في الخلفية (تجاهل توفير البطارية)','natBatAsk()')}
 <div class="m" style="margin:6px 0">${d.count?'مجدوَل: '+d.count+' تنبيه'+(nx?' • التالي: '+nx:''):'لا توجد تنبيهات مجدولة'}</div>
 ${sam?'<div class="m" style="margin:6px 0;line-height:1.7">سامسونغ: الإعدادات ← البطارية ← حدود الاستخدام في الخلفية ← <b>التطبيقات النائمة</b> و<b>التطبيقات التي لا تُسكَّن أبداً</b>: أضف «مثبت القرآن» إلى الثانية وأخرجه من الأولى.</div>':''}
 <div class="row" style="flex-wrap:nowrap;gap:8px"><button type="button" class="g" style="flex:1;margin:0" onclick="natTest(0)">🔔 تجربة الآن</button><button type="button" style="flex:1;margin:0" onclick="natTest(60)">⏱ بعد دقيقة</button></div></div>`}
async function natBatAsk(){const N=libNat();if(!N)return;try{await N.batteryOpen();toast('اختر «السماح» ليعمل المنبّه حتى بعد إغلاق التطبيق')}catch(e){dbg(e)}}
/* ودجت «وِرد اليوم» على الشاشة الرئيسية (أندرويد، يحتاج نسخة تدعمه) */
let widSig='',widT=0;
function widData(){const n=new Date(),d=due(),td=S.logs.filter(l=>l.date==ymd(n)).length,tot=td+d.length,st=typeof streak=='function'?streak():0;
 const w={t:'وِرد اليوم',s:(d.length?'متبقٍّ '+d.length+' من '+tot:tot?'أنجزت كل مهام اليوم ✓':'لا مهام لليوم')+(st>0?' • '+st+' يوم متواصل':''),p:tot?Math.round(td/tot*100):0,l:d.slice(0,3).map(t=>String(t.s||'').replace(/\s+/g,' ').trim().slice(0,48)).filter(Boolean),d:ymd(n)};
 try{w.x=JSON.stringify(widExtra())}catch(e){dbg(e)}
 return w}
async function widSync(force){const N=libNat();if(!N||!N.setWidget||!(natD&&natD.widget))return;try{const w=widData(),sg=JSON.stringify(w);if(!force&&sg==widSig)return;widSig=sg;await N.setWidget(w)}catch(e){widSig='';dbg(e)}}
function widQ(){clearTimeout(widT);widT=setTimeout(()=>widSync(),2000)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)widSync()});
function natQ(){try{widQ()}catch(e){dbg(e)}if(!natOn())return;clearTimeout(natT);natT=setTimeout(()=>natSync(),1500)}
function natBuild(){const out=[],now=Date.now();let id=1;
 const msg=(h,m)=>(typeof MSG!='undefined'&&MSG.length)?MSG[(h*60+m)%MSG.length]:'حان الوقت';
 (S.alarms||[]).filter(a=>a.on).forEach(a=>{const [h,m]=String(a.time).split(':').map(Number);if(isNaN(h)||isNaN(m))return;const title=a.k=='حفظ'?'📖 وقت الحفظ':'🔁 وقت المراجعة',body=msg(h,m);
  if(a.once){const d=new Date();d.setHours(h,m,0,0);if(d.getTime()<=now)d.setDate(d.getDate()+1);out.push({id:id++,kind:'alarm',title,body,once:true,at:d.getTime()})}
  else(a.days||[]).forEach(i=>out.push({id:id++,kind:'alarm',title,body,once:false,wd:i+1,h,m}))});
 (S.rem||[]).filter(r=>!r.done&&Date.parse(r.at)>now).forEach(r=>out.push({id:id++,kind:'remind',title:'📌 تذكير: '+r.t,body:'حان موعد التذكير',once:true,at:Date.parse(r.at)}));
 /* إشعار انتهاء مؤقّت المهمة/المتسابق والمؤقّت الرئيسي (يصل حتى والتطبيق مغلق أو ممسوح من الخلفية) */
 [...(S.tasks||[]).filter(t=>t.tm).map(t=>[t.tm,t.s]),...(S.cont||[]).filter(c=>c.tm).map(c=>[c.tm,c.name])].forEach(([m,nm])=>{if(m.run&&!m.ex){const l=mLeft(m);if(l>0)out.push({id:id++,kind:'timer',title:'⏳ انتهى الوقت',body:String(nm||'المهمة'),once:true,at:Math.round((now+l*1000)/1000)*1000})}});
 if(S.timer&&S.timer.run){const l=tL();if(l>0)out.push({id:id++,kind:'timer',title:'⏰ انتهى المؤقت',body:'انتهى الوقت المحدد',once:true,at:Math.round((now+l*1000)/1000)*1000})}
 try{remDaily(now).forEach(x=>out.push({id:id++,kind:'daily',title:x.title,body:x.body,once:true,at:x.at}))}catch(e){dbg(e)}
 /* «افتقدناك»: إشعار واحد بعد 24 ساعة من آخر مرة كان التطبيق فيها مفتوحاً (يتأجّل كلما فتحت التطبيق) — يعمل فقط مع نسخة الأندرويد التي تدعمه */
 if(awayOn()&&natD&&natD.away)out.push({id:id++,kind:'away',title:'لقد افتقدناك، أين أنت؟',body:'وِردك ينتظرك — افتح التطبيق وأكمل من حيث توقفت.',once:true,at:Math.round((now+864e5)/6e4)*6e4});
 return out}
function awayOn(){try{return localStorage.getItem('awayOff')!=='1'}catch(e){return true}}
function awaySet(on){try{localStorage.setItem('awayOff',on?'0':'1')}catch(e){}natSync(true)}
document.addEventListener('visibilitychange',()=>{if(natOn())natSync(true)});
setInterval(()=>{if(!document.hidden&&natOn())natSync(true)},18e5);
async function natSync(force){const N=libNat();if(!N||!N.setSchedule)return;
 const out=natBuild(),sig=JSON.stringify(out.map(({id,...r})=>r));if(!force&&sig==natSig)return;natSig=sig;
 try{await N.setSchedule({items:out})}catch(e){natSig='';dbg(e)}}

/* مفكرة الاقتباسات: كل التظليلات والتعليقات من كل ملفات PDF في المكتبة في صفحة واحدة
   (بحث، تصفية حسب النوع والكتاب، نسخ ومشاركة، والضغط يفتح الكتاب عند صفحة الاقتباس).
   المصدر: m.an = {رقم الصفحة: [عناصر]} حيث r = تظليل نص (s = النص، n = ملاحظة)، c = نقطة تعليق (n)، x = مربع نص (n).
   + «اقتباساتي»: اقتباسات يكتبها المستخدم بنفسه في S.qn=[{id,t,s,at}] (تُزامَن مع الحساب كباقي البيانات).
   + كل كتاب مجموعة قابلة للطيّ (الحالة المطويّة في localStorage.qmQc). */
Object.assign(IC,{quote:'<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'});
let libQv=0,qnQ='',qnF='all',qnB='',qnLim=120,qnA=[],qnCol=new Set();
try{qnCol=new Set(JSON.parse(localStorage.getItem('qmQc')||'[]'))}catch(e){}
const QN_MY='_my',QN_MAX=500;
const qnMine=()=>(S.qn=Array.isArray(S.qn)?S.qn:[]);
const qnKey=o=>o.my?QN_MY:o.m.id;
const qnTitle=o=>o.my?hqT('اقتباساتي','My quotes'):libTitle(o.m);
function qnAllMine(){return qnMine().filter(q=>q&&String(q.t||'').trim()).map(q=>({my:1,q,p:0,it:{s:String(q.t),n:'',c:'#7e57c2'}}))}
function qnAll(){const out=[];libM.forEach(m=>{if(m.trashAt||!m.an)return;Object.keys(m.an).forEach(p=>{const a=m.an[p];if(!Array.isArray(a))return;a.forEach(it=>{if(!it||!(it.t=='r'||it.t=='c'||(it.t=='x'&&it.n)))return;if(!String(it.s||'').trim()&&!String(it.n||'').trim())return;out.push({m,p:+p,it})})})});return out}
const qnHasNote=it=>!!String(it.n||'').trim();
function qnFiltered(){const q=libNorm(qnQ.trim());let a=qnF=='m'?[]:qnAll();if(qnF=='all'||qnF=='m')a=a.concat(qnAllMine());if(qnB)a=a.filter(o=>qnKey(o)==qnB);
 if(qnF=='h')a=a.filter(o=>!qnHasNote(o.it));else if(qnF=='n')a=a.filter(o=>qnHasNote(o.it));
 if(q)a=a.filter(o=>libNorm((o.it.s||'')+' '+(o.it.n||'')+' '+qnTitle(o)+' '+(o.my?o.q.s||'':'')).includes(q));
 const ord={};libM.forEach(m=>{ord[m.id]=m.lo||m.at||0});
 a.sort((x,y)=>{const kx=qnKey(x),ky=qnKey(y);if(kx!=ky){if(kx==QN_MY)return -1;if(ky==QN_MY)return 1;return (ord[ky]-ord[kx])||(kx<ky?-1:1)}return x.my?(y.q.at||0)-(x.q.at||0):x.p-y.p});return a}
const qnLine=o=>`«${String(o.it.s||'').trim()}»`;
function qnText(a){const L=[hqT('مفكرة الاقتباسات — مُثبِّت القرآن','Quotes notebook — Quran Keeper'),ymd(new Date()),''];let last=null;
 a.forEach(o=>{if(qnKey(o)!==last){last=qnKey(o);L.push('■ '+qnTitle(o))}
  const s=String(o.it.s||'').trim(),n=String(o.it.n||'').trim();
  if(o.my){L.push('• «'+s+'»'+(String(o.q.s||'').trim()?' — '+String(o.q.s).trim():''));return}
  if(s){L.push('• «'+s+'» ('+hqT('ص ','p. ')+o.p+')');if(n)L.push('   '+hqT('تعليق: ','Note: ')+n)}else L.push('• '+hqT('تعليق','Note')+' ('+hqT('ص ','p. ')+o.p+'): '+n)});return L.join('\n')}
function qnItem(o,k){const s=String(o.it.s||'').trim(),n=String(o.it.n||'').trim();
 if(o.my){const src=String(o.q.s||'').trim();return `<div class="qnI"><button type="button" class="qnT" onclick="qnOpen(${k})" style="border-inline-start:4px solid #7e57c2"><p>${esc(s.slice(0,800))}</p>${src?`<span>— ${esc(src)}</span>`:''}</button><button type="button" class="qnC" aria-label="${hqT('نسخ','Copy')}" onclick="qnCopy(${k})">${svg('copy')}</button></div>`}
 return `<div class="qnI"><button type="button" class="qnT" onclick="qnOpen(${k})" style="border-inline-start:4px solid ${esc(o.it.c||'#ffd600')}">${s?`<p>${esc(s.slice(0,300))}</p>`:''}${n?`<em${s?'':' class="only"'}>${esc(n)}</em>`:''}<span>${hqT('صفحة ','Page ')}${o.p}</span></button><button type="button" class="qnC" aria-label="${hqT('نسخ','Copy')}" onclick="qnCopy(${k})">${svg('copy')}</button></div>`}
function qnHead(o,n,col,st){const t=esc(qnTitle(o));if(st)return `<div class="qnH"><b>${t}</b><span>${n}</span></div>`;
 return `<button type="button" class="qnH${col?'':' open'}" data-g="${esc(qnKey(o))}" aria-expanded="${col?'false':'true'}" onclick="qnTg(this.dataset.g)"><b>${t}</b><span>${n}</span><i class="ch">${svg('chev')}</i></button>`}
function qnSave_(){try{localStorage.setItem('qmQc',JSON.stringify([...qnCol].slice(-300)))}catch(e){}}
function qnTg(g){const was=!qnCol.has(g);if(was)qnCol.add(g);else qnCol.delete(g);qnSave_();$('#qnList').innerHTML=qnList();qnMo(g,was)}
/* حركة الطيّ: السهم يدور من حالته السابقة، وعند الفتح تظهر بطاقات المجموعة بانزلاق خفيف (الإعادة الكاملة للقائمة تلغي الحركة الطبيعية فنعيدها يدوياً) */
function qnMo(g,was){try{const h=[...document.querySelectorAll('#qnList .qnH')].find(x=>x.dataset.g===g);if(!h)return;h.classList.toggle('open',was);void h.offsetWidth;h.classList.toggle('open',!was);
 if(!was){let n=h.nextElementSibling;while(n&&!n.classList.contains('qnH')&&!n.classList.contains('qnMore')&&!n.classList.contains('qnBar')){n.classList.add('moRise');n=n.nextElementSibling}}}catch(e){}}
function qnTgAll(){const ks=[...new Set(qnFiltered().map(qnKey))];if(ks.every(g=>qnCol.has(g)))ks.forEach(g=>qnCol.delete(g));else ks.forEach(g=>qnCol.add(g));qnSave_();$('#qnList').innerHTML=qnList()}
function qnList(){const a=qnFiltered();qnA=a;if(!a.length)return `<div class="lbNo">${qnQ.trim()||qnB||qnF!='all'?hqT('لا توجد نتائج مطابقة','No matching results'):hqT('لا توجد اقتباسات بعد','No quotes yet')}</div>`;
 const srch=!!(qnQ.trim()||qnB),cnt={},grp=[];a.forEach(o=>{const g=qnKey(o);if(!cnt[g]){cnt[g]=0;grp.push(g)}cnt[g]++});
 const isCol=g=>!srch&&qnCol.has(g);let h='',last=null,shown=0,vis=0;a.forEach(o=>{if(!isCol(qnKey(o)))vis++});
 if(grp.length>1&&!srch)h+=`<div class="qnBar"><button type="button" onclick="qnTgAll()">${grp.every(isCol)?hqT('فتح الكل','Expand all'):hqT('طيّ الكل','Collapse all')}</button></div>`;
 for(let k=0;k<a.length;k++){const o=a[k],g=qnKey(o),col=isCol(g);
  if(g!==last){last=g;if(col||shown<qnLim)h+=qnHead(o,cnt[g],col,srch)}
  if(col||shown>=qnLim)continue;h+=qnItem(o,k);shown++}
 if(vis>shown)h+=`<button type="button" class="g qnMore" onclick="qnLim+=120;$('#qnList').innerHTML=qnList()">${hqT('عرض المزيد','Show more')} (${vis-shown})</button>`;return h}
function qnPage(){const all=qnAll(),bk=[],seen={};all.forEach(o=>{if(!seen[o.m.id]){seen[o.m.id]=1;bk.push(o.m)}});bk.sort((x,y)=>libTitle(x).localeCompare(libTitle(y)));
 const mine=qnMine().filter(q=>q&&String(q.t||'').trim()).length;if(qnB&&!seen[qnB]&&!(qnB==QN_MY&&mine))qnB='';if(qnF=='m'&&!mine)qnF='all';
 const chips=[['all',hqT('الكل','All')],['h',hqT('تظليلات','Highlights')],['n',hqT('تعليقات','Notes')]].concat(mine?[['m',hqT('اقتباساتي','Mine')]]:[]).map(([k,t])=>`<button type="button" class="${qnF==k?'on':''}" onclick="qnF='${k}';qnLim=120;draw()">${t}</button>`).join('');
 const sel=bk.length+(mine?1:0)>1?`<select class="qnSel" aria-label="${hqT('الكتاب','Book')}" onchange="qnB=this.value;qnLim=120;draw()"><option value="">${hqT('كل الكتب','All books')}</option>${mine?`<option value="${QN_MY}" ${qnB==QN_MY?'selected':''}>${hqT('اقتباساتي','My quotes')}</option>`:''}${bk.map(m=>`<option value="${esc(m.id)}" ${qnB==m.id?'selected':''}>${esc(libTitle(m))}</option>`).join('')}</select>`:'';
 return `<div class="lbTop"><div><h2>${hqT('الاقتباسات','Quotes')}</h2><p>${all.length} ${hqT('اقتباس وتعليق من','quotes and notes from')} ${bk.length} ${hqT('كتاب','book(s)')}${mine?` • ${mine} ${hqT('من اقتباساتي','of mine')}`:''}</p></div><div class="lbVw"><button type="button" class="on" aria-label="${hqT('رجوع','Back')}" onclick="qnClose()">${svg('x')}</button></div></div>
 <div class="lbSr">${svg('lbSearch')}<input id="qnSr" type="search" placeholder="${hqT('ابحث في اقتباساتك وتعليقاتك…','Search your quotes and notes…')}" value="${esc(qnQ)}" autocomplete="off" oninput="qnQ=this.value;qnLim=120;$('#qnList').innerHTML=qnList()"></div>
 <button type="button" class="qnAdd" onclick="qnEdit('')">${svg('plus')} ${hqT('إضافة اقتباس','Add a quote')}</button>
 <div class="qnF"><div class="lbSeg">${chips}</div>${sel}</div>
 <div class="lbAct"><button type="button" class="lbSec" onclick="qnExp('copy')">${svg('copy')} ${hqT('نسخ القائمة','Copy list')}</button><button type="button" class="lbPri" onclick="qnExp('share')">${svg('lbUp')} ${hqT('مشاركة','Share')}</button></div>
 <div id="qnList">${qnList()}</div>`}
function qnOpenPage(){libQv=1;qnQ='';qnF='all';qnB='';qnLim=120;draw();try{window.scrollTo(0,0)}catch(e){}}
function qnClose(){libQv=0;draw()}
function qnOpen(k){const o=qnA[k];if(!o)return;if(o.my){qnEdit(o.q.id);return}if(LV||LD)return;o.m.lo=Date.now();libPut(o.m);libView(o.m.id,o.p)}
async function qnCopy(k){const o=qnA[k];if(!o)return;const s=String(o.it.s||'').trim(),n=String(o.it.n||'').trim(),t=o.my?qnLine(o)+(String(o.q.s||'').trim()?'\n— '+String(o.q.s).trim():''):(s?qnLine(o):'')+(n?(s?'\n':'')+n:'')+'\n— '+libTitle(o.m)+'، '+hqT('ص ','p. ')+o.p;toast(await hqCopyTxt(t)?hqT('تم النسخ','Copied'):hqT('تعذّر النسخ','Copy failed'))}
async function qnExp(kind){const a=qnFiltered();if(!a.length){toast(hqT('لا توجد اقتباسات للتصدير','Nothing to export'));return}const t=qnText(a);
 if(kind=='copy'){toast(await hqCopyTxt(t)?hqT('تم نسخ القائمة','List copied'):hqT('تعذّر النسخ','Copy failed'));return}
 if(!await hqShareTxt(t,'quotes-'+ymd(new Date())+'.txt'))toast(hqT('تعذّرت المشاركة','Sharing failed'))}

/* اقتباساتي: إضافة/تعديل/حذف اقتباس يكتبه المستخدم */
function qnEdit(id){const q=id?qnMine().find(x=>x.id==id):null;if(id&&!q)return;
 $('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)libSX()"><div class="lbS"><div class="lbSh"><b>${q?hqT('تعديل الاقتباس','Edit quote'):hqT('اقتباس جديد','New quote')}</b></div>
 <label class="qnL" for="qnTx">${hqT('الاقتباس','Quote')}</label><textarea id="qnTx" rows="6" maxlength="2000" placeholder="${hqT('اكتب الاقتباس الذي أعجبك…','Write the quote you liked…')}">${esc(q?q.t:'')}</textarea>
 <label class="qnL" for="qnSc">${hqT('المصدر (اختياري)','Source (optional)')}</label><input id="qnSc" maxlength="120" placeholder="${hqT('اسم الكتاب أو القائل','Book or author')}" value="${esc(q?q.s||'':'')}" autocomplete="off">
 <button type="button" class="qnSv" onclick="qnSave('${q?esc(q.id):''}')">${hqT('حفظ','Save')}</button>
 ${q?`<button type="button" class="g bad qnSv" onclick="qnDel('${esc(q.id)}')">${svg('trash')} ${hqT('حذف الاقتباس','Delete quote')}</button>`:''}</div></div>`;
 if(!q)setTimeout(()=>{const e=$('#qnTx');if(e)try{e.focus()}catch(x){}},150)}
function qnSave(id){const e=$('#qnTx'),c=$('#qnSc');if(!e)return;const t=String(e.value||'').trim().slice(0,2000),sc=String(c&&c.value||'').trim().slice(0,120);
 if(!t){toast(hqT('اكتب نص الاقتباس','Write the quote text'));return}
 const L=qnMine();
 if(id){const q=L.find(x=>x.id==id);if(!q){libSX();return}q.t=t;q.s=sc;q.u=Date.now()}
 else{if(L.length>=QN_MAX){toast(hqT('وصلت الحد الأقصى للاقتباسات','Quote limit reached'));return}L.push({id:'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),t,s:sc,at:Date.now()});qnQ='';qnB='';if(qnF!='m')qnF='all'}
 save();libSX();if(libQv)draw();toast(hqT('تم الحفظ','Saved'))}
function qnDel(id){ask(hqT('حذف هذا الاقتباس؟','Delete this quote?'),()=>{S.qn=qnMine().filter(x=>x.id!=id);save();if(libQv)draw()},hqT('نعم، احذف','Yes, delete'))}

/* إحصاءات القراءة: دقائق القراءة اليومية، سلسلة الأيام، الهدف اليومي، ووقت كل كتاب.
   - تُحفظ محلياً فقط في localStorage.qmRd = {d:{'YYYY-MM-DD':ثوانٍ}, b:{معرّف الملف:ثوانٍ}, g:هدف الدقائق}
   - تُحتسب الثواني كل 5 ثوانٍ فقط إذا كان قارئ PDF أو Word مفتوحاً والتطبيق ظاهراً وكان هناك لمس/تمرير خلال آخر 3 دقائق
   - لا ربط بدوال القارئ: مؤقّت واحد خفيف يقرأ LV/LD وقت التشغيل (لذلك لا يعتمد على ترتيب تحميل الملفات) */
const RD_K='qmRd',RD_STEP=5,RD_IDLE=180000,RD_DAY=120,RD_KEEP=400;
let RD_C=null,RD_ACT=0,RD_DIRTY=0,RD_N=0;
function rdLoad(){if(RD_C)return RD_C;let o=null;try{o=JSON.parse(localStorage.getItem(RD_K)||'null')}catch(e){}if(!o||typeof o!='object')o={};if(!o.d||typeof o.d!='object')o.d={};if(!o.b||typeof o.b!='object')o.b={};o.g=+o.g>0?Math.min(600,Math.round(+o.g)):15;return RD_C=o}
function rdFlush(){if(!RD_DIRTY||!RD_C)return;RD_DIRTY=0;const o=RD_C,ks=Object.keys(o.d).sort();if(ks.length>RD_KEEP)ks.slice(0,ks.length-RD_KEEP).forEach(k=>{delete o.d[k]});const bs=Object.keys(o.b);if(bs.length>200)bs.sort((a,b)=>o.b[a]-o.b[b]).slice(0,bs.length-200).forEach(k=>{delete o.b[k]});try{localStorage.setItem(RD_K,JSON.stringify(o))}catch(e){dbg(e)}}
function rdAdd(id,s){const o=rdLoad(),k=ymd(new Date());o.d[k]=(o.d[k]||0)+s;if(id)o.b[id]=(o.b[id]||0)+s;RD_DIRTY=1}
function rdSeen(){RD_ACT=Date.now()}
function rdOpenFile(){return LV&&LV.m?LV.m:LD&&LD.m?LD.m:null}
function rdTick(){if(document.hidden)return;const v=rdOpenFile();if(!v){if(RD_DIRTY)rdFlush();return}
 if(Date.now()-RD_ACT>RD_IDLE)return;rdAdd(v.id,RD_STEP);if(++RD_N%4==0)rdFlush()}
['touchstart','pointerdown','keydown','wheel','scroll'].forEach(e=>document.addEventListener(e,rdSeen,{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)rdFlush()});
window.addEventListener('pagehide',rdFlush);
setInterval(rdTick,RD_STEP*1000);
/* حسابات (نقية) */
const rdDay=off=>{const d=new Date();d.setDate(d.getDate()-off);return ymd(d)};
const rdSecs=(o,off)=>o.d[rdDay(off)]||0;
function rdStreak(o){let n=0,i=rdSecs(o,0)>=RD_DAY?0:1;while(i<RD_KEEP&&rdSecs(o,i)>=RD_DAY){n++;i++}return n}
function rdBest(o){const ks=Object.keys(o.d).filter(k=>o.d[k]>=RD_DAY).sort();let b=0,c=0,p=null;ks.forEach(k=>{const t=Date.parse(k+'T12:00:00');c=p!==null&&Math.round((t-p)/864e5)==1?c+1:1;p=t;if(c>b)b=c});return b}
function rdWeek(o){let s=0;for(let i=0;i<7;i++)s+=rdSecs(o,i);return s}
function rdDur(s){const m=Math.floor(s/60);if(m<1)return s>=5?hqT('أقل من دقيقة','under 1 min'):hqT('0 د','0 min');if(m<60)return m+hqT(' د',' min');const h=Math.floor(m/60),r=m%60;return h+hqT(' س',' h')+(r?' '+r+hqT(' د',' min'):'')}
/* بطاقة المكتبة */
function rdCard(){const o=rdLoad(),t=rdSecs(o,0),g=o.g*60,st=rdStreak(o),pc=Math.min(100,Math.round(t/g*100)),done=t>=g;
 return `<div class="rdC${done?' ok':''}" role="button" tabindex="0" onclick="rdSheet()" onkeydown="if(event.key=='Enter')rdSheet()"><div class="rdI">${svg(st>0?'flame':'timer')}</div><div class="rdM"><b>${done?hqT('أنجزت هدف اليوم','Today\'s goal reached'):hqT('قراءة اليوم','Reading today')}</b><span>${rdDur(t)} ${hqT('من','of')} ${o.g}${hqT(' د',' min')}</span><i class="rdB"><u style="width:${pc}%"></u></i></div><div class="rdS"><b>${st}</b><span>${st==1?hqT('يوم متتالٍ','day streak'):hqT('أيام متتالية','day streak')}</span></div></div>`}
/* نافذة التفاصيل */
function rdSheet(){const o=rdLoad(),g=o.g*60,t=rdSecs(o,0),n=14,days=[];let mx=g;for(let i=n-1;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const s=o.d[ymd(d)]||0;if(s>mx)mx=s;days.push({s,d,i})}
 const wd=hqT('ح ن ث ر خ ج س','S M T W T F S').split(' '),gp=Math.round(g/mx*100);
 const bars=days.map(x=>`<div class="rdD${x.i==0?' td':''}${x.s>=g?' ok':''}"><i style="height:${x.s>0?Math.max(4,Math.round(x.s/mx*100)):0}%"></i><span>${wd[x.d.getDay()]}</span></div>`).join('');
 const bk=Object.keys(o.b).map(id=>({m:libM_(id),s:o.b[id]})).filter(x=>x.m&&!x.m.trashAt&&x.s>=30).sort((a,b)=>b.s-a.s).slice(0,5),bm=bk.length?bk[0].s:1;
 const bl=bk.length?bk.map(x=>`<div class="rdK"><div><b>${esc(libTitle(x.m))}</b><i class="rdB"><u style="width:${Math.max(4,Math.round(x.s/bm*100))}%"></u></i></div><span>${rdDur(x.s)}</span></div>`).join(''):`<div class="m" style="padding:8px 2px">${hqT('سيظهر هنا وقت قراءتك لكل كتاب.','Your time per book will show here.')}</div>`;
 $('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)libSX()"><div class="lbS"><div class="lbSh"><b>${hqT('إحصاءات القراءة','Reading stats')}</b></div>
 <div class="rdT"><div><b>${rdDur(t)}</b><span>${hqT('اليوم','Today')}</span></div><div><b>${rdDur(rdWeek(o))}</b><span>${hqT('آخر 7 أيام','Last 7 days')}</span></div><div><b>${rdStreak(o)}</b><span>${hqT('السلسلة الحالية','Current streak')}</span></div><div><b>${rdBest(o)}</b><span>${hqT('أطول سلسلة','Longest streak')}</span></div></div>
 <div class="rdH">${hqT('آخر 14 يوماً','Last 14 days')}</div><div class="rdG"><div class="rdP"><div class="rdGl" style="bottom:${gp}%"></div>${bars}</div></div>
 <div class="rdH">${hqT('الأكثر قراءة','Most read')}</div>${bl}
 <div class="rdH">${hqT('الهدف اليومي','Daily goal')}</div><div class="rdGo"><button type="button" class="g" aria-label="${hqT('أنقص','Less')}" onclick="rdGoal(-5)">−</button><b>${o.g} ${hqT('دقيقة','min')}</b><button type="button" class="g" aria-label="${hqT('أضف','More')}" onclick="rdGoal(5)">+</button></div>
 <div class="m rdN">${hqT('يُحتسب يوم القراءة من دقيقتين فأكثر. تُسجَّل المدة فقط أثناء فتح ملف وتفاعلك معه، وتبقى على جهازك.','A reading day counts from 2 minutes. Time is recorded only while a file is open and you are interacting; it stays on your device.')}</div>
 <button type="button" class="g" style="width:100%" onclick="acReading()">${svg('share')} ${hqT('مشاركة كرت إنجاز','Share achievement card')}</button>
 <button type="button" class="g bad" style="width:100%" onclick="rdReset()">${hqT('تصفير الإحصاءات','Reset stats')}</button></div></div>`}
function rdGoal(d){const o=rdLoad();o.g=Math.max(5,Math.min(180,o.g+d));RD_DIRTY=1;rdFlush();rdSheet()}
function rdReset(){ask(hqT('تصفير كل إحصاءات القراءة؟ لا يمكن التراجع.','Reset all reading stats? This cannot be undone.'),()=>{const g=rdLoad().g;RD_C={d:{},b:{},g};RD_DIRTY=1;rdFlush();toast(hqT('صُفّرت الإحصاءات','Stats reset'));libSX();if(tab=='lb')draw()},hqT('نعم، صفّر','Yes, reset'),hqT('إلغاء','Cancel'))}

/* ===== المكتبة: التخزين (IndexedDB)، السلة، البحث والفرز، الصور المصغّرة، المشاركة/الحفظ، قائمة الكتب والتحديد ===== */
/* ===== المكتبة: ملفات وكتب على جهازك فقط (IndexedDB) — بلا سحابة — + قارئ PDF احترافي داخل التطبيق ===== */
Object.assign(IC,{share:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',minus:'<path d="M5 12h14"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 lbSearch:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
 lbMark:'<path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/>',
 lbList:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
 lbSel:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/>',
 lbUp:'<path d="M12 16V4.5M7.5 9 12 4.5 16.5 9M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/>',
 lbFold:'<path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z"/>',
 lbRows:'<rect x="4" y="5" width="16" height="5" rx="1.5"/><rect x="4" y="14" width="16" height="5" rx="1.5"/>',
 lbGrid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 lbThumbs:'<rect x="5" y="3.5" width="6" height="7.5" rx="1"/><rect x="13" y="3.5" width="6" height="7.5" rx="1"/><rect x="5" y="13" width="6" height="7.5" rx="1"/><rect x="13" y="13" width="6" height="7.5" rx="1"/>',
 lbDots:'<circle cx="12" cy="5.5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="18.5" r="1.4"/>',
 lbL:'<path d="m15 5-7 7 7 7"/>',lbMoon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',lbRot:'<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',lbFull:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',lbCm:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-5 4v-4h-.5A.5.5 0 0 1 4 15.5z"/>',lbCopy:'<rect x="8" y="8" width="11" height="12" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',lbA1:'<path d="M4 19 9 6l5 13M5.8 15h6.4M17 9h4M19 7v4"/>',lbA2:'<path d="M4 19 9 6l5 13M5.8 15h6.4M17 9h4"/>',
 lbMove:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',lbHand:'<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11M12 10V8.5a1.5 1.5 0 0 1 3 0V11M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.6-2.2L4 14.5a1.5 1.5 0 0 1 2.3-1.9L9 15"/>',lbHl:'<path d="m9 15 7.5-7.5 3 3L12 18H9zM5 21h14"/>',lbUl:'<path d="M6 4v7a6 6 0 0 0 12 0V4M5 20.5h14"/>',lbText:'<path d="M5 6.5V4.5h14v2M12 4.5v15M9 19.5h6"/>',lbEr:'<path d="m7 20-3-3a2 2 0 0 1 0-2.8L14 4.2a2 2 0 0 1 2.8 0l3 3a2 2 0 0 1 0 2.8L11 20zM8 11l6 6M12 20h9"/>',lbUndo:'<path d="M9 8 5 12l4 4M5 12h9a5 5 0 0 1 0 10h-2" transform="translate(0 -5)"/>',lbRedo:'<path d="m15 8 4 4-4 4M19 12h-9a5 5 0 0 0 0 10h2" transform="translate(0 -5)"/>',lbPen:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
 lbOpen:'<path d="M5 4.5h8l5 5V19a.5.5 0 0 1-.5.5h-12A.5.5 0 0 1 5 19zM13 4.5v5h5"/>'});
const LIB_FMAX=200*1048576;
let libM=[],libLoaded=false,libTabF='all',libQ='',libImp=null,libTQ=Promise.resolve(),libPdfP=null,libPdfV='',libWarmed=0,libRT=0;
const libCfg=()=>{const D={days:7,view:'l',sort:'rec'};try{const o=JSON.parse(localStorage.getItem('libCfg')||'{}');if(o.vv!==2)delete o.view;return Object.assign(D,o)}catch(e){return D}};
const libCfgSet=o=>{try{localStorage.setItem('libCfg',JSON.stringify(Object.assign(libCfg(),o,{vv:2})))}catch(e){}};
const libDB=(()=>{let p=null;const open=()=>p||(p=new Promise((ok,no)=>{try{const r=indexedDB.open('qlib_db',2);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('meta'))d.createObjectStore('meta',{keyPath:'id'});if(!d.objectStoreNames.contains('blob'))d.createObjectStore('blob');if(!d.objectStoreNames.contains('thumb'))d.createObjectStore('thumb')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}));
 const tx=async(st,m,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction(st,m),q=f(t);t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})};
 return{all:()=>tx('meta','readonly',t=>t.objectStore('meta').getAll()),putMeta:m=>tx('meta','readwrite',t=>t.objectStore('meta').put(m)),putBlob:(id,b)=>tx('blob','readwrite',t=>t.objectStore('blob').put(b,id)),getBlob:id=>tx('blob','readonly',t=>t.objectStore('blob').get(id)),getTh:id=>tx('thumb','readonly',t=>t.objectStore('thumb').get(id)),putTh:(id,b)=>tx('thumb','readwrite',t=>t.objectStore('thumb').put(b,id)),delTh:id=>tx('thumb','readwrite',t=>t.objectStore('thumb').delete(id)),del:id=>tx(['meta','blob','thumb'],'readwrite',t=>{t.objectStore('meta').delete(id);t.objectStore('blob').delete(id);t.objectStore('thumb').delete(id)})}})();
const libUid=()=>'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const libSz=n=>n<1024?n+' B':n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
const libExt=n=>{const m=/\.([A-Za-z0-9]{1,5})$/.exec(n||'');return m?m[1].toUpperCase():'FILE'};
const libIsPdf=m=>m.type=='application/pdf'||libExt(m.name)=='PDF';
const libIsDoc=m=>libExt(m.name)=='DOCX';
const LIB_OK=['PDF','DOCX','TXT','PNG','JPG','JPEG','WEBP','GIF'];
const libRx=q=>{const M={'ا':'[اأإآٱ]','أ':'[اأإآٱ]','إ':'[اأإآٱ]','آ':'[اأإآٱ]','ى':'[ىي]','ي':'[ىي]','ة':'[ةه]','ه':'[ةه]'};return new RegExp(String(q).trim().split('').map(ch=>/\s/.test(ch)?'\\s+':(M[ch]||ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))+'[\\u064B-\\u065F\\u0670\\u0640]*').join(''),'i')};
const libCol_=e=>({PDF:'#c62828',DOC:'#1565c0',DOCX:'#1565c0',TXT:'#546e7a',EPUB:'#2e7d32',PPT:'#e65100',PPTX:'#e65100',XLS:'#2e7d32',XLSX:'#2e7d32'})[e]||'#6d4c41';
const libAgo=ts=>{const n=Math.floor((Date.now()-ts)/864e5);return n<1?'اليوم':n==1?'أمس':'قبل '+n+' أيام'};
const libDw=n=>n==1?'يوم':n==2?'يومان':n<=10?n+' أيام':n+' يوماً';
const libLeft=m=>{const ms=m.trashAt+libCfg().days*864e5-Date.now();if(ms<=0)return 'ينتهي الآن';const h=Math.ceil(ms/36e5);return h<24?'يُحذف نهائياً بعد '+h+' ساعة':'يُحذف نهائياً بعد '+libDw(Math.ceil(h/24))};
const libM_=id=>libM.find(x=>x.id==id);
const libHas=m=>m.dl!==false;
const libDate=ts=>{const d=new Date(ts||Date.now()),p=n=>String(n).padStart(2,'0');return p(d.getDate())+'/'+p(d.getMonth()+1)+'/'+d.getFullYear()};
const libTitle=m=>m.name.replace(/\.pdf$/i,'');
const libLocal=m=>{const o={};Object.keys(m).forEach(k=>{if(k[0]!='_')o[k]=m[k]});return o};
/* مؤشر «تابع القراءة» للشاشة الرئيسية: آخر ملف فُتح وصفحته، في localStorage حتى لا نحتاج تحميل المكتبة عند الإقلاع */
function libLastSet(m){try{if(!m||m.trashAt||!m.lo||!m.np||m.np<2)return;const c=JSON.parse(localStorage.getItem('qmLast')||'null');if(c&&c.id!=m.id&&(c.t||0)>m.lo)return;localStorage.setItem('qmLast',JSON.stringify({id:m.id,n:m.name,lp:m.lp||1,np:m.np,t:m.lo}))}catch(e){}}
const libPut=m=>{libLastSet(m);return libDB.putMeta(libLocal(m)).catch(dbg)};
const libNorm=s=>String(s||'').replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
const libSX=()=>{pf=null;const s=$('#sh');if(s)s.innerHTML=''};
function libRefresh(){if(tab!='lb'||document.getElementById('libV'))return;clearTimeout(libRT);libRT=setTimeout(()=>{if(tab!='lb'||document.getElementById('libV'))return;const a=document.activeElement;if(a&&a.id=='libSr'){const g=$('#libGrid');if(g)g.innerHTML=libList();return}draw()},150)}

/* ---------- تحميل وحذف ---------- */
async function libLoad(){try{libM=await libDB.all()}catch(e){libM=[];dbg(e)}libLoaded=true;setTimeout(libThMig,2500);await libPurge(true)}
async function libPurge(quiet){const lim=libCfg().days*864e5,dead=libM.filter(m=>m.trashAt&&Date.now()-m.trashAt>=lim);if(!dead.length)return;for(const m of dead){try{await libDestroy(m)}catch(e){dbg(e)}}if(!quiet&&tab=='lb')draw()}
async function libDestroy(m){if(m.dev)libIgnAdd(m.dev);libThRel(m.id);await libDB.del(m.id);libM=libM.filter(x=>x!==m);return true}
async function libBlob(m){if(!libHas(m)){toast('هذا الملف لم يعد موجوداً على الجهاز — احذفه وأضفه من جديد');return null}const b=await libGetB(m);if(!b)toast('تعذّر قراءة الملف من الجهاز');return b}
async function libDel(id){const m=libM_(id);if(!m)return;m.trashAt=Date.now();await libPut(m);toast('نُقل إلى السلة — يُحذف نهائياً بعد '+libDw(libCfg().days));draw()}
async function libRestore(id){const m=libM_(id);if(!m)return;m.trashAt=0;await libPut(m);toast('تم الاسترجاع ✅');libTabF='all';draw()}
function libKill(id){const m=libM_(id);if(!m)return;ask(m.dev?'إزالة «'+m.name+'» من المكتبة نهائياً؟ الملف الأصلي يبقى على جهازك.':'حذف «'+m.name+'» نهائياً من جهازك؟ لا يمكن التراجع.',async()=>{try{if(await libDestroy(m))toast('تم الحذف نهائياً')}catch(e){toast('تعذّر الحذف');dbg(e)}draw()},'نعم، احذف الآن')}
function libEmpty(){const t=libM.filter(m=>m.trashAt);if(!t.length)return;ask('إفراغ السلة؟ سيُحذف '+t.length+' ملف نهائياً ولا يمكن التراجع.',async()=>{for(const m of t){try{await libDestroy(m)}catch(e){dbg(e)}}toast('أُفرغت السلة');draw()},'نعم، أفرغ السلة')}
function libDays(v){libCfgSet({days:Math.max(1,Math.min(365,+v||7))});libPurge();toast('مدة السلة: '+libDw(libCfg().days));draw()}
async function libFav(id){const m=libM_(id);if(!m)return;m.fav=!m.fav;await libPut(m);libSX();draw()}
var libTQc=0,libTK=null,libTAb=0,libThU={},libThQ=new Set();
const LIB_PX='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
/* المصغّرات: Blob مستقل (160px، جودة 0.6) في مخزن thumb، يُعرض عبر ObjectURL ويُحرَّر عند مغادرة تبويب المكتبة */
const libD2B=u=>{const i=u.indexOf(','),bin=atob(u.slice(i+1)),a=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)a[k]=bin.charCodeAt(k);return new Blob([a],{type:(/^data:([^;,]+)/.exec(u)||[])[1]||'image/jpeg'})};
const libThDone=m=>!!m.th&&(!!m.np||!libIsPdf(m));
function libThRel(id){const u=libThU[id];if(u){try{URL.revokeObjectURL(u)}catch(e){}delete libThU[id]}}
function libThFree(){Object.keys(libThU).forEach(libThRel)}
const libThDrop=id=>{libThRel(id);libDB.delTh(id).catch(dbg)};
async function libThLoad(id){if(libThU[id]||libThQ.has(id))return;libThQ.add(id);
 try{const m=libM_(id);if(!m||!m.th)return;let bl;
  if(typeof m.th=='string'){if(m.th.length<3){m.th='';return}bl=libD2B(m.th);libDB.putTh(id,bl).then(()=>{m.th=1;libPut(m)}).catch(dbg)}else bl=await libDB.getTh(id);
  if(!bl){m.th='';libPut(m);return}
  if(tab!='lb')return;const u=URL.createObjectURL(bl);libThU[id]=u;
  document.querySelectorAll('img[data-th]').forEach(im=>{if(im.dataset.th==id&&!im.dataset.ok){im.dataset.ok=1;im.src=u}})}
 catch(e){dbg(e)}finally{libThQ.delete(id)}}
function libThHook(im){if(im.dataset.ok)return;const id=im.dataset.th,u=libThU[id];if(u){im.dataset.ok=1;im.src=u}else libThLoad(id)}
/* ترحيل المصغّرات القديمة (Base64 داخل الميتاداتا) إلى Blob تدريجياً حتى لا تبقى في الذاكرة */
async function libThMig(){for(const m of libM.filter(x=>typeof x.th=='string'&&x.th.length>2)){if(typeof m.th!='string')continue;try{await libDB.putTh(m.id,libD2B(m.th));m.th=1;await libPut(m)}catch(e){dbg(e)}await new Promise(r=>setTimeout(r,80))}}
/* إيقاف قسري لمهمة المصغّرات الجارية (يُستدعى لحظة فتح أي كتاب) */
function libThumbAbort(){libTAb++;const k=libTK;libTK=null;if(!k)return;try{k.rt&&k.rt.cancel()}catch(e){}try{k.task&&k.task.destroy()}catch(e){}try{k.pdf&&k.pdf.destroy()}catch(e){}try{if(k.c)k.c.width=k.c.height=0}catch(e){}}
async function libThSave(m,c){const bl=await new Promise(r=>{try{c.toBlob(r,'image/jpeg',.6)}catch(e){r(null)}});if(!bl)throw new Error('thumb');await libDB.putTh(m.id,bl);libThRel(m.id);m.th=1}
/* مهمة مصغّرات واحدة فقط في الخلفية، بينها مهلة راحة */
const libQThumb=m=>{m._tq=1;libTQc++;libTQ=libTQ.then(async()=>{while(LV||LD||document.visibilityState!='visible')await new Promise(r=>setTimeout(r,900));return libMakeThumb(m)}).catch(dbg).then(()=>new Promise(r=>setTimeout(r,900))).then(()=>{libTQc--;if(tab=='lb')libFill()})};
async function libMakeThumb(m){if(!libHas(m)||m.trashAt||libThDone(m))return;const ab=libTAb,dead=()=>ab!==libTAb,k=libTK={task:null,pdf:null,c:null,rt:null};
 try{
  if(/^image\//.test(m.type||'')){const b=await libGetB(m);if(!b||dead())throw new Error('abort');const bm=await createImageBitmap(b);
   try{const w=160,h=Math.max(1,Math.round(bm.height/bm.width*w)),[c,x]=libCanvas(w,h);k.c=c;x.drawImage(bm,0,0,w,h);if(dead())throw new Error('abort');await libThSave(m,c);c.width=c.height=0}finally{try{bm.close()}catch(e){}}}
  else if(libIsPdf(m)){const s=await libGetS(m);if(!s||dead())throw new Error('abort');let pdf=null,tk=null;
   try{const op=libOpenDoc(s,t=>{tk=t;k.task=t;if(dead())try{t.destroy()}catch(e){}},null,dead);op.catch(()=>{});
    pdf=await Promise.race([op,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),25000))]);k.pdf=pdf;if(dead())throw new Error('abort');
    m.np=pdf.numPages;const pg=await pdf.getPage(1),v1=pg.getViewport({scale:1}),vp=pg.getViewport({scale:160/v1.width}),[c,x]=libCanvas(vp.width,vp.height);k.c=c;
    k.rt=pg.render({canvasContext:x,viewport:vp});await k.rt.promise;if(dead())throw new Error('abort');await libThSave(m,c);c.width=c.height=0;try{pg.cleanup()}catch(e){}}
   finally{if(pdf){try{pdf.destroy()}catch(e){}}else if(tk){try{tk.destroy()}catch(e){}}}}
 }catch(e){if(dead())m._tq=0;else{m._tf=1;dbg(e)}if(libTK===k)libTK=null;return}
 if(libTK===k)libTK=null;await libPut(m);libRefresh()}
function libFill(){if(document.visibilityState!='visible'||LV||LD||libTQc>=1)return;let n=0;libM.forEach(m=>{if(n||m._tq||m._tf||m.trashAt||!libHas(m)||libThDone(m)||!(libIsPdf(m)||/^image\//.test(m.type||'')))return;if((m.size||0)>80e6){m._tf=1;return}n=1;libQThumb(m)})}

/* ---------- إضافة وفتح ومشاركة ---------- */
function libShow(b,name){const url=URL.createObjectURL(b),t=b.type||'';if(/^(image|audio|video|text)\//.test(t)||t=='application/pdf'){const w=window.open(url,'_blank');if(!w)libDlUrl(url,name)}else libDlUrl(url,name);setTimeout(()=>URL.revokeObjectURL(url),120000)}
function libDlUrl(url,name){const a=document.createElement('a');a.href=url;a.download=name||'file';document.body.appendChild(a);a.click();a.remove()}
async function libAdd(files){files=[...(files||[])].filter(f=>f&&f.size!=null);if(!files.length)return[];if(!libLoaded)await libLoad();
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 const out=[],bad=[];let ok=0,dup=0,big=0,fail=0;libImp={n:files.length,i:0};if(tab!='lb')go('lb');else draw();
 for(const f of files){libImp.i++;const nm=f.name||'ملف';
  if(f.size>LIB_FMAX){big++;continue}
  const ex0=libExt(nm);if(!LIB_OK.includes(ex0)){bad.push('«'+nm+'»: صيغة غير مدعومة'+(ex0=='DOC'?' — حوّله إلى DOCX':''));continue}
  try{const hd=new Uint8Array(await f.slice(0,1024).arrayBuffer());if(ex0=='PDF'&&!new TextDecoder('latin1').decode(hd).includes('%PDF')){bad.push('«'+nm+'»: ملف PDF تالف');continue}if(ex0=='DOCX'&&!(hd[0]==0x50&&hd[1]==0x4B)){bad.push('«'+nm+'»: ملف Word تالف');continue}if(f.size<8){bad.push('«'+nm+'»: الملف فارغ');continue}}catch(e){bad.push('«'+nm+'»: تعذّرت قراءة الملف');continue}
  const ex=libM.find(x=>x.name==nm&&x.size==f.size);
  if(ex){if(ex.trashAt){ex.trashAt=0;await libPut(ex)}out.push(ex);dup++;continue}
  const m={id:libUid(),name:nm,size:f.size,type:f.type||(/\.pdf$/i.test(nm)?'application/pdf':''),at:Date.now(),lm:f.lastModified||Date.now(),lo:0,trashAt:0,th:'',lp:1,np:0,fav:false,bk:[],dl:true};
  try{await libDB.putBlob(m.id,f);await libPut(m);libM.push(m);out.push(m);ok++;libQThumb(m)}catch(e){fail++;dbg(e)}
  if(libImp.i%3==0)libRefresh()}
 libImp=null;libTabF=libTabF=='tr'?'all':libTabF;
 if(ok||dup)toast(ok?(ok==1?'تمت الإضافة ✅':'تمت إضافة '+ok+' ملفات ✅'):'الملف موجود في مكتبتك');
 if(big)toast(big+' ملف أكبر من '+libSz(LIB_FMAX)+' لم يُضف');if(bad.length)setTimeout(()=>toast(bad.slice(0,2).join(' • ')+(bad.length>2?' …':'')),ok||dup?2600:0);if(fail)toast('تعذّر حفظ '+fail+' ملف — قد تكون المساحة ممتلئة');
 draw();return out}
function libPick(files){libAdd(files).then(a=>{if(a.length==1)libOpen(a[0].id)}).catch(dbg)}
function libPickDir(files){const a=[...(files||[])].filter(f=>/\.pdf$/i.test(f.name||''));if(!a.length){toast('لا توجد ملفات PDF في هذا المجلد');return}libAdd(a).catch(dbg)}
async function libOpen(id){const m=libM_(id);if(!m)return;m.lo=Date.now();libPut(m);if(libIsPdf(m)){libView(id);return}if(libIsDoc(m)){libDocView(id);return}const b=await libBlob(m);if(b)libShow(b,m.name)}
/* مشاركة أصلية في أندرويد: ملف حقيقي عبر FileProvider بدل Web Share الذي لا يعمل في WebView */
async function libStage(m){const N=libNat();let p=m.dev;if(!p){const b=await libBlob(m);if(!b)return null;const r=await N.cacheBegin({id:'sh_'+m.id,size:b.size});p=r.path;if(!r.ready){for(let o=0;o<b.size;o+=786432){const u=new Uint8Array(await b.slice(o,o+786432).arrayBuffer());await N.cacheAppend({path:p,data:libU2B(u)})}}}
 return {path:p,name:/\.\w{2,5}$/.test(m.name||'')?m.name:(m.name||'file')+'.pdf',mime:libIsPdf(m)?'application/pdf':(m.type||'application/octet-stream')}}
async function libShareNative(m){const N=libNat();if(!(N&&N.shareFile&&natIs()))return false;try{const f=await libStage(m);if(!f)return false;await N.shareFile(f);return true}catch(e){dbg(e,'share');return false}}
/* مشاركة ملف أو أكثر: ملف واحد عبر shareFile، وعدّة ملفات عبر shareFiles (يحتاج APK محدَّث) */
async function libShareMs(ms){const N=libNat();if(!(N&&natIs()))return false;if(ms.length==1)return libShareNative(ms[0]);if(!N.shareFiles)return false;
 try{const fs=[];for(const m of ms){const f=await libStage(m);if(f)fs.push(f)}if(!fs.length)return false;await N.shareFiles({files:fs});return true}catch(e){dbg(e,'shareMany');return false}}
async function libShare(id){libSX();const m=libM_(id);if(!m)return;if(await libShareNative(m))return;const b=await libBlob(m);if(!b)return;const f=new File([b],m.name,{type:m.type||b.type||'application/octet-stream'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:m.name});return}}catch(e){if(e&&e.name=='AbortError')return}libShow(f,m.name)}
async function libSave(id){libSX();const m=libM_(id);if(m)await libSaveMs([m])}
/* تنزيل نسخة: على أندرويد تُحفظ في مجلد التنزيلات (saveFile)، وإن لم تتوفر (APK قديم) تُفتح قائمة المشاركة وفيها «حفظ في الملفات/Drive»؛ وعلى المتصفح تنزيل عادي */
function libProg(msg){let d=$('#libPg');if(!msg){if(d)d.remove();return}if(!d){d=document.createElement('div');d.id='libPg';d.setAttribute('role','status');d.style.cssText='position:fixed;bottom:calc(104px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);background:#1d2036;color:#fff;padding:11px 20px;border-radius:16px;z-index:91;font-size:14px;font-weight:600;box-shadow:0 12px 30px -8px #0008;max-width:88vw;text-align:center';document.body.appendChild(d)}d.textContent=trL(msg)}
/* تنزيل نسخة: الملف الذي عليه تظليل/تعليقات يُحفظ نسخة جديدة فيها التعديلات (والأصل يبقى كما هو)، وغيره يُحفظ كما هو.
   على أندرويد تُحفظ في مجلد التنزيلات (saveFile)، وإن لم تتوفر (APK قديم) تُفتح قائمة المشاركة وفيها «حفظ في الملفات/Drive»؛ وعلى المتصفح تنزيل عادي */
async function libSaveMs(ms){const N=libNat(),nat=!!(N&&natIs()),rest=[];let ok=0,viaShare=0,fail=0;
 if(nat)toast('جارٍ التجهيز…');
 for(const m of ms){
  if(libIsPdf(m)&&libAnN(m)>0){
   try{const r0=await libAnCopy(m,(i,n)=>{libProg('جارٍ تجهيز النسخة بالتعديلات… '+Math.round(i/n*100)+'%')});libProg('');if(!r0){fail++;continue}
    const r=await libOutPdf(r0.b,r0.name);if(r=='dl'||r=='web')ok++;else if(r=='share')viaShare++;else if(r!='x')fail++}
   catch(e){libProg('');dbg(e,'annSave');fail++}
   continue}
  if(nat){let done=false;
   if(N.saveFile){try{const f=await libStage(m);if(f){await N.saveFile(f);ok++;done=true}}catch(e){dbg(e,'save')}}
   if(!done)rest.push(m);
   continue}
  const b=await libBlob(m);if(!b){fail++;continue}const u=URL.createObjectURL(b);libDlUrl(u,m.name);setTimeout(()=>URL.revokeObjectURL(u),60000);ok++;await new Promise(r=>setTimeout(r,300))}
 if(nat&&rest.length){if(await libShareMs(rest))viaShare++;else fail+=rest.length}
 if(nat){if(ok&&!viaShare&&!fail)toast(ok==1?'حُفظت نسخة في مجلد التنزيلات (Downloads)':'حُفظت '+ok+' ملفات في مجلد التنزيلات (Downloads)');
  else if(ok||viaShare){if(viaShare)toast('اختر «حفظ في الملفات» أو Drive من القائمة');else toast('حُفظت '+ok+' ملفات في مجلد التنزيلات (Downloads)')}
  else toast('تعذّر حفظ النسخة')}
 else if(fail&&!ok)toast('تعذّر حفظ النسخة')}
async function libSelShare(){const ms=libSelMs();if(!ms.length)return toast('حدّد ملفاً أولاً');toast('جارٍ التجهيز…');
 if(await libShareMs(ms))return;
 if(natIs()&&ms.length>1){toast('مشاركة عدّة ملفات تحتاج تحديث التطبيق (APK الجديد)');return}
 try{const fs=[];for(const m of ms){const b=await libBlob(m);if(b)fs.push(new File([b],m.name,{type:m.type||b.type||'application/octet-stream'}))}if(fs.length&&navigator.canShare&&navigator.canShare({files:fs})){await navigator.share({files:fs});return}}catch(e){if(e&&e.name=='AbortError')return}
 toast('المشاركة غير مدعومة هنا')}
async function libSelSave(){const ms=libSelMs();if(!ms.length)return toast('حدّد ملفاً أولاً');await libSaveMs(ms)}
function libRen(id){const m=libM_(id);if(!m)return;$('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)libSX()"><div class="lbS"><div class="lbSh"><b>تسمية الملف</b></div><input id="libRn" value="${esc(m.name)}" maxlength="120" onkeydown="if(event.key=='Enter')libRenOk('${esc(m.id)}')"><div class="lbSr2"><button type="button" class="g" onclick="libSX()">إلغاء</button><button type="button" onclick="libRenOk('${esc(m.id)}')">حفظ</button></div></div></div>`;setTimeout(()=>{const i=$('#libRn');if(i){i.focus();i.select()}},80)}
async function libRenOk(id){const m=libM_(id),i=$('#libRn'),n=((i&&i.value)||'').trim();libSX();if(!m||!n)return;m.name=n.slice(0,120);await libPut(m);draw()}
function libMenu(id){const m=libM_(id);if(!m)return;const d=`'${esc(m.id)}'`,pdf=libIsPdf(m);
 $('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)libSX()"><div class="lbS"><div class="lbSh">${libCover(m)}<div><b>${esc(libTitle(m))}</b><span>${libMeta(m)}</span></div></div>
 <button type="button" class="lbSb" onclick="libSX();libOpen(${d})">${svg(pdf?'book':'eye')} فتح</button>
 <button type="button" class="lbSb" onclick="libSX();libSelStart(${d})">${svg('lbSel')} تحديد</button>
 <button type="button" class="lbSb" onclick="libFav(${d})">${svg('star')} ${m.fav?'إزالة من المفضلة':'إضافة إلى المفضلة'}</button>
 <button type="button" class="lbSb" onclick="libShare(${d})">${svg('share')} مشاركة</button>
 <button type="button" class="lbSb" onclick="libSave(${d})">${svg('download')} تنزيل نسخة</button>
 <button type="button" class="lbSb" onclick="libRen(${d})">${svg('edit')} تسمية</button>
 <button type="button" class="lbSb bad" onclick="libSX();libDel(${d})">${svg('trash')} نقل إلى السلة</button></div></div>`}

/* ---------- واجهة المكتبة ---------- */
const libPct=m=>m.np&&m.lp>1?Math.min(100,Math.round((m.lp-1)/Math.max(1,m.np-1)*100)):0;
const libBd=s=>'<bdi>'+s+'</bdi>';
const libMetaL=m=>{const p=libPct(m);return libBd(libDate(m.lm||m.at))+' • '+libBd(libSz(m.size||0))+(p&&p<98?' • '+libBd(p+'%'):'')};
const libMeta=m=>[m.np&&!libIsDoc(m)?libBd(m.np+' صفحة'):'',libBd(libSz(m.size||0))].filter(Boolean).join(' • ');
const libCover=m=>{const e=libExt(m.name),p=libPct(m);return `<div class="lbc" style="--c:${libCol_(e)}">${m.th?`<img src="${libThU[m.id]||LIB_PX}" data-th="${esc(m.id)}"${libThU[m.id]?' data-ok="1"':''} alt="" decoding="async" onload="libThHook(this)" onerror="libThHook(this)">`:`<div class="lbe"><span>${esc(e.slice(0,4))}</span><i>${esc(libTitle(m).slice(0,46))}</i></div>`}<u class="lbsp"></u>${p?`<i class="lbp"><b style="width:${p}%"></b></i>`:''}${m.fav?`<span class="lbf">${svg('star')}</span>`:''}${m.trashAt?'':p>=98?'<em class="lbn ok">مكتمل</em>':!m.lo?'<em class="lbn">جديد</em>':''}</div>`};
function libFiltered(){const cfg=libCfg(),q=libNorm(libQ.trim());let a=libM.filter(m=>libTabF=='tr'?!!m.trashAt:!m.trashAt);if(libTabF=='fav')a=a.filter(m=>m.fav);if(q)a=a.filter(m=>libNorm(m.name).includes(q));const s=cfg.sort;
 a.sort(libTabF=='tr'?(x,y)=>y.trashAt-x.trashAt:s=='name'?(x,y)=>x.name.localeCompare(y.name,'ar'):s=='size'?(x,y)=>(y.size||0)-(x.size||0):s=='add'?(x,y)=>y.at-x.at:(x,y)=>(y.lo||y.at)-(x.lo||x.at));return a}
function libCard(m){const d=esc(m.id),p=libPct(m),on=libSel&&libSel.has(m.id),ck=libSel?`<span class="lbCk">${on?'✓':''}</span>`:'';
 const cl=(libSel?' lbS0':'')+(on?' lbOn':'');
 if(m.trashAt)return `<div class="lbk lbt${cl}" data-id="${d}" onclick="libTap('${d}')"><div class="lbc-w">${libCover(m)}</div><div class="lbi"><b>${esc(libTitle(m))}</b><span>${libSz(m.size||0)} • ${libLeft(m)}</span>${libSel?'':`<div class="lbq"><button type="button" onclick="libRestore('${d}')">${svg('refresh')} استرجاع</button><button type="button" class="g bad" onclick="libKill('${d}')">${svg('trash')} حذف الآن</button></div>`}</div>${ck}</div>`;
 return `<div class="lbk${cl}" role="button" tabindex="0" data-id="${d}" onclick="libTap('${d}')"><div class="lbc-w">${libCover(m)}</div><div class="lbi"><b>${esc(libTitle(m))}</b><span class="lbmg">${libMeta(m)}${p&&p<98?' • '+p+'%':''}</span><span class="lbml">${libMetaL(m)}</span></div>${libSel?ck:`<button type="button" class="lbm" aria-label="خيارات" onclick="event.stopPropagation();libMenu('${d}')">${svg('lbDots')}</button>`}</div>`}
/* ---------- التحديد المتعدد: ضغطة مطوّلة على أي ملف، ثم مفضلة/حذف/استرجاع لعدة ملفات ---------- */
var libSel=null,libLPf=0;
function libTap(id){if(libLPf){libLPf=0;return}if(libSel)libSelTog(id);else{const m=libM_(id);if(m&&!m.trashAt)libOpen(id)}}
function libSelStart(id){libSel=new Set([id]);draw()}
function libSelTog(id){if(!libSel)return;libSel.has(id)?libSel.delete(id):libSel.add(id);draw()}
function libSelExit(){libSel=null;draw()}
function libSelAll(){if(!libSel)return;const ids=(libFiltered()).map(m=>m.id);if(ids.length&&ids.every(i=>libSel.has(i)))libSel.clear();else ids.forEach(i=>libSel.add(i));draw()}
const libSelMs=()=>libSel?[...libSel].map(libM_).filter(Boolean):[];
async function libSelFav(){const ms=libSelMs();if(!ms.length)return toast('حدّد ملفاً أولاً');const on=!ms.every(m=>m.fav);for(const m of ms){m.fav=on;await libPut(m)}toast(on?'أُضيف '+ms.length+' إلى المفضلة ⭐':'أُزيل '+ms.length+' من المفضلة');libSel=null;draw()}
function libSelDel(){const ms=libSelMs();if(!ms.length)return toast('حدّد ملفاً أولاً');ask('نقل '+ms.length+' ملف إلى السلة؟',async()=>{for(const m of ms){m.trashAt=Date.now();await libPut(m)}toast('نُقل '+ms.length+' إلى السلة');libSel=null;draw()},'نعم، انقل')}
async function libSelRestore(){const ms=libSelMs();if(!ms.length)return toast('حدّد ملفاً أولاً');for(const m of ms){m.trashAt=0;await libPut(m)}toast('تم استرجاع '+ms.length+' ✅');libSel=null;libTabF='all';draw()}
function libSelKill(){const ms=libSelMs();if(!ms.length)return toast('حدّد ملفاً أولاً');ask('حذف '+ms.length+' ملف نهائياً؟ لا يمكن التراجع (الملفات الأصلية على الجهاز تبقى).',async()=>{for(const m of ms){try{await libDestroy(m)}catch(e){dbg(e)}}toast('تم الحذف نهائياً');libSel=null;draw()},'نعم، احذف')}
function libSelBars(){if(!libSel)return '';const n=libSel.size,tr=libTabF=='tr',ms=libSelMs(),allFav=ms.length&&ms.every(m=>m.fav);
 const b=(ic,t,f,c)=>`<button type="button" class="${c||''}" onclick="${f}">${svg(ic)}<span>${t}</span></button>`;
 return `<div class="lbSB"><button type="button" class="lbSx" aria-label="إلغاء التحديد" onclick="libSelExit()">${svg('lbL')}</button><b>تم تحديد <bdi>${n}</bdi></b><button type="button" class="lbSx" aria-label="تحديد الكل" onclick="libSelAll()">${svg('check')}</button></div>
 <div class="lbSA">${tr?b('refresh','استرجاع','libSelRestore()')+b('trash','حذف نهائي','libSelKill()','bad'):b('share','مشاركة','libSelShare()')+b('download','تنزيل','libSelSave()')+b('star',allFav?'إزالة المفضلة':'مفضلة','libSelFav()')+b('trash','حذف','libSelDel()','bad')}</div>`}
(function(){let t=0,x=0,y=0;const stop=()=>{clearTimeout(t);t=0};
 document.addEventListener('touchstart',e=>{const k=e.target.closest&&e.target.closest('.lbk[data-id]');if(!k||!e.touches||e.touches.length!=1)return;if(e.target.closest('.lbm,.lbq'))return;x=e.touches[0].clientX;y=e.touches[0].clientY;clearTimeout(t);
  t=setTimeout(()=>{t=0;libLPf=1;setTimeout(()=>{libLPf=0},900);try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}const id=k.dataset.id;if(libSel)libSelTog(id);else libSelStart(id)},430)},{passive:true});
 document.addEventListener('touchmove',e=>{if(!t)return;const q=e.touches[0];if(!q||Math.abs(q.clientX-x)>10||Math.abs(q.clientY-y)>10)stop()},{passive:true});
 ['touchend','touchcancel'].forEach(n=>document.addEventListener(n,stop,{passive:true}));
 document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.lbk[data-id]'))e.preventDefault()})})();
const LIB_CH=24;let libFA=[],libShown=0;
/* عرض تدريجي: دفعة أولى ثم تُضاف الدفعات عند الاقتراب من نهاية القائمة */
function libMoreHook(el){if(el._o)return;const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;if(!el.isConnected){io.disconnect();return}const a=libShown,b=Math.min(libFA.length,a+LIB_CH);libShown=b;el.insertAdjacentHTML('beforebegin',libFA.slice(a,b).map(libCard).join(''));if(b>=libFA.length){io.disconnect();el.remove()}else{io.unobserve(el);io.observe(el)}},{rootMargin:'900px 0px'});el._o=io;io.observe(el)}
function libList(){const a=libFiltered();libFA=a;libShown=0;if(!a.length)return `<div class="lbNo">${libQ.trim()?'لا توجد نتائج مطابقة':libTabF=='fav'?'لم تضف ملفات إلى المفضلة بعد':libTabF=='tr'?'السلة فارغة':'لا توجد ملفات'}</div>`;libShown=Math.min(LIB_CH,a.length);return a.slice(0,libShown).map(libCard).join('')+(libShown<a.length?`<img class="lbMore" alt="" src="${LIB_PX}" onload="libMoreHook(this)" onerror="libMoreHook(this)">`:'')}
function libSortMenu(){const c=libCfg().sort;$('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)libSX()"><div class="lbS"><div class="lbSh"><b>ترتيب الملفات</b></div>${[['rec','الأحدث فتحاً'],['add','الأحدث إضافة'],['name','الاسم (أ - ي)'],['size','الحجم (الأكبر أولاً)']].map(([k,t])=>`<button type="button" class="lbSb ${c==k?'cur':''}" onclick="libCfgSet({sort:'${k}'});libSX();draw()">${svg('check')} ${t}</button>`).join('')}</div></div>`}
function libPage(){
 if(!libLoaded){libLoad().then(()=>{if(tab=='lb')draw()}).catch(dbg);return `<div class="lbTop"><div><h2>المكتبة</h2><p>جارٍ التحميل…</p></div></div>${skelCards(4)}`}
 if(libQv)return qnPage();
 libWarm();libFill();
 const cfg=libCfg(),live=libM.filter(m=>!m.trashAt),tr=libM.filter(m=>m.trashAt),fav=live.filter(m=>m.fav).length,used=live.reduce((s,m)=>s+(m.size||0),0);
 if(tr.some(m=>Date.now()-m.trashAt>=cfg.days*864e5))setTimeout(libPurge,0);
 const hero=libTabF=='all'&&!libQ.trim()?libM.filter(m=>!m.trashAt&&(libIsPdf(m)||libIsDoc(m))&&libHas(m)&&m.lo&&m.lp>1&&m.np&&m.lp<m.np).sort((a,b)=>b.lo-a.lo)[0]:null;
 const imp=libImp?`<div class="lbIm"><div><b>جارٍ الاستيراد…</b><span>${libImp.i} / ${libImp.n}</span></div><div class="lbpb"><i style="width:${Math.round(libImp.i/libImp.n*100)}%"></i></div></div>`:'';
 const top=`<div class="lbTop"><div><h2>المكتبة</h2><p>${live.length?live.length+' ملف • '+libSz(used)+' على جهازك':'ملفاتك تُحفظ على جهازك فقط'}</p></div><div class="lbVw"><button type="button" class="${cfg.view=='g'?'on':''}" aria-label="شبكة" onclick="libCfgSet({view:'g'});draw()">${svg('lbGrid')}</button><button type="button" class="${cfg.view=='l'?'on':''}" aria-label="قائمة" onclick="libCfgSet({view:'l'});draw()">${svg('lbRows')}</button></div></div>
  <div class="lbSr">${svg('lbSearch')}<input id="libSr" type="search" placeholder="ابحث في مكتبتك…" value="${esc(libQ)}" autocomplete="off" oninput="libQ=this.value;$('#libGrid').innerHTML=libList()"></div>
  <div class="lbAct"><button type="button" class="lbPri" onclick="$('#libFp').click()">${svg('lbUp')} رفع ملف</button><button type="button" class="lbSec" onclick="$('#libFd').click()">${svg('lbFold')} مجلد</button>${libNat()?`<button type="button" class="lbSec" onclick="libScan(1)">${svg('refresh')} فحص</button>`:''}</div>
  <input type="file" id="libFp" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" multiple hidden onchange="libPick(this.files);this.value=''"><input type="file" id="libFd" webkitdirectory multiple hidden onchange="libPickDir(this.files);this.value=''"><input type="file" id="libFa" multiple hidden onchange="libPick(this.files);this.value=''"><div class="lbDz" role="button" tabindex="0" onclick="$('#libFp').click()">${svg('lbUp')}<span>اسحب ملفات PDF أو Word وأفلتها هنا، أو اضغط للاختيار</span></div>${imp}${(libNat()&&libAcc===false)?`<div class="lbIm"><div><b>لعرض ملفات PDF الموجودة على جهازك</b><span>يلزم السماح بالوصول إلى الملفات</span></div><button type="button" class="lbPri" onclick="libAskAccess()" style="margin-top:8px">السماح بالوصول</button></div>`:''}${libScn?`<div class="lbIm"><div><b>جارٍ فحص الجهاز عن ملفات PDF…</b></div><div class="lbpb"><i style="width:100%;opacity:.45"></i></div></div>`:''}`;
 if(!libM.length)return `${top}<div class="lbEm"><div class="lbEi"><svg viewBox="0 0 120 120" aria-hidden="true"><rect x="22" y="20" width="26" height="82" rx="5" fill="none" stroke="var(--gold)" stroke-width="3.5"/><rect x="54" y="20" width="26" height="82" rx="5" fill="var(--pri)" opacity=".92"/><path d="m88 28 20-5 14 70-20 5z" transform="translate(-10 0)" fill="none" stroke="var(--pri)" stroke-width="3.5" stroke-linejoin="round"/></svg></div><b>مكتبتك فارغة</b><span>ارفع ملف PDF أو Word أو استورد مجلداً كاملاً، وسيظهر هنا بغلاف وتقدّم قراءة ويُفتح بسرعة. كل شيء يبقى على جهازك.</span></div>`;
 const seg=[['all','الكل',live.length],['fav','المفضلة',fav],['tr','السلة',tr.length]].map(([k,t,n])=>`<button type="button" class="${libTabF==k?'on':''}" onclick="libTabF='${k}';libSel=null;draw()">${t}<b>${n}</b></button>`).join('');
 const sort=libTabF=='tr'?'':`<button type="button" class="lbSo" aria-label="ترتيب" onclick="libSortMenu()">${svg('sliders')}</button>`;
 const qb=libTabF!='tr'?`<button type="button" class="lbSo" aria-label="${hqT('الاقتباسات','Quotes')}" onclick="qnOpenPage()">${svg('quote')}</button>`:'';
 const trT=libTabF=='tr'?`<div class="lbT"><div class="m" style="line-height:1.7">الملفات المحذوفة تبقى هنا للاسترجاع ثم تُحذف نهائياً بعد المدة التي تحدّدها.</div><div class="row" style="flex-wrap:nowrap;margin-top:8px"><span style="flex:1">مدة الاحتفاظ</span><select onchange="libDays(this.value)" style="width:auto;margin:0">${[...new Set([1,3,7,14,30,60,90,cfg.days])].sort((a,b)=>a-b).map(d=>`<option value="${d}" ${d==cfg.days?'selected':''}>${libDw(d)}</option>`).join('')}</select></div>${tr.length?`<button type="button" class="g bad" style="width:100%;margin-top:10px" onclick="libEmpty()">${svg('trash')} إفراغ السلة الآن</button>`:''}</div>`:'';
 const pc=hero?libPct(hero):0;
 const hr=hero?`<div class="lbR" role="button" tabindex="0" onclick="libOpen('${esc(hero.id)}')"><div class="lbc-w">${libCover(hero)}</div><div class="lbRi"><span class="lbRk">تابع القراءة</span><b>${esc(libTitle(hero))}</b><span class="m">${libIsDoc(hero)?'وثيقة Word':'صفحة '+hero.lp+' من '+hero.np}</span><div class="lbRp"><i class="lbRb"><b style="width:${pc}%"></b></i><em>${pc}%</em></div><span class="lbRg">متابعة ${svg('lbL')}</span></div></div>`:'';
 const rdb=libTabF=='all'&&!libQ.trim()&&live.length?rdCard():'';
 return `${libSelBars()}${top}${hr}${rdb}<div class="lbFt"><div class="lbSeg">${seg}</div>${qb}${sort}</div>${trT}<div id="libGrid" class="${cfg.view=='l'||libTabF=='tr'?'lbG lbL':'lbG'}${libSel?' lbS1':''}">${libList()}</div>`}
/* بناء ملف PDF من صفحات مصوّرة (جودة عالية) مع رسم التظليل والتعليقات والنصوص فوق كل صفحة.
   prog(i,np) تُستدعى قبل كل صفحة وإن أعادت false أُلغي البناء (يرجع null) */
const libQual=np=>np<=40?{s:3,w:2400}:np<=120?{s:2.4,w:2000}:{s:2,w:1800};
async function libBuildPdf(pdf,np,ans,prog){
 const enc=new TextEncoder(),parts=[],xr=[],q=libQual(np);let pos=0;const W=b=>{parts.push(b);pos+=b.byteLength},S_=t=>W(enc.encode(t));
 S_('%PDF-1.4\n');xr[1]=pos;S_('1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n');const kids=[];for(let i=0;i<np;i++)kids.push((5+3*i)+' 0 R');xr[2]=pos;S_('2 0 obj<</Type/Pages/Count '+np+'/Kids['+kids.join(' ')+']>>endobj\n');
 for(let i=1;i<=np;i++){if(prog&&prog(i-1,np)===false)return null;const pg=await pdf.getPage(i),v1=pg.getViewport({scale:1}),sc=Math.min(q.s,q.w/v1.width),vp=pg.getViewport({scale:sc}),[c,x]=libCanvas(vp.width,vp.height);await pg.render({canvasContext:x,viewport:vp}).promise;lvAnPaint(x,(ans&&ans[i])||[],c.width/1000);
  const jb=await new Promise(r=>c.toBlob(r,'image/jpeg',.9)),jd=new Uint8Array(await jb.arrayBuffer()),n0=3+3*(i-1),pw=v1.width.toFixed(2),ph=v1.height.toFixed(2);
  xr[n0]=pos;S_(n0+' 0 obj<</Type/XObject/Subtype/Image/Width '+c.width+'/Height '+c.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jd.length+'>>stream\n');W(jd);S_('\nendstream endobj\n');
  const cs='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';xr[n0+1]=pos;S_((n0+1)+' 0 obj<</Length '+cs.length+'>>stream\n'+cs+'\nendstream endobj\n');
  xr[n0+2]=pos;S_((n0+2)+' 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+pw+' '+ph+']/Resources<</XObject<</Im0 '+n0+' 0 R>>>>/Contents '+(n0+1)+' 0 R>>endobj\n');c.width=c.height=0;try{pg.cleanup()}catch(e){}await new Promise(r=>setTimeout(r,0))}
 const n=3*np+3,xs=pos;let t='xref\n0 '+n+'\n0000000000 65535 f \n';for(let k=1;k<n;k++)t+=String(xr[k]).padStart(10,'0')+' 00000 n \n';S_(t+'trailer<</Size '+n+'/Root 1 0 R>>\nstartxref\n'+xs+'\n%%EOF');
 return new Blob(parts,{type:'application/pdf'})}
/* حفظ ملف PDF مُولَّد: أندرويد → مجلد التنزيلات (saveFile) ثم قائمة المشاركة؛ المتصفح → مشاركة أو تنزيل عادي. يرجع 'dl' | 'share' | 'web' | 'x' (أُلغي) | '' (فشل) */
async function libOutPdf(b,name){const N=libNat();
 if(N&&natIs()&&(N.saveFile||N.shareFile)){try{const r=await N.cacheBegin({id:'ex_'+Date.now(),size:b.size});for(let o=0;o<b.size;o+=786432){const u=new Uint8Array(await b.slice(o,o+786432).arrayBuffer());await N.cacheAppend({path:r.path,data:libU2B(u)})}
   const f={path:r.path,name,mime:'application/pdf'};
   if(N.saveFile){try{await N.saveFile(f);return 'dl'}catch(e){dbg(e,'outSave')}}
   if(N.shareFile){await N.shareFile(f);return 'share'}}catch(e){dbg(e,'outPdf')}return ''}
 const f=new File([b],name,{type:'application/pdf'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return 'share'}}catch(e){if(e&&e.name=='AbortError')return 'x'}
 const u=URL.createObjectURL(f);libDlUrl(u,name);setTimeout(()=>URL.revokeObjectURL(u),60000);return 'web'}
const libOutMsg=r=>r=='dl'?'حُفظت نسخة بالتعديلات في مجلد التنزيلات (Downloads)':r=='share'?'اختر «حفظ في الملفات» أو Drive من القائمة':r=='web'?'حُفظت نسخة بالتعديلات':r=='x'?'':'تعذّر حفظ النسخة';
const libAnN=m=>{let n=0;try{Object.keys(m.an||{}).forEach(k=>{n+=((m.an[k]||[]).length)})}catch(e){}return n};
async function lvExport(){const L=LV;if(!L||!L.pdf)return;lvTaDone();lvSheet('');lvBusy('جارٍ تجهيز النسخة… 0%');
 try{const b=await libBuildPdf(L.pdf._load?await L.pdf._load():L.pdf,L.np,L.m.an,(i,n)=>{if(LV!==L)return false;lvBusy('جارٍ تجهيز النسخة… '+Math.round(i/n*100)+'%')});
  if(!b){lvBusy('');return}
  if(LV===L)lvBusy('جارٍ الحفظ…');const r=await libOutPdf(b,libTitle(L.m).replace(/\.pdf$/i,'')+' (معدّل).pdf');lvBusy('');const t=libOutMsg(r);if(t)lvNote(t)}
 catch(e){dbg(e);lvBusy('');lvNote('تعذّر تصدير الملف')}}
/* نسخة PDF من ملف في المكتبة عليه تظليل/تعليقات: تُبنى من الأصل مع رسم التعديلات (بدون فتح الملف في العارض) */
async function libAnCopy(m,prog){const s=await libSrc(m);if(!s)return null;let doc=null;try{doc=await libOpenDoc(s);const b=await libBuildPdf(doc,doc.numPages,m.an,prog);return b?{b,name:libTitle(m).replace(/\.pdf$/i,'')+' (معدّل).pdf'}:null}finally{try{if(doc)doc.destroy()}catch(e){}}}

/* ---------- ملفات تُشارَك إلى التطبيق + سحب وإفلات + الإقلاع ---------- */
async function libShareIn(){try{if(!('caches' in window))return;const c=await caches.open('share-inbox'),ks=await c.keys();if(!ks.length)return;const files=[];for(const r of ks){const res=await c.match(r);if(!res)continue;const b=await res.blob();let nm='ملف';try{nm=decodeURIComponent(res.headers.get('X-Name')||'')||nm}catch(e){}files.push(new File([b],nm,{type:b.type}));await c.delete(r)}if(files.length)libPick(files)}catch(e){dbg(e)}}

/* تسجيل أخطاء التسميع بالكلمة (في ملف الطالب):
   - شاشة تعرض نص صفحة المصحف (من quran.com عبر exPage ثم تُخزَّن آخر 80 صفحة محلياً في localStorage.qmQp ليعمل دون إنترنت للصفحات المزارة)
   - يختار المعلم نوع الخطأ (حفظ / تجويد / تردد) ثم يضغط الكلمة لوسمها، وضغطة ثانية بالنوع نفسه تزيل الوسم
   - السجلات في s.err = [{d:تاريخ, p:صفحة, c:سورة, n:آية, i:ترتيب الكلمة في الآية بالصفحة, t:نص الكلمة, k:'h'|'t'|'d'}] (تتزامن مع بيانات الطلاب)
   - التجميع: الكلمات التي تتكرر أخطاؤها (أيام مختلفة) والصفحات الأكثر أخطاءً ⇒ اقتراح مراجعة */
const MK_T=[['h','حفظ','Memorization','#d64545'],['t','تجويد','Tajweed','#e8a33d'],['d','تردد','Hesitation','#3b82c4']],MK_KEEP=500,MK_CACHE=80;
let mkS=null,mkTm=0;
const mkTn=k=>{const t=MK_T.find(x=>x[0]==k);return t?hqT(t[1],t[2]):''},mkTc=k=>(MK_T.find(x=>x[0]==k)||[0,0,0,'#888'])[3];
const mkKey=(p,c,n,i)=>p+':'+c+':'+n+':'+i;
/* ===== التجميع (دوال نقية) ===== */
function mkAgo(n){const d=new Date();d.setDate(d.getDate()-n);return ymd(d)}
function mkRep(s,days){const f=mkAgo(days-1),M={};(s.err||[]).forEach(e=>{if(e.d<f)return;const k=mkKey(e.p,e.c,e.n,e.i),o=M[k]||(M[k]={k,p:e.p,c:e.c,n:e.n,t:e.t,ds:new Set(),last:'',ty:{}});o.ds.add(e.d);if(e.d>o.last)o.last=e.d;o.ty[e.k]=(o.ty[e.k]||0)+1});
 return Object.values(M).map(o=>({k:o.k,p:o.p,c:o.c,n:o.n,t:o.t,cnt:o.ds.size,last:o.last,ty:Object.keys(o.ty).sort((a,b)=>o.ty[b]-o.ty[a])[0]})).filter(o=>o.cnt>=2).sort((a,b)=>b.cnt-a.cnt||(b.last<a.last?-1:1))}
function mkPages(s,days){const f=mkAgo(days-1),M={};(s.err||[]).forEach(e=>{if(e.d<f)return;const o=M[e.p]||(M[e.p]={p:e.p,n:0,ds:new Set()});o.n++;o.ds.add(e.d)});return Object.values(M).filter(o=>o.n>=2).sort((a,b)=>b.n-a.n||b.p-a.p).map(o=>({p:o.p,n:o.n,days:o.ds.size}))}
function mkTotals(s,days){const f=mkAgo(days-1),t={h:0,t:0,d:0,all:0};(s.err||[]).forEach(e=>{if(e.d>=f&&t[e.k]!==undefined){t[e.k]++;t.all++}});return t}
/* ===== نص الصفحة وتخزينها المحلي ===== */
function mkCacheGet(p){try{const c=JSON.parse(localStorage.getItem('qmQp')||'{}'),o=c[p];return o?o.v.map(a=>({c:a[0],n:a[1],w:a[2]})):null}catch(e){return null}}
function mkCachePut(p,vs){try{const c=JSON.parse(localStorage.getItem('qmQp')||'{}');c[p]={u:Date.now(),v:vs.map(v=>[v.c,v.n,v.w])};const ks=Object.keys(c);if(ks.length>MK_CACHE)ks.sort((a,b)=>c[a].u-c[b].u).slice(0,ks.length-MK_CACHE).forEach(k=>{delete c[k]});localStorage.setItem('qmQp',JSON.stringify(c))}catch(e){dbg(e)}}
async function mkPage(p){const c=mkCacheGet(p);if(c)return c;const vs=await exPage(p),m=vs.map(v=>({c:v.c,n:v.n,w:v.w.map(x=>[x.t,x.e?1:0])}));mkCachePut(p,m);return m}
/* ===== الشاشة ===== */
function mkStartPage(s){let b=null;(s.log||[]).forEach(e=>{if(!b||e.d>b.d||(e.d==b.d&&e.id>b.id))b=e});if(!b)return 1;if(b.pr&&b.pr.length){const r=b.pr[b.pr.length-1];return Math.max(1,Math.min(604,Math.round(+r[1]||+r[0]||1)))}if(b.ss&&b.ss.length)return hqSpan(b.ss[0])[0];return 1}
function mkMarks(s,d,p){const m={};(s.err||[]).forEach(e=>{if(e.d==d&&e.p==p)m[mkKey(e.p,e.c,e.n,e.i)]={c:e.c,n:e.n,i:e.i,t:e.t,k:e.k}});return m}
function mkOpen(gid,sid,p){const g=hqGrp(gid),s=g&&hqStu(g,sid);if(!s)return;const d=ymd(new Date());mkS={gid,sid,d,p:Math.max(1,Math.min(604,+p||mkStartPage(s))),type:'h',vs:null,off:0,m:{}};mkS.m[mkS.p]=mkMarks(s,d,mkS.p);mkMount();mkLoad()}
function mkMount(){let o=document.getElementById('mk');if(!o){o=document.createElement('div');o.id='mk';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o)}document.body.classList.add('mkOn');mkRender()}
function mkRender(){const o=document.getElementById('mk');if(!o||!mkS)return;const g=hqGrp(mkS.gid),s=hqStu(g,mkS.sid),M=mkS.m[mkS.p]||{};
 const chips=MK_T.map(t=>`<button type="button" class="${mkS.type==t[0]?'on':''}" style="--mc:${t[3]}" onclick="mkType('${t[0]}')"><i></i>${mkTn(t[0])}</button>`).join('');
 let body;if(mkS.off)body=`<div class="mkN">${hqT('لا يتوفر نص هذه الصفحة الآن (يلزم اتصال بالإنترنت لأول مرة). افتح صفحة زرتها سابقاً أو أعد المحاولة عند الاتصال.','This page text is not available right now (needs the internet the first time). Open a page you visited before, or try again when online.')}<button type="button" class="g" onclick="mkLoad()">${hqT('إعادة المحاولة','Retry')}</button></div>`;
 else if(!mkS.vs)body=`<div class="mkN">${hqT('جارٍ تحميل الصفحة…','Loading the page…')}</div>`;
 else body=`<div class="mkT" dir="rtl">${mkS.vs.map(v=>v.w.map((w,i)=>{if(w[1])return `<span class="mkE">﴿${esc(w[0])}﴾</span>`;const k=mkKey(mkS.p,v.c,v.n,i),t=M[k];return `<span class="mkW${t?' m'+t.k:''}" data-k="${k}" onclick="mkTap(${v.c},${v.n},${i},this)">${esc(w[0])}</span>`}).join(' ')).join(' ')}</div>`;
 o.innerHTML=`<div class="mkH"><button type="button" class="g mkX" aria-label="${hqT('إغلاق','Close')}" onclick="mkClose()">${svg('x')}</button><div class="mkHt"><b>${esc(s.n)}</b><span>${hqT('تسجيل أخطاء التسميع','Recitation mistakes')}</span></div><button type="button" class="g mkX" aria-label="${hqT('إرسال الأخطاء لولي الأمر','Send mistakes to the parent')}" onclick="mkRFromMk()">${svg('mail')}</button></div>
 <div class="mkB"><button type="button" class="g mkP" aria-label="${hqT('الصفحة السابقة','Previous page')}" onclick="mkGo(-1)">${svg('chev')}</button><label class="mkPg"><span>${hqT('صفحة','Page')}</span><input type="number" inputmode="numeric" min="1" max="604" value="${mkS.p}" onchange="mkJump(this.value)"></label><button type="button" class="g mkP r" aria-label="${hqT('الصفحة التالية','Next page')}" onclick="mkGo(1)">${svg('chev')}</button></div>
 <div class="mkC">${chips}</div><div class="mkBody">${body}</div><div class="mkF" id="mkF">${mkFoot()}</div>`}
function mkFoot(){const M=mkS.m[mkS.p]||{},c={h:0,t:0,d:0};Object.values(M).forEach(x=>{c[x.k]++});const n=c.h+c.t+c.d;
 return `<span>${n?hqT('أخطاء هذه الصفحة: ','This page: ')+n:hqT('اضغط الكلمة لوسمها بنوع الخطأ المختار','Tap a word to mark it with the chosen type')}</span><span class="mkK">${MK_T.filter(t=>c[t[0]]).map(t=>`<b style="--mc:${t[3]}"><i></i>${c[t[0]]}</b>`).join('')}</span>`}
function mkType(k){if(!mkS)return;mkS.type=k;document.querySelectorAll('#mk .mkC button').forEach((b,i)=>b.classList.toggle('on',MK_T[i][0]==k))}
async function mkLoad(){if(!mkS)return;const p=mkS.p;mkS.vs=null;mkS.off=0;mkRender();let vs=null;try{vs=await mkPage(p)}catch(e){dbg(e,'mk')}
 if(!mkS||mkS.p!=p)return;if(!vs||!vs.length){mkS.off=1}else mkS.vs=vs;mkRender()}
function mkGo(d){if(!mkS)return;mkJump(mkS.p+d)}
function mkJump(v){if(!mkS)return;let p=Math.round(+v);if(!(p>=1))p=1;if(p>604)p=604;if(p==mkS.p&&mkS.vs){return}mkFlush();mkS.p=p;const g=hqGrp(mkS.gid),s=hqStu(g,mkS.sid);if(!mkS.m[p])mkS.m[p]=mkMarks(s,mkS.d,p);mkLoad();const b=document.querySelector('#mk .mkBody');if(b)b.scrollTop=0}
function mkTap(c,n,i,el){if(!mkS||!mkS.vs)return;const p=mkS.p,k=mkKey(p,c,n,i),M=mkS.m[p]||(mkS.m[p]={}),v=mkS.vs.find(x=>x.c==c&&x.n==n),t=v&&v.w[i]?v.w[i][0]:'';
 if(M[k]&&M[k].k==mkS.type)delete M[k];else M[k]={c,n,i,t,k:mkS.type};
 if(el){el.className='mkW'+(M[k]?' m'+M[k].k:'')}const f=document.getElementById('mkF');if(f)f.innerHTML=mkFoot();mkDirty()}
function mkDirty(){clearTimeout(mkTm);mkTm=setTimeout(mkFlush,600)}
/* يُحفظ كل ما وُسم اليوم في الصفحات التي زارها المعلم (يستبدل سجلات اليوم لتلك الصفحات) */
function mkFlush(){clearTimeout(mkTm);mkTm=0;if(!mkS)return;const g=hqGrp(mkS.gid),s=g&&hqStu(g,mkS.sid);if(!s)return;const pgs=Object.keys(mkS.m).map(Number);
 let E=(s.err||[]).filter(e=>!(e.d==mkS.d&&pgs.includes(e.p)));pgs.forEach(p=>{Object.values(mkS.m[p]).forEach(x=>E.push({d:mkS.d,p,c:x.c,n:x.n,i:x.i,t:x.t,k:x.k}))});
 if(E.length>MK_KEEP){E.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);E=E.slice(E.length-MK_KEEP)}
 const same=JSON.stringify(E)==JSON.stringify(s.err||[]);if(!same){s.err=E;save()}}
function mkClose(){mkFlush();const o=document.getElementById('mk');if(o)o.remove();document.body.classList.remove('mkOn');mkS=null;if(tab=='hq')draw()}
/* ===== بطاقة ملف الطالب ===== */
function mkCard(g,s){const T=mkTotals(s,30),R=mkRep(s,60).slice(0,5),P=mkPages(s,30).slice(0,3);
 const sum=T.all?T.all+' '+hqT('خطأ / 30 يوماً','mistakes / 30 days'):hqT('لا أخطاء مسجّلة','None logged');
 const tot=T.all?`<div class="mkS">${MK_T.map(t=>`<span style="--mc:${t[3]}"><i></i>${mkTn(t[0])} <b>${T[t[0]]}</b></span>`).join('')}</div>`:'';
 const rep=R.length?`<div class="mkRh">${hqT('كلمات تتكرر أخطاؤها','Words with repeated mistakes')}</div>`+R.map(o=>`<button type="button" class="mkR" onclick="mkOpen(${g.id},${s.id},${o.p})"><b>«${esc(o.t)}»</b><span>${esc(hqSn(o.c))} ${hqT('آية','ayah')} ${o.n} • ${hqT('ص','p.')} ${o.p}</span><em style="--mc:${mkTc(o.ty)}">×${o.cnt}</em></button>`).join(''):'';
 const sug=P.length?`<div class="mkRh">${hqT('اقتراح للمراجعة','Suggested review')}</div>`+P.map(o=>`<button type="button" class="mkR" onclick="mkOpen(${g.id},${s.id},${o.p})"><b>${hqT('راجع صفحة ','Review page ')}${o.p}</b><span>${o.n} ${hqT('أخطاء في','mistakes on')} ${o.days} ${hqT('أيام','day(s)')}</span></button>`).join(''):'';
 return hqAcc('mk',hqT('أخطاء التسميع','Recitation mistakes'),sum,`<button type="button" class="hvgo" style="width:100%;margin:0 0 4px" onclick="mkOpen(${g.id},${s.id})">${svg('edit')} ${hqT('تسجيل أخطاء اليوم','Log today\'s mistakes')}</button>${T.all?`<button type="button" class="g hvgo" style="width:100%;margin:6px 0 4px" onclick="mkROpen(${g.id},${s.id})">${svg('mail')} ${hqT('إرسال الأخطاء لولي الأمر','Send mistakes to the parent')}</button>`:''}${tot}${rep}${sug}${T.all?'':`<div class="m" style="margin-top:8px">${hqT('افتح صفحة الطالب وسجّل ما أخطأ فيه أثناء التسميع، وسيقترح التطبيق ما يستحق المراجعة.','Open the student\'s page and mark mistakes while they recite; the app will suggest what to review.')}</div>`}`,false)}

/* إرسال أخطاء التسميع لولي الأمر (يعتمد على s.err من 12-mistakes.js):
   - نص (واتساب / نسخ) يسرد كل صفحة وكلماتها الخاطئة بنوعها (حفظ/تجويد/تردد) مع السورة والآية وتكرار الكلمة
   - PDF: لكل صفحة نص المصحف نفسه والكلمات الخاطئة ملوّنة بلون نوعها (يُجلب نص الصفحة من الكاش/الإنترنت؛ إن تعذّر يُكتفى بقائمة الكلمات)
   - الفترة: اليوم / أسبوع / شهر. الكلمة المكرّرة في الفترة تُحسب مرة واحدة (آخر تسجيل) */
const MK_PER=[['d','اليوم','Today'],['7','أسبوع','Week'],['30','شهر','Month']],MK_PSTY={h:'background:#f9d3d3;border-bottom:2px solid #d64545',t:'background:#fbe6bf;border-bottom:2px solid #e8a33d',d:'background:#d3e4f6;border-bottom:2px solid #3b82c4'},MK_RMAX=40;
let mkR=null;
const mkRRg=per=>{const n=per=='d'?1:(+per||7),a=new Date();a.setDate(a.getDate()-(n-1));return{f:ymd(a),t:ymd(new Date()),n}};
/* بيانات الفترة: صفحات مرتّبة، لكل صفحة كلماتها الخاطئة، + مجاميع الأنواع */
function mkRData(s,per){const R=mkRRg(per),M={},T={h:0,t:0,d:0,all:0};
 (s.err||[]).forEach(e=>{if(e.d<R.f||e.d>R.t||T[e.k]===undefined)return;const o=M[e.p]=M[e.p]||{},k=mkKey(e.p,e.c,e.n,e.i);if(!o[k]||e.d>=o[k].d)o[k]=e});
 const pages=Object.keys(M).map(Number).sort((a,b)=>a-b).map(p=>{const w=Object.values(M[p]).sort((x,y)=>x.c-y.c||x.n-y.n||x.i-y.i);w.forEach(x=>{T[x.k]++;T.all++});return{p,w}});
 return{R,pages,T}}
const mkRDy=n=>n==2?'يومين':n<=10?n+' أيام':n+' يوماً',mkRPg=n=>n==1?'صفحة واحدة':n==2?'صفحتين':n<=10?n+' صفحات':n+' صفحة';
function mkRWhen(per,R,h){const f=h?hqLtr(hqDm(R.f)):hqDm(R.f),t=h?hqLtr(hqDm(R.t)):hqDm(R.t);return per=='d'?hqT('اليوم','today')+' ('+t+')':hqT('من '+f+' إلى '+t,'from '+f+' to '+t)}
/* نص الرسالة */
function mkRText(g,s,per){const D=mkRData(s,per),rep={};mkRep(s,60).forEach(o=>{rep[o.k]=o.cnt});const w=hqGn(s),o=[];
 o.push(hqT('السلام عليكم ورحمة الله وبركاته','Peace be upon you and the mercy and blessings of Allah'),'');
 if(!D.T.all){o.push(hqT('لا توجد أخطاء تسميع مسجّلة '+w.tl+' '+s.n+' '+mkRWhen(per,D.R)+'.','No recitation mistakes are logged for '+s.n+' '+mkRWhen(per,D.R)+'.'));return o.concat(['',hqT('— '+g.n,'— '+g.n)]).join('\n')}
 o.push(hqT('أخطاء التسميع '+w.tl+' '+s.n+' — '+mkRWhen(per,D.R),'Recitation mistakes for '+s.n+' — '+mkRWhen(per,D.R)));
 o.push(hqT('عدد الأخطاء: '+D.T.all+' في '+mkRPg(D.pages.length),'Mistakes: '+D.T.all+' on '+D.pages.length+(D.pages.length==1?' page':' pages'))
  +' ('+MK_T.filter(t=>D.T[t[0]]).map(t=>mkTn(t[0])+' '+D.T[t[0]]).join(' • ')+')');
 D.pages.forEach(pg=>{o.push('',hqT('صفحة ','Page ')+pg.p);
  MK_T.forEach(t=>{const L=pg.w.filter(x=>x.k==t[0]);if(!L.length)return;
   o.push('• '+mkTn(t[0])+': '+L.map(x=>'«'+x.t+'» ('+hqSn(x.c)+hqT(' آية ',' ayah ')+x.n+')'+(rep[mkKey(pg.p,x.c,x.n,x.i)]>=2?hqT(' (تكرّر في '+mkRDy(rep[mkKey(pg.p,x.c,x.n,x.i)])+')',' (repeated on '+rep[mkKey(pg.p,x.c,x.n,x.i)]+' days)'):'')).join(hqT('، ',', ')))})});
 o.push('',hqT('نرجو مراجعة هذه الكلمات في البيت، بارك الله فيكم ووفّق '+w.b+'.','Please review these words at home. May Allah bless you and guide your child.'));
 return o.concat(['',hqT('— '+g.n,'— '+g.n)]).join('\n')}
/* PDF: صفحة المصحف مع الكلمات الملوّنة */
function mkRPageHtml(pg,vs,e){const M={};pg.w.forEach(x=>{M[mkKey(pg.p,x.c,x.n,x.i)]=x.k});
 const cnt=MK_T.filter(t=>pg.w.some(x=>x.k==t[0])).map(t=>`<span style="margin-inline-start:10px"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${t[3]};margin-inline-end:4px"></i>${mkTn(t[0])} ${pg.w.filter(x=>x.k==t[0]).length}</span>`).join('');
 let body;
 if(vs&&vs.length)body=`<div dir="rtl" style="font-family:'Amiri Quran','Amiri','Noto Naskh Arabic','Droid Arabic Naskh',serif;font-size:21px;line-height:2.6;text-align:justify;text-align-last:center;margin-top:8px">${vs.map(v=>v.w.map((x,i)=>{if(x[1])return `<span style="color:#9a7b1f">﴿${e(x[0])}﴾</span>`;const k=M[mkKey(pg.p,v.c,v.n,i)];return k?`<span style="${MK_PSTY[k]};border-radius:5px;padding:0 4px;font-weight:700">${e(x[0])}</span>`:e(x[0])}).join(' ')).join(' ')}</div>`;
 else body=`<div style="margin-top:8px;font-size:12.5px;color:#777">${hqT('تعذّر تحميل نص الصفحة؛ هذه الكلمات المسجّلة:','The page text could not be loaded; recorded words:')}</div><div dir="rtl" style="font-size:19px;line-height:2.4;margin-top:4px">${pg.w.map(x=>`<span style="${MK_PSTY[x.k]};border-radius:5px;padding:0 5px;margin-inline-end:6px">${e(x.t)}</span>`).join(' ')}</div>`;
 return `<div style="page-break-inside:avoid;margin:0 0 16px;border:1px solid #d5d9e0;border-radius:10px;padding:10px 16px;-webkit-print-color-adjust:exact;print-color-adjust:exact"><div style="display:flex;justify-content:space-between;align-items:center;font-size:13.5px"><b>${hqT('صفحة ','Page ')}${pg.p}</b><span style="font-size:12px;color:#555">${cnt}</span></div>${body}</div>`}
async function mkRHtml(g,s,per){const D=mkRData(s,per),e=esc,pgs=D.pages.slice(0,MK_RMAX),H=[];
 for(const pg of pgs){let vs=null;try{vs=await mkPage(pg.p)}catch(x){dbg(x,'mkr')}H.push(mkRPageHtml(pg,vs,e))}
 const leg=MK_T.map(t=>`<span style="${MK_PSTY[t[0]]};border-radius:5px;padding:1px 8px;margin-inline-end:8px;font-size:12px">${mkTn(t[0])}</span>`).join('');
 return `<div dir="${hqDir()}" data-notr style="font-family:sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact"><h1 style="font-size:22px;margin:0 0 4px">${hqT('تقرير أخطاء التسميع: ','Recitation mistakes report: ')}${e(s.n)}</h1><div style="color:#555;font-size:13px;margin-bottom:10px">${e(g.n)} • ${mkRWhen(per,D.R,1)}</div>
 <div style="font-size:13.5px;margin-bottom:8px">${hqT('عدد الأخطاء: ','Mistakes: ')}<b>${D.T.all}</b> • ${hqT('الصفحات: ','Pages: ')}<b>${D.pages.length}</b></div><div style="margin-bottom:14px">${leg}</div>${H.join('')}${D.pages.length>MK_RMAX?`<div style="font-size:12px;color:#777">${hqT('اقتُصر التقرير على أول '+MK_RMAX+' صفحة.','The report is limited to the first '+MK_RMAX+' pages.')}</div>`:''}
 <div style="margin-top:14px;font-size:10.5px;color:#888;border-top:1px solid #ddd;padding-top:6px">${hqT('أُنشئ بواسطة تطبيق مُثبِّت القرآن','Generated by Quran Keeper app')} • <bdi dir="ltr">${ymd(new Date())}</bdi></div></div>`}
/* النافذة */
function mkROpen(gid,sid,per){const g=hqGrp(gid),s=g&&hqStu(g,sid);if(!s)return;
 if(!per)per=mkRData(s,'d').T.all?'d':mkRData(s,'7').T.all?'7':'30';
 mkR={gid,sid,per,t:''};mkR.t=mkRText(g,s,per);mkRSheet()}
function mkRSheet(){const R=mkR,g=R&&hqGrp(R.gid),s=g&&hqStu(g,R.sid);if(!s){$('#sh').innerHTML='';return}
 const D=mkRData(s,R.per),none=!D.T.all,chips=MK_PER.map(([k,a,b])=>`<button type="button" class="${R.per==k?'on':'g'}" onclick="mkRPer('${k}')">${hqT(a,b)}</button>`).join('');
 const dis=none?' disabled':'';
 $('#sh').innerHTML=shW(`<b>${hqT('أخطاء التسميع لولي الأمر','Recitation mistakes for the parent')}</b><div class="m" style="margin-top:4px">${esc(s.n)} • ${esc(g.n)}</div><div class="m" style="margin-top:8px">${hqT('الفترة','Period')}</div><div class="hqch hqxc">${chips}</div>
 <div class="mkRs">${none?hqT('لا أخطاء مسجّلة في هذه الفترة.','No mistakes logged in this period.'):`${D.T.all} ${hqT('خطأ في','mistakes on')} ${S.lang=='en'?D.pages.length+' page(s)':mkRPg(D.pages.length)}`+' • '+MK_T.filter(t=>D.T[t[0]]).map(t=>`<span style="--mc:${t[3]}"><i></i>${mkTn(t[0])} ${D.T[t[0]]}</span>`).join('')}</div>
 <div class="m" style="margin-top:8px">${hqT('نص الرسالة (يمكنك تعديله قبل الإرسال)','Message text (you can edit it before sending)')}</div><textarea id="mkrt" rows="7" style="width:100%;box-sizing:border-box;line-height:1.8;font-size:14px" oninput="mkR.t=this.value">${esc(R.t)}</textarea>
 <div class="m" style="margin-top:8px">${hqT('رقم ولي الأمر (واتساب) — يُحفظ للمرة القادمة','Parent\'s WhatsApp number — saved for next time')}</div><input id="mkrp" type="tel" inputmode="tel" dir="ltr" value="${esc(s.ph||'')}" placeholder="962791234567 / 0791234567" onchange="mkRPh(this.value)">
 <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" style="flex:1;min-width:100px"${dis} onclick="mkRGo('wa')">${hqT('واتساب','WhatsApp')}</button><button type="button" class="g" style="flex:1;min-width:84px"${dis} onclick="mkRGo('copy')">${svg('copy')} ${hqT('نسخ','Copy')}</button><button type="button" class="g" style="flex:1;min-width:84px"${dis} onclick="mkRGo('pdf')">${svg('file')} PDF</button></div>
 <button type="button" class="g" onclick="$('#sh').innerHTML=''">${hqT('إغلاق','Close')}</button>`)}
function mkRPer(k){const R=mkR,g=R&&hqGrp(R.gid),s=g&&hqStu(g,R.sid);if(!s)return;R.per=k;R.t=mkRText(g,s,k);mkRSheet()}
function mkRPh(v){const s=hqStu(hqGrp(mkR&&mkR.gid),mkR&&mkR.sid);if(!s)return;s.ph=hqPhone(v);save();const i=$('#mkrp');if(i)i.value=s.ph}
async function mkRGo(k){const R=mkR,g=R&&hqGrp(R.gid),s=g&&hqStu(g,R.sid);if(!s)return;const ta=$('#mkrt');if(ta)R.t=ta.value;const t=R.t;
 if(k=='copy'){toast(await hqCopyTxt(t)?hqT('تم نسخ الرسالة','Message copied'):hqT('تعذّر النسخ','Copy failed'));return}
 if(k=='wa'){const pi=$('#mkrp'),ph=hqPhone(pi?pi.value:s.ph);if(ph!=(s.ph||'')){s.ph=ph;save()}hqWaOpen('https://wa.me/'+ph+'?text='+encodeURIComponent(t));return}
 if(k=='pdf'){toast(hqT('جارٍ تجهيز صفحات المصحف…','Preparing the Quran pages…'));try{const html=await mkRHtml(g,s,R.per);await hqPrint(html,hqT('أخطاء-التسميع-','recitation-mistakes-')+s.n+'-'+ymd(new Date()))}catch(e){dbg(e,'mkr');toast(hqT('تعذّر التصدير','Export failed'))}}}
function mkRFromMk(){if(!mkS)return;const gid=mkS.gid,sid=mkS.sid;mkFlush();mkROpen(gid,sid)}

/* ---------- دفتر الملاحظات ---------- */
const NB_ST=[['lined','📏 مسطّر'],['grid','▦ مربعات'],['dot','⠿ منقّط'],['plain','📄 سادة'],['school','🎓 مدرسي'],['en','ABC']];
const NB_FF=[['system-ui,Tahoma,sans-serif','عادي'],['Georgia,serif','كلاسيكي'],['Courier New,monospace','آلة كاتبة'],['Comic Sans MS,cursive','بخط اليد'],...[['Amiri','نسخ — أميري'],['Amiri Quran','نسخ — أميري قرآن'],['Noto Naskh Arabic','نسخ — نوتو'],['Scheherazade New','نسخ — شهرزاد'],['Lateef','نسخ — لطيف'],['Noto Kufi Arabic','كوفي — نوتو'],['Reem Kufi','كوفي — ريم'],['Kufam','كوفي — كوفام'],['Aref Ruqaa','رقعة — عارف'],['Noto Nastaliq Urdu','نستعليق'],['Cairo','القاهرة'],['Tajawal','تجوّل'],['Almarai','المرعي'],['Changa','تشانغا'],['El Messiri','المسيري'],['Markazi Text','مركزي'],['IBM Plex Sans Arabic','IBM بلكس'],['Harmattan','هرمتان'],['Mada','مدى'],['Lalezar','لالزار (عناوين)'],['Rakkas','رقاص (زخرفي)'],['Jomhuria','جمهورية (زخرفي)'],['Katibeh','كاتبة (خط يد)'],['Mirza','ميرزا'],['Lemonada','ليمونادا']].map(([f,l])=>["'"+f+"',system-ui,serif",l])];
Object.assign(IC,{cvblend:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" fill-opacity=".38"/><path d="M12 3v18"/>',cvsun:'<path d="M4 18a8 8 0 0 1 16 0M12 5v2M5.2 8.4l1.4 1.4M18.8 8.4l-1.4 1.4M2 18h20M6 21h12"/>',cvwave:'<path d="M2 8c3 0 3 3 6 3s3-3 6-3 3 3 6 3M2 15c3 0 3 3 6 3s3-3 6-3 3 3 6 3"/>',cvarch:'<path d="M5 21V10a7 7 0 0 1 14 0v11M3 21h18M9 21v-6a3 3 0 0 1 6 0v6"/>',cvrule:'<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',cvrib:'<circle cx="12" cy="9" r="5"/><path d="m8.6 13.3-1.8 7.7 5.2-2.8 5.2 2.8-1.8-7.7"/>'});
const NB_CV=[['blend','تدرّج ألوان','cvblend'],['aurora','شفق','cvsun'],['terra','تيرازو','palette'],['wave','أمواج','cvwave'],['arch','قوس','cvarch'],['blueprint','مخطط','cvrule'],['paper','ورقي','file'],['ribbon','شريط','cvrib'],['solid','سادة','square']],NB_CVX=['book','glass','sunset','quran'],
NB_CVCHIP=(k,cur,on)=>`<span class="chip ${cur==k[0]?'on':''}" onclick="${on(k[0])}">${svg(k[2])} ${k[1]}</span>`,NB_CVMAP={classic:'book',leather:'terra',modern:'aurora',gradient:'sunset',islamic:'quran',geo:'blueprint',stripe:'wave',band:'ribbon',minimal:'paper',simple:'solid'},NB_CL=['#1b5e20','#1565c0','#6a1b9a','#c62828','#ef6c00','#00695c','#4e342e','#37474f'];
const wc=x=>((x||'').trim().match(/\S+/g)||[]).length;let nbCur=0,nbDr=null,nbT=null,nbEd=0;const nbOpen=new Set();
function nbInit(){if(S.nbs)return;S.nbs=[];const o=S.nb;if(o&&o.notes&&o.notes.some(n=>n.t||n.x))S.nbs.push({id:S.id++,name:'دفتري',desc:'',c:NB_CL[0],cv:'classic',paper:o.style||'lined',fs:o.fs||18,ff:o.ff||0,notes:o.notes,cur:o.cur,lock:null})}
const nbK=()=>S.nbs.find(b=>b.id==(nbCur||nbEd));
async function hp(p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('qmrm'+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of 'qmrm'+p)h=((h<<5)+h+c.charCodeAt(0))|0;return'x'+h}}
const nbImgSz=b=>{const z=b.iz||1;return (b.ia||.75)>=.8?`auto ${100*z}%`:`${100*z}% auto`};
const nbImgSt=b=>`;background-image:linear-gradient(#0002,#0006),url(${b.img});background-size:100% 100%,${nbImgSz(b)};background-position:center,${b.ix==null?50:b.ix}% ${b.iy==null?50:b.iy}%;background-repeat:no-repeat`;
let cvD=null;
function cvDown(e){const b=nbK();if(!b||!b.img)return;const cov=e.currentTarget.querySelector('.cov');cvD={x:e.clientX,y:e.clientY,cov,b};try{e.currentTarget.setPointerCapture(e.pointerId)}catch(x){dbg(x)}}
function cvMove(e){if(!cvD)return;const{cov,b}=cvD,r=cov.getBoundingClientRect(),w=r.width,h=r.height,z=b.iz||1,ia=b.ia||.75;let iw,ih;if(ia>=.8){ih=h*z;iw=ih*ia}else{iw=w*z;ih=iw/ia}
 const dx=e.clientX-cvD.x,dy=e.clientY-cvD.y;cvD.x=e.clientX;cvD.y=e.clientY;let px=b.ix==null?50:b.ix,py=b.iy==null?50:b.iy;
 if(iw-w>1)px=Math.max(0,Math.min(100,px-dx/(iw-w)*100));if(ih-h>1)py=Math.max(0,Math.min(100,py-dy/(ih-h)*100));b.ix=px;b.iy=py;cov.style.backgroundPosition='center,'+px+'% '+py+'%'}
function cvUp(){if(cvD){cvD=null;save();draw()}}
function cvZoom(v){const b=nbK();b.iz=+v;const c=document.querySelector('#cvdrag .cov');if(c)c.style.backgroundSize='100% 100%,'+nbImgSz(b)}
function nbCvKey(b){const k=NB_CVMAP[b.cv]||b.cv;return NB_CV.some(x=>x[0]==k)||NB_CVX.includes(k)?k:'blend'}
function cover(b,click){const img=b.img?nbImgSt(b):'',cls=nbCvKey(b);return `<div class="cov ${cls}" style="--cc:${b.c}${img}" onclick="${click}"><i class="gl"></i><i class="stt"></i><i class="orn"></i>${b.lock?'<span class="lk">🔒</span>':''}<div class="cn">${(b.notes||[]).length} صفحات</div></div>`}
/* غلاف الدفتر كصورة (للتصدير PDF؛ الطباعة الأصلية لا تحمل أنماط التطبيق) */
async function nbCoverImg(b){try{const W=480,H=600,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),col=/^#[0-9a-f]{6}$/i.test(b.c||'')?b.c:'#1b5e20',rtl=S.lang!='en',sp=Math.round(W*.13);
 const rr=(a,b2,w,h,r)=>{x.beginPath();x.moveTo(a+r,b2);x.arcTo(a+w,b2,a+w,b2+h,r);x.arcTo(a+w,b2+h,a,b2+h,r);x.arcTo(a,b2+h,a,b2,r);x.arcTo(a,b2,a+w,b2,r);x.closePath()};
 x.save();rr(0,0,W,H,28);x.clip();const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,col);g.addColorStop(1,'#000');x.fillStyle=col;x.fillRect(0,0,W,H);const g2=x.createLinearGradient(0,0,W,H);g2.addColorStop(0,'rgba(255,255,255,.28)');g2.addColorStop(.55,'rgba(255,255,255,0)');g2.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g2;x.fillRect(0,0,W,H);
 if(b.img){await new Promise(ok=>{const im=new Image();im.onload=()=>{try{const z=b.iz||1,r=Math.max(W/im.width,H/im.height)*z,iw=im.width*r,ih=im.height*r,px=(b.ix==null?50:b.ix)/100,py=(b.iy==null?50:b.iy)/100;x.drawImage(im,(W-iw)*px,(H-ih)*py,iw,ih);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,0,W,H)}catch(e){}ok()};im.onerror=ok;im.src=b.img})}
 const sg=x.createLinearGradient(rtl?W:0,0,rtl?W-sp:sp,0);sg.addColorStop(0,'rgba(0,0,0,.38)');sg.addColorStop(1,'rgba(0,0,0,.04)');x.fillStyle=sg;x.fillRect(rtl?W-sp:0,0,sp,H);
 x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=3;const m=34,fx=rtl?m:sp+m*.6,fw=W-sp-m*1.6;rr(fx,m,fw,H-m*2,16);x.stroke();
 const cnt=(b.notes||[]).length+' صفحات';x.font='600 22px system-ui,Tahoma,sans-serif';const tw=x.measureText(cnt).width+36;x.fillStyle='rgba(0,0,0,.35)';rr(fx+fw/2-tw/2,H-m-48,tw,34,17);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(cnt,fx+fw/2,H-m-31);x.restore();return c.toDataURL('image/png')}catch(e){try{dbg(e)}catch(_){}return ''}}
function notebook(){nbInit();const ed=!!(nbCur&&nbK());document.body.classList.toggle('nbfs',ed);return ed?editor():shelf()}
const nbVw=()=>{try{return localStorage.getItem('nbView')=='l'?'l':'g'}catch(e){return 'g'}};
function nbVwSet(v){try{localStorage.setItem('nbView',v)}catch(e){}draw()}
function nbMeta(b){const n=(b.notes||[]).length;return n+' '+(n==1?'صفحة':'صفحات')+(b.lock?' • مقفل':'')}
function shelf(){const ff=b=>(NB_FF[b.cf||0]||NB_FF[0])[0],v=nbVw(),
 head=`<div class="row sp" style="padding:4px 14px;flex-wrap:nowrap"><b style="font-size:18px">📓 دفاتري</b><span class="row" style="gap:10px;flex-wrap:nowrap"><div class="lbVw"><button type="button" class="${v=='g'?'on':''}" aria-label="مربعات" onclick="nbVwSet('g')">${svg('lbGrid')}</button><button type="button" class="${v=='l'?'on':''}" aria-label="قائمة" onclick="nbVwSet('l')">${svg('lbRows')}</button></div><button type="button" class="g" onclick="go('home')">رجوع</button></span></div>`,
 hint=`<div class="m" style="text-align:center;padding:12px 14px 0">اضغط القلم بجانب اسم الدفتر لتعديل شكله (الغلاف والألوان والصفحة والقفل).</div>`;
 if(v=='l')return head+`<div class="lbG lbL nbL">${S.nbs.map(b=>`<div class="lbk" role="button" tabindex="0" onclick="nbOpenB(${b.id})"><div class="lbc-w">${cover(b,'')}</div><div class="lbi"><b style="font-family:${ff(b)}">${esc(b.name||'بلا اسم')}</b><span>${esc(nbMeta(b))}${b.desc?' • '+esc(b.desc):''}</span></div><button type="button" class="lbm" aria-label="تعديل" onclick="event.stopPropagation();nbEditCover(${b.id})">${svg('edit')}</button></div>`).join('')}<div class="lbk" role="button" tabindex="0" onclick="nbNewSheet()"><div class="lbc-w"><div class="cov newb">${svg('plus')}</div></div><div class="lbi"><b>دفتر جديد</b></div></div></div>`+hint;
 return head+`<div class="nbg">${S.nbs.map(b=>`<div>${cover(b,`nbOpenB(${b.id})`)}<div class="nbc"><div class="nbt" onclick="nbOpenB(${b.id})"><b style="font-family:${ff(b)}">${esc(b.name||'بلا اسم')}</b>${b.desc?`<small>${esc(b.desc)}</small>`:''}</div><button type="button" class="nbe" aria-label="تعديل" onclick="nbEditCover(${b.id})">${svg('edit')}</button></div></div>`).join('')}<div><div class="cov newb" onclick="nbNewSheet()">${svg('plus')}</div><div class="nbc"><div class="nbt"><b>دفتر جديد</b></div></div></div></div>`+hint}
function nbEdSet(k,v){nbK()[k]=v;save();draw();nbEditCover(nbEd)}
function nbEditCover(id){nbEd=id;const b=S.nbs.find(x=>x.id==id);
 $('#sh').innerHTML=shW(`<b>تعديل شكل الدفتر</b><div id="cvdrag" style="margin:8px 0;max-width:170px;touch-action:none" onpointerdown="cvDown(event)" onpointermove="cvMove(event)" onpointerup="cvUp()" onpointercancel="cvUp()">${cover(b,'')}</div>${b.img?`<div class="m">اسحب الصورة داخل الغلاف لتحريكها (يمين/يسار/فوق/تحت)، وكبّر أو صغّر:</div><input type="range" min="1" max="3" step="0.05" value="${b.iz||1}" oninput="cvZoom(this.value)" onchange="save();draw()">`:''}
 <input value="${esc(b.name)}" placeholder="اسم الدفتر" oninput="nbK().name=this.value;nbSv()" style="font-weight:700"><input value="${esc(b.desc)}" placeholder="وصف الدفتر" oninput="nbK().desc=this.value;nbSv()">
 <div class="m">خط عنوان الدفتر</div><select onchange="nbEdSet('cf',+this.value)" style="font-family:${(NB_FF[b.cf||0]||NB_FF[0])[0]}">${fOpts(b.cf||0)}</select>
 <div class="m" style="margin-top:6px">لون الغلاف</div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:4px 0">${NB_CL.map(c=>`<span onclick="nbEdSet('c','${c}')" style="width:30px;height:30px;border-radius:50%;background:${c};border:3px solid ${b.c==c?'var(--tx)':'var(--bd)'}"></span>`).join('')}<span class="rainbow" onclick="colSheet('cov')"></span></div>
 <div class="m">شكل الغلاف</div><div>${NB_CV.map(k=>NB_CVCHIP(k,nbCvKey(b),x=>`nbEdSet('cv','${x}')`)).join('')}</div>
 <div class="m" style="margin-top:6px">صورة الغلاف</div><div class="row"><label style="padding:9px 14px;border-radius:10px;border:1px solid var(--pri);color:var(--pri);cursor:pointer">${svg('camera')} من الاستديو<input type="file" accept="image/*" style="display:none" onchange="nbImg(this)"></label>${b.img?`<button type="button" class="g" onclick="nbEdSet('img','')">إزالة الصورة</button>`:''}</div>
 <div class="row" style="margin-top:6px;flex-wrap:nowrap"><span class="m">الخط الافتراضي:</span><select onchange="nbEdSet('ff',+this.value)" style="flex:1;margin:0;font-family:${(NB_FF[b.ff||0]||NB_FF[0])[0]}">${fOpts(b.ff||0)}</select></div>
 <div class="row" style="margin-top:10px"><button type="button" class="g" style="flex:1" onclick="${b.lock?'nbRmLock()':'nbLockSheet()'}">${b.lock?'🔓 إزالة القفل':'🔒 قفل الدفتر بكلمة سر'}</button><button type="button" class="r" style="flex:1" onclick="typedAsk('حذف الدفتر','سيُحذف الدفتر وكل صفحاته نهائياً ولا يمكن التراجع.','nbDelB')">🗑 حذف الدفتر</button></div>
 <button type="button" onclick="$('#sh').innerHTML='';draw()" style="width:100%;margin-top:8px">تم</button>`)}
function nbOpenB(id){const b=S.nbs.find(x=>x.id==id);if(b.lock&&!nbOpen.has(id))nbUnlock(id);else{nbCur=id;nbPi=0;draw()}}
const shW=h=>`<div class="sh" onclick="if(event.target==this)$('#sh').innerHTML=''"><div style="max-height:90%;overflow-y:auto">${h}</div></div>`;
/* تحديث محتوى النافذة السفلية في مكانها: لا إعادة بناء للطبقة ولا إعادة تشغيل حركة الظهور
   (كانت كل ضغطة داخل النافذة تعيد رسمها كاملة فتومض الزوايا والأطراف بالأبيض) */
(function shInit(){const el=document.getElementById('sh');if(!el||el.__inl)return;el.__inl=1;
 const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
 Object.defineProperty(el,'innerHTML',{configurable:true,get(){return d.get.call(this)},set(v){
  try{const ob=el.firstElementChild,o=ob&&ob.firstElementChild;
   if(o&&typeof v=='string'&&v.charAt(0)=='<'){const t=document.createElement('template');t.innerHTML=v;const nb=t.content.firstElementChild,n=nb&&nb.firstElementChild;
    if(n&&t.content.childElementCount==1&&nb.className=='sh'&&ob.className=='sh'&&nb.getAttribute('onclick')==ob.getAttribute('onclick')&&n.className==o.className&&n.getAttribute('style')==o.getAttribute('style')){
     const st=o.scrollTop;o.innerHTML=n.innerHTML;o.scrollTop=st;return}}}catch(e){}
  d.set.call(this,v)}})})();
function nbUnlock(id){$('#sh').innerHTML=shW(`<b>🔒 الدفتر مقفل</b><input id="nbp" type="password" placeholder="كلمة السر" dir="ltr"><div id="nbm" class="m" style="color:var(--bad)"></div><button type="button" onclick="nbCheck(${id})">فتح</button><button type="button" class="g" onclick="nbForgot(${id},'open')">نسيت كلمة السر</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function nbForgot(id,mode){const b=S.nbs.find(x=>x.id==id);if(!b||!b.sq){$('#sh').innerHTML=noSq();return}$('#sh').innerHTML=shW(`<b>سؤال الأمان</b><div style="margin:8px 0">${esc(b.sq)}</div><input id="nba" placeholder="الجواب" autocomplete="off"><div id="nbm" class="m" style="color:var(--bad)"></div><button type="button" onclick="nbForgotCheck(${id},'${mode}')">تأكيد وإزالة القفل</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
async function nbForgotCheck(id,mode){const b=S.nbs.find(x=>x.id==id);if(await hp(nrm($('#nba').value))===b.sa){b.lock=null;b.sq=null;b.sa=null;save();$('#sh').innerHTML='';toast('أُزيل القفل');if(mode=='open'){nbCur=id;nbPi=0}draw();if(mode=='rm'&&!nbCur&&nbEd)nbEditCover(nbEd)}else $('#nbm').textContent='⚠️ الجواب غير صحيح'}
async function nbCheck(id){const b=S.nbs.find(x=>x.id==id);if(await hp($('#nbp').value)===b.lock){nbOpen.add(id);nbCur=id;nbPi=0;$('#sh').innerHTML='';draw()}else $('#nbm').textContent='⚠️ كلمة السر غير صحيحة'}
const QS=['ما اسم مدرستك الأولى؟','ما اسم أقرب أصدقاء طفولتك؟','في أي مدينة وُلدت؟','ما اسم كتابك المفضل؟'];
const qBox=p=>`<div class="m" style="margin-top:6px">سؤال الأمان (لاستعادة الوصول إن نسيت كلمة السر)</div><select id="${p}q">${QS.map(q=>`<option>${q}</option>`).join('')}</select><input id="${p}qc" placeholder="أو اكتب سؤالك الخاص" autocomplete="off"><input id="${p}a" placeholder="الجواب" autocomplete="off">`;
const qRead=p=>({q:($('#'+p+'qc').value.trim()||$('#'+p+'q').value),a:$('#'+p+'a').value});
const noSq=()=>shW('<b>نسيت كلمة السر</b><div class="m" style="margin:8px 0">لم يُضبط سؤال أمان لهذا القفل، لذلك لا يمكن استعادته.</div><button type="button" class="g" onclick="$(\'#sh\').innerHTML=\'\'">إغلاق</button>');
function nbNewSheet(){nbDr={name:'',desc:'',c:NB_CL[0],cv:'blend',paper:'lined',lock:false,pw:'',pw2:'',sq:'',sqc:'',sa:'',err:''};nbSheet()}
function nbSheet(){const d=nbDr;$('#sh').innerHTML=shW(`<b>📓 دفتر جديد</b><div style="margin:8px auto;max-width:150px">${cover({...d,notes:[],lock:d.lock},'')}</div>
 <input placeholder="اسم الدفتر" value="${esc(d.name)}" oninput="nbDr.name=this.value"><input placeholder="وصف الدفتر (اختياري)" value="${esc(d.desc)}" oninput="nbDr.desc=this.value">
 <div class="m">شكل الغلاف</div><div>${NB_CV.map(k=>NB_CVCHIP(k,nbCvKey(d),x=>`nbDr.cv='${x}';nbSheet()`)).join('')}</div>
 <div class="m">لون الغلاف</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:4px 0">${NB_CL.map(c=>`<span onclick="nbDr.c='${c}';nbSheet()" style="width:30px;height:30px;border-radius:50%;background:${c};border:3px solid ${d.c==c?'var(--tx)':'transparent'}"></span>`).join('')}</div>
 <div class="m">شكل الصفحة</div><div>${NB_ST.map(([k,t])=>`<span class="chip ${d.paper==k?'on':''}" onclick="nbDr.paper='${k}';nbSheet()">${t}</span>`).join('')}</div>
 <label style="display:block;margin:8px 0"><input type="checkbox" style="width:auto" ${d.lock?'checked':''} onchange="nbDr.lock=this.checked;nbSheet()"> 🔒 قفل الدفتر بكلمة سر</label>
 ${d.lock?`<input type="password" dir="ltr" placeholder="كلمة السر" value="${esc(d.pw)}" oninput="nbDr.pw=this.value"><input type="password" dir="ltr" placeholder="تأكيد كلمة السر" value="${esc(d.pw2)}" oninput="nbDr.pw2=this.value"><div class="m" style="margin-top:6px">سؤال الأمان (لاستعادة الوصول إن نسيت كلمة السر)</div><select onchange="nbDr.sq=this.value">${QS.map(q=>`<option ${d.sq==q?'selected':''}>${q}</option>`).join('')}</select><input placeholder="أو اكتب سؤالك الخاص" value="${esc(d.sqc)}" oninput="nbDr.sqc=this.value" autocomplete="off"><input placeholder="الجواب" value="${esc(d.sa)}" oninput="nbDr.sa=this.value" autocomplete="off">`:''}
 <div class="m" style="color:var(--bad)">${esc(d.err)}</div><button type="button" onclick="nbCreate()">حفظ الدفتر</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
async function nbCreate(){const d=nbDr;if(d.lock&&(d.pw.length<4||d.pw!==d.pw2||!nrm(d.sa))){d.err=d.pw.length<4?'⚠️ كلمة السر 4 أحرف على الأقل':d.pw!==d.pw2?'⚠️ كلمتا السر غير متطابقتين':'⚠️ اكتب جواب سؤال الأمان';nbSheet();return}
 S.nbs.push({id:S.id++,name:d.name.trim()||'دفتري',desc:d.desc.trim(),c:d.c,cv:d.cv,paper:d.paper,fs:16,ff:0,notes:[{id:S.id++,t:'',x:'',u:Date.now()}],cur:0,lock:d.lock?await hp(d.pw):null,sq:d.lock?(d.sqc.trim()||d.sq||QS[0]):null,sa:d.lock?await hp(nrm(d.sa)):null});save();$('#sh').innerHTML='';draw()}
function nbBg(st,lh,l){l=l||'var(--bd)';
 if(st=='lined'||st=='school')return `background-image:repeating-linear-gradient(transparent 0,transparent ${lh-1}px,${l} ${lh-1}px,${l} ${lh}px)`;
 if(st=='grid')return `background-image:linear-gradient(${l} 1px,transparent 1px),linear-gradient(90deg,${l} 1px,transparent 1px);background-size:${lh}px ${lh}px`;
 if(st=='dot')return `background-image:radial-gradient(${l} 1.6px,transparent 1.8px);background-size:${lh}px ${lh}px`;
 if(st=='en'){const c=/^(#|rgb)/.test(l)?l:'#9e9e9e',sv=`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='${lh}'><line x1='0' y1='${Math.round(lh*.18)}' x2='60' y2='${Math.round(lh*.18)}' stroke='${c}'/><line x1='0' y1='${Math.round(lh*.55)}' x2='60' y2='${Math.round(lh*.55)}' stroke='${c}' stroke-dasharray='5 4'/><line x1='0' y1='${lh-1}' x2='60' y2='${lh-1}' stroke='${c}'/></svg>`;return `background-image:url('data:image/svg+xml,${encodeURIComponent(sv).replace(/'/g,'%27')}');background-size:60px ${lh}px;background-repeat:repeat`}
 return ''}
let nbPi=0,nbFrom=null,nbTb=false,nbDraw='',nbRuler=false,nbCol='#1565c0',nbAsk=null,nbSel={s:0,e:0};const nbDet={cv:1};let tbSec='',nbMode='',nbEW=false,tbLn=false,tbLs=false,tbSt=false,tbSu=false;const nbSz={p:3,h:18,e:14},SZR={p:[1,14],h:[6,48],e:[6,60]};
const mixW=(h,k)=>{const n=parseInt(h.slice(1),16),f=c=>Math.round(c+(255-c)*k);return'#'+[f(n>>16),f((n>>8)&255),f(n&255)].map(x=>x.toString(16).padStart(2,'0')).join('')};
const lum=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*((n>>8)&255)+.114*(n&255))/255};
const NB_PC=['#ffffff','#fffbe6','#fff3e0','#fce4ec','#e3f2fd','#e8f5e9','#f3e5f5','#eceff1','#263238','#1b1b1b'];
const NB_COL=['#222222','#1565c0','#c62828','#2e7d32','#ef6c00','#6a1b9a','#ffeb3b','#76ff03','#ff80ab','#40c4ff'];
const NB_FR=[[0,'بلا إطار'],[1,'خط'],[2,'مزدوج'],[3,'مستدير'],[4,'متقطع'],[5,'مزخرف'],[6,'أوراق متراكبة']];
const nbCP=()=>nbK().notes[nbPi];
const NB_FS=16,NB_LN=17;/* حجم الصفحة الأصلي ثابت (16 = 67%) و17 سطراً دائماً حتى يخرج ملف الـ PDF مطابقاً للشاشة */
const nbF=(b,n)=>{const i=n.ff!=null?n.ff:(b.ff||0);return{fs:NB_FS,ffi:i,ff:(NB_FF[i]||NB_FF[0])[0],al:n.al||'start'}};
const fOpts=sel=>NB_FF.map((f,i)=>`<option value="${i}" style="font-family:${f[0]}" ${i==sel?'selected':''}>${f[1]}</option>`).join('');
const nbPcC=pc=>{if(!pc)return{bg:'var(--bg)',fg:'var(--tx)',ln:'var(--bd)'};const dk=lum(pc)<.4;return{bg:pc,fg:dk?'#eceff1':'#222',ln:dk?'rgba(255,255,255,.18)':'rgba(0,0,0,.14)'}};
const nbPP=(b,n)=>({paper:n.paper||b.paper||'lined',pc:n.pc!=null?n.pc:(b.pc||'')});
function nbSec(k){tbSec=tbSec==k?'':k;nbSoft()}
function nbPgPaper(k){nbCP().paper=k;nbMark('paper');save();nbRePage(nbPi);nbSoft()}
function nbPgColor(c){nbCP().pc=c;nbMark('pc');save();nbRePage(nbPi);nbSoft()}
function nbSzSet(v){nbSz[nbDraw]=+v;const e=$('#szv');if(e)e.textContent=v}
function editor(soft){const b=nbK();if(!b.notes.length)b.notes.push({id:S.id++,x:'',u:Date.now()});b.notes.forEach(n=>{if(n.t){n.x=n.t+'\n'+n.x;n.t=''}});if(nbPi>=b.notes.length)nbPi=b.notes.length-1;
 const words=b.notes.reduce((a,n)=>a+wc(n.x),0),cn=b.notes[nbPi],f0=nbF(b,cn),p0=nbPP(b,cn),pg=soft?'':b.notes.map((x,i)=>nbPageHtml(b,x,i)).join(''),o0=nbObjCur();
 const sw=(c,fn,cur)=>`<span data-c="${c}" onclick="${fn}('${c}')" style="width:28px;height:28px;border-radius:50%;background:${c};border:3px solid ${cur==c?'var(--tx)':'var(--bd)'};box-shadow:${cur==c?'0 0 0 2px var(--bg),0 0 0 4.5px var(--pri)':'none'}"></span>`,lab='padding:8px 12px;border-radius:10px;border:1px solid var(--pri);color:var(--pri);cursor:pointer;font-size:13px';
 const stk=S.stk||[],usedO=(cn.im||[]),isSaved=o=>stk.some(k=>k.key===stkKey(o));
 const stkPanel=`<div style="display:flex;flex-wrap:wrap;gap:8px;margin:6px 0">${stk.map(k=>`<div style="position:relative"><img alt="" src="${k.src}" onclick="nbUseStk(${k.id})" style="width:58px;height:58px;object-fit:contain;border:1px solid var(--bd);border-radius:8px;background:#fff"><span onclick="ask('هل تريد حذف الملصق من الملصقات المحفوظة؟',()=>stkDel(${k.id}),'نعم، احذف','لا')" style="position:absolute;top:-7px;inset-inline-end:-7px;width:20px;height:20px;border-radius:50%;background:var(--bad);color:#fff;text-align:center;line-height:20px;font-size:13px">×</span></div>`).join('')||'<div class="m">لا ملصقات محفوظة بعد</div>'}</div><div class="row sp" style="cursor:pointer" onclick="tbSu=!tbSu;nbSoft()"><span>الملصقات المستخدمة في هذه الصفحة (${usedO.length})</span><span class="m">${tbSu?'▴':'▾'}</span></div>${tbSu?`<div style="margin:6px 0">${usedO.map(o=>`<div class="row" style="flex-wrap:nowrap;padding:4px 0"><img alt="" src="${o.src}" onclick="nbSelO=${o.id};nbObjsUi();nbSoft()" style="width:48px;height:48px;object-fit:contain;border:${nbSelO==o.id?'2px solid var(--pri)':'1px solid var(--bd)'};border-radius:8px;background:#fff;cursor:pointer"><span style="flex:1"></span>${isSaved(o)?'<span class="m">✓ محفوظ</span>':`<button type="button" class="g" style="padding:5px 12px" onclick="stkSave(${o.id})">حفظ</button>`}</div>`).join('')||'<div class="m">لا ملصقات في هذه الصفحة</div>'}</div>`:''}`;
 const nwt=t=>String(t).replace(/^[^\s؀-ۿA-Za-z]+\s+/,''),
 dB=(ic,t,fn,on)=>`<button type="button" class="nwb${on?' on':''}" onclick="${fn}">${svg(ic)}<span>${t}</span></button>`,
 iB=(ic,fn,al,on,x,at)=>`<button type="button" class="nwi${on?' on':''}${x?' '+x:''}"${at?' '+at:''} onclick="${fn}" aria-label="${al}">${svg(ic)}</button>`;
 const col=nbDraw&&nbDraw!='e'?`<div class="nwcol nwsc"><span class="rainbow" onclick="colSheet('pen')"></span>${NB_COL.map(c=>`<span onclick="nbCol='${c}';nbSoft()" class="nwsw${nbCol==c?' on':''}" style="background:${c}"></span>`).join('')}</div>`:'';
 const shp=nbDraw=='p'&&nbShOp?`<div class="nwrow nwsc">${NBSH.map(([k,t])=>`<span class="chip ${nbShape==k?'on':''}" onclick="nbShape='${k}';nbSoft()">${nwt(t)}</span>`).join('')}</div>`:'';
 const ctl=nbDraw?`<div class="nwrow"><input type="range" class="sz" min="${SZR[nbDraw][0]}" max="${SZR[nbDraw][1]}" value="${nbSz[nbDraw]}" oninput="nbSzSet(this.value)" style="flex:1;min-width:80px"><b id="szv" class="nwsv">${nbSz[nbDraw]}</b>${nbDraw=='p'?`<span class="chip ${nbShOp?'on':''}" onclick="nbShOp=!nbShOp;nbSoft()">شكل القلم</span>`:''}${nbDraw=='e'?`<span class="chip ${nbEW?'on':''}" onclick="nbEW=!nbEW;nbSoft()">مسح الخط كاملاً</span>`:''}${iB('rl',"nbRuler=!nbRuler;nbSoft()",'المسطرة',nbRuler)}${iB('undo','nbUndo()','تراجع')}${iB('trash',"ask('مسح كل الرسم في هذه الصفحة؟',nbClr,'نعم، امسح')",'مسح الرسم')}</div>`:'';
 const ctx=nbDraw?`<div class="nwctx">${shp}${col}${ctl}</div>`:'';
 const fmt=nbDraw?'':`<div id="nbtb" class="nwfmt" onpointerdown="nbTbDown(event)"><div id="nbtc" class="nwtcp"><span data-c="" onclick="nbTxtColor('')" class="nwsw${!nbTypC?' on':''}" style="background:linear-gradient(135deg,var(--bg) 46%,var(--mut) 50%,var(--bg) 54%)"></span>${NB_COL.map(c=>`<span data-c="${c}" onclick="nbTxtColor('${c}')" class="nwsw" style="background:${c}"></span>`).join('')}<span class="rainbow" onclick="nbRange0();colSheet('txt')"></span></div><div class="nwfr">${iB('check','nbBlur()','تم','','nwok')}<div class="nwsc nwrow">${iB('ol',"nbModeTg('ol')",'قائمة مرقمة',nbMode=='ol','','data-md="ol"')}${iB('bl',"nbModeTg('bl')",'قائمة نقطية',nbMode=='bl','','data-md="bl"')}${iB('cs',"nbModeTg('ck')",'قائمة مهام',nbMode=='ck','','data-md="ck"')}${iB('square','nbBoxTg()','تبديل المربع')}<i class="nwsp"></i>${iB('alS',"nbAlign('start')",'محاذاة للبداية','','','data-al="start"')}${iB('alC',"nbAlign('center')",'توسيط','','','data-al="center"')}${iB('alE',"nbAlign('end')",'محاذاة للنهاية','','','data-al="end"')}<i class="nwsp"></i><button type="button" class="nwi" onclick="nbTcTg()" aria-label="لون الكتابة"><span class="nwdot" style="background:${nbTypC||'var(--tx)'}"></span></button><i class="nwsp"></i>${iB('fsm','nbTz(-.1)','تصغير الخط')}${iB('flg','nbTz(.1)','تكبير الخط')}</div></div></div>`;
 const pnP=tbSec=='p'?`<div class="nwpn" onpointerdown="nbTbDown(event)"><div class="nwph"><b>إعدادات الصفحة</b>${iB('x',"tbSec='';nbSoft()",'إغلاق')}</div>
 <div class="m">شكل الورقة</div><div class="tr">${NB_ST.map(([k,t])=>`<span class="chip ${p0.paper==k?'on':''}" onclick="nbPgPaper('${k}')">${nwt(t)}</span>`).join('')}</div>
 <div class="m" style="margin-top:8px">لون الصفحة</div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span onclick="nbPgColor('')" style="width:28px;height:28px;border-radius:50%;border:3px solid ${!p0.pc?'var(--tx)':'var(--bd)'};background:linear-gradient(135deg,var(--bg) 46%,var(--mut) 50%,var(--bg) 54%)"></span>${NB_PC.map(c=>sw(c,'nbPgColor',p0.pc)).join('')}<span class="rainbow" onclick="colSheet('pg')"></span></div>
 <div class="nwrg" style="margin-top:10px"><span class="m">نوع الخط</span><select onchange="nbFontText(+this.value)" class="nwfs" aria-label="نوع الخط">${fOpts(nbFnt!=null?nbFnt:f0.ffi)}</select></div>
 <label class="m" style="display:block;margin-top:10px"><input type="checkbox" style="width:auto" ${S.nbTwo?'checked':''} onchange="S.nbTwo=this.checked;save();nbZ={s:1,x:0,y:0};nbZApply();nbSoft()"> التحكم بإصبعين: تكبير وتحريك الشاشة دون رسم أو مسح (الرسم بإصبع واحد)</label>${S.nbTwo&&nbZ.s>1?'<button type="button" class="g" style="padding:6px 12px" onclick="nbZ={s:1,x:0,y:0};nbZApply();nbSoft()">إعادة حجم الشاشة</button>':''}
 <label class="m" style="display:block;margin-top:8px"><input type="checkbox" style="width:auto" ${S.nbFree===false?'':'checked'} onchange="S.nbFree=this.checked;save()"> ينتقل المؤشر إلى المكان الذي أضغط عليه</label></div>`:'';
 const objP=o0?`<div class="m" style="margin-top:6px">الصورة المحددة: اسحبها للتحريك، واستعمل إصبعين أو المقبض السفلي للتكبير والتصغير</div><div class="tr"><button type="button" class="g" onclick="nbObjSz(-.1)">−</button><button type="button" class="g" onclick="nbObjSz(.1)">+</button><button type="button" class="g" onclick="stkSave(nbSelO)">حفظ ملصق</button><button type="button" class="g" onclick="ask('هل تريد حذف الملصق؟',nbObjDel,'نعم، احذف','لا')">${svg('trash')} حذف</button><button type="button" class="g" onclick="nbSelO=0;nbObjsUi();nbSoft()">تم</button></div><div class="m">القص (٪)</div>${[['l','يسار'],['r','يمين'],['t','أعلى'],['b','أسفل']].map(([k,t])=>`<div class="tr"><span class="m" style="width:46px">${t}</span><input type="range" class="sz" min="0" max="60" value="${Math.round(((o0.c||{})[k]||0)*100)}" oninput="nbCrop('${k}',this.value)" style="flex:1"></div>`).join('')}`:'';
 const pnI=tbSec=='i'?`<div class="nwpn" onpointerdown="nbTbDown(event)"><div class="nwph"><b>إدراج</b>${iB('x',"tbSec='';nbSoft()",'إغلاق')}</div>
 <div class="tr"><label style="${lab}">${svg('plus')} إضافة ملصق أو صورة<input type="file" accept="image/*" style="display:none" onchange="nbAddObj('st',this)"></label></div>
 <div class="m" style="margin-top:8px">الملصقات (${stk.length})</div>${stkPanel}${objP}</div>`:'';
 if(!soft)setTimeout(nbRestore,0);
 return `<div class="nwx" id="nwx">
 <div class="nwtop">${iB('chev',"nbOpen.delete(nbCur);nbCur=0;tbSec='';nbDraw='';draw()",'الدفاتر','','fl')}
  <div class="nwtt" onclick="nbPgList()"><b>${esc(b.name)}</b><span>${b.lock?svg('lock'):''}<span id="nbpi">صفحة ${nbPi+1} / ${b.notes.length}</span> • ${words} كلمة</span></div>
  ${iB('chev','nbGo(-1)','الصفحة السابقة','','fl')}${iB('chev','nbGo(1)','الصفحة التالية','','nx')}${iB('undo','nbUndoS()','تراجع')}${iB('plus','nbAddPg()','إضافة صفحة')}${iB('more3','nbMore()','المزيد')}</div>
 <div id="nbvp"><div id="nbpg" class="pager" onscroll="nbScr(this)">${pg}</div></div>
 ${ctx}${fmt}${pnP}${pnI}
 <div class="nwdock" onpointerdown="nbTbDown(event)">${dB('aa','كتابة',"nbDock('')",!nbDraw&&!tbSec)}${dB('edit','قلم',"nbTool('p')",nbDraw=='p')}${dB('hl','تظليل',"nbTool('h')",nbDraw=='h')}${dB('er','ممحاة',"nbTool('e')",nbDraw=='e')}${dB('image','إدراج',"nbDock('i')",tbSec=='i')}${dB('sliders','الصفحة',"nbDock('p')",tbSec=='p')}</div></div>`}
/* ===== واجهة الدفتر الجديدة (ملء الشاشة): أدوات سفلية، شريط تنسيق، لوحات، تنظيم الصفحات ===== */
Object.assign(IC,{aa:'<path d="M3.5 18 8.5 6l5 12M5.4 14h6.2"/><circle cx="17.3" cy="15" r="2.7"/><path d="M20 12.3V18"/>',fsm:'<path d="M3 18 8 6l5 12M5 14h6"/><path d="M16 14h5"/>',flg:'<path d="M3 18 8 6l5 12M5 14h6"/><path d="M15.5 14h5M18 11.5v5"/>',undo:'<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>',image:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 3.5 3 3-2.5 4.5 4"/>',more3:'<circle cx="5.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18.5" cy="12" r="1.4"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>'});
let nbShOp=false,nbVW=0,nbVH=0;
function nbVhUpd(){const w=innerWidth,h=innerHeight;if(w!=nbVW){nbVW=w;nbVH=h}else if(h>nbVH)nbVH=h}
/* عدد أسطر الصفحة: تملأ ارتفاع الشاشة المتاح (الشريط العلوي + أدوات الأسفل ≈ 190px) */
const nbLines=()=>NB_LN;
function nbDock(k){nbDraw='';tbSec=(k&&tbSec==k)?'':k;nbPgMode();nbSoft()}
function nbTool(k){nbDraw=nbDraw==k?'':k;tbSec='';nbTb=true;if(nbDraw)nbBlur();nbPgMode();nbSoft()}
function nbUndoS(){if(nbDraw){nbUndo();return}const ed=nbEd1();if(!ed)return;try{ed.focus();document.execCommand('undo')}catch(e){dbg(e)}try{nbSync(ed)}catch(e){dbg(e)}}
function nbTcTg(){const e=document.getElementById('nbtc');if(e){e.classList.toggle('on');nbTcRing()}}
function nbFocusUi(){const x=document.getElementById('nwx');if(!x)return;const a=document.activeElement,on=!!(a&&a.closest&&(a.closest('#nbpg .rt')||a.closest('.nwfmt')));x.classList.toggle('nwf',on);x.classList.toggle('nwk',on&&innerHeight<nbVH*.8)}
function nbBlur(){try{const a=document.activeElement;a&&a.blur&&a.blur();const s=getSelection();s&&s.removeAllRanges()}catch(e){}nbFocusUi()}
if(document.addEventListener&&!window._nbUiL){window._nbUiL=1;document.addEventListener('focusin',nbFocusUi);document.addEventListener('focusout',()=>setTimeout(nbFocusUi,200));window.addEventListener('resize',()=>{nbVhUpd();nbFocusUi()})}
function nbMore(){const b=nbK(),words=b.notes.reduce((a,n)=>a+wc(n.x),0),it=(ic,t,fn,bad)=>`<button type="button" class="lbSb${bad?' bad':''}" onclick="$('#sh').innerHTML='';${fn}">${svg(ic)} ${t}</button>`;
 $('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)$('#sh').innerHTML=''"><div class="lbS"><div class="lbSh"><div><b>${esc(b.name)}</b><span>${b.notes.length} صفحة • ${words} كلمة</span></div></div>
 ${it('plus','إضافة صفحة','nbAddPg()')}${it('lines','تنظيم الصفحات','nbPgList()')}${it('copy','نسخ نص هذه الصفحة','nbCopyPg()')}${it('sliders','تطبيق إعدادات الصفحة على صفحات','nbApplyOpen()')}${it('file','حفظ الدفتر PDF','nbExport()')}${it('trash','حذف هذه الصفحة',"ask('حذف الصفحة '+(nbPi+1)+'؟',nbDelCur,'نعم، احذف')",1)}</div></div>`}
/* تنظيم الصفحات: قفز، ترتيب، نسخ، حذف */
function nbPgList(){const b=nbK();if(!b)return;
 const row=(n,i)=>{const t=nbText(n.h!=null&&n.h!==''?nbClean(n.h):fromText(n.x)).replace(/\s+/g,' ').trim().slice(0,70),ib=(ic,fn,al,x)=>`<button type="button" class="nwi${x?' '+x:''}" aria-label="${al}" onclick="event.stopPropagation();${fn}">${svg(ic)}</button>`;
  return `<div class="nwpr${i==nbPi?' on':''}" onclick="nbPgGo(${i})"><span class="nwpn1">${i+1}</span><span class="nwpt">${t?esc(t):'<i>صفحة فارغة</i>'}</span><span class="nwpa">${i>0?ib('chev',`nbPgMv(${i},-1)`,'للأعلى','up'):''}${i<b.notes.length-1?ib('chev',`nbPgMv(${i},1)`,'للأسفل','dn'):''}${ib('copy',`nbPgDup(${i})`,'نسخ الصفحة')}${ib('trash',`nbPgDel(${i})`,'حذف الصفحة','bad')}</span></div>`};
 $('#sh').innerHTML=`<div class="sh" onclick="if(event.target===this)$('#sh').innerHTML=''"><div class="lbS"><div class="lbSh"><div><b>صفحات الدفتر</b><span>${b.notes.length} صفحة</span></div></div><div class="nwpl">${b.notes.map(row).join('')}</div></div></div>`}
function nbPgGo(i){$('#sh').innerHTML='';nbPi=i;nbShow(i)}
function nbPgMv(i,d){const b=nbK(),j=i+d;if(j<0||j>=b.notes.length)return;const t=b.notes[i];b.notes[i]=b.notes[j];b.notes[j]=t;if(nbPi==i)nbPi=j;else if(nbPi==j)nbPi=i;save();draw();nbPgList()}
function nbPgDup(i){const b=nbK(),c=JSON.parse(JSON.stringify(b.notes[i]));c.id=S.id++;c.u=Date.now();(c.im||[]).forEach(o=>{o.id=S.id++});b.notes.splice(i+1,0,c);nbPi=i+1;save();draw();nbPgList()}
function nbPgDel(i){ask('حذف الصفحة '+(i+1)+'؟',()=>{const b=nbK();b.notes.splice(i,1);if(nbPi>=b.notes.length)nbPi=Math.max(0,b.notes.length-1);save();draw();if(nbK()&&nbK().notes.length>1)nbPgList();else $('#sh').innerHTML=''},'نعم، احذف')}
const isRtl=el=>{try{return getComputedStyle(el).direction=='rtl'}catch(e){return true}};
function nbRestore(){try{nbZApply()}catch(e){dbg(e)}const el=$('#nbpg');if(!el)return;const x=k=>(isRtl(el)?-1:1)*k*el.clientWidth;try{if(nbFrom!==null&&nbFrom!==nbPi){el.scrollLeft=x(nbFrom);const to=x(nbPi);setTimeout(()=>{try{el.scrollTo({left:to,behavior:'smooth'})}catch(e){el.scrollLeft=to}},60)}else el.scrollLeft=x(nbPi)}catch(e){dbg(e)}nbFrom=null;nbCanv();nbFocusUi()}
function nbScr(el){const i=Math.round(Math.abs(el.scrollLeft)/Math.max(1,el.clientWidth));if(i!==nbPi){nbPi=i;const e=$('#nbpi');if(e)e.textContent='صفحة '+(i+1)+' / '+el.children.length}}
function nbGo(d){const el=$('#nbpg'),n=el.children.length,i=Math.max(0,Math.min(n-1,nbPi+d)),x=(isRtl(el)?-1:1)*i*el.clientWidth;nbPi=i;try{el.scrollTo({left:x,behavior:'smooth'})}catch(e){el.scrollLeft=x}const e=$('#nbpi');if(e)e.textContent='صفحة '+(i+1)+' / '+n}
function nbDelCur(){const b=nbK();b.notes.splice(nbPi,1);if(nbPi>=b.notes.length)nbPi=Math.max(0,b.notes.length-1);save();draw()}
function nbTbShow(){}
function nbMark(){}
function nbPsz(d){const b=nbK();b.psz=Math.max(50,Math.min(100,(b.psz||100)+d));save();draw()}
/* نسخ/قص من الدفتر: نكتب النص في الحافظة صراحةً (بعض الأجهزة لا تنسخ من contenteditable داخل WebView) */
const nbTrimCp=t=>String(t).split(/\n/).map(l=>l.replace(/^[\s\u00a0]+|[\s\u00a0]+$/g,'')).join('\n').replace(/\n{3,}/g,'\n\n').trim();
function nbCopy(e,cut){try{const s=getSelection();if(!s||s.isCollapsed)return;const t=nbTrimCp(s.toString());if(!t)return;if(e.clipboardData){e.clipboardData.setData('text/plain',t);e.preventDefault()}else{navigator.clipboard&&navigator.clipboard.writeText(t)}if(cut){document.execCommand('delete')}}catch(x){dbg(x)}}
function nbCopyPg(){const n=nbCP();const t=nbTrimCp((n&&n.x)||'');if(!t.trim()){toast('الصفحة فارغة');return}let ok=false;try{navigator.clipboard.writeText(t);ok=true}catch(e){}if(!ok)try{const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();ok=true}catch(e){}toast(ok?'تم نسخ نص الصفحة':'تعذّر النسخ')}
/* زر الإدخال (السهم) في لوحات المفاتيح: ننشئ سطراً جديداً صراحةً إن لم يفعل النظام ذلك */
function nbRtKey(e,ed){if(e.key!=='Enter'&&e.keyCode!==13)return;if(e.isComposing&&e.keyCode===229&&e.key!=='Enter')return;e.preventDefault();try{if(!document.execCommand('insertParagraph')){document.execCommand('insertLineBreak')}}catch(x){dbg(x)}}
const nbTzOf=(b,n)=>Math.max(.5,Math.min(1.8,(n&&n.tz)||(b&&b.tz)||1));
/* حجم الصفحة: يكبّر/يصغّر الصفحة (والخط معها) ثم ينقل الفائض للصفحة التالية */
/* حجم الخط: يغيّر حجم الكتابة فقط دون تغيير حجم الصفحة */
function nbTz(d){const b=nbK(),n=nbCP();n.tz=Math.round(Math.max(.5,Math.min(1.8,nbTzOf(b,n)+d))*10)/10;save();const f=nbF(b,n),ed=document.querySelector('#nbpg .rt[data-i="'+nbPi+'"]');if(ed)ed.style.fontSize=Math.round(f.fs*nbTzOf(b,n)*10)/10+'px';nbSoft();nbReflowAll()}
function nbReflowAll(){try{requestAnimationFrame(()=>{document.querySelectorAll('#nbpg .rt').forEach(ed=>{if(ed.isConnected)nbFlow(ed)})})}catch(e){dbg(e)}}
function nbPgFont(i){nbCP().ff=i;nbMark('ff');save();nbRePage(nbPi);nbSoft();nbReflowAll()}
function nbFontText(i){nbFnt=i;const ed=nbEd1();if(!ed)return;try{ed.focus();const sl=getSelection();if(nbRange&&ed.contains(nbRange.startContainer)){sl.removeAllRanges();sl.addRange(nbRange)}document.execCommand('styleWithCSS',false,true);document.execCommand('fontName',false,((NB_FF[i]||NB_FF[0])[0]).split(',')[0].replace(/'/g,''))}catch(e){dbg(e)}nbSync(ed)}
function nbApplyOpen(){const b=nbK();$('#sh').innerHTML=shW(`<b>تطبيق إعدادات هذه الصفحة على صفحات أختارها</b><div class="m" style="margin:6px 0">ما الذي تريد نسخه؟</div>${[['tz','حجم الخط'],['paper','شكل السطر'],['pc','لون الصفحة']].map(([k,t])=>`<label style="display:block;padding:4px 0"><input type="checkbox" class="nbk" value="${k}" checked style="width:auto"> ${t}</label>`).join('')}<div class="m" style="margin:8px 0 4px">الصفحات:</div><label style="display:block;margin:4px 0"><input type="checkbox" style="width:auto" onchange="document.querySelectorAll('.nbsel').forEach(c=>c.checked=this.checked)"> تحديد الكل</label>${b.notes.map((x,i)=>i==nbPi?'':`<label style="display:block;padding:5px 0"><input type="checkbox" class="nbsel" value="${i}" style="width:auto"> صفحة ${i+1}</label>`).join('')}<button type="button" onclick="nbApply()" style="width:100%;margin-top:8px">تطبيق</button><button type="button" class="g" onclick="$('#sh').innerHTML=''" style="width:100%">إلغاء</button>`)}
function nbApply(){const b=nbK(),c=nbCP(),ks=[...document.querySelectorAll('.nbk:checked')].map(x=>x.value),sel=[...document.querySelectorAll('.nbsel:checked')].map(x=>+x.value);sel.forEach(i=>{const n=b.notes[i];ks.forEach(k=>{n[k]=c[k]!=null?c[k]:(k=='tz'?nbTzOf(b,c):k=='paper'?(b.paper||'lined'):(b.pc||''))})});nbAsk=null;save();$('#sh').innerHTML='';toast('تم التطبيق على '+sel.length+' صفحة');draw()}

/* ---------- نص منسّق (contenteditable): المحاذاة واللون لكل نص على حدة ---------- */
const NB_OK={div:1,span:1,br:1,a:1};
function nbClean(h){return String(h||'').replace(/<(\/?)([a-z0-9]+)([^>]*)>/gi,(m,sl,tag,at)=>{tag=tag.toLowerCase();if(!NB_OK[tag])return '';if(sl)return '</'+tag+'>';if(tag=='br')return '<br>';
 if(tag=='a'){const hr=/href\s*=\s*"([^"]*)"/i.exec(at)||/href\s*=\s*'([^']*)'/i.exec(at),u=hr?hr[1].replace(/&amp;/g,'&'):'';return /^https?:\/\/[^\s"'<>]+$/i.test(u)?'<a href="'+u.replace(/&/g,'&amp;')+'">':'<a>'}
 const st=/style\s*=\s*"([^"]*)"/i.exec(at)||/style\s*=\s*'([^']*)'/i.exec(at);let o='';if(st){const sy=st[1].replace(/&quot;/g,"'"),a=/text-align\s*:\s*(center|end|start|left|right)/i.exec(sy),c=/(?:^|;|\s)color\s*:\s*(#[0-9a-f]{3,8}|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|hsl\([^)]*\))/i.exec(sy);if(a)o+='text-align:'+a[1].toLowerCase()+';';if(c)o+='color:'+c[1]+';';const ff=/font-family\s*:\s*([^;]+)/i.exec(sy);if(ff){const nm=ff[1].replace(/&quot;|["']/g,'').split(',')[0].trim();if(NB_FF.some(f=>f[0].split(',')[0].replace(/'/g,'').trim().toLowerCase()==nm.toLowerCase()))o+="font-family:'"+nm+"',serif;"}}
 return '<'+tag+(o?' style="'+o+'"':'')+'>'}).replace(/&(?!(amp|lt|gt|nbsp|quot|#\d+);)/g,'&amp;')}
const nbText=h=>String(h||'').replace(/<div([^>]*)><br\s*\/?><\/div>/gi,'<div$1></div>').replace(/<br\s*\/?>/gi,'\n').replace(/<\/div>\s*<div[^>]*>/gi,'\n').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&');
const fromText=x=>String(x||'').split('\n').map(l=>'<div>'+(esc(l)||'<br>')+'</div>').join('');
let nbRange=null;
const nbEd1=()=>document.querySelectorAll('#nbpg .rt')[nbPi];
const nbBlock=(ed,n)=>{while(n&&n.parentNode!==ed)n=n.parentNode;return n&&n.parentNode===ed?n:null};
const nbFirstText=el=>{for(const c of el.childNodes){if(c.nodeType===3&&c.nodeValue!=='')return c;if(c.nodeType===1&&c.tagName!=='BR'){const t=nbFirstText(c);if(t)return t}}return null};
const nbLastText=el=>{const L=[...el.childNodes];for(let k=L.length-1;k>=0;k--){const c=L[k];if(c.nodeType===3&&c.nodeValue!=='')return c;if(c.nodeType===1&&c.tagName!=='BR'){const t=nbLastText(c);if(t)return t}}return null};
function nbRange0(){try{const s=getSelection();if(s&&s.rangeCount){const r=s.getRangeAt(0),pg=$('#nbpg');if(pg&&pg.contains&&pg.contains(r.startContainer))nbRange=r.cloneRange()}}catch(e){dbg(e)}}
function nbNorm(ed){const s=window.getSelection?getSelection():null,an=s&&s.anchorNode,ao=s&&s.anchorOffset;let cur=null,ch=false;
 [...ed.childNodes].forEach(n=>{if(n.nodeType===1&&n.tagName==='DIV'){cur=null;return}if(!cur){cur=document.createElement('div');ed.insertBefore(cur,n)}cur.appendChild(n);ch=true});
 if(!ed.firstChild){ed.innerHTML='<div><br></div>'}
 if(ch&&an&&ed.contains(an)){try{const r=document.createRange();r.setStart(an,ao);r.collapse(true);s.removeAllRanges();s.addRange(r)}catch(e){dbg(e)}}}
function nbSync(ed){const b=nbK(),n=b&&b.notes.find(x=>x.id==+ed.dataset.id);if(!n)return;n.h=nbClean(ed.innerHTML);n.x=nbText(n.h);ed.setAttribute&&ed.setAttribute('data-empty',n.x.replace(/\s+/g,'')?'':'1');nbSv()}
/* ===== تحديث الواجهة بدون إعادة بناء الصفحات (تبديل الأدوات سلس: لا وميض ولا فقدان للتكبير أو المؤشر) ===== */
function nbSoft(){const x=document.getElementById('nwx'),vp=x&&x.querySelector('#nbvp');if(!x||!vp||tab!='nb'||!nbCur||!nbK()){draw();return}
 const t=document.createElement('div');t.innerHTML=editor(1);const n=t.firstElementChild;if(!n){draw();return}
 const old=[...x.children].filter(c=>c!==vp),ps=x.querySelector('.nwpn'),pt=ps?ps.scrollTop:0;
 const scs=c=>[c,...c.querySelectorAll('.nwsc')].filter(e=>e.classList.contains('nwsc')),sk=(c,e,i)=>c.className.replace(/\s*nw0\b/,'')+'|'+e.className+'|'+i,keep={};
 old.forEach(c=>scs(c).forEach((e,i)=>{if(e.scrollLeft)keep[sk(c,e,i)]=e.scrollLeft}));
 old.forEach(c=>c.remove());let after=false;
 [...n.children].forEach(c=>{if(c.id=='nbvp'){after=true;return}
  if(old.some(o=>o.className==c.className&&/nwpn|nwctx/.test(c.className)))c.classList.add('nw0');
  if(after)x.appendChild(c);else x.insertBefore(c,vp);
  scs(c).forEach((e,i)=>{const v=keep[sk(c,e,i)];if(v)e.scrollLeft=v})});
 const np=x.querySelector('.nwpn');if(np&&pt)np.scrollTop=pt;
 try{nbTbState();nbModeUi()}catch(e){dbg(e)}nbFocusUi()}
function nbPgMode(){document.querySelectorAll('#nbpg .rt').forEach(e=>{e.style.pointerEvents=nbDraw?'none':''});
 document.querySelectorAll('#nbpg .objs').forEach(e=>e.classList.toggle('dr',!!nbDraw));
 document.querySelectorAll('#nbpg .cvs').forEach(cv=>{const i=+cv.dataset.i;cv.style.cssText=nbDraw?'touch-action:none':'pointer-events:none';cv.onpointerdown=nbDraw?(e=>nbPd(e,cv,i)):null})}
function nbRePage(i){const px=document.querySelectorAll('#nbpg>.pgx')[i],b=nbK();if(!px||!b||!b.notes[i])return;const t=document.createElement('div');t.innerHTML=nbPageHtml(b,b.notes[i],i);px.replaceWith(t.firstElementChild);try{nbCanv()}catch(e){dbg(e)}}
function nbObjsUi(){const b=nbK();if(!b)return;document.querySelectorAll('#nbpg .objs').forEach(el=>{const n=b.notes[+el.dataset.i];if(n)el.innerHTML=nbObjHtml(n)});document.querySelectorAll('#nbpg .ob').forEach(el=>{el.onpointerdown=e=>nbObjDown(e,el)})}
function nbRepaint(){document.querySelectorAll('#nbpg .cvs').forEach(cv=>{if(cv.W)nbPaint(cv,+cv.dataset.i)})}
function nbUi(){const e=$('#nbpi');if(e)e.textContent='صفحة '+(nbPi+1)+' / '+nbK().notes.length}
function nbShow(i){nbPi=i;const el=$('#nbpg');if(!el)return;const x=(isRtl(el)?-1:1)*i*el.clientWidth;try{el.scrollTo({left:x,behavior:'smooth'})}catch(e){el.scrollLeft=x}nbUi()}
function nbCaretEnd(el){try{const s=getSelection(),r=document.createRange();r.selectNodeContents(el);r.collapse(false);s.removeAllRanges();s.addRange(r)}catch(e){dbg(e)}}
const hexRgb=h=>{const n=parseInt(h.slice(1),16);return 'rgb('+(n>>16)+', '+((n>>8)&255)+', '+(n&255)+')'};
function nbTypeFmt(len){if(!len||(nbFnt==null&&nbTypC===null))return;try{const sl=getSelection();if(!sl||!sl.rangeCount||!sl.isCollapsed)return;const nd=sl.anchorNode,off=sl.anchorOffset;if(!nd||nd.nodeType!==3||off<len)return;const el=nd.parentElement,cs=getComputedStyle(el),ed=nbEd1(),
  want=nbFnt!=null?((NB_FF[nbFnt]||NB_FF[0])[0].split(',')[0].replace(/'/g,'')):'',cur=cs.fontFamily.split(',')[0].replace(/["']/g,'').trim(),base=ed?getComputedStyle(ed).color:'',tc=nbTypC===null?null:(nbTypC===''?base:hexRgb(nbTypC)),needF=want&&cur.toLowerCase()!==want.toLowerCase(),needC=tc!==null&&cs.color!==tc;
  if(!needF&&!needC)return;const r=document.createRange();r.setStart(nd,off-len);r.setEnd(nd,off);sl.removeAllRanges();sl.addRange(r);document.execCommand('styleWithCSS',false,true);
  if(needC){if(nbTypC==='')document.execCommand('removeFormat');else document.execCommand('foreColor',false,nbTypC)}if(needF)document.execCommand('fontName',false,want);sl.collapseToEnd()}catch(e){dbg(e)}}
function nbCompEnd(e,ed){if(e.data)nbTypeFmt(e.data.length);nbSync(ed)}
function nbRtIn(e,ed){nbNorm(ed);if(e.inputType=='insertText'&&!e.isComposing&&e.data)nbTypeFmt(e.data.length);if(e.inputType=='insertText'&&e.data===' ')nbLkDetect(ed);
 if(nbMode&&(e.inputType=='insertParagraph'||e.inputType=='insertLineBreak')){const s=getSelection(),b=nbBlock(ed,s&&s.anchorNode);if(b){const pr=b.previousElementSibling,pt=pr?pr.textContent:'';let mk;if(nbMode=='ol'){const m=/^\s*(\d+)\.\s/.exec(pt);mk=(m?+m[1]+1:1)+'. '}else mk=nbMode=='bl'?'• ':'☐ ';try{document.execCommand('insertText',false,mk)}catch(x){dbg(x)}}}
 nbSync(ed);nbFlow(ed)}
/* انتقال تلقائي للصفحة التالية بدون إعادة رسم (حتى لا تُغلق لوحة المفاتيح) */
/* أول موضع في الفقرة لا يتسع في الصفحة: تنتقل منه الكلمات الزائدة فقط (لا الفقرة كلها).
   null = لا يتسع شيء (تنتقل الفقرة كاملة)، 0 = كل النص يتسع (الزيادة سطر فارغ) */
function nbCutPos(blk,lim){const w=document.createTreeWalker(blk,NodeFilter.SHOW_TEXT);let n,any=false,fit=false;
 while(n=w.nextNode()){const T=n.nodeValue;if(!T)continue;any=true;const r=document.createRange();r.selectNodeContents(n);
  if(r.getBoundingClientRect().bottom<=lim+1){fit=true;continue}
  let lo=0,hi=T.length;while(lo<hi){const m=(lo+hi+1)>>1;r.setStart(n,0);r.setEnd(n,m);if(r.getBoundingClientRect().bottom<=lim+1)lo=m;else hi=m-1}
  if(lo==0&&!fit)return null;return{n,m:lo}}
 return any?0:null}
function nbFlow(ed){if(ed.scrollHeight<=ed.clientHeight+1)return;const b=nbK(),i=+ed.dataset.i,pager=$('#nbpg');if(!pager)return;
 const sel=window.getSelection?getSelection():null,anc=nbBlock(ed,sel&&sel.anchorNode),R0=ed.getBoundingClientRect(),sc=R0.height/(ed.offsetHeight||1)||1,lim=R0.top+ed.clientHeight*sc,
  kids=[...ed.children],k=kids.findIndex(c=>c.getBoundingClientRect().bottom>lim+1);if(k<0)return;
 const blk=kids[k],moved=kids.slice(k+1);moved.forEach(c=>ed.removeChild(c));
 const pos=nbCutPos(blk,lim+7*sc-1);/* هامش صغير: مستطيل الحرف أطول قليلاً من ارتفاع السطر */let tail=false,whole=false,cl=null;
 if(pos===0){}
 else if(pos===null){ed.removeChild(blk);moved.unshift(blk);whole=true}
 else{const rg=document.createRange();rg.setStart(pos.n,pos.m);rg.setEndAfter(blk.lastChild);
  try{if(sel&&sel.rangeCount&&sel.anchorNode&&blk.contains(sel.anchorNode))tail=rg.comparePoint(sel.anchorNode,sel.anchorOffset)>=0}catch(e){dbg(e)}
  cl=blk.cloneNode(false);cl.appendChild(rg.extractContents());moved.unshift(cl);if(!blk.textContent&&!blk.querySelector('img'))ed.removeChild(blk)}
 if(!moved.length)return;
 let nx=pager.children[i+1];if(!nx){const n={id:S.id++,x:'',h:'',u:Date.now()};b.notes.push(n);pager.insertAdjacentHTML('beforeend',nbPageHtml(b,n,i+1));nx=pager.children[i+1]}
 const ned=nx.querySelector('.rt');if(ned.children.length==1&&ned.firstElementChild.textContent==='')ned.removeChild(ned.firstElementChild);
 for(let q=moved.length-1;q>=0;q--)ned.insertBefore(moved[q],ned.firstChild);
 const caretIn=(anc&&moved.includes(anc))||tail||(whole&&anc===blk),tgt=tail?cl:(anc&&moved.includes(anc)?anc:blk);
 nbSync(ed);nbSync(ned);try{nbCanv()}catch(e){dbg(e)}
 if(caretIn){ned.focus();nbCaretEnd(tgt);nbShow(i+1)}else nbUi();
 nbFlow(ned)}
/* مؤشر الكتابة ينتقل إلى مكان الضغط (يمكن إيقافه) */
const nbUrl=u=>/^https?:\/\//i.test(u)?u:'https://'+u;
function nbLkHide(){const b=document.getElementById('lkbar');if(b)b.remove();clearTimeout(nbLk&&nbLk.tm)}
function nbLkBar(){nbLkHide();const b=document.createElement('div');b.id='lkbar';b.className='lkb';let h='';try{h=new URL(nbLk.url).hostname}catch(e){h=nbLk.url}
 b.innerHTML=`<div style="font-size:13px">رابط <b dir="ltr">${esc(h)}</b> — تريد اختصاره باسم تختاره؟</div><div class="row" style="margin-top:6px"><button type="button" style="flex:1;padding:8px" onclick="nbLkYes()">اختصاره</button><button type="button" class="g" style="flex:1;padding:8px" onclick="nbLkNo()">كما هو</button></div>`;document.body.appendChild(b);nbLk.tm=setTimeout(()=>{nbLkHide();nbLk=null},12000)}
function nbLkYes(){const b=document.getElementById('lkbar');if(!b||!nbLk)return;clearTimeout(nbLk.tm);b.innerHTML='<input id="lkn" placeholder="الاسم الذي سيظهر بدل الرابط" autocomplete="off" onkeydown="if(event.key===\'Enter\')nbLkDo()"><div class="row" style="margin-top:6px"><button type="button" style="flex:1;padding:8px" onclick="nbLkDo()">حفظ</button><button type="button" class="g" style="flex:1;padding:8px" onclick="nbLkNo()">إلغاء</button></div>';const i=document.getElementById('lkn');if(i&&i.focus)i.focus()}
function nbLkNo(){const k=nbLk;nbLkHide();nbLk=null;if(k&&k.paste){const ed=nbEd1();try{if(ed){ed.focus();const sl=getSelection();if(nbRange&&ed.contains(nbRange.startContainer)){sl.removeAllRanges();sl.addRange(nbRange)}document.execCommand('insertText',false,k.raw);nbSync(ed)}}catch(e){dbg(e)}}}
function nbLkDo(){const k=nbLk,i=document.getElementById('lkn'),ed=nbEd1();if(!k||!ed){nbLkHide();nbLk=null;return}let nm=(i&&i.value||'').trim();if(!nm){try{nm=new URL(k.url).hostname}catch(e){nm=k.url}}
 const html='<a href="'+esc(k.url)+'">'+esc(nm)+'</a>';nbLkHide();nbLk=null;
 try{ed.focus();const sl=getSelection();if(!k.paste&&k.node&&k.node.nodeValue&&k.node.nodeValue.slice(k.start,k.end)===k.raw){const r=document.createRange();r.setStart(k.node,k.start);r.setEnd(k.node,k.end);sl.removeAllRanges();sl.addRange(r)}else if(nbRange&&ed.contains(nbRange.startContainer)){sl.removeAllRanges();sl.addRange(nbRange)}document.execCommand('insertHTML',false,html)}catch(e){dbg(e)}nbSync(ed)}
function nbLkDetect(ed){try{const sl=getSelection(),nd=sl.anchorNode,off=sl.anchorOffset;if(!nd||nd.nodeType!==3||off<2)return;const bf=nd.nodeValue.slice(0,off-1).replace(/\u00a0/g,' '),m=/(https?:\/\/[^\s]+|www\.[^\s]+)$/i.exec(bf);if(!m||(nd.parentElement&&nd.parentElement.closest&&nd.parentElement.closest('a')))return;nbLk={url:nbUrl(m[0]),raw:m[0],node:nd,start:bf.length-m[0].length,end:bf.length};nbLkBar()}catch(e){dbg(e)}}
function nbPaste(e,ed){const t=((e.clipboardData||window.clipboardData).getData('text')||'').trim();e.preventDefault();nbRange0();
 if(/^(https?:\/\/|www\.)\S+$/i.test(t)){nbLk={url:nbUrl(t),raw:t,paste:true};nbLkBar();return}
 try{document.execCommand('insertText',false,t)}catch(x){dbg(x)}nbSync(ed)}
function nbRtTap(e,ed){const a=e.target&&e.target.closest&&e.target.closest('a[href]');if(a){e.preventDefault();window.open(a.getAttribute('href'),'_blank','noopener');return}nbRange0();if(S.nbFree===false)return;try{const sel=getSelection();if(sel&&!sel.isCollapsed)return;
 const cs=getComputedStyle(ed),lh=parseFloat(cs.lineHeight),rc=ed.getBoundingClientRect(),y=e.clientY-rc.top,last=ed.lastElementChild,bottom=last?last.offsetTop+last.offsetHeight:0,pad=parseFloat(cs.paddingLeft)||0,rtl=cs.direction=='rtl',cv=document.createElement('canvas').getContext('2d');
 cv.font=cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;const sw=cv.measureText(' ').width,dx=Math.max(0,rtl?(rc.right-pad-e.clientX):(e.clientX-rc.left-pad)),nsp=n=>'\u00a0'.repeat(Math.max(0,Math.round(n)));
 if(y>bottom+2){const k=Math.floor((y-bottom)/lh)+1;let b;for(let q=0;q<k;q++){b=document.createElement('div');b.innerHTML='<br>';ed.appendChild(b)}if(dx>sw){b.innerHTML='';b.appendChild(document.createTextNode(nsp(dx/sw)))}nbCaretEnd(b);nbSync(ed);nbFlow(ed);return}
 const blk=nbBlock(ed,e.target);if(blk&&!blk.style.textAlign&&blk.offsetHeight<=lh*1.4){const w=cv.measureText(blk.textContent).width;if(dx>w+sw*1.5){const tn=nbLastText(blk)||blk.appendChild(document.createTextNode(''));if(tn.parentNode===blk&&blk.querySelector&&blk.querySelector('br'))blk.innerHTML='';const t2=nbLastText(blk)||blk.appendChild(document.createTextNode(''));t2.nodeValue+=nsp((dx-w)/sw);nbCaretEnd(blk);nbSync(ed)}}}catch(x){dbg(x)}}
/* المحاذاة واللون والقوائم: تؤثر فقط على النص المحدد أو الذي ستكتبه بعد الضغط */
function nbSelBlocks(ed){const sel=window.getSelection?getSelection():null;let r=sel&&sel.rangeCount?sel.getRangeAt(0):null;if(!r||!ed.contains(r.startContainer))r=nbRange&&ed.contains(nbRange.startContainer)?nbRange:null;if(!r){const l=ed.lastElementChild;return l?[l]:[]}
 const a=nbBlock(ed,r.startContainer),z=nbBlock(ed,r.endContainer),ch=[...ed.children],i=Math.max(0,ch.indexOf(a)),j=z?ch.indexOf(z):i;return ch.slice(i,Math.max(i,j)+1)}
function nbAlign(al){const ed=nbEd1();if(!ed)return;nbNorm(ed);const bl=nbSelBlocks(ed);if(!bl.length)return;const to=bl[0].style.textAlign==al?'':al;bl.forEach(b=>{b.style.textAlign=to});nbSync(ed);nbTbState()}
function nbTbState(){const ed=nbEd1();if(!ed)return;const bl=nbSelBlocks(ed),al=(bl[0]&&bl[0].style.textAlign)||'start';document.querySelectorAll('#nbtb [data-al]').forEach(b=>b.classList.toggle('on',b.getAttribute('data-al')==al))}
function nbTcRing(){const ON='0 0 0 2px var(--bg),0 0 0 4.5px var(--pri)';let hit=false;document.querySelectorAll('#nbtc span[data-c]').forEach(e=>{const on=(e.dataset.c||'').toLowerCase()==(nbTypC||'').toLowerCase();if(on)hit=true;e.style.borderColor=on?'var(--tx)':'var(--bd)';e.style.boxShadow=on?ON:'none'});const rb=document.querySelector('#nbtc .rainbow');if(rb)rb.style.boxShadow=(nbTypC&&!hit)?ON:'none'}
function nbTxtColor(hx){nbTypC=hx||'';nbTcRing();const ed=nbEd1();if(!ed)return;try{ed.focus();const s=getSelection();if(nbRange&&ed.contains(nbRange.startContainer)){s.removeAllRanges();s.addRange(nbRange)}document.execCommand('styleWithCSS',false,true);if(hx)document.execCommand('foreColor',false,hx);else document.execCommand('removeFormat')}catch(e){dbg(e)}nbSync(ed)}
const MKR=/^\s*(\d+\.\s|[•☐☑]\s)/;
function nbSetMark(b,mk){let tn=nbFirstText(b);if(!tn){b.innerHTML='';tn=document.createTextNode('');b.appendChild(tn)}tn.nodeValue=mk+tn.nodeValue.replace(MKR,'')}
function nbModeUi(){document.querySelectorAll('#nbtb [data-md]').forEach(b=>b.classList.toggle('on',b.getAttribute('data-md')==nbMode))}
function nbModeTg(k){if(nbMode==k){nbMode='';nbModeUi();return}nbMode=k;const ed=nbEd1();if(ed){nbNorm(ed);nbSelBlocks(ed).forEach(b=>{if(!MKR.test(b.textContent)){const pv=b.previousElementSibling,m=pv&&/^\s*(\d+)\.\s/.exec(pv.textContent);nbSetMark(b,k=='ol'?((m?+m[1]+1:1)+'. '):k=='bl'?'• ':'☐ ')}});nbSync(ed)}nbModeUi()}
function nbBoxTg(){const ed=nbEd1();if(!ed)return;nbSelBlocks(ed).forEach(b=>{const tn=nbFirstText(b);if(!tn)return;if(/^\s*☐/.test(tn.nodeValue))tn.nodeValue=tn.nodeValue.replace('☐','☑');else if(/^\s*☑/.test(tn.nodeValue))tn.nodeValue=tn.nodeValue.replace('☑','☐')});nbSync(ed)}
function nbTbDown(e){const t=e.target;if(t&&t.closest&&t.closest('button,.rainbow,span[onclick]')&&!t.closest('select,input,label'))e.preventDefault()}
if(document.addEventListener)document.addEventListener('selectionchange',()=>{nbRange0();nbTbState();clearTimeout(nbSmT);nbSmT=setTimeout(nbSm,220)});
let nbSmT=0;
if(document.addEventListener){window.addEventListener('scroll',()=>nbSmHide(),true);window.addEventListener('resize',nbSmHide);
 document.addEventListener('pointerup',ev=>{if(ev.target.closest&&ev.target.closest('#nbsm'))return;clearTimeout(nbSmT);nbSmT=setTimeout(nbSm,260)},true)}let nbSmScr=0;
if(document.addEventListener){document.addEventListener('scroll',()=>{nbSmScr=Date.now();nbSmHide()},true);document.addEventListener('touchmove',()=>{nbSmScr=Date.now();nbSmHide()},{passive:true,capture:true});
 document.addEventListener('pointerup',ev=>{if(ev.target&&ev.target.closest&&ev.target.closest('#nbsm'))return;clearTimeout(nbSmT);nbSmT=setTimeout(()=>{if(Date.now()-nbSmScr>350)nbSm()},260)},true)}
function nbSmHide(){const e=document.getElementById('nbsm');if(e)e.remove()}
function nbSm(){try{if(Date.now()-nbSmScr<250)return;const s=getSelection(),pg=$('#nbpg');if(!s||!s.rangeCount||s.isCollapsed||!pg||!pg.contains(s.anchorNode)||!s.anchorNode.parentElement.closest('.rt')){nbSmHide();return}
 const r=s.getRangeAt(0).getBoundingClientRect();if(!r.width&&!r.height){nbSmHide();return}
 let e=document.getElementById('nbsm');if(!e){e=document.createElement('div');e.id='nbsm';e.style.cssText='position:fixed;z-index:9999;display:flex;gap:2px;background:#222;color:#fff;border-radius:12px;padding:4px;box-shadow:0 4px 14px rgba(0,0,0,.35);font-size:13px;max-width:96vw';
  e.innerHTML=[['nbSmCopy','نسخ'],['nbSmAll','تحديد الكل'],['nbSmApply','تنفيذ']].map(a=>`<button type="button" data-f="${a[0]}" style="background:none;border:0;color:#fff;padding:8px 10px;border-radius:8px;font:inherit;white-space:normal;line-height:1.25">${a[1]}</button>`).join('');
  e.addEventListener('pointerdown',ev=>ev.preventDefault());e.addEventListener('mousedown',ev=>ev.preventDefault());
  e.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;ev.preventDefault();ev.stopPropagation();({nbSmCopy,nbSmAll,nbSmApply})[b.dataset.f]()});document.body.appendChild(e)}
 const w=e.offsetWidth,h=e.offsetHeight;let x=r.left+r.width/2-w/2,y=r.top-h-10;if(y<8)y=r.bottom+34;x=Math.max(6,Math.min(innerWidth-w-6,x));y=Math.max(6,Math.min(innerHeight-h-6,y));e.style.left=x+'px';e.style.top=y+'px'}catch(x){dbg(x)}}
function nbSmCopy(){const s=getSelection();if(!s||s.isCollapsed)return;const t=nbTrimCp(s.toString());if(!t)return;let ok=false;
 const done=()=>{toast('تم النسخ');nbSmHide()};
 try{const r=s.getRangeAt(0).cloneRange(),ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0;top:0;left:0';document.body.appendChild(ta);ta.focus();ta.select();ok=document.execCommand('copy');ta.remove();s.removeAllRanges();s.addRange(r)}catch(e){dbg(e)}
 if(ok)return done();try{navigator.clipboard.writeText(t).then(done,()=>toast('تعذّر النسخ'))}catch(e){toast('تعذّر النسخ')}}
function nbSmAll(){const ed=nbSelEd();if(!ed)return;const r=document.createRange();r.selectNodeContents(ed);const s=getSelection();s.removeAllRanges();s.addRange(r);nbRange0();setTimeout(nbSm,30)}
const nbSelEd=()=>{const s=getSelection(),n=s&&s.anchorNode;return n&&(n.nodeType==1?n:n.parentElement).closest('#nbpg .rt')||nbEd1()};
function nbSmApply(){const ed=nbSelEd(),s=getSelection();if(!ed||!s||s.isCollapsed)return;const r=s.getRangeAt(0).cloneRange(),b=nbK(),n=nbCP(),f=nbF(b,n),px=Math.round(f.fs*nbTzOf(b,n)*10)/10;
 try{document.execCommand('styleWithCSS',false,true);const fi=nbFnt!=null?nbFnt:f.ffi;if(nbTypC)document.execCommand('foreColor',false,nbTypC);else document.execCommand('removeFormat');document.execCommand('fontName',false,((NB_FF[fi]||NB_FF[0])[0]).split(',')[0].replace(/'/g,''));
  document.execCommand('fontSize',false,'7');ed.querySelectorAll('font[size="7"],span').forEach(el=>{if(el.tagName=='FONT'){el.removeAttribute('size');el.style.fontSize=px+'px'}else if(/xxx-large/.test(el.style.fontSize))el.style.fontSize=px+'px'})}catch(e){dbg(e)}
 nbSync(ed);try{s.removeAllRanges();s.addRange(r)}catch(e){}toast('تم التطبيق');nbSmHide()}
function nbPageHtml(b,x,i){const f=nbF(b,x),lh=Math.round(f.fs*1.9),h=lh*nbLines(lh),pp=nbPP(b,x),C=nbPcC(pp.pc),body=(x.h!=null&&x.h!=='')?nbClean(x.h):fromText(x.x);
 return `<div class="pgx"><div class="sheet"><div class="pgw" data-i="${i}" style="position:relative;overflow:hidden;height:${h}px;background-color:${C.bg};${nbBg(pp.paper,lh,C.ln)};${pp.paper=='school'?'border-right:3px solid #e57373;':''}"><canvas class="cvh" data-i="${i}" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:.42"></canvas>${nbFloatHtml(x)}<div class="rt" contenteditable="true" spellcheck="false" data-id="${x.id}" data-i="${i}" data-ph="اكتب هنا..." data-empty="${nbText(body).replace(/\s+/g,'')?'':'1'}" oninput="nbRtIn(event,this)" onfocus="nbPi=${i}" onpaste="nbPaste(event,this)" oncopy="nbCopy(event,0)" oncut="nbCopy(event,1)" onkeydown="nbRtKey(event,this)" oncompositionend="nbCompEnd(event,this)" onclick="nbRtTap(event,this)" style="height:${h}px;overflow:visible;font-size:${Math.round(f.fs*nbTzOf(b,x)*10)/10}px;line-height:${lh}px;font-family:${f.ff};background:transparent;color:${C.fg};${nbDraw?'pointer-events:none':''}">${body}</div><div class="objs${nbDraw?' dr':''}" data-i="${i}" style="position:absolute;inset:0;pointer-events:none">${nbObjHtml(x)}</div><canvas class="cvs" data-i="${i}" style="${nbDraw?'touch-action:none':'pointer-events:none'}"></canvas></div></div></div>`}
function nbImg(inp){const f=inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,800/Math.max(im.width,im.height)),W=Math.round(im.width*k),H=Math.round(im.height*k);c.width=W;c.height=H;c.getContext('2d').drawImage(im,0,0,W,H);const b0=nbK();b0.img=c.toDataURL('image/jpeg',.8);b0.ia=W/H;b0.ix=50;b0.iy=50;b0.iz=1;save();draw();if(!nbCur&&nbEd)nbEditCover(nbEd)};im.src=rd.result};rd.readAsDataURL(f)}
/* الرسم: قلم / قلم تحديد / ممحاة / مسطرة */
let nbTypC=null,nbLk=null,nbCS=null,nbTm=0,nbG=null,nbSelO=0,nbFnt=null,nbZ={s:1,x:0,y:0};const nbP={};
function nbCanv(){document.querySelectorAll('#nbpg .pgw').forEach(w=>{w.style.setProperty('--pw',w.clientWidth+'px');if(w.clientWidth&&nbK())nbK().pw=w.clientWidth});
 document.querySelectorAll('#nbpg .cvs').forEach(cv=>{const i=+cv.dataset.i,dp=window.devicePixelRatio||1,W=cv.clientWidth||cv.getBoundingClientRect().width,Hh=cv.clientHeight||cv.getBoundingClientRect().height;cv.width=Math.round(W*dp);cv.height=Math.round(Hh*dp);cv.W=W;cv.getContext('2d').setTransform(dp,0,0,dp,0,0);
  const hv=cv.parentNode.querySelector('.cvh');if(hv){hv.width=cv.width;hv.height=cv.height;hv.getContext('2d').setTransform(dp,0,0,dp,0,0)}
  nbPaint(cv,i);if(nbDraw)cv.onpointerdown=e=>nbPd(e,cv,i)});
 document.querySelectorAll('#nbpg .ob').forEach(el=>{el.onpointerdown=e=>nbObjDown(e,el)})}
function nbPaint(cv,i,live){const W=cv.W,dp=window.devicePixelRatio||1,H=cv.height/dp,c=cv.getContext('2d'),hv=cv.parentNode&&cv.parentNode.querySelector&&cv.parentNode.querySelector('.cvh'),hc=hv&&hv.getContext('2d');
 c.clearRect(0,0,W,H);if(hc)hc.clearRect(0,0,W,H);
 (nbK().notes[i].sk||[]).concat(live?[live]:[]).forEach(s=>{const g=s.k=='h'?hc:c;if(!g)return;if(s.sh&&NBSHF[s.sh]){nbStamp(g,s,W);return}g.beginPath();g.lineCap='round';g.lineJoin='round';g.strokeStyle=s.c;g.lineWidth=s.w;g.globalAlpha=1;s.p.forEach(([x,y],j)=>j?g.lineTo(x*W,y*W):g.moveTo(x*W,y*W));if(s.p.length==1)g.lineTo(s.p[0][0]*W+.1,s.p[0][1]*W);g.stroke()});
 if(live&&live.rl&&live.p.length>1){const a=live.p[0],b=live.p[live.p.length-1];c.fillStyle='#000';c.font='12px sans-serif';c.fillText((Math.hypot((b[0]-a[0])*W,(b[1]-a[1])*W)/37.8).toFixed(1)+' cm',b[0]*W+6,b[1]*W-6)}
 if(cv._er&&nbDraw=='e'){c.beginPath();c.arc(cv._er[0]*W,cv._er[1]*W,nbSz.e/2,0,6.2832);c.strokeStyle='#888';c.lineWidth=1.5;c.stroke()}}
const nbSegNear=(q,a,b,R)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy;let t=L2?((q[0]-a[0])*dx+(q[1]-a[1])*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(q[0]-(a[0]+t*dx),q[1]-(a[1]+t*dy))<R};
const nbBBm=new WeakMap();
function nbBox(s){let b=nbBBm.get(s);if(!b){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of s.p){if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1]}b=[x0,y0,x1,y1];nbBBm.set(s,b)}return b}
const nbPad=(s,W)=>(s.sh?Math.max(12,s.w*5):s.w)/2/W;
const nbPS=(q,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L2=dx*dx+dy*dy;let t=L2?((q[0]-a[0])*dx+(q[1]-a[1])*dy)/L2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(q[0]-(a[0]+t*dx),q[1]-(a[1]+t*dy))};
const nbSS=(p1,p2,q1,q2)=>{const o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),d1=o(q1,q2,p1),d2=o(q1,q2,p2),d3=o(p1,p2,q1),d4=o(p1,p2,q2);if(((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0)))return 0;return Math.min(nbPS(p1,q1,q2),nbPS(p2,q1,q2),nbPS(q1,p1,p2),nbPS(q2,p1,p2))};
const nbMiss=(s,a,b,R,W)=>{const pad=nbPad(s,W),bb=nbBox(s);return bb[2]+pad<Math.min(a[0],b[0])-R||bb[0]-pad>Math.max(a[0],b[0])+R||bb[3]+pad<Math.min(a[1],b[1])-R||bb[1]-pad>Math.max(a[1],b[1])+R};
/* مسح الخط كاملاً: يلمس أي جزء من الخط (بما فيه سُمكه) فيُحذف */
function nbHit(s,a,b,R,W){if(nbMiss(s,a,b,R,W))return false;const RR=R+nbPad(s,W);if(s.p.length==1)return nbPS(s.p[0],a,b)<RR;for(let i=1;i<s.p.length;i++)if(nbSS(s.p[i-1],s.p[i],a,b)<RR)return true;return false}
/* مسح تدريجي دقيق: يمسح بالضبط ما تحت دائرة الممحاة (مع حساب سُمك القلم) وبخطوات 1 بكسل */
function nbErase(sk,x,y,rad,W,x1,y1){const a=[x,y],b=[x1===undefined?x:x1,y1===undefined?y:y1],R=rad/W,out=[];
 sk.forEach(s=>{if(nbMiss(s,a,b,R,W)){out.push(s);return}
  const RR=R+nbPad(s,W);if(!nbHit(s,a,b,R,W)){out.push(s);return}
  const P=[];s.p.forEach((q,i)=>{if(i){const u=s.p[i-1],n=Math.ceil(Math.hypot(q[0]-u[0],q[1]-u[1])*W);for(let k=1;k<n;k++)P.push([u[0]+(q[0]-u[0])*k/n,u[1]+(q[1]-u[1])*k/n])}P.push(q)});
  if(!P.some(q=>nbSegNear(q,a,b,RR))){out.push(s);return}
  let run=[];const fl=()=>{if(run.length){let r=[run[0]],len=0;for(let i=1;i<run.length;i++){const l=r[r.length-1];if(Math.hypot((run[i][0]-l[0])*W,(run[i][1]-l[1])*W)>=2||i==run.length-1){len+=Math.hypot((run[i][0]-l[0])*W,(run[i][1]-l[1])*W);r.push(run[i])}}
   if(!(s.p.length>1&&len<1.5))out.push({...s,p:r.map(q=>[+q[0].toFixed(4),+q[1].toFixed(4)])})}run=[]};
  P.forEach(q=>{if(nbSegNear(q,a,b,RR))fl();else run.push(q)});fl()});return out}
let _raf=0;
function nbPaintLater(cv,i){if(typeof requestAnimationFrame!='function'){nbPaint(cv,i);return}if(_raf)return;_raf=requestAnimationFrame(()=>{_raf=0;nbPaint(cv,i)})}
const nbNP=()=>Object.keys(nbP).length;
function nbErAt(s,a,b){const W=s.cv.W;s.n.sk=nbEW?s.n.sk.filter(k=>!nbHit(k,a,b,nbSz.e/2/W,W)):nbErase(s.n.sk,a[0],a[1],nbSz.e/2,W,b[0],b[1])}
function nbPd(e,cv,i){e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){dbg(x)}nbP[e.pointerId]={x:e.clientX,y:e.clientY};const two=!!S.nbTwo;
 cv.onpointermove=ev=>nbMv(ev,cv);cv.onpointerup=cv.onpointercancel=ev=>nbUp(ev,cv);
 if(two&&nbNP()>=2){clearTimeout(nbTm);nbTm=0;nbCS=null;nbGestStart();return}
 const r=cv.getBoundingClientRect(),pt=ev=>[(ev.clientX-r.left)/r.width,(ev.clientY-r.top)/r.width],n=nbK().notes[i];n.sk=n.sk||[];
 const begin=()=>{if(nbDraw=='e'){nbCS={cv,i,n,pid:e.pointerId,mode:'e',pt,lp:pt(e),prev:n.sk.slice()};nbErAt(nbCS,nbCS.lp,nbCS.lp);cv._er=nbCS.lp;nbPaintLater(cv,i)}else{nbCS={cv,i,n,pid:e.pointerId,mode:'d',pt,st:{k:nbDraw,c:nbCol,w:nbSz[nbDraw],p:[pt(e)],rl:nbRuler,sh:nbDraw=='p'?nbShape:''}}}};
 if(two){clearTimeout(nbTm);nbTm=setTimeout(()=>{nbTm=0;if(nbNP()<2)begin()},70)}else begin()}
function nbMv(ev,cv){if(nbP[ev.pointerId])nbP[ev.pointerId]={x:ev.clientX,y:ev.clientY};if(nbG){nbGestMove();return}const s=nbCS;if(!s||ev.pointerId!==s.pid)return;
 const evs=ev.getCoalescedEvents?ev.getCoalescedEvents():[ev];(evs.length?evs:[ev]).forEach(c=>{const q=s.pt(c);
  if(s.mode=='e'){nbErAt(s,s.lp,q);s.lp=q}
  else{const st=s.st;if(nbRuler){const a=st.p[0],dx=q[0]-a[0],dy=q[1]-a[1],ang=Math.atan2(dy,dx)*180/Math.PI,sn=Math.round(ang/45)*45;let b=q;if(Math.abs(ang-sn)<6){const L=Math.hypot(dx,dy),rd=sn*Math.PI/180;b=[a[0]+L*Math.cos(rd),a[1]+L*Math.sin(rd)]}st.p=[a,b]}else{const l=st.p[st.p.length-1];if(Math.hypot((q[0]-l[0])*s.cv.W,(q[1]-l[1])*s.cv.W)>2)st.p.push(q)}}});
 if(s.mode=='e'){s.cv._er=s.lp;nbPaintLater(s.cv,s.i)}else nbPaint(s.cv,s.i,s.st)}
function nbUp(ev,cv){delete nbP[ev.pointerId];clearTimeout(nbTm);nbTm=0;if(nbG){if(nbNP()<2)nbG=null;return}const s=nbCS;if(!s||ev.pointerId!==s.pid)return;nbCS=null;cv.onpointermove=null;
 if(s.mode=='e'){cv._er=null;if(s.prev&&(s.prev.length!=s.n.sk.length||s.prev.some((k,j)=>k!==s.n.sk[j])))nbHPush(s.n,s.prev);nbPaint(cv,s.i);save()}else{const st=s.st;st.p=st.p.map(([x,y])=>[+x.toFixed(4),+y.toFixed(4)]);delete st.rl;nbHPush(s.n,s.n.sk.slice());s.n.sk.push(st);nbPaint(cv,s.i);save()}}
/* التحكم بإصبعين: تكبير/تصغير وتحريك الشاشة دون رسم أو مسح */
function nbZApply(){const el=$('#nbpg');if(!el)return;const vp=$('#nbvp');if(vp)vp.style.overflowY=(nbZ.s>1||nbZ.x||nbZ.y)?'hidden':'';el.style.transformOrigin='0 0';el.style.transform=(nbZ.s==1&&!nbZ.x&&!nbZ.y)?'':'translate('+nbZ.x+'px,'+nbZ.y+'px) scale('+nbZ.s+')'}
function nbGestStart(){const k=Object.keys(nbP);if(k.length<2){nbG=null;return}const a=nbP[k[0]],b=nbP[k[1]];nbG={d:Math.hypot(a.x-b.x,a.y-b.y)||1,mx:(a.x+b.x)/2,my:(a.y+b.y)/2,lx:(a.x+b.x)/2,ly:(a.y+b.y)/2,z:{...nbZ}}}
function nbGestMove(){const k=Object.keys(nbP);if(k.length<2||!nbG)return;const a=nbP[k[0]],b=nbP[k[1]],mx=(a.x+b.x)/2,my=(a.y+b.y)/2,d=Math.hypot(a.x-b.x,a.y-b.y),g=nbG,pg=$('#nbpg'),vp=pg&&pg.parentNode;if(!vp)return;const vr=vp.getBoundingClientRect(),s=Math.max(1,Math.min(4,g.z.s*d/g.d));
 let x=(mx-vr.left)-((g.mx-vr.left)-g.z.x)*(s/g.z.s),y=(my-vr.top)-((g.my-vr.top)-g.z.y)*(s/g.z.s);x=Math.min(0,Math.max(vr.width*(1-s),x));y=Math.min(0,Math.max(vr.height*(1-s),y));
 if(s===1){try{window.scrollBy(0,-(my-g.ly));pg.scrollLeft-=(mx-g.lx)}catch(e){dbg(e)}nbZ={s:1,x:0,y:0}}else nbZ={s,x,y};nbZApply();g.lx=mx;g.ly=my}
/* الصور والملصقات */
const nbObjCss=(o)=>{const c=o.c||{l:0,t:0,r:0,b:0},cw=1-c.l-c.r,ch=1-c.t-c.b,vis=o.ar*cw/ch;return{st:`left:calc(var(--pw,320px)*${o.x});top:calc(var(--pw,320px)*${o.y});width:calc(var(--pw,320px)*${o.w});height:calc(var(--pw,320px)*${o.w/vis})`,im:`position:absolute;width:${100/cw}%;height:${100/ch}%;left:${-c.l/cw*100}%;top:${-c.t/ch*100}%`}};
function nbFloatList(n){const L=(n.im||[]).slice().sort((a,b)=>a.y-b.y),cur={left:0,right:0},out=[];let lastTop=0;
 L.forEach(o=>{const c=o.c||{l:0,t:0,r:0,b:0},cw=1-c.l-c.r,ch=1-c.t-c.b,vis=o.ar*cw/ch,h=o.w/vis,side=(o.x+o.w/2)<.5?'left':'right',top=Math.max(cur[side],lastTop),Y=Math.max(0,o.y-top),wd=side=='left'?(o.x+o.w):(1-o.x);
  out.push({o,side,top,Y,h,wd});cur[side]=top+Y+h;lastTop=top});return out}
const nbFloatCss=f=>{const P='var(--pw,320px)';return `float:${f.side};clear:${f.side};width:calc(${P}*${+f.wd.toFixed(4)} + 4px);height:calc(${P}*${+(f.Y+f.h).toFixed(4)} + 6px);shape-outside:inset(calc(${P}*${+f.Y.toFixed(4)}) 0 0 0);pointer-events:none`};
const nbFloatHtml=n=>nbFloatList(n).map(f=>`<div class="fsp" data-oid="${f.o.id}" style="${nbFloatCss(f)}"></div>`).join('');
const nbObjHtml=n=>(n.im||[]).map(o=>{const k=nbObjCss(o);return `<div class="ob${nbSelO==o.id?' sel':''}" data-oid="${o.id}" style="${k.st}"><div class="cl"><img alt="" src="${o.src}" draggable="false" style="${k.im}"></div><i class="hd"></i></div>`}).join('');
function nbObjStyle(el,o){const k=nbObjCss(o);el.style.cssText=k.st;try{const w=el.parentNode.parentNode,n=nbK().notes[+el.parentNode.dataset.i];if(w&&w.querySelector&&n)nbFloatList(n).forEach(f=>{const sp=w.querySelector('.fsp[data-oid="'+f.o.id+'"]');if(sp)sp.style.cssText=nbFloatCss(f)})}catch(e){dbg(e)}const im=el.querySelector&&el.querySelector('img');if(im)im.style.cssText=k.im}
function nbObjCur(){const n=nbCP();return n&&(n.im||[]).find(o=>o.id==nbSelO)}
function nbObjDown(e,el){e.preventDefault();e.stopPropagation();const n=nbK().notes[+el.parentNode.dataset.i],o=(n.im||[]).find(q=>q.id==el.dataset.oid);if(!o)return;nbSelO=o.id;nbPi=+el.parentNode.dataset.i;document.querySelectorAll('#nbpg .ob').forEach(x=>x.classList.toggle('sel',x===el));
 const pw=el.parentNode.clientWidth||320,pts={},isH=e.target.classList&&e.target.classList.contains('hd'),st={x:o.x,y:o.y,w:o.w,px:e.clientX,py:e.clientY,d:0,w2:o.w};try{el.setPointerCapture(e.pointerId)}catch(x){dbg(x)}pts[e.pointerId]=[e.clientX,e.clientY];
 el.onpointermove=ev=>{if(!pts[ev.pointerId])return;pts[ev.pointerId]=[ev.clientX,ev.clientY];const ks=Object.keys(pts);
  if(ks.length>=2){const a=pts[ks[0]],b=pts[ks[1]],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(!st.d){st.d=d||1;st.w2=o.w}else o.w=Math.max(.05,Math.min(1.2,st.w2*d/st.d))}
  else if(isH)o.w=Math.max(.05,Math.min(1.2,st.w+(ev.clientX-st.px)/pw));else{o.x=st.x+(ev.clientX-st.px)/pw;o.y=st.y+(ev.clientY-st.py)/pw}nbObjStyle(el,o)};
 el.onpointerup=el.onpointercancel=ev=>{delete pts[ev.pointerId];if(!Object.keys(pts).length){el.onpointermove=null;save();nbSoft()}}}
const stkKey=o=>o.src.length+o.src.slice(-50)+JSON.stringify(o.c||{});
function stkSave(oid){const o=(nbCP().im||[]).find(x=>x.id==oid);if(!o)return;S.stk=S.stk||[];const key=stkKey(o);if(S.stk.some(k=>k.key===key)){toast('محفوظ مسبقاً');return}
 const im=new Image();im.onload=()=>{const c=o.c||{l:0,t:0,r:0,b:0},cw=1-c.l-c.r,ch=1-c.t-c.b,sw=Math.max(1,Math.round(cw*im.width)),sh=Math.max(1,Math.round(ch*im.height)),cv=document.createElement('canvas');cv.width=sw;cv.height=sh;cv.getContext('2d').drawImage(im,Math.round(c.l*im.width),Math.round(c.t*im.height),sw,sh,0,0,sw,sh);
  S.stk.push({id:S.id++,src:cv.toDataURL('image/png'),ar:sw/sh,key});save();toast('أُضيف إلى الملصقات المحفوظة (مقصوصاً)');nbSoft()};im.src=o.src}
function stkDel(id){S.stk=(S.stk||[]).filter(k=>k.id!=id);save();nbSoft()}
function nbUseStk(id){const k=(S.stk||[]).find(x=>x.id==id);if(!k)return;const n=nbCP();(n.im=n.im||[]).push({id:S.id++,k:'st',src:k.src,ar:k.ar,x:.3,y:.2,w:.25,c:{l:0,t:0,r:0,b:0}});nbSelO=n.im[n.im.length-1].id;save();nbObjsUi();nbSoft()}
function nbObjSz(d){const o=nbObjCur();if(!o)return;o.w=Math.max(.05,Math.min(1.2,o.w*(1+d)));save();nbObjsUi();nbSoft()}
function nbCrop(k,v){const o=nbObjCur();if(!o)return;o.c=o.c||{l:0,t:0,r:0,b:0};const x=Math.max(0,Math.min(.6,v/100)),oth=k=='l'?o.c.r:k=='r'?o.c.l:k=='t'?o.c.b:o.c.t;o.c[k]=Math.min(x,.9-oth);const el=document.querySelector('#nbpg .ob[data-oid="'+o.id+'"]');if(el)nbObjStyle(el,o);nbSv()}
function nbObjDel(){const n=nbCP();n.im=(n.im||[]).filter(o=>o.id!=nbSelO);nbSelO=0;save();nbObjsUi();nbSoft()}
function nbAddObj(k,inp){const f=inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{const M=k=='st'?300:640,sc=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*sc));c.height=Math.max(1,Math.round(im.height*sc));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  const src=k=='st'?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.75),n=nbCP();(n.im=n.im||[]).push({id:S.id++,k,src,ar:c.width/c.height,x:.25,y:.15,w:k=='st'?.25:.5,c:{l:0,t:0,r:0,b:0}});nbSelO=n.im[n.im.length-1].id;save();draw()};im.src=rd.result};rd.readAsDataURL(f)}
/* سجل التراجع: يحفظ حالة خطوط الصفحة قبل كل رسمة أو مسح، فيتراجع الزر عن المسح أيضاً */
let nbHU=[];const nbHPush=(n,prev)=>{nbHU.push({n,prev});if(nbHU.length>60)nbHU.shift()};
function nbUndo(){const n=nbCP();let j=-1;for(let q=nbHU.length-1;q>=0;q--)if(nbHU[q].n===n){j=q;break}
 if(j>=0){n.sk=nbHU[j].prev;nbHU.splice(j,1);save();nbRepaint();nbSoft();return}
 if(n.sk&&n.sk.length){n.sk.pop();save();nbRepaint();nbSoft()}}
function nbClr(){const n=nbCP();if(n.sk&&n.sk.length)nbHPush(n,n.sk);n.sk=[];save();nbRepaint();nbSoft()}
function nbWheel(e){const r=e.currentTarget.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),h=(Math.atan2(dx,-dy)*180/Math.PI+360)%360,d=Math.min(1,Math.hypot(dx,dy)/(r.width/2));nbCol='hsl('+Math.round(h)+',100%,'+Math.round(100-d*50)+'%)';draw()}
const chg=(old,fn)=>old?ask('هل تريد التغيير؟',fn,'نعم','لا'):fn();
const nbTdO={};
const MKC='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',MKX='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const mk2=(s,a,b)=>`<div class="mk"><span class="ck ${s==1?'on':''}" onclick="${a}">${MKC}</span><span class="ck x ${s==2?'on':''}" onclick="${b}">${MKX}</span></div>`;
function nbTodo(b){const T=(b.todos||[]).map(x=>{if(x.s===undefined)x.s=x.d?1:0;return x}),ok=T.filter(x=>x.s==1).length,no=T.filter(x=>x.s==2).length,many=T.length>1,open=!many||nbTdO[b.id];
 return `<div class="c"><div class="row sp" ${many?'onclick="nbTdTg()" style="cursor:pointer"':''}><b>✅ قائمة المهمات</b><span class="m">✓ ${ok} • ✗ ${no} • ${T.length}${many?` <button type="button" class="g" style="padding:1px 9px;font-size:13px">${open?'▴':'▾'}</button>`:''}</span></div>
 ${T.length?`<div style="height:6px;background:var(--bd);border-radius:6px;margin:8px 0"><div style="height:6px;width:${ok/T.length*100}%;background:var(--pri);border-radius:6px"></div></div>`:''}
 ${open?T.map(x=>`<div class="row" style="flex-wrap:nowrap;padding:8px 0;border-top:1px solid var(--bd)">${mk2(x.s,`nbTdMk(${x.id},1)`,`nbTdMk(${x.id},2)`)}<span style="flex:1;${x.s==1?'text-decoration:line-through;color:var(--mut)':x.s==2?'color:var(--bad)':''}">${esc(x.t)}</span><button type="button" class="g" style="padding:2px 9px" onclick="nbTdDel(${x.id})">×</button></div>`).join('')+`<div class="row" style="margin-top:8px;flex-wrap:nowrap"><input id="tdi" placeholder="اكتب مهمة جديدة" autocomplete="off" onkeydown="if(event.key==='Enter')nbTdAdd()" style="flex:1;margin:0;min-width:0"><button type="button" aria-label="إضافة" onclick="nbTdAdd()">${svg('plus')}</button></div>`:''}</div>`}
function nbTdTg(){const b=nbK();nbTdO[b.id]=!nbTdO[b.id];draw()}
function nbTdAdd(){const v=$('#tdi').value.trim();if(!v)return;const b=nbK();(b.todos=b.todos||[]).push({id:S.id++,t:v,s:0,c:Date.now()});nbTdO[b.id]=true;save();draw()}
function nbTdMk(id,v){const x=nbK().todos.find(y=>y.id==id);chg(x.s,()=>{x.s=x.s==v?0:v;x.at=x.s?Date.now():0;save();draw()})}
function nbTdDel(id){const b=nbK();b.todos=b.todos.filter(y=>y.id!=id);save();draw()}
function nbAddPg(){const b=nbK();b.notes.push({id:S.id++,t:'',x:'',u:Date.now()});nbPi=b.notes.length-1;save();draw()}
const nbSv=()=>{clearTimeout(nbT);nbT=setTimeout(save,500)};
function nbSet(k,v){nbK()[k]=v;save();draw()}
function nbPick(id){nbK().cur=id;save();draw()}
function nbNew(){const b=nbK(),o={id:S.id++,t:'',x:'',u:Date.now()};b.notes.push(o);b.cur=o.id;save();draw()}
function nbDel(){const b=nbK();b.notes=b.notes.filter(x=>x.id!=b.cur);save();draw()}
function nbDelB(){const id=nbCur||nbEd;S.nbs=S.nbs.filter(x=>x.id!=id);nbCur=0;nbEd=0;save();draw()}
function nbRmLock(){const id=nbCur||nbEd;$('#sh').innerHTML=shW(`<b>إزالة قفل الدفتر</b><div class="m" style="margin:6px 0">اكتب كلمة السر الحالية لإزالة القفل.</div><input id="nbp" type="password" dir="ltr" placeholder="كلمة السر"><div id="nbm" class="m" style="color:var(--bad)"></div><button type="button" onclick="nbRmDo(${id})">إزالة القفل</button><button type="button" class="g" onclick="nbForgot(${id},'rm')">نسيت كلمة السر</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
async function nbRmDo(id){const b=S.nbs.find(x=>x.id==id);if(await hp($('#nbp').value)===b.lock){b.lock=null;b.sq=null;b.sa=null;save();$('#sh').innerHTML='';toast('أُزيل القفل');draw();if(!nbCur&&nbEd)nbEditCover(nbEd)}else $('#nbm').textContent='⚠️ كلمة السر غير صحيحة'}
function nbLockSheet(){$('#sh').innerHTML=shW(`<b>🔒 قفل الدفتر بكلمة سر</b><input id="nbp" type="password" dir="ltr" placeholder="كلمة السر"><input id="nbp2" type="password" dir="ltr" placeholder="تأكيد كلمة السر">${qBox('nb')}<div id="nbm" class="m" style="color:var(--bad)"></div><button type="button" onclick="nbLockSet()">حفظ</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
async function nbLockSet(){const a=$('#nbp').value,b=$('#nbp2').value,q=qRead('nb');if(a.length<4||a!==b||!nrm(q.a)){$('#nbm').textContent=a.length<4?'⚠️ كلمة السر 4 أحرف على الأقل':a!==b?'⚠️ كلمتا السر غير متطابقتين':'⚠️ اكتب جواب سؤال الأمان';return}const k=nbK();k.lock=await hp(a);k.sq=q.q;k.sa=await hp(nrm(q.a));nbOpen.add(nbCur||nbEd);save();$('#sh').innerHTML='';draw()}

/* ===== محرك الرسم والتعليقات: طبقة SVG، التحرير، المحاة، التراجع، الطبقة الحية ===== */

/* ---------- تعديل وكتابة على الكتاب (قلم / تحديد / تسطير / نص / ممحاة / تراجع / تصدير) ---------- */
const lvAr=s=>/[\u0600-\u06FF]/.test(s);
function lvD(p){let d='M'+p[0]+' '+p[1];if(p.length<4)return d+'l0 0';for(let i=2;i<p.length-2;i+=2){d+='Q'+p[i]+' '+p[i+1]+' '+((p[i]+p[i+2])/2)+' '+((p[i+1]+p[i+3])/2)}return d+'L'+p[p.length-2]+' '+p[p.length-1]}
function lvAnMk(it,idx,pg){const ar=lvAr(it.s||''),r0=it.rs[0],cx=ar?r0[0]+r0[2]:r0[0];return `<g class="cm" data-p="${pg}" data-i="${idx}"><circle cx="${cx}" cy="${r0[1]}" r="30" fill="#000" opacity="0"/><circle cx="${cx}" cy="${r0[1]}" r="9" fill="#c9a24a" stroke="#fff" stroke-width="1.6"/><circle cx="${cx-3.6}" cy="${r0[1]}" r="1.15" fill="#fff"/><circle cx="${cx}" cy="${r0[1]}" r="1.15" fill="#fff"/><circle cx="${cx+3.6}" cy="${r0[1]}" r="1.15" fill="#fff"/></g>`}
/* لون تعليق/تظليل: يقبل hex/rgb/hsl فقط (يمنع حقن خصائص من نسخة احتياطية أو بيانات مزامنة مُعدّلة) */
const lvAnCol=c=>/^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\))$/i.test(String(c))?String(c):'#e53935';
/* لون التظليل: الألوان الداكنة (بنفسجي/أخضر/أزرق…) بعتمة .4 مع multiply تعطي خلفية قاتمة تُضعف وضوح النص، بعكس الأصفر.
   نرفع فتح اللون (مع حفظ درجته) حتى تصير نتيجة التظليل بنفس خفّة الأصفر. العرض/التصدير فقط؛ المخزَّن it.c لا يتغيّر، فالتظليلات القديمة تتحسّن تلقائياً. */
const LV_HLY=.62;
function lvHlC(c){const m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c||''));if(!m)return c;let h=m[1];if(h.length==3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
 const R=parseInt(h.slice(0,2),16)/255,G=parseInt(h.slice(2,4),16)/255,B=parseInt(h.slice(4,6),16)/255,Y=(r,g,b)=>.299*r+.587*g+.114*b;
 if(Y(R,G,B)>=LV_HLY)return c;
 const mx=Math.max(R,G,B),mn=Math.min(R,G,B),d=mx-mn;let L=(mx+mn)/2,S=d?d/(1-Math.abs(2*L-1)):0,H=0;
 if(d){H=mx==R?((G-B)/d)%6:mx==G?(B-R)/d+2:(R-G)/d+4;H*=60;if(H<0)H+=360}
 if(S>.12)S=Math.max(S,.7);
 const rgb=l=>{const k=(1-Math.abs(2*l-1))*S,x=k*(1-Math.abs((H/60)%2-1)),o=l-k/2,a=H<60?[k,x,0]:H<120?[x,k,0]:H<180?[0,k,x]:H<240?[0,x,k]:H<300?[x,0,k]:[k,0,x];return[a[0]+o,a[1]+o,a[2]+o]};
 let lo=L,hi=.97;for(let i=0;i<16;i++){const mid=(lo+hi)/2,q=rgb(mid);if(Y(q[0],q[1],q[2])>=LV_HLY)hi=mid;else lo=mid}
 return'#'+rgb(hi).map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('')}
function lvAnItem(it,idx,pg){if(it.t=='r'){const ar=lvAr(it.s||''),r0=it.rs[0];return `<g>${it.rs.map(q=>`<rect x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}" rx="2" fill="${lvHlC(lvAnCol(it.c))}" opacity=".42"/>`).join('')}${it.n?`<g class="cm" data-p="${pg}" data-i="${idx}"><circle cx="${(ar?r0[0]+r0[2]:r0[0])}" cy="${r0[1]}" r="30" fill="#000" opacity="0"/><circle cx="${(ar?r0[0]+r0[2]:r0[0])}" cy="${r0[1]}" r="9" fill="#c9a24a" stroke="#fff" stroke-width="1.6"/><circle cx="${(ar?r0[0]+r0[2]:r0[0])-3.6}" cy="${r0[1]}" r="1.15" fill="#fff"/><circle cx="${(ar?r0[0]+r0[2]:r0[0])}" cy="${r0[1]}" r="1.15" fill="#fff"/><circle cx="${(ar?r0[0]+r0[2]:r0[0])+3.6}" cy="${r0[1]}" r="1.15" fill="#fff"/></g>`:''}</g>`}
 if(it.t=='x'){const H=Math.max(it.h||0,it.z*1.6)+12,tx=esc(it.s),inner=it.n?`<span style="background:rgba(255,214,0,.5);box-decoration-break:clone;-webkit-box-decoration-break:clone;border-radius:3px;padding:0 3px">${tx}</span>`:tx,fo=`<foreignObject data-k="${idx}" x="${it.x}" y="${it.y}" width="${it.w}" height="${H}"><div xmlns="http://www.w3.org/1999/xhtml" dir="auto" style="font-size:${it.z}px;line-height:1.4;color:${lvAnCol(it.c)};white-space:pre-wrap;word-break:break-word;font-weight:600;font-family:inherit">${inner}</div></foreignObject>`;if(!it.n)return fo;const mx=lvTxRtl(it.s)===true?it.x+it.w:it.x;return `<g data-k="${idx}">${fo}<g class="cm" data-p="${pg}" data-i="${idx}"><circle cx="${mx}" cy="${it.y}" r="30" fill="#000" opacity="0"/><circle cx="${mx}" cy="${it.y}" r="9" fill="#c9a24a" stroke="#fff" stroke-width="1.6"/><circle cx="${mx-3.6}" cy="${it.y}" r="1.15" fill="#fff"/><circle cx="${mx}" cy="${it.y}" r="1.15" fill="#fff"/><circle cx="${mx+3.6}" cy="${it.y}" r="1.15" fill="#fff"/></g></g>`}
 return `<path d="${lvD(it.p)}" fill="none" stroke="${it.t=='h'?lvHlC(lvAnCol(it.c)):lvAnCol(it.c)}" stroke-width="${it.w}" stroke-linecap="${it.t=='h'?'butt':'round'}" stroke-linejoin="round"${it.t=='h'?' opacity=".4"':''}/>`}
/* نقطة التعليق الحرّة: دائرة صفراء صغيرة شفافة */
function lvAnDot(it,idx,pg,tmp){return `<g class="${tmp?'cmt':'cm'}"${tmp?'':` data-p="${pg}" data-i="${idx}"`}><circle cx="${it.x}" cy="${it.y}" r="30" fill="#000" opacity="0"/><circle cx="${it.x}" cy="${it.y}" r="9" fill="rgba(255,214,0,.55)" stroke="#d9a800" stroke-opacity=".85" stroke-width="1.3"/></g>`}
function lvCmtNew(p,pt){const it={t:'c',x:pt.x,y:pt.y,n:'',c:'#ffd600'};LV.cmRef={p,it,nw:1};lvAnRender(p,null,lvAnDot(it,-1,p,1));lvSheet('cm')}
/* أداة التحكم بالنصوص: تحديد، تحريك، تكبير/تصغير، تعديل، لون، نسخ، تعليق، حذف */
function lvXsBox(p,it0){const X=LV&&LV.xs;if(!X||X.p!=p)return '';const it=it0||X.it;if(!it0){const a=(LV.m.an&&LV.m.an[p])||[];if(a.indexOf(it)<0)return ''}const H=Math.max(it.h||0,it.z*1.4),x=it.x,y=it.y,w=it.w,cx=x+w+4,cy=y+H+3;
 return `<g class="lvxs" pointer-events="none"><rect x="${x-4}" y="${y-3}" width="${w+8}" height="${H+6}" rx="7" fill="rgba(201,162,74,.08)" stroke="#c9a24a" stroke-width="1.6" stroke-dasharray="7 5" vector-effect="non-scaling-stroke"/><circle cx="${cx}" cy="${cy}" r="19" fill="#c9a24a" stroke="#fff" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M${cx-7} ${cy-7}L${cx+7} ${cy+7}M${cx+7} ${cy+1}V${cy+7}H${cx+1}M${cx-7} ${cy-1}V${cy-7}H${cx-1}" fill="none" stroke="#241a08" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></g>`}
function lvXHandleHit(g,X,e){const it=X.it,H=Math.max(it.h||0,it.z*1.4),r=lvR(g),k=r.width/1000,hx=r.left+(it.x+it.w+4)*k,hy=r.top+(it.y+H+3)*k;return Math.hypot(e.clientX-hx,e.clientY-hy)<34}
/* يضبط إطار النص على حدود الكلام الفعلية، فلا يبقى صندوق أوسع من النص (خصوصاً بالوضع الأفقي) */
function lvTightFix(p,it){try{if(!LV||!it||it.t!='x'||!it.s)return false;const g=LV.els[p-1],a=(LV.m.an&&LV.m.an[p])||[],i=a.indexOf(it);if(!g||!g._i||i<0)return false;const sv=g._i.querySelector('.lva');if(!sv)return false;const mz=()=>{const fo=sv.querySelector('foreignObject[data-k="'+i+'"]'),d=fo&&fo.firstElementChild;if(!d)return null;const sr=sv.getBoundingClientRect();if(sr.width<20)return null;const k=1000/sr.width,rg=document.createRange();rg.selectNodeContents(d);let l=1e9,r=-1e9;[...rg.getClientRects()].forEach(q=>{if(q.width>.5){l=Math.min(l,q.left);r=Math.max(r,q.right)}});if(r<l)return null;return{w:(r-l)*k,h:d.getBoundingClientRect().height*k}};
 let m=mz();if(!m)return false;let ch=false;const nw=Math.max(40,Math.min(1000,Math.ceil(m.w)+10));if(nw<it.w-8){const rtl=lvTxRtl(it.s)===true;let nx=rtl?it.x+it.w-nw:it.x;nx=Math.max(0,Math.min(1000-nw,nx));it.x=Math.round(nx*10)/10;it.w=nw;ch=true}
 if(ch){lvAnRender(p,null,'');m=mz()||m}const dh=Math.ceil(m.h);if(dh>0&&Math.abs(dh-(it.h||0))>3){it.h=dh;ch=true}return ch}catch(e){return false}}
function lvXSel(p,it){const o=LV.xs;LV.xs=it?{p,it}:null;const pg=new Set();if(o)pg.add(o.p);if(it)pg.add(p);pg.forEach(q=>lvAnRender(q));if(it&&lvTightFix(p,it)){lvAnRender(p);lvAnSave()}lvEdUi()}
function lvXRep(nit){const X=LV.xs;if(!X)return;const a=LV.m.an&&LV.m.an[X.p]||[],i=a.indexOf(X.it);if(i<0)return;const old=X.it;LV.xs={p:X.p,it:nit};lvDo({p:X.p,rm:[{i,it:old}],ad:[nit]})}
function lvXSc(f){const X=LV.xs;if(!X)return;const it=X.it,smax=(1000-it.x)/it.w;let s=Math.min(f,smax);const z=lvTxbZ(it.z*s,it.z);s=z/it.z;if(Math.abs(s-1)<.01){lvNote(f>1?'وصل النص لأكبر حجم':'وصل النص لأصغر حجم');return}lvXRep(Object.assign({},it,{z:Math.round(z*10)/10,w:Math.max(40,Math.round(it.w*s)),h:Math.round((it.h||it.z*1.4)*s)}))}
function lvXSetColor(c){const X=LV.xs;if(!X||!c)return;lvXRep(Object.assign({},X.it,{c}))}
function lvXEdit(){const X=LV.xs;if(!X)return;const g=LV.els[X.p-1];if(g)lvTa(X.p,g,X.it,X.it)}
function lvXCopy(){const X=LV.xs;if(!X)return;LV.txr={p:X.p,it:X.it};lvTxCopy()}
function lvXCm(){const X=LV.xs;if(!X)return;LV.txr={p:X.p,it:X.it};lvTxCm()}
function lvXDel(){const X=LV.xs;if(!X)return;const a=LV.m.an&&LV.m.an[X.p]||[],i=a.indexOf(X.it);LV.xs=null;if(i>=0)lvDo({p:X.p,rm:[{i,it:X.it}],ad:[]});lvEdUi()}
function lvAnSvg(g,p){let sv=g._i.querySelector('.lva');if(!sv){sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('class','lva');sv.setAttribute('preserveAspectRatio','xMinYMin meet');g._i.appendChild(sv)}let r=g._r;if(!r){const rc=g._i.getBoundingClientRect();r=rc.width>20&&rc.height>20?rc.height/rc.width:LV.ratio}sv.setAttribute('viewBox','0 0 1000 '+(1000*r));
 /* الطبقة تُطابق لوحة الصفحة تماماً (لا الحاوية) كي يقع التحديد تحت الإصبع دائماً */
 const I=g._i,c=I.querySelector('canvas:not(.lvtile)');if(c&&I.offsetWidth>20&&c.offsetWidth>20&&c.offsetHeight>20){const st=sv.style;st.inset='auto';st.left=(c.offsetLeft/I.offsetWidth*100)+'%';st.top=(c.offsetTop/I.offsetHeight*100)+'%';st.width=(c.offsetWidth/I.offsetWidth*100)+'%';st.height=(c.offsetHeight/I.offsetHeight*100)+'%';sv.setAttribute('viewBox','0 0 1000 '+(1000*c.offsetHeight/c.offsetWidth))}return sv}
const lvR=g=>lvAnSvg(g).getBoundingClientRect();
function lvAnRender(p,list,extra){const g=LV&&LV.els[p-1];if(!g)return;const its=list||(LV.m.an&&LV.m.an[p])||[];if(!its.length&&!g._i.querySelector('.lva'))return;const bl=[],ot=[],mk=[];its.forEach((it,i)=>{if(it.t=='r'){const h=lvAnItem(it,i,p),k=h.indexOf('<g class="cm"');bl.push(k<0?h:h.slice(0,k)+'</g>');if(it.n)mk.push(lvAnMk(it,i,p))}else if(it.t=='h')bl.push(lvAnItem(it,i,p));else if(it.t=='c')mk.push(lvAnDot(it,i,p));else ot.push(lvAnItem(it,i,p))});lvAnSvg(g,p).innerHTML=(bl.length?'<g style="mix-blend-mode:multiply">'+bl.join('')+'</g>':'')+ot.join('')+mk.join('')+(extra!=null?extra:lvXsBox(p))}
function lvPut(g,c){const o=g._i.querySelector('canvas');if(o){o.width=o.height=0;o.replaceWith(c)}else g._i.insertBefore(c,g._i.firstChild)}
function lvApply(tx,fwd){const m=LV.m;m.an=m.an||{};let a=m.an[tx.p]||[];if(fwd){const dead=new Set(tx.rm.map(r=>r.it));a=a.filter(x=>!dead.has(x));a.push(...tx.ad)}else{const add=new Set(tx.ad);a=a.filter(x=>!add.has(x));[...tx.rm].sort((x,y)=>x.i-y.i).forEach(r=>a.splice(Math.min(r.i,a.length),0,r.it))}
 if(a.length)m.an[tx.p]=a;else delete m.an[tx.p];if(LV.xs){const aa=m.an[LV.xs.p]||[];if(aa.indexOf(LV.xs.it)<0){LV.xs=null;setTimeout(()=>{if(LV)lvEdUi()},0)}}lvAnRender(tx.p);lvAnSave();lvUdUi()}
function lvDo(tx){LV.undo.push(tx);LV.redo=[];lvApply(tx,true)}
function lvUndo(){lvTaDone();const t=LV.undo.pop();if(!t)return;LV.redo.push(t);lvApply(t,false)}
function lvRedo(){lvTaDone();const t=LV.redo.pop();if(!t)return;LV.undo.push(t);lvApply(t,true)}
function lvAnSave(){if(!LV)return;clearTimeout(LV.at);LV.at=setTimeout(lvAnFlush,700)}
function lvAnFlush(){if(!LV)return;clearTimeout(LV.at);libPut(LV.m)}
function lvPt(g,e){let r;if(LV.live&&LV.rcg===g&&LV.rcr)r=LV.rcr;else{r=lvR(g);if(LV.live){LV.rcg=g;LV.rcr=r}}const H=1000*r.height/r.width;return{x:Math.round(Math.max(0,Math.min(1000,(e.clientX-r.left)/r.width*1000))*10)/10,y:Math.round(Math.max(0,Math.min(H,(e.clientY-r.top)/r.width*1000))*10)/10,H}}
function lvHit(it,pt,r){if(it.t=='c')return Math.hypot(pt.x-it.x,pt.y-it.y)<=9+r;if(it.t=='r')return it.rs.some(q=>pt.x>=q[0]-r&&pt.x<=q[0]+q[2]+r&&pt.y>=q[1]-r&&pt.y<=q[1]+q[3]+r);if(it.t=='x')return pt.x>=it.x-r&&pt.x<=it.x+it.w+r&&pt.y>=it.y-r&&pt.y<=it.y+Math.max(it.h||0,it.z*1.4)+r;const P=it.p,rr=r+it.w/2;for(let i=0;i<P.length;i+=2){const x1=P[i],y1=P[i+1],x2=i+2<P.length?P[i+2]:x1,y2=i+2<P.length?P[i+3]:y1,dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;let t=l?((pt.x-x1)*dx+(pt.y-y1)*dy)/l:0;t=Math.max(0,Math.min(1,t));const cx=x1+t*dx-pt.x,cy=y1+t*dy-pt.y;if(cx*cx+cy*cy<=rr*rr)return true}return false}
/* مستطيل الصفحة المخبّأ أثناء السحب يُبطَل عند أي تغيّر هندسي (تمرير/تغيير حجم/لوحة المفاتيح/تكبير/إعادة تخطيط) فلا يزيح الخط */
function lvRcDrop(){if(LV){LV.rcr=null;LV.rcg=null}}
try{if(window.visualViewport){visualViewport.addEventListener('resize',lvRcDrop);visualViewport.addEventListener('scroll',lvRcDrop)}}catch(e){}
function lvCancelLive(){const L=LV&&LV.live;if(!L)return;clearTimeout(L.tm);LV.live=null;if(L.raf)cancelAnimationFrame(L.raf);if(L.el)L.el.remove();if(L.sv2)L.sv2.remove();lvAnRender(L.p)}
function lvLines(g){try{const tl=g._i.querySelector('.textLayer');if(!tl)return null;const rr=lvR(g),k=1000/rr.width,key=Math.round(rr.width)+'|'+Math.round(rr.height)+'|'+tl.childElementCount+'|'+Math.round(rr.left);let B=g._lnB;
 if(!B||B.key!==key){const a=[];tl.querySelectorAll('span:not(.markedContent)').forEach(s=>{if(!s.textContent.trim())return;const q=s.getBoundingClientRect();if(q.width<2||q.height<4)return;a.push({cy:(q.top+q.bottom)/2-rr.top,h:q.height,l:q.left-rr.left,r:q.right-rr.left})});
  if(!a.length){g._lnB={key,L:[]};B=g._lnB}else{const hs=a.map(x=>x.h).sort((x,y)=>x-y),Hm=hs[hs.length>>1],f=a.filter(x=>x.h<=Hm*1.9).sort((x,y)=>x.cy-y.cy),L=[];
   f.forEach(sp=>{let c=null;for(let i=L.length-1;i>=0&&i>=L.length-3;i--){if(Math.abs(sp.cy-L[i].cy)<Math.min(sp.h,L[i].hs[0])*.45){c=L[i];break}}
    if(c){c.n++;c.cy+=(sp.cy-c.cy)/c.n;c.hs.push(sp.h);c.l=Math.min(c.l,sp.l);c.r=Math.max(c.r,sp.r)}else L.push({cy:sp.cy,n:1,hs:[sp.h],l:sp.l,r:sp.r})});
   B=g._lnB={key,L:L.map(c=>{const h=c.hs.sort((x,y)=>x-y)[c.hs.length>>1];return{cyr:c.cy,h,l:c.l,r:c.r}})}}}
 if(!B.L.length)return null;const m=[.55,.7,.9][LV.sz]||.7;return B.L.map(c=>({cy:rr.top+c.cyr,h:c.h,y:(c.cyr-c.h*.03)*k,w:Math.max(10,Math.min(60,c.h*k*m)),ul:c.l*k,ur:c.r*k}))}catch(e){return null}}
const lvCl=(v,l)=>Math.max(l.ul,Math.min(l.ur,v));
function lvSnapAt(L,cy){let b=null,bd=1e9;for(const l of L){const d=Math.abs(l.cy-cy);if(d<bd){bd=d;b=l}}return b&&bd<b.h*.95?b:null}
function lvHlMove(L,q,pt){const ln=lvSnapAt(L.sn,q.clientY);if(ln&&ln!==L.cur&&Math.abs(ln.cy-L.cur.cy)>L.cur.h*.6){L.more.push(L.it);const it=Object.assign({},L.it,{p:[lvCl(pt.x,ln),ln.y,lvCl(pt.x,ln),ln.y],w:ln.w}),el=L.el.cloneNode(false);el.setAttribute('stroke-width',ln.w);L.sv2.appendChild(el);L.it=it;L.el=el;L.cur=ln}L.it.p[2]=lvCl(pt.x,L.cur);if(!L.raf)L.raf=requestAnimationFrame(()=>{L.raf=0;if(L.el)L.el.setAttribute('d',lvD(L.it.p))})}
function lvProbe(g,e,t){try{if(typeof qlog!='function')return;const c=g._i.querySelector('canvas:not(.lvtile)'),sv=lvAnSvg(g),a=sv.getBoundingClientRect(),b=c?c.getBoundingClientRect():null,v=window.visualViewport,R=q=>q?[q.left,q.top,q.width,q.height].map(Math.round):null;qlog('stroke',{t,x:Math.round(e.clientX),y:Math.round(e.clientY),svg:R(a),cv:R(b),vv:v?[Math.round(v.offsetLeft),Math.round(v.offsetTop),+v.scale.toFixed(2)]:null,ih:innerHeight,r:+(g._r||0).toFixed(3),cr:c&&c.width?+(c.height/c.width).toFixed(3):0,two:!!LV.two,z:+(LV.fz||LV.z||1).toFixed(2),sp:g._i.querySelectorAll('.textLayer span').length,nd:sv.childNodes.length})}catch(_){}}
function lvPD(e){if(!LV||!LV.tool||LV.ign||e.button>0)return;LV.rcg=null;if(e.target.closest&&e.target.closest('.lvta'))return;const g=e.target.closest&&e.target.closest('.lvg');if(LV.ta)lvTaDone();if(!g||!g._i)return;const S=$('#lvS'),p=+g.dataset.p,pt=lvPt(g,e),t=LV.tool,a=(LV.m.an&&LV.m.an[p])||[];
 if(t=='mv'){e.preventDefault();try{S.setPointerCapture(e.pointerId)}catch(_){}const X=LV.xs;
  if(X&&X.p==p&&lvXHandleHit(g,X,e)){LV.live={k:'z',p,g,it:X.it,cl:Object.assign({},X.it),sx:pt.x,sy:pt.y,moved:0,w0:X.it.w};return}
  const hit=[...a].reverse().find(q=>q.t=='x'&&lvHit(q,pt,10));
  if(hit){if(!(X&&X.it===hit))lvXSel(p,hit);LV.live={k:'d',p,g,it:hit,cl:Object.assign({},hit),sx:pt.x,sy:pt.y,moved:0,armed:1,cancel:0,nodom:1};return}
  if(X)lvXSel(null);return}
 if(t=='cmt'){e.preventDefault();if(e.target.closest&&e.target.closest('.cm'))return;try{S.setPointerCapture(e.pointerId)}catch(_){}const ix=a.findIndex(q=>q.t=='c'&&lvHit(q,pt,14));LV.live={k:'c',p,g,pt,sx:e.clientX,sy:e.clientY,moved:0,ix};return}
 if(t=='txt'){e.preventDefault();const hit=[...a].reverse().find(it=>it.t=='x'&&lvHit(it,pt,2));try{S.setPointerCapture(e.pointerId)}catch(_){}
  if(LV.ta&&!hit){lvTaDone();return}
  if(hit){const lv=LV.live={k:'d',p,g,it:hit,cl:Object.assign({},hit),sx:pt.x,sy:pt.y,moved:0,armed:0,cancel:0};return}
  const zf=Math.max(.3,Math.min(1,S.clientWidth/Math.max(1,lvR(g).width)));lvTa(p,g,{t:'x',x:pt.x,y:pt.y,w:0,z:lvTxbZ(Math.round(LV_W.txt[LV.sz]*zf*10)/10),c:LV.cols.txt,s:'',h:0,ax:pt.x},null);return}
 e.preventDefault();try{S.setPointerCapture(e.pointerId)}catch(_){}
 if(typeof qdIn=='function')qdIn(t,e.timeStamp);setTimeout(()=>lvProbe(g,{clientX:e.clientX,clientY:e.clientY},t),0);
 if(t=='er'){const rc=lvR(g);LV.live={k:'e',p,g,orig:a.slice(),w:a.slice(),ch:0,raf:0,lp:[pt.x,pt.y],rad:LV.es/2/Math.max(1,rc.width/1000)};lvErAt([pt.x,pt.y],[pt.x,pt.y]);return}
 const it={t:t=='hl'?'h':'p',c:LV.cols[t],w:LV_W[t][LV.sz],p:[pt.x,pt.y]};if(t=='ul'){it.p=[pt.x,pt.y,pt.x,pt.y];it.ul=1}let sn=null,cur=null;
 const sv=lvAnSvg(g,p),el=document.createElementNS('http://www.w3.org/2000/svg','path');el.setAttribute('fill','none');el.setAttribute('stroke',it.t=='h'?lvHlC(it.c):it.c);el.setAttribute('stroke-width',it.w);el.setAttribute('stroke-linecap',it.t=='h'?'butt':'round');el.setAttribute('stroke-linejoin','round');if(it.t=='h')el.setAttribute('opacity','.4');el.setAttribute('d',lvD(it.p));const sv2=sv.cloneNode(false);sv2.setAttribute('class','lvlv');if(it.t=='h')sv2.style.mixBlendMode='multiply';sv.after(sv2);sv2.appendChild(el);LV.live={k:'s',p,g,it,el,sv2,sn,cur,more:[]}}
/*ER-BEGIN*/
/* ممحاة PDF: مسح تدريجي دقيق مثل ممحاة الدفتر — تقصّ الخط عند دائرة الممحاة وتُبقي ما تبقّى منه.
   قطر الدائرة بالبكسل (لا يتغيّر مع التكبير)، وخيار «مسح الخط كاملاً» يحذف الخط كله عند لمسه.
   النص والتحديد النصي يُحذفان كاملين. */
const lvPS=(x,y,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((x-a[0])*dx+(y-a[1])*dy)/l:0;t=t<0?0:t>1?1:t;return Math.hypot(x-(a[0]+t*dx),y-(a[1]+t*dy))};
const lvBBm=new WeakMap();
function lvBBox(it){let b=lvBBm.get(it);if(!b){const P=it.p;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<P.length;i+=2){if(P[i]<x0)x0=P[i];if(P[i]>x1)x1=P[i];if(P[i+1]<y0)y0=P[i+1];if(P[i+1]>y1)y1=P[i+1]}b=[x0,y0,x1,y1];lvBBm.set(it,b)}return b}
/* يعيد null إن لم تلمس الممحاةُ الخطَّ، أو مصفوفة الأجزاء المتبقية منه (فارغة إن مُسح كله). a و b طرفا حركة الممحاة. */
function lvCut(it,a,b,R,whole){const rr=R*1.25+it.w/2,x0=Math.min(a[0],b[0])-rr,x1=Math.max(a[0],b[0])+rr,y0=Math.min(a[1],b[1])-rr,y1=Math.max(a[1],b[1])+rr,bb=lvBBox(it);
 if(bb[2]<x0||bb[0]>x1||bb[3]<y0||bb[1]>y1)return null;const P=it.p,near=(x,y)=>lvPS(x,y,a,b)<rr;
 if(P.length<4)return near(P[0],P[1])?[]:null;
 const pts=[[P[0],P[1]]];
 for(let i=2;i<P.length;i+=2){const ax=P[i-2],ay=P[i-1],bx=P[i],by=P[i+1];
  if(Math.max(ax,bx)<x0||Math.min(ax,bx)>x1||Math.max(ay,by)<y0||Math.min(ay,by)>y1){pts.push([bx,by]);continue}
  const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/1.5));for(let k=1;k<=n;k++)pts.push([ax+(bx-ax)*k/n,ay+(by-ay)*k/n])}
 const dead=pts.map(q=>near(q[0],q[1]));if(!dead.some(Boolean))return null;if(whole)return[];
 const out=[];let run=[];
 const fl=()=>{if(run.length>1){const f=[run[0][0],run[0][1]];let len=0,lx=run[0][0],ly=run[0][1];
   for(let i=1;i<run.length;i++){const q=run[i],d=Math.hypot(q[0]-lx,q[1]-ly);if(d>=2||i==run.length-1){f.push(q[0],q[1]);len+=d;lx=q[0];ly=q[1]}}
   if(len>=Math.max(1.5,it.w*.6))out.push(Object.assign({},it,{p:f.map(v=>Math.round(v*10)/10)}))}run=[]};
 pts.forEach((q,i)=>{if(dead[i])fl();else run.push(q)});fl();return out}
const lvHitSeg=(it,a,b,R)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/Math.max(2,R/2)));for(let k=0;k<=n;k++)if(lvHit(it,{x:a[0]+(b[0]-a[0])*k/n,y:a[1]+(b[1]-a[1])*k/n},R))return true;return false};
/*ER-END*/
function lvErAt(a,b){const L=LV&&LV.live;if(!L||L.k!='e')return;let ch=0;const nw=[];
 L.w.forEach(it=>{if(it.t=='r'||it.t=='x'||it.t=='c'){if(lvHitSeg(it,a,b,L.rad))ch=1;else nw.push(it);return}
  const r=lvCut(it,a,b,L.rad,!!LV.ew);if(r===null)nw.push(it);else{ch=1;r.forEach(f=>nw.push(f))}});
 if(ch){L.w=nw;L.ch=1}L.lp=b;lvErPaint()}
function lvErPaint(){const L=LV&&LV.live;if(!L||L.k!='e'||L.raf)return;L.raf=requestAnimationFrame(()=>{L.raf=0;if(!LV||LV.live!==L)return;lvAnRender(L.p,L.w,`<circle cx="${L.lp[0]}" cy="${L.lp[1]}" r="${L.rad}" fill="#ffffff40" stroke="#444" stroke-width="1.4" vector-effect="non-scaling-stroke"/>`)})}
function lvPM(e){const L=LV&&LV.live;if(!L||LV.ign)return;if(typeof qdMv=='function')qdMv(LV.tool,e);const ev=e.getCoalescedEvents?e.getCoalescedEvents():[e];(ev.length?ev:[e]).forEach(q=>{const pt=lvPt(L.g,q);
 if(L.k=='s'){if(L.sn){lvHlMove(L,q,pt);return}const P=L.it.p;if(L.it.ul){const dx=pt.x-P[0],dy=pt.y-P[1];P[2]=pt.x;P[3]=Math.abs(dy)<Math.abs(dx)*.14?P[1]:pt.y}else{const lx=P[P.length-2],ly=P[P.length-1];if(Math.hypot(pt.x-lx,pt.y-ly)>.8)P.push(pt.x,pt.y)}if(!L.raf)L.raf=requestAnimationFrame(()=>{L.raf=0;if(L.el)L.el.setAttribute('d',lvD(L.it.p))})}
 else if(L.k=='e')lvErAt(L.lp,[pt.x,pt.y]);
 else if(L.k=='d')lvDragMv(L,pt);else if(L.k=='z')lvZMv(L,pt);else if(L.k=='c'){if(Math.hypot(q.clientX-L.sx,q.clientY-L.sy)>10)L.moved=1}})}
function lvZMv(L,pt){const s0=L.it,smax=Math.max(.2,(1000-s0.x)/s0.w);let s=Math.max(40/s0.w,Math.min(smax,(pt.x-s0.x)/s0.w));const z=lvTxbZ(s0.z*s,s0.z);s=z/s0.z;L.moved=1;L.cl=Object.assign({},s0,{z:Math.round(z*10)/10,w:Math.max(40,Math.round(s0.w*s)),h:Math.round((s0.h||s0.z*1.4)*s)});if(!L.raf)L.raf=requestAnimationFrame(()=>{L.raf=0;const a=LV.m.an[L.p]||[];lvAnRender(L.p,a.map(x=>x===L.it?L.cl:x),lvXsBox(L.p,L.cl))})}
function lvDragMv(L,pt){const dx=pt.x-L.sx,dy=pt.y-L.sy;if(L.cancel)return;if(!L.armed){if(Math.hypot(dx,dy)>14){clearTimeout(L.tm);L.cancel=1}return}if(!L.moved&&Math.hypot(dx,dy)<7)return;L.moved=1;L.cl.x=Math.max(0,Math.min(1000-L.cl.w,L.it.x+dx));L.cl.y=Math.max(0,L.it.y+dy);if(L.nodom){if(!L.raf)L.raf=requestAnimationFrame(()=>{L.raf=0;const a=LV.m.an[L.p]||[];lvAnRender(L.p,a.map(x=>x===L.it?L.cl:x),lvXsBox(L.p,L.cl))});return}if(!L.dom)lvDragDom(L);if(L.dom){if(!L.raf)L.raf=requestAnimationFrame(()=>{L.raf=0;if(L.dom)L.dom.style.transform='translate('+(L.cl.x-L.it.x)+'px,'+(L.cl.y-L.it.y)+'px)'})}else{const a=LV.m.an[L.p];lvAnRender(L.p,a.map(x=>x===L.it?L.cl:x))}}
function lvDragDom(L){const a=LV.m.an[L.p],sv=lvAnSvg(L.g,L.p);L.dom=sv.querySelector('[data-k="'+a.indexOf(L.it)+'"]');if(L.dom)L.dom.style.opacity='.72'}
function lvPU(e){const L=LV&&LV.live;if(!L)return;LV.live=null;if(typeof qdEnd=='function'&&L.it&&L.it.p)qdEnd(LV.tool,L.it.p.length/2);if(L.raf){cancelAnimationFrame(L.raf);L.raf=0}if(L.el)L.el.remove();if(L.sv2)L.sv2.remove();
 if(L.k=='s'){const it=L.it;const ok=x=>!((x.t=='h'||x.ul)&&x.p.length==4&&Math.hypot(x.p[2]-x.p[0],x.p[3]-x.p[1])<5),ad=[...(L.more||[]),it].filter(ok);if((it.ul&&Math.hypot(it.p[2]-it.p[0],it.p[3]-it.p[1])<6)&&!ad.length||!ad.length){lvAnRender(L.p);return}lvDo({p:L.p,rm:[],ad})}
 else if(L.k=='e'){if(L.raf)cancelAnimationFrame(L.raf);const keep=new Set(L.w),was=new Set(L.orig),rm=[];L.orig.forEach((it,i)=>{if(!keep.has(it))rm.push({i,it})});const ad=L.w.filter(it=>!was.has(it));if(rm.length||ad.length)lvDo({p:L.p,rm,ad});else lvAnRender(L.p)}
 else if(L.k=='d')lvDragEnd(L);else if(L.k=='z'){const a=LV.m.an[L.p]||[],i=a.indexOf(L.it);if(L.moved&&i>=0){LV.xs=LV.xs&&LV.xs.it===L.it?{p:L.p,it:L.cl}:LV.xs;lvDo({p:L.p,rm:[{i,it:L.it}],ad:[L.cl]})}else lvAnRender(L.p)}else if(L.k=='c'){if(!L.moved){if(L.ix>=0)lvCm(L.p,L.ix);else lvCmtNew(L.p,L.pt)}}}
function lvDragEnd(L){clearTimeout(L.tm);if(L.raf){cancelAnimationFrame(L.raf);L.raf=0}const a=LV.m.an[L.p]||[],i=a.indexOf(L.it);if(L.cancel||(L.armed&&!L.moved)||(L.br&&!L.moved)){lvAnRender(L.p)}else if(L.moved&&i>=0){if(LV.xs&&LV.xs.it===L.it)LV.xs={p:L.p,it:L.cl};lvDo({p:L.p,rm:[{i,it:L.it}],ad:[L.cl]})}else{lvAnRender(L.p);lvTa(L.p,L.g,L.it,L.it)}}
/* ===== أداة النص: مربع نص ثابت الحدود بإحداثيات الصفحة =====
   النموذج كله بوحدات الصفحة (1000 = عرض الصفحة، الارتفاع بنفس المقياس): يسار L، أعلى y، عرض Wd، حجم خط z. عنصر الـ textarea مجرد عرض لهذا
   النموذج يُعاد حسابه منه عند أي تغيّر بالتخطيط (تكبير/تصغير/دوران/كيبورد) فلا يتضخم الخط ولا يخرج المربع عن الصفحة. وعند الحفظ يُخزَّن النموذج نفسه
   (نسبة من أبعاد الصفحة الحقيقية) فيبقى النص بمكانه وحجمه بعد أي تكبير أو تدوير. */
const LV_TXB={zmin:12,zmax:96,wmin:220,wmax:620,pad:12,maxLen:2000};
/* يحصر حجم الخط بين الحدّين؛ ومن كان أصلاً خارجهما (عنصر قديم) يبقى حجمه ولا يقفز */
const lvTxbZ=(z,cur)=>{z=+z;cur=+cur;if(!(isFinite(z)&&z>0))z=LV_W.txt[1];let lo=LV_TXB.zmin,hi=LV_TXB.zmax;if(cur>hi)hi=cur;if(cur>0&&cur<lo)lo=cur;return Math.max(lo,Math.min(hi,z))};
/* اتجاه النص حسب أول حرف قوي (مثل dir=auto في العرض النهائي): true عربي/عبري، false غيره، null لا يوجد حرف بعد */
const lvTxRtl=s=>{const m=/\p{L}/u.exec(s||'');return m?/[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/.test(m[0]):null};
/* المربع بوحدات الصفحة: مرساه ax (حافة البداية: يسار للاتينية، يمين للعربية)، العرض بين wmin وwmax ويبقى داخل هوامش الصفحة */
function lvTxbBox(ax,rtl,w0){const B=LV_TXB,room=rtl?ax-B.pad:1000-B.pad-ax;let W=Math.max(w0||0,Math.min(B.wmax,Math.max(B.wmin,room)));W=Math.min(W,1000-2*B.pad);let L=rtl?ax-W:ax;L=Math.max(B.pad,Math.min(1000-B.pad-W,L));return{L,W}}
function lvTa(p,g,it,old){lvTaDone();const o=$('#libV'),S=$('#lvS'),ta=document.createElement('textarea'),B=LV_TXB;
 ta.className='lvta';ta.value=it.s;ta.rows=1;ta.maxLength=B.maxLen;ta.setAttribute('autocomplete','off');ta.setAttribute('autocorrect','off');ta.spellcheck=false;
 ta.style.color=lvAnCol(it.c);ta.style.caretColor=lvAnCol(it.c);
 const rtl0=old?lvTxRtl(it.s)===true:getComputedStyle(document.documentElement).direction=='rtl';
 const T={ta,p,g,it,old,s0:S.scrollTop,l0:S.scrollLeft,vd:0,raf:0,z:lvTxbZ(it.z,it.z),rtl:rtl0,ax:old?(rtl0?it.x+it.w:it.x):(it.ax!=null?it.ax:it.x),w0:old?it.w:0,y0:it.y,y:it.y,h:0,L:it.x,Wd:it.w||B.wmin};
 /* هندسة الصفحة الحالية: نسب مربع الصفحة داخل .lvi، وبكسلات CSS لكل وحدة صفحة (قبل أي transform)، وارتفاع الصفحة بالوحدات */
 const geo=()=>{const r=lvR(g),ir=g._i.getBoundingClientRect(),iw=ir.width||1,ih=ir.height||1,bw=r.width/iw*100;return{bx:(r.left-ir.left)/iw*100,by:(r.top-ir.top)/ih*100,bw,bh:r.height/ih*100,u:(g._i.offsetWidth||iw)*bw/100/1000,H:1000*r.height/Math.max(1,r.width)}};
 const vis=()=>{try{const vv=window.visualViewport;if(!vv||LV.ta!==T)return;const kb=vv.height+vv.offsetTop,b=ta.getBoundingClientRect();if(b.bottom>kb-28){const d=b.bottom-(kb-28);S.scrollTop+=d;T.vd=1}}catch(_){}};
 /* مزامنة العرض مع النموذج: خفيفة (لا تعيد بناء الصفحة) وتُستدعى مرة كل إطار */
 T.sync=force=>{if(!force&&LV.ta!==T)return;const G=geo();if(!(G.u>0))return;const d=lvTxRtl(ta.value);if(d!==null)T.rtl=d;ta.dir=d===true?'rtl':'ltr';
  const bx=lvTxbBox(T.ax,T.rtl,T.w0);T.L=bx.L;T.Wd=bx.W;
  ta.style.right='auto';ta.style.left=(G.bx+T.L/1000*G.bw)+'%';ta.style.width=(T.Wd/1000*G.bw)+'%';ta.style.fontSize=(T.z*G.u)+'px';
  ta.style.height='auto';ta.style.overflowY='hidden';let h=ta.scrollHeight/G.u;const hmax=Math.max(T.z*1.4,G.H-B.pad);if(h>hmax){h=hmax;ta.style.overflowY='auto'}
  ta.style.height=(h*G.u)+'px';T.h=h;
  /* لا يخرج المربع من أسفل/أعلى الصفحة: يبقى عند نقطة اللمس ويصعد فقط عند الحاجة */
  T.y=Math.max(B.pad/2,Math.min(T.y0,G.H-B.pad/2-h));ta.style.top=(G.by+T.y/G.H*G.bh)+'%'};
 T.sched=()=>{if(T.raf)return;T.raf=requestAnimationFrame(()=>{T.raf=0;T.sync();vis()})};
 g._i.appendChild(ta);T.sync(true);
 /* تثبيت ارتفاع القارئ كي لا تتقلص الصفحة عند ظهور الكيبورد */
 if(!LV.kbLock){LV.kbLock=1;LV.kbH=o.offsetHeight;o.style.height=LV.kbH+'px'}
 LV.ta=T;if(old)lvAnRender(p,(LV.m.an[p]||[]).filter(x=>x!==old),'');
 ta.addEventListener('input',T.sched);ta.addEventListener('pointerdown',ev=>ev.stopPropagation());ta.addEventListener('blur',()=>setTimeout(lvTaDone,150));
 try{if(window.ResizeObserver){T.ro=new ResizeObserver(T.sched);T.ro.observe(g._i)}}catch(_){}
 setTimeout(()=>{if(LV&&LV.ta===T){try{ta.focus({preventScroll:true})}catch(e){ta.focus()}setTimeout(vis,380)}},30)}
function lvTaDone(){const T=LV&&LV.ta;if(!T)return;const o=$('#libV');
 try{T.sync(true)}catch(e){}/* آخر مزامنة قبل الحفظ: حدود وارتفاع نهائيان */
 LV.ta=null;
 if(LV.kbLock){LV.kbLock=0;LV.taT=Date.now()+700;if(o)o.style.height='';if(T.vd){const S0=$('#lvS');requestAnimationFrame(()=>requestAnimationFrame(()=>{if(S0&&LV){S0.scrollTop=T.s0;S0.scrollLeft=T.l0}}))}}
 try{T.ro&&T.ro.disconnect()}catch(e){}if(T.raf){cancelAnimationFrame(T.raf);T.raf=0}
 {const S1=$('#lvS');if(S1&&LV.fz>1){S1.scrollLeft=T.l0;S1.scrollTop=T.s0}}/* مع تكبير المسرح الحركة بالـ transform: أي انزلاق تمرير سببه إظهار المؤشر يُعاد */
 const s=T.ta.value.replace(/\s+$/,''),q=n=>Math.round(n*10)/10,
  nit=Object.assign({},T.it,{s,x:q(T.L),y:q(T.y),w:q(T.Wd),h:Math.ceil(T.h),z:q(lvTxbZ(T.z,T.it.z)),ax:undefined});T.ta.remove();
 if(LV.xs&&T.old&&LV.xs.it===T.old&&s)LV.xs={p:T.p,it:nit};
 const fin=()=>{if(s&&LV&&lvTightFix(T.p,nit)){lvAnRender(T.p);lvAnSave()}};
 if(T.old){const a=LV.m.an&&LV.m.an[T.p]||[],i=a.indexOf(T.old);if(i<0){lvAnRender(T.p);return}if(s==T.old.s){lvAnRender(T.p);return}lvDo(s?{p:T.p,rm:[{i,it:T.old}],ad:[nit]}:{p:T.p,rm:[{i,it:T.old}],ad:[]});fin()}
 else if(s){lvDo({p:T.p,rm:[],ad:[nit]});fin()}else lvAnRender(T.p)}
function lvAnPaint(x,items,f){x.save();x.scale(f,f);items.forEach(it=>{if(it.t=='r'){x.save();x.globalAlpha=.42;x.globalCompositeOperation='multiply';x.fillStyle=lvHlC(it.c);it.rs.forEach(q=>x.fillRect(q[0],q[1],q[2],q[3]));x.restore()}else if(it.t=='c'){x.save();x.globalAlpha=.55;x.fillStyle='#ffd600';x.beginPath();x.arc(it.x,it.y,9,0,6.2832);x.fill();x.globalAlpha=.85;x.strokeStyle='#d9a800';x.lineWidth=1.3;x.stroke();x.restore()}else if(it.t=='x'){x.fillStyle=it.c;x.font='600 '+it.z+'px sans-serif';x.textBaseline='top';const rtl=lvTxRtl(it.s)===true;x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':'left';const ax=rtl?it.x+it.w:it.x,ft=(tt,yy)=>{if(it.n){const mw=x.measureText(tt).width,x0=rtl?ax-mw:ax;x.save();x.globalAlpha=.5;x.globalCompositeOperation='multiply';x.fillStyle='#ffd600';x.fillRect(x0-3,yy-it.z*.05,mw+6,it.z*1.3);x.restore()}x.fillText(tt,ax,yy)};let y=it.y+it.z*.2;it.s.split('\n').forEach(par=>{let line='';par.split(' ').forEach(w=>{const tr=line?line+' '+w:w;if(line&&x.measureText(tr).width>it.w){ft(line,y);y+=it.z*1.4;line=w}else line=tr});ft(line,y);y+=it.z*1.4})}else{x.save();x.globalAlpha=it.t=='h'?.4:1;x.globalCompositeOperation=it.t=='h'?'multiply':'source-over';x.strokeStyle=it.t=='h'?lvHlC(it.c):it.c;x.lineWidth=it.w;x.lineCap=it.t=='h'?'butt':'round';x.lineJoin='round';x.stroke(new Path2D(lvD(it.p)));x.restore()}});x.restore()}

/* ===== محرك عرض PDF: pdf.js + الرسم الأصلي (PdfRenderer)، فتح الكتاب، طابور الرسم، ذاكرة الصفحات، البلاطات، الفتح السريع ===== */

/* ---------- pdf.js: نسخة محلية بجانب التطبيق (سريعة وتعمل بلا إنترنت)، وإن غابت فمن الشبكة ---------- */
function libPdfJs(){if(libPdfP)return libPdfP;
 libPdfP=(async()=>{const mod=await import(new URL('pdf.min.mjs',document.baseURI).href);mod.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.min.mjs',document.baseURI).href;libPdfV='6.2.108';return mod})().catch(e=>{libPdfP=null;throw e});return libPdfP}
const libWarm=()=>{if(libWarmed)return;libWarmed=1;(window.requestIdleCallback||setTimeout)(()=>libPdfJs().then(libResProbe).catch(dbg))};
/* عامل pdf.js واحد مشترك: لا يُنشأ عامل جديد (وتحليل ملف 1.3MB) عند كل فتح */
let libWk=null;
function libWorker(lib){try{if(libWk&&libWk.destroyed)libWk=null;if(!libWk&&lib&&lib.PDFWorker)libWk=new lib.PDFWorker({name:'qm'});return libWk||undefined}catch(e){libWk=null;return undefined}}
/* موارد pdf.js (cmaps/خطوط/wasm): تُفحص في الخلفية (محلياً ثم CDN) ولا يُنتظر أي شبكة عند فتح الكتاب؛ إن لم تتوفر تُترك فارغة فلا تعلّق الصفحة الأولى */
let libRes=null,libResP=null;
function libResProbe(){if(libResP)return libResP;
 libResP=(async()=>{const ok=async b=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),2500);try{const r=await fetch(b+'standard_fonts/FoxitSerif.pfb',{method:'HEAD',signal:c.signal});return r.ok&&!/html/i.test(r.headers.get('content-type')||'')}catch(e){return false}finally{clearTimeout(t)}};
  let b=null;const loc=new URL('pdfjs/',document.baseURI).href,cdn='https://cdn.jsdelivr.net/npm/pdfjs-dist@'+(libPdfV||'6.2.108')+'/';
  if(await ok(loc))b=loc;else if(navigator.onLine!==false&&await ok(cdn))b=cdn;
  libRes=b?{cMapUrl:b+'cmaps/',cMapPacked:true,standardFontDataUrl:b+'standard_fonts/',wasmUrl:b+'wasm/',iccUrl:b+'iccs/'}:{};return libRes})().catch(()=>(libRes={}));return libResP}
const libLowMem=()=>{try{return natIs()||!!(navigator.deviceMemory&&navigator.deviceMemory<=6)}catch(e){return false}};
/* قراءة على الطلب (نطاقات 64KB) بدل تحميل الملف كله؛ سقف لحجم الصور؛ لا جلب تلقائي لباقي الصفحات */
function libDocOpts(lib,ck){const o=Object.assign({isEvalSupported:false,enableXfa:false,stopAtErrors:false,disableAutoFetch:true,disableStream:false,rangeChunkSize:ck||65536,maxImageSize:libLowMem()?6.4e7:1.2e8},libRes||{}),w=libWorker(lib);if(w)o.worker=w;return o}
/* مصدر الملف: size + read(begin,end) يقرأ جزءاً فقط (Blob.slice أو طلب Range لملف الجهاز) + full() احتياطي */
function libBlobSrc(b){return{size:b.size,read:async(a,e)=>new Uint8Array(await b.slice(a,e).arrayBuffer()),full:async()=>b}}
const libB2U=t=>{if(!t)return new Uint8Array(0);const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
/* ملف الجهاز: قراءة نطاقات حقيقية عبر الإضافة الأصلية (خادم Capacitor يتجاهل Range ويُرجع الملف كاملاً فيُفسد القراءة)؛ وإلا الملف كاملاً */
async function libDevSrc(m){const N=libNat(),CK=524288;
 if(N&&N.readRange){try{const r0=await N.readRange({path:m.dev,offset:0,length:CK}),sz=+r0.size||0;
  if(sz>0){const first=libB2U(r0.data);if(first.length!=Math.min(CK,sz))throw new Error('first '+first.length);
   return{size:sz,first,chunk:CK,read:async(a,e)=>{for(let k=0;;k++){try{const r=await N.readRange({path:m.dev,offset:a,length:e-a}),u=libB2U(r.data);if(u.length!=Math.min(e,sz)-a)throw new Error('short '+u.length);return u}catch(x){if(k)throw x;await new Promise(r=>setTimeout(r,150))}}},full:()=>libDevBlob(m)}}}catch(e){dbg(e,'readRange')}}
 return null}
async function libGetS(m){if(m.dev){try{const s=await libDevSrc(m);if(s)return s}catch(e){dbg(e)}}const b=await libGetB(m);return b?libBlobSrc(b):null}
async function libSrc(m){if(!libHas(m)){toast('هذا الملف لم يعد موجوداً على الجهاز — احذفه وأضفه من جديد');return null}const s=await libGetS(m);if(!s)toast('تعذّر قراءة الملف من الجهاز');return s}
async function libOpenDoc(s,onTask,onProg,dead){
 const lib=await libPdfJs();if(typeof Blob!='undefined'&&s instanceof Blob)s=libBlobSrc(s);
 await Promise.race([libResProbe(),new Promise(r=>setTimeout(r,1200))]);
 let pwc=0;const gone=()=>!!(dead&&dead()),pwErr=()=>{const e=new Error('password');e.name='PasswordException';return e};
 const start=o=>{const task=lib.getDocument(Object.assign(libDocOpts(lib,s.chunk),o));task.onPassword=(cb,why)=>{const p=prompt(trL(why==2?'كلمة السر غير صحيحة، أعد المحاولة':'هذا الملف محمي بكلمة سر'));if(p)cb(p);else{pwc=1;task.destroy()}};if(onProg)task.onProgress=onProg;if(onTask)onTask(task);return task};
 if(lib.PDFDataRangeTransport&&s.size>262144&&s.read){let t1=null,rej=null;const bad=new Promise((_,no)=>{rej=no});bad.catch(()=>{});
  try{const first=s.first||await s.read(0,Math.min(s.size,65536));if(gone())throw new Error('abort');
   class RT extends lib.PDFDataRangeTransport{requestDataRange(a,e){s.read(a,e).then(d=>{if(!gone())this.onDataRange(a,d)}).catch(x=>{dbg(x);rej(x)})}abort(){}}
   t1=start({range:new RT(s.size,first)});
   return await Promise.race([t1.promise,bad,new Promise((_,no)=>setTimeout(()=>no(new Error('range timeout')),20000))])}
  catch(e){if(t1){try{t1.destroy()}catch(x){}}if(pwc)throw pwErr();if(e&&e.name=='PasswordException')throw e;if(gone())throw e;dbg(e)}}
 if(gone())throw new Error('abort');
 const b=await s.full(),t2=start({data:new Uint8Array(await b.arrayBuffer())});
 try{return await t2.promise}catch(e){if(pwc)throw pwErr();throw e}}
const libCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));const x=c.getContext('2d',{alpha:false});x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);return[c,x]};

/* ---------- قارئ PDF ---------- */
let LV=null;
const lvLoadNote=(t,p)=>{const s=document.querySelector('#lvLd span');if(s&&t)s.textContent=t;if(p!=null){const i=document.querySelector('#lvLd .lvlb i');if(i)i.style.width=p+'%'}};
const lvProg=o=>{try{if(o&&o.total>0&&LV&&!LV.pdf)lvLoadNote('',20+Math.min(55,Math.round(o.loaded/o.total*55)))}catch(e){}};
const LV_COL=['#111111','#e53935','#1e88e5','#2e7d32','#fb8c00','#8e24aa','#ffd600'],LV_W={pen:[2.5,5,9],hl:[16,26,40],ul:[2.5,4.5,7],txt:[22,30,42],er:[10,18,30]};
const lvPrefs=()=>{const d={dir:'v',bg:'orig',snap:false,zf:false,keep:false,sz:1,es:24,ew:false,fl:1,fx:'slide',tz:false,two:false,cc:'',cols:{pen:'#e53935',hl:'#ffd600',ul:'#e53935',txt:'#111111'}};try{const o=Object.assign(d,JSON.parse(localStorage.getItem('libVP')||'{}'));o.cols=Object.assign({pen:'#e53935',hl:'#ffd600',ul:'#e53935',txt:'#111111'},o.cols);o.fx='slide';o.fl=1;return o}catch(e){return d}};
const lvPrefSet=o=>{try{localStorage.setItem('libVP',JSON.stringify(Object.assign(lvPrefs(),o)))}catch(e){}};
async function libView(id,sp){try{await libView1(id,sp)}catch(e){dbg(e);if(LV&&LV.m&&LV.m.id==id){lvClose(true);toast('تعذّر فتح الكتاب')}}}
async function libView1(id,sp){const m=libM_(id);if(!m||LV)return;libThumbAbort();const P=lvPrefs();try{sessionStorage.setItem('qmLV',JSON.stringify({id,p:sp||m.lp||1}))}catch(e){}
 const L=LV={m,pdf:null,np:m.np||1,cur:Math.max(1,sp||m.lp||1),dir:P.dir,bg:P.bg,snap:P.snap,zf:!!P.zf,keep:P.keep,z:1,ed:false,tool:null,cols:P.cols,sz:P.sz,es:Math.max(8,Math.min(72,+P.es||24)),ew:!!P.ew,fz:1,sb:null,fl:P.fl,fx:P.fx||'slide',tz:!!P.tz,two:!!P.two,cc:P.cc||'',ar:0,anim:0,undo:[],redo:[],live:null,ta:null,ign:0,els:[],done:new Set(),run:new Set(),want:new Set(),stale:new Set(),ratio:1.414,wake:null,obs:null,raf:0,st:0,sheet:'',nt:'th',busy:0,txt:{},fid:0,padT:60,padB:110,lt:0,pz:0,tp:{t:0,x:0,y:0,tm:0}};
 lvBuild();
 lvLoadNote('جارٍ قراءة الملف من الجهاز…',8);const s=await libSrc(m);if(LV!==L)return;if(!s){lvClose(true);return}lvLoadNote('جارٍ فتح المستند…',20);
 /* فتح أصلي أولاً (أندرويد): الصفحة من PdfRenderer مباشرة، وpdf.js بالخلفية. أي فشل ⇒ الطريقة القديمة أدناه */
 {let F=null;try{F=await libFastOpen(L,m,s)}catch(e){dbg(e,'fast');qlog('fast:fail',String(e&&e.message||e));F=null}
  if(LV!==L){try{F&&F.destroy()}catch(e){}return}
  if(F){const wh=await F.getPage(L.cur).then(p=>p.getViewport({scale:1})).catch(()=>null);
   if(wh&&wh.width>0){L.pdf=F;L.np=F.numPages;L.cur=Math.min(L.cur,L.np);L.ratio=wh.height/wh.width;L.natR=F._path;L.natP=Promise.resolve(F._path);L.natS=1;L.fast=1;qlog('open:fast',{np:L.np});
    if(m.np!=L.np){m.np=L.np;libPut(m)}lvLoadNote('',100);lvLayout();const ld0=$('#lvLd');if(ld0){ld0.classList.add('out');setTimeout(()=>ld0.remove(),300)}libLazyKick(L);return}
   try{F.destroy()}catch(e){}}}
 let pdf=null,p1=null,tk=null,late=false;const T0=performance.now();qJank();qlog('open:start',{n:m.name&&m.name.slice(0,40),size:s.size,range:!!s.read&&s.size>262144});
 const attempt=async(t1,t2)=>{late=false;tk=null;pdf=null;p1=null;const t0=performance.now();
  pdf=await Promise.race([libOpenDoc(s,t=>{tk=t;if(late)try{t.destroy()}catch(e3){}},lvProg,()=>LV!==L||late),new Promise((_,no)=>setTimeout(()=>no(new Error('timeout-open')),t1))]);
  qlog('open:doc',{ms:Math.round(performance.now()-t0),np:pdf.numPages});lvLoadNote('جارٍ تجهيز الصفحة الأولى…',80);
  p1=await Promise.race([pdf.getPage(1),new Promise((_,no)=>setTimeout(()=>no(new Error('timeout-p1')),t2))]);qlog('open:p1',{ms:Math.round(performance.now()-t0)})};
 const cleanup=()=>{late=true;try{tk&&tk.destroy()}catch(e2){}try{pdf&&pdf.destroy()}catch(e2){}pdf=null;tk=null};
 let err=null;try{await attempt(20000,12000)}catch(e){err=e;dbg(e,'open1');cleanup();if(LV!==L)return;}
 if(err){if(LV!==L)return;const pw=err&&err.name=='PasswordException';qlog('open:fail',String(err&&err.message));lvClose(true);toast(pw?'لم تُدخل كلمة سر صحيحة':'تعذّر قراءة الملف — سيُفتح بتطبيق آخر');if(!pw){const bb=await libBlob(m);if(bb)libShow(bb,m.name)}return}
 if(LV!==L){try{pdf.destroy()}catch(e){}return}
 L.pdf=pdf;L.lib=await libPdfJs();L.np=pdf.numPages;L.cur=Math.min(L.cur,L.np);if(p1){const v=p1.getViewport({scale:1});L.ratio=v.height/v.width}qlog('open:ready',{ms:Math.round(performance.now()-T0)});L.natP=libNatPrep(L,s);L.natP.then(()=>{L.natS=1;if(LV===L)lvIdle()},()=>{L.natS=1});
 if(LV!==L)return;if(m.np!=L.np){m.np=L.np;libPut(m)}
 lvLoadNote('',100);lvLayout();const ld=$('#lvLd');if(ld){ld.classList.add('out');setTimeout(()=>ld.remove(),300)}}
function lvObserve(){if(LV.obs)LV.obs.disconnect();const h=LV.dir=='h';LV.obs=new IntersectionObserver(es=>{if(!LV)return;es.forEach(e=>{const i=+e.target.dataset.p;if(e.isIntersecting)LV.want.add(i);else{LV.want.delete(i);lvFree(i)}});lvPump()},{root:$('#lvS'),rootMargin:h?(LV.two?'0px 55%':'0px 100%'):((typeof libLowMem=='function'&&libLowMem())?'50% 0px':'100% 0px')});LV.els.forEach(g=>LV.obs.observe(g))}
function lvPump(){if(!LV||!LV.pdf)return;while(LV.busy<((typeof libLowMem=='function'&&libLowMem())?1:2)){let best=0,bd=1e9;LV.want.forEach(i=>{if(LV.run.has(i)||LV.done.has(i)&&!LV.stale.has(i))return;const gg=LV.els[i-1];if(gg&&gg._nx>Date.now())return;const d=Math.abs(i-LV.cur);if(d>2&&lvFit()&&typeof libLowMem=='function'&&libLowMem())return;if(d<bd){bd=d;best=i}});if(!best)break;lvDraw(best)}}
const libU2B=u=>{let t='';for(let i=0;i<u.length;i+=0x8000)t+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(t)};
/* رسم أصلي عبر PdfRenderer في أندرويد: الملف يُنسخ للكاش مرة واحدة عند فتح الكتاب فقط (لا شيء عند فتح التطبيق)، ويبقى pdf.js احتياطياً */
/* نسخ الكتاب المخزّن إلى كاش أندرويد: مرة واحدة وبالخلفية؛ لا يوقف رسم الصفحة الأولى، ولا يعود من الصفر إن أُغلق الكتاب ثم فُتح أثناء النسخ.
   نسخة كتاب آخر تُلغي نسخة السابق (حتى لا يحذف تنظيف الكاش ملفاً قيد الكتابة). */
let NATCP={},NATTOK=0,NATN=0,NATFU=1;
function libNatCopy(m,s){const N=libNat(),k=m.id+':'+s.size;if(NATCP[k])return NATCP[k];const tok=++NATTOK;
 const pr=(async()=>{const r=await N.cacheBegin({id:m.id,size:s.size});if(r.ready)return r.path;const b=await s.full(),CH=1572864;
  for(let o=0;o<b.size;o+=CH){if(tok!==NATTOK)return null;const u=new Uint8Array(await b.slice(o,o+CH).arrayBuffer());await N.cacheAppend({path:r.path,data:libU2B(u)});await new Promise(f=>setTimeout(f,LV?0:30))}
  return tok===NATTOK?r.path:null})();
 NATCP[k]=pr;const done=()=>{if(NATCP[k]===pr)delete NATCP[k]};pr.then(done,done);return pr}
async function libNatPrep(L,s){const N=libNat();if(!(N&&N.pdfRender&&N.pdfInfo&&N.cacheBegin&&natIs()))return null;
 try{let p=L.m.dev;if(!p){if(!(s&&s.full))return null;p=await libNatCopy(L.m,s);if(!p||LV!==L)return null}
  const info=await N.pdfInfo({path:p});if(!info||info.pages!=L.np){qlog('nat:pages',(info&&info.pages)+'/'+L.np);return null}L.natR=p;qlog('nat:ready');lvNatUp(L);return p}catch(e){dbg(e,'natprep');qlog('nat:prep-fail',String(e&&e.message||e));L.natOff=true;return null}}
/* لما يجهز الرسم الأصلي بعد أن رُسمت صفحات بـ pdf.js: تُعاد الصفحات الظاهرة بالأصلي بصمت (الصورة القديمة تبقى حتى تُستبدل) */
function lvNatUp(L){if(LV!==L||!L.natR||L.natOff)return;let n=0;L.done.forEach(i=>{const g=L.els[i-1];if(g&&!g._nat){L.stale.add(i);n++}});
 L.want.forEach(i=>{const g=L.els[i-1];if(g&&g._nx>Date.now()){g._fail=0;g._nx=0;const rb=g._i&&g._i.querySelector('.lvrt');if(rb)rb.remove();n++}});qlog('nat:up',n);if(n)lvPump()}
async function libNatDraw(L,i,c,x,o){if(L.natOff||!L.natP)return false;try{let p=L.natR;if(!p){if(L.natGr)return false;
   /* مهلة قصيرة تكفي ملفاً جاهزاً بالكاش أو ملف جهاز؛ بعدها pdf.js يرسم فوراً ولا ننتظر نسخ الكتاب كله */
   p=await Promise.race([L.natP,new Promise(f=>setTimeout(()=>f(null),L.m.dev?4000:700))]);if(!p){L.natGr=1;qlog('nat:wait-none');return false}}
  if(!p||L.natOff)return false;
  const N=libNat(),t0=performance.now(),rq=async fu=>{const r=await Promise.race([N.pdfRender(Object.assign({path:p,page:i-1,q:88},o,fu?{file:true}:{})),new Promise((_,no)=>setTimeout(()=>no(new Error('nat timeout')),20000))]);
   const im=new Image();im.src=r.path?libFileUrl(r.path)+'?n='+(++NATN):'data:image/jpeg;base64,'+r.data;await im.decode();return im};
  let im=null;if(NATFU){try{im=await rq(true)}catch(e){if(/nat timeout|page range|too big|render:/.test(String(e&&e.message||e)))throw e;NATFU=0;qlog('nat:file-off',String(e&&e.message||e))}}
  if(!im)im=await rq(false);
  x.drawImage(im,0,0,c.width,c.height);L.natBad=0;qlog('nat:ok',i+' '+Math.round(performance.now()-t0)+'ms');return true}
 catch(e){L.natBad=(L.natBad||0)+1;dbg(e,'natdraw');qlog('nat:fail',String(e&&e.message||e));if(L.natBad>=2)L.natOff=true;return false}}
async function lvDraw(i){const L=LV,g=L.els[i-1];if(!g||g._nx>Date.now())return;L.run.add(i);L.busy++;const k=g._k=(g._k||0)+1;qlog('draw:s',i);
 try{const pg=await Promise.race([L.pdf.getPage(i),new Promise((_,no)=>setTimeout(()=>no(new Error('page timeout')),30000))]);if(LV!==L||g._k!==k)return;const v1=pg.getViewport({scale:1}),S=$('#lvS'),h=lvFit();if(!h)lvRatio(g,i,v1);else g._r=v1.height/v1.width;g._pw=v1.width;
  const cssW=h?Math.max(50,Math.min(lvTw()?S.clientWidth/2:S.clientWidth,(S.clientHeight-L.padT-L.padB)*v1.width/v1.height)):g.clientWidth,dpr=Math.min(window.devicePixelRatio||1,2);let sc=cssW/v1.width*dpr;const bz=1;const px=v1.width*v1.height*sc*sc,cap=(libLowMem()?2.2e6:3.2e6)*libCapK*((innerWidth>innerHeight&&libLowMem())?.62:1);if(px>cap)sc*=Math.sqrt(cap/px);
  const vp=pg.getViewport({scale:sc}),[c,x]=libCanvas(vp.width,vp.height);if(h){c.style.width=Math.round(cssW)+'px';c.style.height='auto'}
  qlog('render:s',i+' '+c.width+'x'+c.height);const t0=performance.now(),nd=await libNatDraw(L,i,c,x,{width:c.width});if(LV!==L||g._k!==k)return;if(!nd){const t=pg.render({canvasContext:x,viewport:vp});g._t=t;await Promise.race([t.promise,new Promise((_,no)=>setTimeout(()=>{try{t.cancel()}catch(x2){}no(new Error('render timeout'))},30000))]);if(LV!==L||g._k!==k)return}
  libSlow('draw',i,performance.now()-t0,c.width+'x'+c.height);qlog('draw:e',i+' '+Math.round(performance.now()-t0)+'ms');g._fail=0;g._nx=0;g._nat=nd?1:0;const rb=g._i.querySelector('.lvrt');if(rb)rb.remove();lvPut(g,c);g.classList.add('ok');lvAnRender(i);L.done.add(i);L.stale.delete(i);if(!nd&&L.natR&&!L.natOff)L.stale.add(i);lvTrim();if(pg._lz){g._tlp={v1,cssW};lvTlLazy(L,i)}else await lvTL(L,pg,g,v1,cssW,k);try{pg.cleanup()}catch(e){}}
 catch(e){if(!(e&&e.name=='RenderingCancelledException')&&g._k===k){dbg(e);g._fail=(g._fail||0)+1;if(g._fail<3){g._nx=Date.now()+g._fail*700;setTimeout(()=>{if(LV===L)lvPump()},g._fail*700+40)}else{g._nx=9e15;lvFailUi(g,i)}}}
 finally{L.run.delete(i);L.busy--;if(LV===L){lvPump();lvIdle()}}}
function lvFailUi(g,i){if(!g._i||g._i.querySelector('.lvrt'))return;qlog('draw:fail',{i});const b=document.createElement('button');b.type='button';b.className='lvrt';b.textContent='تعذّر عرض الصفحة — اضغط لإعادة المحاولة';b.onclick=ev=>{ev.stopPropagation();lvRetry(i)};g._i.appendChild(b);}
function lvRetry(i){const g=LV&&LV.els[i-1];if(!g)return;g._fail=0;g._nx=0;const b=g._i.querySelector('.lvrt');if(b)b.remove();LV.done.delete(i);LV.want.add(i);lvPump()}
function lvFree(i){const g=LV&&LV.els[i-1];if(!g)return;g._k=(g._k||0)+1;g._fail=0;g._nx=0;const rb=g._i&&g._i.querySelector('.lvrt');if(rb)rb.remove();try{g._t&&g._t.cancel()}catch(e){}g._t=null;lvTileDel(g);const c=g._i&&g._i.querySelector('canvas');if(c){c.width=c.height=0;c.remove()}const tl=g._i&&g._i.querySelector('.textLayer');if(tl)tl.remove();g.classList.remove('ok');LV.done.delete(i);LV.stale.delete(i)}
/* نافذة الذاكرة: لا يبقى مرسوماً إلا ما هو ظاهر + الصفحة السابقة والتالية (cur-1 .. cur+1)، وما سواه يُحرَّر فوراً */
function lvTrim(){const L=LV;if(!L)return;const k=lvTw()?2:1,keep=new Set(L.want);for(let d=-1;d<=k;d++)keep.add(L.cur+d);[...L.done].forEach(i=>{if(!keep.has(i)&&!L.run.has(i))lvFree(i)})}
/* رسم استباقي صامت للصفحة التالية ثم السابقة في وقت خمول المعالج، فيصبح التقليب فورياً */
function lvIdle(){const L=LV;if(!L||!L.pdf||L.busy||L.idl)return;if(L.natP&&!L.natS&&!L.m.dev)return;L.idl=1;(window.requestIdleCallback||(f=>setTimeout(f,350)))(()=>{L.idl=0;if(LV!==L||L.busy||L.anim||L.fz>1||!L.pdf)return;for(const d of (lvTw()?[2,-1,3]:[1,-1])){const i=L.cur+d;if(i<1||i>L.np||L.run.has(i)||(L.done.has(i)&&!L.stale.has(i)))continue;lvDraw(i);break}},{timeout:1500})}
function lvRatio(g,i,v1){if(lvFit())return;const r=v1.height/v1.width,c=g._r||LV.ratio;if(Math.abs(r-c)/c<.004)return;const S=$('#lvS'),b=g.offsetHeight;g._r=r;g.style.aspectRatio='1/'+r;if(LV.m.an&&LV.m.an[i])lvAnRender(i);if(i<LV.cur){const d=g.offsetHeight-b;if(d)S.scrollTop+=d}}
async function lvSizes(){const L=LV;if(!L||lvFit()||L.np>60)return;for(let s=1;s<=L.np;s+=4){while(LV===L&&L.busy)await new Promise(r=>setTimeout(r,250));if(LV!==L)return;const ids=[];for(let i=s;i<s+4&&i<=L.np;i++)ids.push(i);await Promise.all(ids.map(async i=>{try{const pg=await L.pdf.getPage(i);if(LV===L&&L.dir=='v')lvRatio(L.els[i-1],i,pg.getViewport({scale:1}))}catch(e){}}));await new Promise(r=>setTimeout(r,120))}}
/* دقة عالية عند التكبير: يُرسم الجزء الظاهر فقط من الصفحة بدقة الشاشة فوق الصفحة، فتبقى الحروف حادّة مهما كبّرت.
   الموضع والحجم بالنسبة المئوية من الصفحة، فلا يختلّ عند تغيّر التكبير. */
function lvTileDel(g){if(!g)return;g._tk=(g._tk||0)+1;try{g._tt&&g._tt.cancel()}catch(e){}g._tt=null;const t=g._i&&g._i.querySelector('.lvtile');if(t){t.width=t.height=0;t.remove()}}
function lvTileSoon(){const L=LV;if(!L)return;clearTimeout(L.tt);L.tt=setTimeout(()=>{if(LV===L)lvTile()},200)}
async function lvTile(){const L=LV;if(!L||!L.pdf)return;const S=$('#lvS');if(!S)return;const sr=S.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
 const on=L.lf?(L.fz>1.15&&L.sb):L.z>=1.6;if(!on){L.els.forEach(lvTileDel);return}
 const ids=L.lf?L.sb.it.map(o=>o.i):[...L.want];
 for(const i of ids){try{await lvTilePage(L,i,sr,dpr)}catch(e){dbg(e)}if(LV!==L)return}}
async function lvTilePage(L,i,sr,dpr){const g=L.els[i-1];if(!g||!g._i||!g.classList.contains('ok'))return;
 const e=g._i,q=e.getBoundingClientRect(),x0=Math.max(q.left,sr.left),y0=Math.max(q.top,sr.top),x1=Math.min(q.right,sr.right),y1=Math.min(q.bottom,sr.bottom);
 if(x1-x0<8||y1-y0<8||q.width<20||q.height<20){lvTileDel(g);return}
 const k=g._tk=(g._tk||0)+1;try{g._tt&&g._tt.cancel()}catch(er){}
 const pg=await L.pdf.getPage(i);if(LV!==L||g._tk!==k)return;
 const v1=pg.getViewport({scale:1});let d=dpr;const area=(x1-x0)*(y1-y0);const cap=((typeof libLowMem=='function'&&libLowMem())?2.6e6:4.2e6)*(typeof libCapK=='number'?libCapK:1);if(area*d*d>cap)d=Math.sqrt(cap/area);
 if(typeof qlog=='function')qlog('tile:s',i);const tt0=performance.now(),s=q.width/v1.width*d,vp=pg.getViewport({scale:s,offsetX:-(x0-q.left)*d,offsetY:-(y0-q.top)*d}),[c,x]=libCanvas((x1-x0)*d,(y1-y0)*d);
 c.className='lvtile';c.style.left=((x0-q.left)/q.width*100)+'%';c.style.top=((y0-q.top)/q.height*100)+'%';c.style.width=((x1-x0)/q.width*100)+'%';c.style.height=((y1-y0)/q.height*100)+'%';
 const nd=typeof libNatDraw=='function'&&await libNatDraw(L,i,c,x,{tw:c.width,th:c.height,scale:s,ox:-(x0-q.left)*d,oy:-(y0-q.top)*d});if(LV!==L||g._tk!==k)return;
 if(!nd){const t=pg.render({canvasContext:x,viewport:vp});g._tt=t;
 try{await Promise.race([t.promise,new Promise((_,no)=>setTimeout(()=>{try{t.cancel()}catch(x2){}no(new Error('tile timeout'))},20000))])}catch(er){if(er&&er.name=='RenderingCancelledException')return;throw er}}
 if(LV!==L||g._tk!==k)return;if(typeof libSlow=='function')libSlow('tile',i,performance.now()-tt0,c.width+'x'+c.height);
 const old=e.querySelector('.lvtile'),base=e.querySelector('canvas:not(.lvtile)');if(old){old.width=old.height=0;old.remove()}
 if(base)base.after(c);else e.insertBefore(c,e.firstChild);try{pg.cleanup()}catch(er){}}/* ===== فتح الكتب «أصلي أولاً» (أندرويد) =====
   الصفحة تظهر من محرك أندرويد (PdfRenderer) مباشرة بعد معرفة عدد الصفحات وأحجامها؛ وpdf.js لا يُفتح إلا بالخلفية بعد ظهور الصفحة،
   ويُستعمل للبحث والنص والفهرس والتصدير (وكاحتياط للرسم) فقط. بذلك لا تتوقف الصفحة الأولى على فتح pdf.js ولا على نسخ الملف.
   L.pdf هنا واجهة بنفس دوال pdf.js التي يستعملها القارئ (getPage/getViewport/render/getTextContent/getOutline…) فلا يتغيّر أي كود للأدوات.
   أي فشل قبل ظهور الصفحة الأولى ⇒ libView1 يرجع تلقائياً لطريقة الفتح القديمة (pdf.js أولاً). */
async function libFastOpen(L,m,s){
 const N=libNat();if(!(N&&natIs()&&typeof N.pdfSizes=='function'&&typeof N.pdfRender=='function'))return null;
 let path=m.dev||'';
 if(!path){if(typeof N.cacheHas!='function'||!s||!s.size)return null;const r=await N.cacheHas({id:m.id,size:s.size});if(!(r&&r.ready&&r.path))return null;path=r.path}
 const f0=Math.max(0,(L.cur||1)-1-3);
 const info=await Promise.race([N.pdfSizes({path,from:f0,count:12}),new Promise((_,no)=>setTimeout(()=>no(new Error('sizes timeout')),9000))]);
 if(!info||!(info.pages>=1)||!Array.isArray(info.sizes)||!info.sizes.length)return null;
 const F=libLazyPdf(L,m,s,path,info);if(!F||!F._ok(Math.min(info.pages,(L.cur||1))))return null;
 F._path=path;return F}
function libLazyPdf(L,m,s,path,info){
 const N=libNat(),np=info.pages,sz=new Array(np),pend={};let doc=null,prom=null,dead=false,tk=null;
 const put=(f,a)=>{for(let k=0;k<a.length;k++){const r=a[k];if(r&&r[0]>0&&r[1]>0&&f+k<np)sz[f+k]=[+r[0],+r[1]]}};put(info.from||0,info.sizes);
 const cancelErr=()=>{const e=new Error('cancelled');e.name='RenderingCancelledException';return e};
 /* pdf.js الحقيقي: يُفتح مرة واحدة عند أول حاجة (أو بعد ظهور الصفحة الأولى)، وفشله لا يغلق القارئ */
 const load=()=>prom||(prom=(async()=>{const lib=await libPdfJs();
   const d=await Promise.race([libOpenDoc(s,t=>{tk=t;if(dead)try{t.destroy()}catch(e){}},null,()=>dead||LV!==L),new Promise((_,no)=>setTimeout(()=>no(new Error('timeout-open')),90000))]);
   if(dead||LV!==L){try{d.destroy()}catch(e){}throw new Error('closed')}
   doc=d;L.lib=lib;qlog('lazy:pdfjs-ready',d.numPages);libLazyReady(L);return d})().catch(e=>{qlog('lazy:pdfjs-fail',String(e&&e.message||e));if(!dead&&LV===L&&!L._lzT){L._lzT=1;toast('تعذّر تجهيز البحث والنص لهذا الملف')}throw e}));
 const ensure=async i=>{if(sz[i-1])return sz[i-1];const f=Math.max(0,i-1-4);
   if(!pend[f])pend[f]=N.pdfSizes({path,from:f,count:24}).then(r=>{if(r&&Array.isArray(r.sizes))put(r.from||0,r.sizes)}).finally(()=>{delete pend[f]});
   await pend[f];if(!sz[i-1])throw new Error('no size '+i);return sz[i-1]};
 const pageOf=async i=>{const wh=await ensure(i),w=wh[0],h=wh[1];
  let rp=null;const P={_lz:1,pageNumber:i,
   getViewport:o=>{const sc=(o&&o.scale)||1;return{width:w*sc,height:h*sc,scale:sc,offsetX:(o&&o.offsetX)||0,offsetY:(o&&o.offsetY)||0}},
   cleanup(){try{rp&&rp.cleanup()}catch(e){}},
   _real:async()=>rp||(rp=await (await load()).getPage(i)),
   getTextContent:async o=>(await P._real()).getTextContent(o),
   render:o=>{let t=null,cx=false;const promise=(async()=>{const p=await P._real();if(cx)throw cancelErr();const v=o.viewport||{},vp=p.getViewport({scale:v.scale||1,offsetX:v.offsetX||0,offsetY:v.offsetY||0});t=p.render(Object.assign({},o,{viewport:vp}));await t.promise})();promise.catch(()=>{});return{promise,cancel(){cx=true;try{t&&t.cancel()}catch(e){}}}}};
  return P};
 const F={numPages:np,_lz:1,
  _ok:i=>!!sz[i-1],_load:load,_doc:()=>doc,
  getPage:async i=>{if(dead)throw new Error('closed');try{return await pageOf(i)}catch(e){dbg(e,'lazypage');return (await load()).getPage(i)}},
  destroy(){dead=true;try{tk&&tk.destroy()}catch(e){}try{doc&&doc.destroy()}catch(e){}doc=null}};
 /* أي دالة أخرى من pdf.js (getOutline/getDestination/getPageIndex…) تنتظر فتح pdf.js ثم تُنفَّذ */
 return new Proxy(F,{get:(t,k)=>k in t?t[k]:(typeof k=='string'&&k!='then'&&k!='toJSON'?(...a)=>load().then(d=>d[k](...a)):undefined)})}
/* بعد أن يجهز pdf.js: تُبنى طبقات النص للصفحات التي رُسمت أصلياً قبل ذلك (التحديد/البحث) */
function libLazyReady(L){if(LV!==L)return;try{L.done.forEach(i=>lvTlLazy(L,i))}catch(e){dbg(e)}}
function lvTlLazy(L,i){const g=L.els[i-1],d=L.pdf&&L.pdf._doc&&L.pdf._doc();if(!g||!g._tlp||!d)return;const t=g._tlp,k=g._k;g._tlp=null;
 d.getPage(i).then(rp=>lvTL(L,rp,g,t.v1,t.cssW,k).catch(dbg).then(()=>{try{rp.cleanup()}catch(e){}})).catch(dbg)}
/* يبدأ فتح pdf.js بالخلفية بعد ظهور أول صفحة (أو بعد مهلة قصيرة) */
function libLazyKick(L){let n=0;const go=()=>{if(LV!==L||!L.pdf||!L.pdf._load)return;if(!L.done.size&&n++<14){setTimeout(go,300);return}setTimeout(()=>{if(LV===L&&L.pdf&&L.pdf._load)L.pdf._load().catch(()=>{})},500)};setTimeout(go,300)}

/* ===== واجهة القارئ: الأدوات، منتقي الألوان، طبقة النص والتحديد، الفهرس، البحث، العلامات والملاحظات ===== */
function lvUi(){if(!LV)return;const s=$('#lvSub'),r=$('#lvR'),a=$('#lvA'),bb=$('#lvB'),bm=$('#lvBm'),pct=LV.np>1?Math.round((LV.cur-1)/(LV.np-1)*100):100;if(s)s.textContent='صفحة '+LV.cur+' من '+LV.np+' • '+pct+'%';if(r){r.max=LV.np;r.value=LV.cur}if(a&&document.activeElement!==a)a.value=LV.cur;if(bb)bb.textContent=LV.np;{const pr=$('#lvPr i');if(pr)pr.style.width=pct+'%'}if(bm)bm.classList.toggle('on',(LV.m.bk||[]).includes(LV.cur))}
function lvNote(msg){const o=$('#libV');if(!o)return;o.querySelectorAll('.lvnt').forEach(x=>x.remove());const d=document.createElement('div');d.className='lvnt';d.textContent=msg;o.appendChild(d);setTimeout(()=>d.classList.add('out'),1400);setTimeout(()=>d.remove(),1800)}
function lvMark(){const m=LV.m,a=m.bk=m.bk||[],i=a.indexOf(LV.cur);if(i<0){a.push(LV.cur);lvNote('أُضيفت علامة في الصفحة '+LV.cur)}else{a.splice(i,1);lvNote('أُزيلت العلامة')}libPut(m);lvUi()}
function lvMarkDel(p){const m=LV.m;m.bk=(m.bk||[]).filter(x=>x!=p);libPut(m);lvUi();if(LV.sheet=='nav'&&LV.nt=='mk')lvNavBody()}

/* ---------- اللوحات: الصفحات / الفهرس / العلامات / البحث / الإعدادات ---------- */
function lvKbOn(){const o=$('#libV');if(!o||!LV||LV.kbLock||LV.cmL)return;LV.cmL=1;LV.cmW=innerWidth;LV.cmH=o.offsetHeight;o.style.height=LV.cmH+'px'}
function lvKbOff(){if(!LV||!LV.cmL)return;LV.cmL=0;LV.taT=Date.now()+700;const o=$('#libV'),h0=LV.cmH;if(o&&!LV.kbLock)o.style.height='';setTimeout(()=>{const q=$('#libV');if(LV&&q&&!LV.ta&&!LV.cmL&&!LV.kbLock&&Math.abs(q.offsetHeight-h0)>2)window.dispatchEvent(new Event('resize'))},820)}
function lvUnscroll(){const o=$('#libV');if(o){o.scrollTop=0;o.scrollLeft=0}}
function lvBkTap(){if(!LV)return;if(Date.now()-(LV.shT||0)<500)return;lvSheet('')}
function lvSheet(n,t){const p=$('#lvP'),k=$('#lvBk');if(!p)return;if(n){LV.shT=Date.now();const m=$('#lvSm');if(m)m.remove();LV.txm=0;LV.sel=null;const c=$('#lvCp');if(c){c.remove();LV.cpOpen=0}try{const ae=document.activeElement;if(ae&&ae!==document.body&&ae.closest&&ae.closest('#libV')&&!ae.closest('#lvP'))ae.blur()}catch(_){}}
 LV.sheet=n;if(t)LV.nt=t;
 /* بطاقة التعليق تلتصق بأعلى الشاشة كي لا يغطيها الكيبورد، وتبقى بقية الأوراق ثابتة */
 {const cx=n=='cm';if(n&&p.classList.contains('cmx')!=cx){p.style.transition='none';p.classList.toggle('cmx',cx);void p.offsetHeight;p.style.transition=''}}
 p.classList.toggle('open',!!n);k.classList.toggle('open',!!n);$('#libV').classList.toggle('shO',!!n);p.classList.toggle('nav',n=='nav');
 if(n!='cm'){try{const ct=$('#lvCmT');if(ct&&document.activeElement===ct)ct.blur()}catch(_){}if(LV.cmL){lvKbOff();lvUnscroll()}}
 if(n=='nav')lvNavHtml();else if(n=='set')p.innerHTML=lvSetHtml();else if(n=='cm'){lvKbOn();lvCmHtml()}else{if(LV.cmRef&&LV.cmRef.nw){const q=LV.cmRef.p;LV.cmRef=null;lvAnRender(q)}if(LV.tobs)LV.tobs.disconnect()}}
function lvNavHtml(){const p=$('#lvP'),T=[['th','الصفحات'],['toc','الفهرس'],['mk','العلامات'],['an','التعليقات']];p.innerHTML=`<div class="lvph"></div><div class="lvtb">${T.map(([k,t])=>`<button type="button" class="${LV.nt==k?'on':''}" onclick="lvSheet('nav','${k}')">${t}</button>`).join('')}</div><div class="lvpb" id="lvPb"></div>`;lvNavBody()}
function lvNavBody(){const b=$('#lvPb');if(b)({th:lvThumbs,toc:lvToc,mk:lvMarks,an:lvNotes,fd:lvFind})[LV.nt](b)}
const lvPick=n=>{lvSheet('');lvGo(n,false)};
function lvThumbs(b){b.className='lvpb lvth';b.innerHTML=Array.from({length:LV.np},(_,i)=>`<div role="button" tabindex="0" class="${i+1==LV.cur?'on':''}" data-p="${i+1}" onclick="lvPick(${i+1})" ><i style="padding-top:${(LV.ratio*100).toFixed(1)}%"></i><b>${i+1}</b></div>`).join('');
 b.style.gridAutoRows=Math.round((b.clientWidth-20)/3*LV.ratio)+'px';const bs=[...b.children];if(LV.tobs)LV.tobs.disconnect();LV.tobs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){LV.tobs.unobserve(e.target);lvThumb(e.target)}}),{root:b,rootMargin:'300px 0px'});bs.forEach(x=>LV.tobs.observe(x));const c=bs[LV.cur-1];if(c)c.scrollIntoView({block:'center'})}
function lvThumb(btn){const L=LV;L.tq=(L.tq||Promise.resolve()).then(async()=>{if(LV!==L||!btn.isConnected)return;const pg=await L.pdf.getPage(+btn.dataset.p),v=pg.getViewport({scale:1}),vp=pg.getViewport({scale:140*Math.min(window.devicePixelRatio||1,2)/v.width}),[c,x]=libCanvas(vp.width,vp.height);await pg.render({canvasContext:x,viewport:vp}).promise;if(btn.isConnected){btn.insertBefore(c,btn.firstChild);btn.classList.add('ok')}try{pg.cleanup()}catch(e){}}).catch(dbg)}
async function lvToc(b){b.className='lvpb';b.innerHTML='<div class="lvem">جارٍ تحميل الفهرس…</div>';const L=LV;let o=L.outline;if(o===undefined){try{o=await L.pdf.getOutline()}catch(e){o=null}L.outline=o}
 if(LV!==L||L.nt!='toc'||!$('#lvPb'))return;if(!o||!o.length){b.innerHTML='<div class="lvem">لا يوجد فهرس داخل هذا الملف</div>';return}
 L.tocI=[];const walk=(a,d)=>a.map(x=>{const i=L.tocI.push(x)-1;return `<button type="button" class="lvto" style="padding-inline-start:${14+d*16}px" onclick="lvTocGo(${i})">${esc(x.title||'—')}</button>`+(x.items&&x.items.length?walk(x.items,d+1):'')}).join('');b.innerHTML=walk(o,0)}
async function lvTocGo(i){const L=LV,x=L&&L.tocI&&L.tocI[i];if(!x)return;try{let d=x.dest;if(typeof d=='string')d=await L.pdf.getDestination(d);if(!d||LV!==L)return;const r=d[0],n=r&&typeof r=='object'?await L.pdf.getPageIndex(r)+1:(+r||0)+1;lvPick(n)}catch(e){dbg(e)}}
function lvMarks(b){b.className='lvpb';const a=(LV.m.bk||[]).slice().sort((x,y)=>x-y);b.innerHTML=a.length?a.map(p=>`<div class="lvmk"><button type="button" onclick="lvPick(${p})">${svg('lbMark')} صفحة ${p}</button><button type="button" class="lvdl" onclick="lvMarkDel(${p})" aria-label="حذف">${svg('x')}</button></div>`).join(''):'<div class="lvem">لا توجد علامات بعد<br><small>اضغط أيقونة العلامة أعلى القارئ لحفظ الصفحة الحالية</small></div>'}
function lvFind(b){b.className='lvpb';b.innerHTML=`<div class="lvfs"><input id="lvFq" type="search" enterkeyhint="search" placeholder="ابحث داخل الكتاب…" value="${esc(LV.fq||'')}" onkeydown="if(event.key=='Enter')lvSearch()"><button type="button" onclick="lvSearch()" aria-label="بحث">${svg('lbSearch')}</button></div><div id="lvFr">${LV.fh||''}</div>`}
const lvFr=h=>{const e=$('#lvFr');if(e)e.innerHTML=h;if(LV)LV.fh=h};
async function lvText(i){const L=LV;if(L.txt[i]!=null)return L.txt[i];const pg=await L.pdf.getPage(i),tc=await pg.getTextContent(),s=libNorm(tc.items.map(x=>x.str).join(' ').replace(/\s+/g,' '));L.txt[i]=s;try{pg.cleanup()}catch(e){}return s}
async function lvSearch(){const L=LV,i0=$('#lvFq'),q0=(i0&&i0.value||'').trim(),q=libNorm(q0);L.fq=q0;if(q.length<2){lvFr('<div class="lvem">اكتب حرفين على الأقل</div>');return}
 const id=++L.fid,hits=[];let seen=0;try{L.rx=libRx(q0)}catch(e){L.rx=null}lvHlAll();lvFr('<div class="lvem">جارٍ البحث… 0%</div>');
 for(let s=1;s<=L.np&&hits.length<200;s+=6){const ids=[];for(let i=s;i<s+6&&i<=L.np;i++)ids.push(i);let tx;try{tx=await Promise.all(ids.map(lvText))}catch(e){dbg(e);break}if(LV!==L||L.fid!==id)return;
  tx.forEach((t,j)=>{if(t.length>20)seen++;let k=t.indexOf(q);if(k<0)return;const a=Math.max(0,k-26);hits.push({p:ids[j],a:esc(t.slice(a,k)),m:esc(t.slice(k,k+q.length)),z:esc(t.slice(k+q.length,k+q.length+44))})});
  lvFr('<div class="lvem">جارٍ البحث… '+Math.round(Math.min(s+5,L.np)/L.np*100)+'%'+(hits.length?'<br><small>'+hits.length+' نتيجة</small>':'')+'</div>')}
 if(LV!==L||L.fid!==id)return;
 lvFr(hits.length?`<div class="lvhc">${hits.length>=200?'أكثر من 200':hits.length} نتيجة</div>`+hits.map(h=>`<button type="button" class="lvhit" onclick="lvPick(${h.p})"><b>${h.p}</b><span>…${h.a}<mark>${h.m}</mark>${h.z}…</span></button>`).join(''):`<div class="lvem">${seen?'لا توجد نتائج':'هذا الملف صور ممسوحة ضوئياً ولا يدعم البحث النصي'}</div>`)}
function lvHlSpans(g){if(!g||!g._i)return;const tl=g._i.querySelector('.textLayer');if(!tl)return;const rx=LV&&LV.rx;tl.querySelectorAll('span').forEach(sp=>sp.classList.toggle('lvmt',!!(rx&&sp.textContent.length>1&&rx.test(sp.textContent))))}
function lvHlAll(){LV.els.forEach((g,i)=>{if(LV.done.has(i+1))lvHlSpans(g)})}
function lvSetHtml(){const seg=(rows,fn,cur)=>`<div class="lvseg">${rows.map(([k,t])=>`<button type="button" class="${cur==k?'on':''}" onclick="${fn}(${typeof k=='string'?`'${k}'`:k})">${t}</button>`).join('')}</div>`,
 sw=(t,d,on,fn)=>`<label class="lvtg"><span class="lvtt">${t}${d?`<small>${d}</small>`:''}</span><input type="checkbox" ${on?'checked':''} onchange="${fn}(this.checked)"></label>`;
 return `<div class="lvph"></div><div class="lvsttl">إعدادات القراءة</div>
 <div class="lvl">طريقة العرض</div><div class="lvgrp">
  <div class="lvrw"><span class="lvtt">اتجاه التصفّح</span>${seg([['v','رأسي'],['h','أفقي']],'lvDir',LV.dir)}</div>
  ${sw('عرض صفحتين','مثل الكتاب المفتوح؛ يفعّل التصفّح الأفقي تلقائياً',LV.two,'lvTwo')}
  ${sw('صفحة واحدة لكل سحبة','يمنع تخطّي صفحات عند السحب السريع، للشاشة العريضة',LV.snap,'lvSnap')}
  <div class="lvtg"><span class="lvtt">التكبير</span><div class="lvzm"><button type="button" onclick="lvZoomBy(-1)" aria-label="تصغير">${svg('minus')}</button><b id="lvZt">${Math.round((LV.lf?LV.fz||1:LV.z)*100)}%</b><button type="button" onclick="lvZoomBy(1)" aria-label="تكبير">${svg('plus')}</button></div></div>
 </div>
 <div class="lvl">لون الخلفية</div><div class="lvo">${[['orig','الأصل'],['paper','ورقي'],['eye','مريح للعين'],['night','ليلي'],['bw','أبيض وأسود']].map(([k,t])=>`<button type="button" class="lvbg ${k} ${LV.bg==k?'on':''}" onclick="lvBg('${k}')"><span>Aa</span>${t}</button>`).join('')}</div>
 <div class="lvl">التقليب</div><div class="lvgrp">
  ${sw('التقليب بلمس الأطراف','اضغط يمين الصفحة أو يسارها (أو أعلاها وأسفلها) للانتقال',LV.tz,'lvTz')}
  ${sw('التقليب أثناء التكبير','تظهر سهمان صغيران شفافان على الجانبين للانتقال بين الصفحات أثناء التكبير',LV.zf,'lvZf')}
 </div>
 <div class="lvl">الشاشة</div><div class="lvgrp">${sw('إبقاء الشاشة مضاءة','لا تنطفئ الشاشة أثناء القراءة',LV.keep,'lvKeep')}</div>
 <div class="lvl">الملف</div>
 <button type="button" class="lvsh" onclick="lvExport()">${svg('download')} حفظ نسخة PDF بالتعديلات</button>
 <button type="button" class="lvsh" onclick="libShare('${esc(LV.m.id)}')">${svg('share')} مشاركة الملف الأصلي</button>`}
function lvTopCol(){if(!LV)return;const o=$('#libV');if(!o)return;o.classList.toggle('lvtcol');const p0=LV.padT||0;lvPads();if(LV.dir=='v'&&!lvFit()){const d=(LV.padT||0)-p0;if(d)$('#lvS').scrollTop+=d}lvRefit(40)}
function lvEdCol(){if(!LV)return;const o=$('#libV');if(!o)return;o.classList.toggle('lvecol');lvPads();lvRefit(40)}
function lvEdToggle(on){if(!LV||!LV.pdf)return;lvTaDone();lvCancelLive();try{if(LV.xs)lvXSel(null)}catch(e){dbg(e)}LV.ed=!!on;const o=$('#libV');o.classList.toggle('lved',LV.ed);if(LV.ed){o.classList.remove('lvh');LV.tool=LV.tool||'pen';lvSheet('');if(!$('#lvEc')){const b=document.createElement('button');b.id='lvEc';b.type='button';b.className='lvec';b.setAttribute('aria-label','طيّ/إظهار شريط التعديل');b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';b.onclick=lvEdCol;o.appendChild(b)}}else{LV.tool=null;lvAnFlush();o.classList.remove('lvecol');const b=$('#lvEc');if(b)b.remove()}$('#lvS').classList.toggle('ed',!!LV.tool);lvEdUi();const pt0=LV.padT||0;lvPads();if(LV.dir=='v'&&!lvFit()){const d=(LV.padT||0)-pt0;if(d)$('#lvS').scrollTop+=d}lvRefit()}
function lvTool(t){if(!LV)return;lvTaDone();lvCancelLive();if(t!='mv'&&LV.xs)lvXSel(null);LV.tool=t;$('#lvS').classList.toggle('ed',!!t);lvEdUi()}
function lvCol(c){LV.cols[LV.tool]=c;lvPrefSet({cols:LV.cols});lvEdUi()}
const lvH2x=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1))),x=v=>Math.round(255*v).toString(16).padStart(2,'0');return '#'+x(f(0))+x(f(8))+x(f(4))};
function lvCP(cb){if(!LV)return;const old=$('#lvCp');if(old){old.remove();LV.cpOpen=0;return}LV.cpOpen=1;LV.cpCb=cb;const d=document.createElement('div');d.id='lvCp';d.className='lvcp';
 d.innerHTML=`<div class="lvcpt"><b>طيف الألوان</b><span id="lvCpPv" class="lvcpv"></span></div><input type="range" id="lvCpH" class="lvcph" min="0" max="360" value="${LV.ch==null?50:LV.ch}" aria-label="درجة اللون"><input type="range" id="lvCpL" class="lvcpl" min="18" max="88" value="${LV.cl||55}" aria-label="الإضاءة"><div class="lvcpb"><button type="button" onclick="lvCpClose()">إلغاء</button><button type="button" class="ok" onclick="lvCpOk()">استخدام اللون</button></div>`;
 $('#libV').appendChild(d);const up=()=>{const c=lvH2x(+$('#lvCpH').value,92,+$('#lvCpL').value);$('#lvCpPv').style.background=c;$('#lvCpL').style.setProperty('--lc',c);LV.cpc=c};$('#lvCpH').oninput=up;$('#lvCpL').oninput=up;up()}
function lvCpClose(){const d=$('#lvCp');if(d)d.remove();if(LV)LV.cpOpen=0}
function lvCpOk(){if(!LV)return;const c=LV.cpc,cb=LV.cpCb,h=$('#lvCpH'),l=$('#lvCpL');if(h)LV.ch=+h.value;if(l)LV.cl=+l.value;lvCpClose();if(!c)return;LV.cc=c;lvPrefSet({cc:c});if(cb)cb(c)}
const lvCpSel=()=>lvCP(c=>lvSelHl(c));
function lvEs(v){if(!LV)return;LV.es=Math.max(8,Math.min(72,+v||24));lvPrefSet({es:LV.es})}
function lvEw(){if(!LV)return;LV.ew=!LV.ew;lvPrefSet({ew:LV.ew});lvEdUi()}
function lvSz(i){LV.sz=i;lvPrefSet({sz:i});lvEdUi()}
function lvUdUi(){const u=$('#lvUn'),r=$('#lvRe');if(u)u.disabled=!LV.undo.length;if(r)r.disabled=!LV.redo.length}
function lvEdUi(){const e=$('#lvE');if(!e||!LV)return;const t=LV.tool,T=[[null,'lbHand','تصفّح'],['pen','lbPen','قلم'],['hl','lbHl','تحديد'],['ul','lbUl','تسطير'],['txt','lbText','نص'],['mv','lbMove','تحكم'],['cmt','lbCm','تعليق'],['er','lbEr','ممحاة']];
 const mvr=()=>LV.xs?`<div class="lvxc"><button type="button" onclick="lvXSc(.88)" aria-label="تصغير النص">A−</button><button type="button" onclick="lvXSc(1.14)" aria-label="تكبير النص">A+</button><button type="button" onclick="lvXEdit()" aria-label="تعديل النص">${svg('edit')}</button><button type="button" class="lvxcl" style="--c:${esc(LV.xs.it.c)}" onclick="lvCP(lvXSetColor)" aria-label="لون النص"><i></i></button><button type="button" onclick="lvXCopy()" aria-label="نسخ النص">${svg('lbCopy')}</button><button type="button" onclick="lvXCm()" aria-label="تعليق على النص">${svg('lbCm')}</button><button type="button" class="lvxd" onclick="lvXDel()" aria-label="حذف النص">${svg('trash')}</button></div>`:'<span class="lvhn">اضغط على نص لتحديده، ثم حرّكه أو كبّره بالمقبض</span>';
 const cols=t&&t!='er'&&t!='mv'&&t!='cmt'?`<div class="lvcs">${LV_COL.map(c=>`<button type="button" class="${LV.cols[t]==c?'on':''}" style="--c:${c}" onclick="lvCol('${c}')" aria-label="لون"></button>`).join('')}${LV.cc&&!LV_COL.includes(LV.cc)?`<button type="button" class="${LV.cols[t]==LV.cc?'on':''}" style="--c:${LV.cc}" onclick="lvCol('${LV.cc}')" aria-label="لون"></button>`:''}<button type="button" class="lvrb" onclick="lvCP(lvCol)" aria-label="طيف الألوان"></button></div>`:'';
 const szs=t=='mv'?mvr():t=='cmt'?'<span class="lvhn">اضغط على أي مكان في الصفحة لإضافة تعليق</span>':t=='er'?`<input type="range" class="lvrg" min="8" max="72" value="${LV.es}" oninput="lvEs(this.value)" aria-label="حجم الممحاة"><button type="button" class="lvew ${LV.ew?'on':''}" onclick="lvEw()">مسح الخط كاملاً</button>`:t?`<div class="lvzs">${[0,1,2].map(i=>`<button type="button" class="${LV.sz==i?'on':''}" onclick="lvSz(${i})" aria-label="حجم"><i style="--s:${6+i*4}px"></i></button>`).join('')}</div>`:'<span class="lvhn">وضع التصفّح: تحريك وتكبير</span>';
 e.innerHTML=`<div class="lvet">${T.map(([k,i,n])=>`<button type="button" class="${t===k?'on':''}" onclick="lvTool(${k?`'${k}'`:'null'})">${svg(i)}<span>${n}</span></button>`).join('')}</div><div class="lver">${cols}${szs}</div>`;const u=$('#lvUn'),r=$('#lvRe');if(u)u.disabled=!LV.undo.length;if(r)r.disabled=!LV.redo.length}
function lvBusy(m){let b=$('#lvBz');if(!m){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='lvBz';b.className='lvd';b.innerHTML='<div class="lvdb" style="text-align:center"><div class="lvsp" style="margin:0 auto 14px"></div><b id="lvBzt"></b></div>';$('#libV').appendChild(b)}$('#lvBzt').textContent=m}


async function lvTL(L,pg,g,v1,cssW,k){if(LV!==L||g._k!==k)return;let tc=null;try{tc=await pg.getTextContent()}catch(e){dbg(e)}
 if(LV!==L||g._k!==k)return;const old=g._i.querySelector('.textLayer');if(old)old.remove();
 /* صفحة مصورة (بلا نص): لا طبقة نص إطلاقاً لتوفير الذاكرة والمعالج */
 if(!tc||!tc.items||!tc.items.some(x=>x.str&&x.str.trim())){g._nt=1;return}
 g._nt=0;const vp=pg.getViewport({scale:cssW/v1.width}),tl=document.createElement('div');tl.className='textLayer';tl.style.setProperty('--scale-factor',vp.scale);tl.style.setProperty('--total-scale-factor',vp.scale);const sv=g._i.querySelector('.lva');if(sv)g._i.insertBefore(tl,sv);else g._i.appendChild(tl);
 try{if(L.lib.TextLayer){await new L.lib.TextLayer({textContentSource:tc,container:tl,viewport:vp}).render()}else if(L.lib.renderTextLayer){await L.lib.renderTextLayer({textContent:tc,container:tl,viewport:vp,textDivs:[]}).promise}}catch(e){dbg(e)}
 try{if(!tl.querySelector('.endOfContent')){const eo=document.createElement('div');eo.className='endOfContent';tl.appendChild(eo)}}catch(_){}
 if(LV===L&&g._k===k)lvHlSpans(g);else tl.remove()}
document.addEventListener('selectionchange',()=>{if(!LV||LV.tool||LV.sheet)return;clearTimeout(LV.selT);LV.selT=setTimeout(lvSelMenu,160)});
/* منع قفزات التحديد: عنصر endOfContent يوضع بعد نقطة التثبيت فلا يمتد التحديد إلى بقية الصفحة عند السحب فوق الفراغ (نفس حلّ pdf.js) */
(function(){let prev=null;const reset=()=>{document.querySelectorAll('.textLayer.selecting').forEach(t=>{t.classList.remove('selecting');const e=t.querySelector('.endOfContent');if(e){e.style.width='';e.style.height='';e.style.userSelect='';t.appendChild(e)}})};
 const up=()=>setTimeout(reset,60);document.addEventListener('pointerup',up,true);document.addEventListener('pointercancel',up,true);document.addEventListener('touchend',up,true);
 document.addEventListener('selectionchange',()=>{try{if(!LV)return;const sel=getSelection();if(!sel||!sel.rangeCount){reset();prev=null;return}
  const layers=document.querySelectorAll('#lvS .textLayer'),act=new Set();for(let i=0;i<sel.rangeCount;i++){const r=sel.getRangeAt(i);layers.forEach(t=>{if(!act.has(t)&&r.intersectsNode(t))act.add(t)})}
  layers.forEach(t=>{if(act.has(t))t.classList.add('selecting');else if(t.classList.contains('selecting')){t.classList.remove('selecting');const e=t.querySelector('.endOfContent');if(e){e.style.width='';e.style.height='';e.style.userSelect='';t.appendChild(e)}}});
  const range=sel.getRangeAt(0),ms=prev&&(range.compareBoundaryPoints(Range.END_TO_END,prev)===0||range.compareBoundaryPoints(Range.START_TO_END,prev)===0);
  let a=ms?range.startContainer:range.endContainer;if(a.nodeType===3)a=a.parentNode;
  if(!ms&&range.endOffset===0){let n=0;do{while(a&&!a.previousSibling&&n++<50)a=a.parentNode;if(!a)break;a=a.previousSibling}while(a&&!a.childNodes.length&&n++<50)}
  const pe=a&&a.parentElement,tl=pe&&pe.closest&&pe.closest('.textLayer'),en=tl&&tl.querySelector('.endOfContent');
  if(en&&pe){en.style.width=tl.style.width;en.style.height=tl.style.height;en.style.userSelect='text';pe.insertBefore(en,ms?a:a.nextSibling)}
  prev=range.cloneRange()}catch(e){}})})();
document.addEventListener('scroll',()=>{if(!LV||LV.txm||!LV.sel||!$('#lvSm')||LV.selR)return;LV.selR=requestAnimationFrame(()=>{LV.selR=0;lvSelPos()})},true);
/* الكتابة على الملف: لمسة عليها تُظهر قائمة التطبيق السوداء (نسخ / حذف) بدل قائمة أندرويد */
function lvTxAt(cx,cy){try{const el=document.elementsFromPoint(cx,cy).find(e=>e.closest&&e.closest('.lvg')),g=el&&el.closest('.lvg');if(!g||!g._i)return null;const p=+g.dataset.p,a=(LV.m.an&&LV.m.an[p])||[],rr=lvR(g),k=1000/rr.width,pt={x:(cx-rr.left)*k,y:(cy-rr.top)*k},it=[...a].reverse().find(q=>q.t=='x'&&lvHit(q,pt,6));return it?{p,g,it,pt}:null}catch(e){return null}}
function lvTxTap(x,y){try{const S=$('#lvS'),r=S.getBoundingClientRect(),cx=x+r.left,cy=y+r.top,el=document.elementsFromPoint(cx,cy).find(e=>e.closest&&e.closest('.lvg')),g=el&&el.closest('.lvg');if(!g||!g._i)return false;const p=+g.dataset.p,a=(LV.m.an&&LV.m.an[p])||[],rr=lvR(g),k=1000/rr.width,pt={x:(cx-rr.left)*k,y:(cy-rr.top)*k},cmI=[...a].map((q,ix)=>({q,ix})).reverse().find(o=>((o.q.t=='r'&&o.q.n)||o.q.t=='c')&&lvHit(o.q,pt,o.q.t=='c'?12:4));if(cmI){lvCm(p,cmI.ix);return true}return false}catch(e){dbg(e);return false}}
function lvTxCopy(){const R=LV.txr;if(!R)return;const t=R.it.s||'';let ok=false;try{navigator.clipboard.writeText(t);ok=true}catch(e){}if(!ok)try{const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();ok=true}catch(e){}lvNote(ok?'تم نسخ النص':'تعذّر النسخ');LV.txm=0;lvSmHide()}
function lvTxCm(){const R=LV.txr;if(!R)return;LV.txm=0;lvSmHide();LV.cmRef={p:R.p,it:R.it};lvSheet('cm')}
function lvTxDel(){const R=LV.txr;if(!R)return;const a=LV.m.an&&LV.m.an[R.p]||[],i=a.indexOf(R.it);LV.txm=0;lvSmHide();if(i>=0)lvDo({p:R.p,rm:[{i,it:R.it}],ad:[]})}
function lvSmHide(){if(LV&&(LV.cpOpen||LV.txm))return;const m=$('#lvSm');if(m)m.remove();if(LV)LV.sel=null}
/* نص التحديد مع إعادة الفراغات بين الكلمات: بعض ملفات PDF العربية ترسم الفراغ فجوةً بلا حرف مسافة، فنقيسها هندسياً */
function lvSelText(r,tl,sel){const plain=()=>sel.toString().replace(/\s+/g,' ').trim();try{const w=document.createTreeWalker(tl,NodeFilter.SHOW_TEXT),cr=document.createRange();let out='',prev=null,cnt=0,n;
 while((n=w.nextNode())){if(!r.intersectsNode(n))continue;const a=n===r.startContainer?r.startOffset:0,b=n===r.endContainer?r.endOffset:n.data.length;
  for(let i=a;i<b;i++){const c=n.data[i];if(/\s/.test(c)){if(out&&!out.endsWith(' '))out+=' ';prev=null;continue}if(++cnt>1500)return plain();
   cr.setStart(n,i);cr.setEnd(n,i+1);const q=cr.getBoundingClientRect();if(q.width<0.5||q.height<0.5){out+=c;continue}
   if(prev&&out&&!out.endsWith(' ')){const hh=Math.max(q.height,prev.h);if(Math.abs((q.top+q.bottom)/2-prev.cy)>0.6*hh)out+=' ';else if(Math.max(prev.l-q.right,q.left-prev.r)>0.17*hh)out+=' '}
   out+=c;prev={l:q.left,r:q.right,cy:(q.top+q.bottom)/2,h:q.height}}}
 return out.replace(/\s+/g,' ').trim()||plain()}catch(e){dbg(e,'seltext');return plain()}}
function lvSelMenu(){if(!LV||LV.tool||LV.cpOpen||LV.sheet)return;const sel=getSelection();if(!sel||sel.isCollapsed||!sel.rangeCount){lvSmHide();return}const r=sel.getRangeAt(0);let n=r.commonAncestorContainer;n=n.nodeType==1?n:n.parentElement;const tl=n&&n.closest&&n.closest('.textLayer');const g=tl&&tl.closest('.lvg');if(!g||!g._i){lvSmHide();return}
 const gW=tl.clientWidth||1e9,gH=tl.clientHeight||1e9,rs=[...r.getClientRects()].filter(q=>q.width>2&&q.height>2&&!(q.width>=gW*.97&&q.height>=gH*.6));if(!rs.length){lvSmHide();return}LV.txm=0;{let _t=null;const rc=r.cloneRange();LV.sel={p:+g.dataset.p,g,rs,get text(){if(_t==null){_t=lvSelText(rc,tl,sel)}return _t}}}
 let m=$('#lvSm');if(!m){m=document.createElement('div');m.id='lvSm';m.className='lvsm';$('#libV').appendChild(m)}
 const ck=(LV.cc||'')+'|'+(LV.sel?1:0);if(m.dataset.ck!=ck){m.dataset.ck=ck;m.innerHTML=['#ffd600','#69f0ae','#ff80ab','#82b1ff'].concat(LV.cc&&!['#ffd600','#69f0ae','#ff80ab','#82b1ff'].includes(LV.cc)?[LV.cc]:[]).map(c=>`<button type="button" class="lvsc2" style="--c:${c}" onclick="lvSelHl('${c}')" aria-label="تظليل"></button>`).join('')+`<button type="button" class="lvsc2 lvrb" onclick="lvCpSel()" aria-label="طيف الألوان"></button>`+`<button type="button" class="lvsb" onclick="lvSelHl('#ffd600',1)">${svg('lbCm')}<span>تعليق</span></button><button type="button" class="lvsb" onclick="lvSelCopy()">${svg('lbCopy')}<span>نسخ</span></button>`}
 lvSelPos(rs)}
function lvSelPos(rs){const m=$('#lvSm');if(!m)return;if(!rs){try{const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed)return;rs=[...sel.getRangeAt(0).getClientRects()].filter(q=>q.width>2&&q.height>2&&q.height<(window.innerHeight*.5))}catch(_){return}}if(!rs.length)return;const f=rs[0],W=window.innerWidth,mw=m.offsetWidth||250;let top=f.top-58;if(top<(LV.padT||70)+4)top=rs[rs.length-1].bottom+16;m.style.top=Math.round(Math.min(top,window.innerHeight-90))+'px';m.style.left=Math.round(Math.max(8,Math.min(W-mw-8,f.left+f.width/2-mw/2)))+'px'}
function lvSelRects(){const S=LV.sel,rr=lvR(S.g),k=1000/rr.width;let rs=S.rs.map(q=>({l:q.left,t:q.top,r:q.right,b:q.bottom})).sort((a,b)=>a.t-b.t||a.l-b.l);const out=[];rs.forEach(q=>{const c=out[out.length-1];if(c&&Math.abs(q.t-c.t)<(c.b-c.t)*.6&&q.l<=c.r+(c.b-c.t)){c.l=Math.min(c.l,q.l);c.r=Math.max(c.r,q.r);c.t=Math.min(c.t,q.t);c.b=Math.max(c.b,q.b)}else out.push({...q})});return out.map(q=>[Math.round((q.l-rr.left)*k*10)/10,Math.round((q.t-rr.top)*k*10)/10,Math.round((q.r-q.l)*k*10)/10,Math.round((q.b-q.t)*k*10)/10])}
function lvSelHl(c,cm){const S=LV.sel;if(!S)return;const it={t:'r',c,rs:lvSelRects(),s:S.text.slice(0,300),n:''};const p=S.p;try{getSelection().removeAllRanges()}catch(e){}lvSmHide();lvDo({p,rm:[],ad:[it]});if(cm){LV.cmRef={p,it};lvSheet('cm')}}
function lvSelCopy(){const S=LV.sel;if(!S)return;try{navigator.clipboard.writeText(S.text);lvNote('تم نسخ النص')}catch(e){lvNote('اضغط مطولاً على النص لنسخه')}try{getSelection().removeAllRanges()}catch(e){}lvSmHide()}
function lvCm(p,i){const it=(LV.m.an&&LV.m.an[p]||[])[i];if(!it||(it.t!='r'&&it.t!='x'&&it.t!='c'))return;LV.cmRef={p,it};lvSheet('cm')}
function lvCmHtml(){const R=LV.cmRef,p=$('#lvP');if(!R){return}p.innerHTML=`<div class="lvcmh"><div class="lvl">تعليق على الصفحة ${R.p}</div><button type="button" class="lvcmx" onclick="lvSheet('')" aria-label="إغلاق">${svg('x')}</button></div>${R.it.s?`<div class="lvq" style="border-inline-start:4px solid ${R.it.c}">${esc(R.it.s||'')}</div>`:''}<textarea id="lvCmT" class="lvcm" placeholder="اكتب تعليقك هنا…" dir="auto" enterkeyhint="done">${esc(R.it.n||'')}</textarea><div class="lvcr"><button type="button" class="lvsh" style="margin:0;flex:1" onclick="lvCmSave()">حفظ التعليق</button><button type="button" class="lvsh" style="margin:0;width:auto;color:#ff8a80" onclick="lvCmDel()">${svg('trash')} حذف</button></div>`;p.scrollTop=0;setTimeout(()=>{const t=$('#lvCmT');if(t&&!R.it.n&&LV&&LV.sheet=='cm'){try{t.focus({preventScroll:true})}catch(_){t.focus()}lvUnscroll()}},280)}
function lvCmSave(){const R=LV.cmRef,t=$('#lvCmT');if(!R)return;const a=LV.m.an&&LV.m.an[R.p]||[],i=a.indexOf(R.it);const n=(t&&t.value||'').trim();lvSheet('');if(R.nw){if(n)lvDo({p:R.p,rm:[],ad:[Object.assign({},R.it,{n})]});else lvAnRender(R.p);return}if(i<0)return;if(n==(R.it.n||''))return;lvDo({p:R.p,rm:[{i,it:R.it}],ad:[Object.assign({},R.it,{n})]})}
/* تأكيد داخل القارئ (نافذة ask العامة تقع خلف القارئ) */
function lvAsk(msg,fn,yes){const o=document.createElement('div');o.className='lvd';o.id='lvAq';o.innerHTML=`<div class="lvdb"><b>${esc(msg)}</b><div class="row" style="gap:10px;margin-top:14px;flex-wrap:nowrap"><button type="button" class="g" style="flex:1" id="lvAqN">لا</button><button type="button" style="flex:1;background:#d32f2f;color:#fff" id="lvAqY">${esc(yes||'نعم، احذف')}</button></div></div>`;$('#libV').appendChild(o);$('#lvAqN').onclick=()=>o.remove();$('#lvAqY').onclick=()=>{o.remove();try{fn()}catch(e){dbg(e)}}}
function lvCmDel(){lvAsk('هل تريد حذف التعليق؟',lvCmDel2)}
function lvCmDel2(){const R=LV.cmRef;if(!R)return;const a=LV.m.an&&LV.m.an[R.p]||[],i=a.indexOf(R.it);lvSheet('');if(i>=0&&R.it.t=='x'){lvDo({p:R.p,rm:[{i,it:R.it}],ad:[Object.assign({},R.it,{n:''})]});return}if(i>=0)lvDo({p:R.p,rm:[{i,it:R.it}],ad:[]})}
function lvNotes(b){b.className='lvpb';const L=[];Object.keys(LV.m.an||{}).forEach(p=>LV.m.an[p].forEach(it=>{if(it.t=='r'||it.t=='c'||(it.t=='x'&&it.n))L.push({p:+p,it})}));L.sort((x,y)=>x.p-y.p);LV.nl=L;
 b.innerHTML=L.length?L.map((o,k)=>`<div class="lvnr"><button type="button" class="lvnt2" onclick="lvPick(${o.p})"><b>${o.p}</b><span style="border-inline-start:3px solid ${o.it.c}">${esc((o.it.s||'').slice(0,110))}${o.it.n?`<em${o.it.s?'':' class="only"'}>${esc(o.it.n)}</em>`:''}</span></button><button type="button" class="lvnx" aria-label="حذف" onclick="lvNoteDel(${k})">${svg('trash')}</button></div>`).join(''):'<div class="lvem">لا توجد تظليلات أو تعليقات بعد<br><small>حدّد نصاً ثم اختر لوناً أو «تعليق»، أو استخدم أداة «تعليق» من وضع التعديل لوضع نقطة على أي مكان</small></div>'}
function lvNoteDel(k){const o=LV.nl&&LV.nl[k];if(!o)return;lvAsk('هل تريد حذف هذا '+((o.it.n||o.it.t=='c')?'التعليق':'التظليل')+'؟',()=>lvNoteDel2(k))}
function lvNoteDel2(k){const o=LV.nl&&LV.nl[k];if(!o)return;const a=LV.m.an&&LV.m.an[o.p]||[],i=a.indexOf(o.it);if(i<0)return;lvDo({p:o.p,rm:[{i,it:o.it}],ad:[]});lvNavBody()}

/* ===== عرض القارئ: بناء الواجهة، التمرير والتقليب والتكبير واللمس، الإعدادات، الإغلاق والاستئناف ===== */
function lvBuild(){const o=document.createElement('div');o.id='libV';o.className='lv bg-'+LV.bg+' fx-'+LV.fx+(LV.dir=='h'?' hz':'')+(libLowMem()?' lite':'');
 o.innerHTML=`<div class="lvpr" id="lvPr"><i></i></div><div class="lvs v" id="lvS" tabindex="-1"><div class="lvw" id="lvW"></div></div>
 <div class="lvt"><button type="button" class="lvx" onclick="lvClose()" aria-label="إغلاق">${svg('x')}</button><div class="lvn"><b>${esc(libTitle(LV.m))}</b><span id="lvSub" onclick="lvGoAsk()"></span></div><button type="button" class="lvx nb" id="lvBm" onclick="lvMark()" aria-label="علامة">${svg('lbMark')}</button><button type="button" class="lvx nb" onclick="lvTheme()" aria-label="الوضع الليلي">${svg('lbMoon')}</button><button type="button" class="lvx nb lvfs" onclick="lvFull()" aria-label="ملء الشاشة">${svg('lbFull')}</button><button type="button" class="lvx nb" onclick="lvRot()" aria-label="تدوير الشاشة">${svg('lbRot')}</button><button type="button" class="lvx nb" onclick="lvSheet('set')" aria-label="الإعدادات">${svg('sliders')}</button><button type="button" class="lvx ed2" id="lvUn" onclick="lvUndo()" aria-label="تراجع">${svg('lbUndo')}</button><button type="button" class="lvx ed2" id="lvRe" onclick="lvRedo()" aria-label="إعادة">${svg('lbRedo')}</button><button type="button" class="lvx ed2 lvdn2" onclick="lvEdToggle(false)">تم</button></div>
 <div class="lvb"><div class="lvsc"><input id="lvA" class="lvpi" type="number" inputmode="numeric" min="1" value="1" onfocus="this.select()" onchange="lvGo(this.value,false)" aria-label="رقم الصفحة"><input type="range" id="lvR" min="1" max="${LV.np}" value="${LV.cur}" dir="rtl" aria-label="الصفحة" oninput="lvScrub(this.value)"><span id="lvB">${LV.np}</span></div>
  <div class="lvdk"><button type="button" onclick="lvSheet('nav','th')">${svg('lbThumbs')}<span>الصفحات</span></button><button type="button" onclick="lvSheet('nav','toc')">${svg('lbList')}<span>الفهرس</span></button><button type="button" onclick="lvSheet('nav','mk')">${svg('lbMark')}<span>العلامات</span></button><button type="button" class="lvedb" onclick="lvEdToggle(true)">${svg('lbPen')}<span>تعديل</span></button></div><div class="lve" id="lvE"></div></div>
 <button type="button" class="lvtc" id="lvTc" onclick="lvTopCol()" aria-label="طيّ/إظهار الشريط العلوي"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>
 <div class="lvld" id="lvLd"><div class="lvsp"></div><b>${esc(libTitle(LV.m))}</b><span>جارٍ فتح الكتاب…</span><div class="lvlb"><i></i></div><button type="button" class="lvcn" onclick="lvClose(true)">إلغاء</button></div>
 <div class="lvza2" id="lvZa"><button type="button" class="n" onclick="lvStepZ(1)" aria-label="الصفحة التالية"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" class="p" onclick="lvStepZ(-1)" aria-label="الصفحة السابقة"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div>
 <div class="lvbk" id="lvBk" onclick="lvBkTap()"></div><div class="lvp" id="lvP"></div>`;
 document.body.appendChild(o);o.addEventListener('scroll',()=>{if(o.scrollTop||o.scrollLeft){o.scrollTop=0;o.scrollLeft=0}},{passive:true});lvPads();lvUi();lvTouch();lvSnapInit();document.addEventListener('keydown',lvKey);if(LV.keep)lvWake(true);try{$('#lvS').focus({preventScroll:true})}catch(e){}}
function lvPads(){const o=$('#libV');if(!o)return;const t=$('.lvt'),b=$('.lvb');LV.padT=o.classList.contains('lvtcol')?12:Math.round(t.offsetHeight+(parseFloat(getComputedStyle(t).top)||0))+6;LV.padB=o.classList.contains('lvecol')?10:Math.round(b.offsetHeight+(parseFloat(getComputedStyle(b).bottom)||0))+6;o.style.setProperty('--pt',LV.padT+'px');o.style.setProperty('--pb',LV.padB+'px');$('#lvS').style.scrollPaddingTop=LV.padT+'px';$('#lvS').style.scrollPaddingBottom=LV.padB+'px'}
const lvFit=()=>!!LV&&(LV.dir=='h'||(LV.dir=='v'&&window.innerHeight>=window.innerWidth*.9));
function lvLayout(){lvRcDrop();qlog('layout',LV.np+' pages');const S=$('#lvS'),W=$('#lvW'),h=LV.dir=='h',fit=lvFit();LV.lf=fit;LV.vw=innerWidth;LV.vh=innerHeight;clearTimeout(LV.fzt);LV.fz=1;LV.sb=null;lvPads();S.className='lvs '+(h?'h':'v')+(LV.snap&&!h?' snap':'')+(fit&&!h?' fit':'')+(h&&LV.two?' two':'');W.style.width=fit?'':(LV.z*100)+'%';W.innerHTML='';LV.els=[];LV.done=new Set();LV.run=new Set();LV.want=new Set();LV.stale=new Set();
 const fr=document.createDocumentFragment();for(let i=1;i<=LV.np;i++){const g=document.createElement('div');g.className='lvg';g.dataset.p=i;g.innerHTML='<div class="lvi"></div>';g._i=g.firstChild;if(!fit)g.style.aspectRatio='1/'+LV.ratio;LV.els.push(g);fr.appendChild(g)}
 W.appendChild(fr);$('#libV').classList.toggle('hz',h);lvObserve();S.removeEventListener('scroll',lvScroll);S.addEventListener('scroll',lvScroll,{passive:true});
 requestAnimationFrame(()=>{lvGo(LV.cur,false);lvSizes();lvRzSnap()})}
function lvScroll(){lvRcDrop();lvRzSnap();if(LV&&!LV.lf&&LV.z>=1.6)lvTileSoon();if(!LV||LV.raf||LV.anim||LV.rzp)return;LV.raf=requestAnimationFrame(()=>{if(!LV)return;LV.raf=0;if(LV.rzp)return;const S=$('#lvS'),h=LV.dir=='h';let best=LV.cur;
  if(!h){const y=S.scrollTop+LV.padT+(S.clientHeight-LV.padT-LV.padB)*.3;let lo=0,hi=LV.np-1;while(lo<hi){const mid=(lo+hi+1)>>1;if(LV.els[mid].offsetTop<=y)lo=mid;else hi=mid-1}best=lo+1}
  else{const r=S.getBoundingClientRect(),line=(r.left+r.right)/2;let bd=1e9;for(let i=Math.max(1,LV.cur-6);i<=Math.min(LV.np,LV.cur+6);i++){const q=LV.els[i-1].getBoundingClientRect(),d=Math.abs((q.left+q.right)/2-line);if(d<bd){bd=d;best=i}}if(bd>r.width)for(let i=1;i<=LV.np;i++){const q=LV.els[i-1].getBoundingClientRect(),d=Math.abs((q.left+q.right)/2-line);if(d<bd){bd=d;best=i}}}
  if(lvTw()&&best%2==0)best--;
  if(best!=LV.cur){LV.cur=best;lvUi();lvSave();lvPump()}})}
const lvTw=()=>!!LV&&!!LV.two&&LV.dir=='h';
function lvJump(n){const g=LV.els[n-1],S=$('#lvS');if(!g)return;if(LV.dir=='v'){S.scrollTo({top:Math.max(0,g.offsetTop-LV.padT),behavior:'auto'})}else{const r=S.getBoundingClientRect(),q=g.getBoundingClientRect();S.scrollTo({left:S.scrollLeft+(lvTw()?(q.right-r.right):((q.left+q.right)/2-(r.left+r.right)/2)),behavior:'auto'})}}
function lvGo(n,smooth){if(!LV)return;n=Math.max(1,Math.min(LV.np,Math.round(+n)||1));if(lvTw()&&n%2==0)n--;lvAnimStop(1);if(LV.fz>1)lvStageReset();const ms=smooth&&Math.abs(n-LV.cur)<=2?lvFlipMs():0;
 LV.cur=n;const g=LV.els[n-1],S=$('#lvS');
 if(g){if(LV.dir=='v'){const to=Math.max(0,g.offsetTop-LV.padT);if(ms)lvAnim(S,'scrollTop',to,ms,g);else S.scrollTo({top:to,behavior:'auto'})}else if(ms){const r=S.getBoundingClientRect(),q=g.getBoundingClientRect();lvAnim(S,'scrollLeft',S.scrollLeft+(lvTw()?(q.right-r.right):((q.left+q.right)/2-(r.left+r.right)/2)),ms,g)}else lvJump(n)}lvUi();lvSave();lvPump()}
function lvTwo(on){if(!LV)return;LV.two=!!on;lvPrefSet({two:LV.two});if(on&&LV.dir!='h'){LV.dir='h';lvPrefSet({dir:'h'})}LV.z=1;lvSheet('');lvLayout();if(on&&window.innerHeight>window.innerWidth)lvNote('للقراءة الأوضح دوّر الشاشة بزر التدوير')}
/* تقليب هادئ: حركة بتسارع وتباطؤ، مدتها من الإعدادات (سريع/متوسط/بطيء)، وتُلغى بلمسة المستخدم */
const LV_FD=[360,640,980];
function lvFlipMs(){try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return 0}catch(e){}const v=LV_FD[LV.fl];return v==null?LV_FD[1]:v}
function lvAnimStop(q){const L=LV;if(!L)return;if(L.ar){cancelAnimationFrame(L.ar);L.ar=0}if(!L.anim)return;L.anim=0;const S=$('#lvS');if(S)S.style.scrollSnapType='';L.els.forEach(g=>g.classList.remove('lvfl'));if(!q)lvScroll()}
function lvAnim(S,prop,to,ms,g){const L=LV;lvAnimStop(1);const from=S[prop],d=to-from;if(Math.abs(d)<2){S[prop]=to;return}
 L.anim=1;S.style.scrollSnapType='none';if(g){g.style.setProperty('--fd',ms+'ms');g.classList.add('lvfl')}
 const t0=performance.now(),ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const tick=now=>{if(LV!==L||!L.anim)return;const t=Math.min(1,(now-t0)/ms);S[prop]=from+d*ez(t);if(t<1)L.ar=requestAnimationFrame(tick);else{L.ar=0;S[prop]=to;lvAnimStop()}};L.ar=requestAnimationFrame(tick)}
function lvStep(d){if(!LV||LV.fxb)return;const two=lvTw(),c=two&&LV.cur%2==0?LV.cur-1:LV.cur,t=c+(two?2*d:d);if(t<1||t>LV.np){lvNote(t<1?'هذه الصفحة الأولى':'هذه آخر صفحة');return}lvGo(t,2);lvNote(two?'صفحة '+t+(t<LV.np?'–'+(t+1):'')+' من '+LV.np:'صفحة '+t+' من '+LV.np)}
const lvScrub=v=>{if(!LV)return;const n=Math.max(1,Math.min(LV.np,+v||1));if(n!=LV.cur)lvGo(n,false);const a=$('#lvA');if(a&&document.activeElement!==a)a.value=n};
function lvZoomTo(z,cx,cy){if(!LV)return;if(LV.lf)return lvStageZoom(z,cx,cy);if(LV.dir=='h')return;z=Math.max(1,Math.min(10,z));const z0=LV.z;if(Math.abs(z-z0)<.01)return;lvTileSoon();const S=$('#lvS'),W=$('#lvW'),r=z/z0,x=S.scrollLeft+cx,y=S.scrollTop+cy-LV.padT;LV.z=z;W.style.width=(z*100)+'%';S.scrollLeft=x*r-cx;S.scrollTop=y*r+LV.padT-cy;const L0=LV;clearTimeout(L0.zst);L0.zst=setTimeout(()=>{if(LV!==L0)return;L0.done.forEach(i=>L0.stale.add(i));lvPump()},240);lvPadSet()}
function lvPadSet(){const t=$('#lvZt');if(t)t.textContent=Math.round((LV.lf?LV.fz||1:LV.z)*100)+'%';lvZaUpd()}
function lvZoomBy(d){const S=$('#lvS');lvZoomTo((LV.lf?LV.fz||1:LV.z)*(d>0?1.25:.8),S.clientWidth/2,S.clientHeight/2)}
/* ---------- تكبير الصفحة في وضع «صفحة واحدة» والوضع الأفقي (يشمل عرض الصفحتين) ----------
   تحويل CSS على الصفحة الظاهرة فقط (تكبير + تحريك) ثم إعادة رسمها بدقة أعلى بعد التوقف. */
const lvZmax=16;
function lvStageBase(){const L=LV,S=$('#lvS');if(!L||!S)return null;if(L.sb)return L.sb;const r=S.getBoundingClientRect(),want=[];
 if(lvTw()){const a=L.cur%2==0?L.cur-1:L.cur;want.push(a);if(a<L.np)want.push(a+1)}
 else{let bi=L.cur,ba=-1;for(let i=Math.max(1,L.cur-1);i<=Math.min(L.np,L.cur+1);i++){const g=L.els[i-1];if(!g||!g._i)continue;const q=g._i.getBoundingClientRect(),w=Math.max(0,Math.min(q.right,r.right)-Math.max(q.left,r.left)),h=Math.max(0,Math.min(q.bottom,r.bottom)-Math.max(q.top,r.top));if(w*h>ba){ba=w*h;bi=i}}want.push(bi)}
 const it=want.map(i=>{const g=L.els[i-1],q=g._i.getBoundingClientRect();return{i,g,e:g._i,l:q.left-r.left,t:q.top-r.top,w:q.width,h:q.height}}).filter(b=>b.w>20&&b.h>20);
 if(!it.length)return null;
 return L.sb={it,z:1,tx:0,ty:0,W:r.width,H:r.height,gl:Math.min(...it.map(b=>b.l)),gt:Math.min(...it.map(b=>b.t)),gr:Math.max(...it.map(b=>b.l+b.w)),gb:Math.max(...it.map(b=>b.t+b.h))}}
/* يثبّت الحركة داخل حدود الشاشة: إن صغرت الصفحة عن الشاشة بقيت في مكانها، وإن كبرت لم يظهر خلفها فراغ */
function lvStageClamp(b,z,tx,ty){const ax=(lo,hi,T,V)=>{const sz=z*(hi-lo);if(sz<=V)return(1-z)*(lo+hi)/2;return Math.min(-z*lo,Math.max(V-z*hi,T))};return[ax(b.gl,b.gr,tx,b.W),ax(b.gt,b.gb,ty,b.H)]}
function lvStageApply(z,tx,ty){const L=LV,b=L&&L.sb;if(!b)return;lvRcDrop();const c=lvStageClamp(b,z,tx,ty);b.z=z;b.tx=c[0];b.ty=c[1];L.fz=z;
 b.it.forEach(o=>{o.e.style.transformOrigin='0 0';o.e.style.transform='translate('+(b.tx+(z-1)*o.l)+'px,'+(b.ty+(z-1)*o.t)+'px) scale('+z+')'})}
function lvStageOn(b){const S=$('#lvS');if(S)S.classList.add('lvz');b.it.forEach(o=>{o.g.classList.add('lvza');o.e.classList.add('lvzp')})}
function lvStageSettle(){const L=LV;if(!L)return;clearTimeout(L.fzt);L.fzt=setTimeout(()=>{if(LV!==L)return;lvTile()},160)}
function lvStageZoom(z,cx,cy){const L=LV;if(!L||!L.lf)return;lvAnimStop(1);z=Math.max(1,Math.min(lvZmax,z));const z0=L.fz||1;if(Math.abs(z-z0)<.01)return;
 if(z<=1.02){lvStageReset();return}
 const b=lvStageBase();if(!b)return;if(z0<=1)lvStageOn(b);const k=z/b.z;lvStageApply(z,cx-(cx-b.tx)*k,cy-(cy-b.ty)*k);lvStageSettle();lvPadSet()}
function lvStageReset(){const L=LV;if(!L)return;clearTimeout(L.fzt);const b=L.sb;L.fz=1;L.sb=null;const S=$('#lvS');if(S)S.classList.remove('lvz');
 if(b){b.it.forEach(o=>{o.e.style.transform='';o.e.style.transformOrigin='';o.e.classList.remove('lvzp');o.g.classList.remove('lvza');lvTileDel(o.g)})}lvPadSet()}
function lvTapAt(x,y){if(LV.tool)return;const T=LV.tp,n=Date.now();if(n-T.t<300&&Math.hypot(x-T.x,y-T.y)<36){clearTimeout(T.tm);T.t=0;lvZoomTo((LV.lf?LV.fz||1:LV.z)<1.6?2.5:1,x,y);return}T.t=n;T.x=x;T.y=y;T.tm=setTimeout(()=>{if(!LV)return;T.t=0;lvTap(x,y)},260)}
function lvTap(x,y){if(LV.sheet)return;if(LV.txm){lvSmHide();LV.txm=0;return}if(lvTxTap(x,y))return;const S=$('#lvS');if(LV.tz&&LV.z<1.2&&(LV.fz||1)<1.2){const w=S.clientWidth,hh=S.clientHeight;if(x<w*.25){lvStep(1);return}if(x>w*.75){lvStep(-1);return}if(y<hh*.18){lvStep(-1);return}if(y>hh*.82){lvStep(1);return}}$('#libV').classList.toggle('lvh')}
function lvTouch(){const S=$('#lvS'),W=$('#lvW');let pn=0,p0=0,z0=1,cx=0,cy=0,k=1,sx=0,sy=0,st=0,mv=0,pan=0,lx=0,ly=0,sg=null,sp=0;
 const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY),mid=t=>[(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2];
 const sgStart=e=>{sg=null;const b=lvStageBase();if(!b)return;const r=S.getBoundingClientRect(),m=mid(e.touches);if((LV.fz||1)<=1)lvStageOn(b);sg={d:dist(e.touches)||1,z:b.z,tx:b.tx,ty:b.ty,mx:m[0]-r.left,my:m[1]-r.top};clearTimeout(LV.tp.tm);LV.tp.t=0};
 S.addEventListener('touchstart',e=>{if(!LV)return;lvAnimStop();LV.lt=Date.now();if(e.touches.length>=2&&LV.lf){if(LV.tool){LV.ign=1;lvCancelLive()}sp=0;sgStart(e)}else if(LV.tool&&e.touches.length>=2){LV.ign=1;lvCancelLive();pan=1;lx=(e.touches[0].clientX+e.touches[1].clientX)/2;ly=(e.touches[0].clientY+e.touches[1].clientY)/2}else if(e.touches.length==2&&LV.dir=='v'&&!lvFit()){pn=1;p0=dist(e.touches)||1;z0=LV.z;k=1;const r=S.getBoundingClientRect();cx=(e.touches[0].clientX+e.touches[1].clientX)/2-r.left;cy=(e.touches[0].clientY+e.touches[1].clientY)/2-r.top;W.style.transformOrigin=(S.scrollLeft+cx)+'px '+(S.scrollTop+cy)+'px';clearTimeout(LV.tp.tm);LV.tp.t=0}else if(e.touches.length==1){sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now();mv=0;if((LV.fz||1)>1&&!LV.tool){sp=1;lx=sx;ly=sy}}},{passive:true});
 S.addEventListener('touchmove',e=>{if(!LV)return;
  if(sg&&e.touches.length>=2){e.preventDefault();const m=mid(e.touches),r=S.getBoundingClientRect(),mx=m[0]-r.left,my=m[1]-r.top,z=Math.max(1,Math.min(lvZmax,sg.z*dist(e.touches)/sg.d)),f=z/sg.z;lvStageApply(z,mx-(sg.mx-sg.tx)*f,my-(sg.my-sg.ty)*f);return}
  if(sp&&e.touches.length==1&&LV.sb){e.preventDefault();const t=e.touches[0];lvStageApply(LV.sb.z,LV.sb.tx+t.clientX-lx,LV.sb.ty+t.clientY-ly);lx=t.clientX;ly=t.clientY;if(Math.hypot(t.clientX-sx,t.clientY-sy)>10)mv=1;return}
  if(pan&&e.touches.length>=2){e.preventDefault();const mx=(e.touches[0].clientX+e.touches[1].clientX)/2,my=(e.touches[0].clientY+e.touches[1].clientY)/2;S.scrollLeft-=mx-lx;S.scrollTop-=my-ly;lx=mx;ly=my;return}if(pn&&e.touches.length==2){e.preventDefault();k=Math.max(1/z0,Math.min(4/z0,dist(e.touches)/p0));W.style.transform='scale('+k+')'}else if(e.touches.length==1&&Math.hypot(e.touches[0].clientX-sx,e.touches[0].clientY-sy)>10)mv=1},{passive:false});
 S.addEventListener('touchend',e=>{if(!LV)return;LV.lt=Date.now();if(e.touches.length==0){LV.vt=null;LV.zd=0;if(sp&&mv&&LV.sb)lvStageSettle();pan=0;LV.ign=0;sp=0}
  if(sg){if(e.touches.length<2){sg=null;LV.pz=Date.now();const b=LV.sb;if(!b||b.z<1.05)lvStageReset();else{lvStageSettle();lvPadSet();if(e.touches.length==1&&!LV.tool){sp=1;lx=e.touches[0].clientX;ly=e.touches[0].clientY;mv=1}}}return}
  if(pn){if(e.touches.length<2){pn=0;W.style.transform='';W.style.transformOrigin='';lvZoomTo(z0*k,cx,cy);LV.pz=Date.now()}return}
  if(e.touches.length==0&&e.changedTouches.length==1&&!mv&&Date.now()-st<300&&Date.now()-LV.pz>400){const cm=e.target.closest&&e.target.closest('.cm');if(cm){lvCm(+cm.dataset.p,+cm.dataset.i);return}const r=S.getBoundingClientRect(),t=e.changedTouches[0];lvTapAt(t.clientX-r.left,t.clientY-r.top)}},{passive:true});
 S.addEventListener('click',e=>{if(!LV)return;const cm=e.target.closest&&e.target.closest('.cm');if(cm){lvCm(+cm.dataset.p,+cm.dataset.i);return}if(LV.tool||Date.now()-LV.lt<700)return;const r=S.getBoundingClientRect();lvTapAt(e.clientX-r.left,e.clientY-r.top)});
 S.addEventListener('pointerdown',lvPD);S.addEventListener('pointermove',lvPM);S.addEventListener('pointerup',lvPU);S.addEventListener('pointercancel',lvPU);
 S.addEventListener('wheel',e=>{if(LV)lvAnimStop();if(!LV||!e.ctrlKey)return;e.preventDefault();const r=S.getBoundingClientRect();lvZoomTo(LV.z*(e.deltaY<0?1.12:1/1.12),e.clientX-r.left,e.clientY-r.top)},{passive:false})}
function lvKey(e){if(!LV)return;const t=e.target&&e.target.tagName;if((t=='INPUT'||t=='TEXTAREA')&&e.key!='Escape')return;const k=e.key,h=LV.dir=='h';
 if(k=='Escape'){lvBack();e.preventDefault()}else if(k=='PageDown'||k==' '&&!e.shiftKey||h&&k=='ArrowLeft'){lvStep(1);e.preventDefault()}else if(k=='PageUp'||k==' '&&e.shiftKey||h&&k=='ArrowRight'){lvStep(-1);e.preventDefault()}else if(k=='Home'){lvGo(1,false);e.preventDefault()}else if(k=='End'){lvGo(LV.np,false);e.preventDefault()}else if(k=='+'||k=='='){lvZoomBy(1)}else if(k=='-'){lvZoomBy(-1)}}
function lvDir(k){if(!LV||LV.dir==k)return;LV.dir=k;lvPrefSet({dir:k});LV.z=1;LV.cur=LV.cur;lvSheet('');lvLayout()}
function lvBg(k){LV.bg=k;lvPrefSet({bg:k});const o=$('#libV');o.className=o.className.replace(/bg-\w+/,'bg-'+k);$('#lvP').innerHTML=lvSetHtml()}
function lvTz(on){if(LV){LV.tz=!!on;lvPrefSet({tz:LV.tz})}}
function lvZf(on){LV.zf=!!on;lvPrefSet({zf:LV.zf});lvZaUpd();lvNote(on?'ستظهر أسهم للتقليب عند تكبير الصفحة':'أُوقف التقليب أثناء التكبير')}
function lvZaUpd(){const a=$('#lvZa');if(!a||!LV)return;a.classList.toggle('on',!!LV.zf&&!!LV.lf&&(LV.fz||1)>1.02)}
function lvStepZ(d){const L=LV,S=$('#lvS');if(!L||!S||L.fxb||L.zfb||!L.lf||(L.fz||1)<=1.02)return;const two=lvTw(),c=two&&L.cur%2==0?L.cur-1:L.cur,t=c+(two?2*d:d);if(t<1||t>L.np){lvNote(t<1?'هذه الصفحة الأولى':'هذه آخر صفحة');return}
 const z=L.fz||1,tx=L.sb?L.sb.tx:0;L.zfb=1;S.style.transition='opacity 120ms ease';S.style.opacity='0';
 setTimeout(()=>{if(LV!==L)return;lvGo(t,false);try{lvStageZoom(z,S.clientWidth/2,0);lvStageApply(z,tx,1e9);lvStageSettle()}catch(e){dbg(e)}
  setTimeout(()=>{if(LV!==L)return;S.style.transition='opacity 170ms ease';S.style.opacity='1';setTimeout(()=>{if(LV!==L)return;S.style.transition='';S.style.opacity='';L.zfb=0},190)},40)},130);lvNote(two?'صفحة '+t+(t<L.np?'–'+(t+1):'')+' من '+L.np:'صفحة '+t+' من '+L.np)}
/* صفحة بصفحة: سحبة خفيفة تقلّب صفحة واحدة فقط (لا اندفاع عبر عدة صفحات) */
function lvSnapInit(){const S=$('#lvS');if(!S||S._sn)return;S._sn=1;let t=0,tm=0,a=null;
 S.addEventListener('touchstart',e=>{if(!LV||!LV.snap||LV.dir!='v'||LV.lf||LV.tool||(LV.z||1)>1.05)return;clearTimeout(tm);t=e.touches.length;if(t==1&&!a)a={i:LV.cur,top:S.scrollTop}},{passive:true});
 S.addEventListener('touchend',e=>{t=e.touches.length;if(t==0)tm=setTimeout(fin,140)},{passive:true});
 S.addEventListener('scroll',()=>{if(a&&!t){clearTimeout(tm);tm=setTimeout(fin,140)}},{passive:true});
 function fin(){if(!a||!LV)return;const q=a;a=null;if(!LV.snap||LV.dir!='v'||LV.lf||(LV.z||1)>1.05)return;const el=LV.els[q.i-1];if(!el)return;const h=el.offsetHeight||S.clientHeight,dy=S.scrollTop-q.top,th=h*.14;let n=q.i;if(dy>th)n=q.i+1;else if(dy<-th)n=q.i-1;n=Math.max(1,Math.min(LV.np,n));lvGo(n,true)}}
function lvSnap(on){LV.snap=!!on;lvPrefSet({snap:LV.snap});LV.z=1;lvLayout()}
async function lvWake(on){try{if(on){if(navigator.wakeLock&&LV&&!LV.wake){LV.wake=await navigator.wakeLock.request('screen');LV.wake.addEventListener('release',()=>{if(LV)LV.wake=null})}}else if(LV&&LV.wake){await LV.wake.release();LV.wake=null}}catch(e){dbg(e)}}
function lvKeep(on){LV.keep=!!on;lvPrefSet({keep:LV.keep});lvWake(LV.keep)}
/* تغيّر حجم النافذة (تدوير، نافذة عائمة/منبثقة فوق التطبيق، شريط الحالة، لوحة الإشعارات…):
   القاعدة: لا نغيّر ما يراه القارئ. نلتقط عند أول حدث: الصفحة + موضعك داخلها + التكبير ومركزه، وبعد استقرار القياس نعيدها كما كانت.
   وضع «صفحة كاملة ⇄ تمرير متواصل» لا يُبدَّل إلا إذا بقي الشرط ~1 ثانية (النافذة المنبثقة تُغيّر القياس لحظياً ثم يرجع)،
   وإن بُدِّل ثم رجع الوضع الأول نُعيد موضعه وتكبيره. مراقب بسيط يلتقط أي تغيّر فاته الحدث. */
/* لقطة موضعك داخل الصفحة تُحدَّث مع كل تمرير، وتتوقف حالما يتغيّر قياس النافذة (حدث resize يصل بعد أن يتغيّر التخطيط فلا يصلح لالتقاط الموضع وقتها) */
function lvRzSnap(){const L=LV;if(!L||L.rzp||L.lf||L.dir!='v'||!L.els||Math.abs(innerWidth-L.vw)>=2||Math.abs(innerHeight-L.vh)>=2)return;
 const S=$('#lvS'),g=L.els[L.cur-1];if(!S||!g||!g.offsetHeight)return;
 L.rzf={p:L.cur,f:(S.scrollTop+L.padT-g.offsetTop)/g.offsetHeight,x:S.scrollWidth>S.clientWidth+2?(S.scrollLeft+S.clientWidth/2)/S.scrollWidth:null}}
function lvRzCap(){const L=LV;if(!L)return;L.rzs=null;
 try{if(L.lf){const b=L.sb;if(b&&(L.fz||1)>1&&b.gr>b.gl&&b.gb>b.gt){const z=b.z;L.rzs={z,fx:((b.W/2-b.tx)/z-b.gl)/(b.gr-b.gl),fy:((b.H/2-b.ty)/z-b.gt)/(b.gb-b.gt)}}}}catch(e){dbg(e)}}
function lvRzPos(f){const L=LV,S=$('#lvS');if(!L||!S||!f||L.lf||L.dir!='v')return;const n=f.p||L.cur,g=L.els[n-1];if(!g||!g.offsetHeight)return;L.cur=n;
 S.scrollTop=Math.max(0,g.offsetTop-L.padT+f.f*g.offsetHeight);if(f.x!=null&&S.scrollWidth>S.clientWidth+2)S.scrollLeft=Math.max(0,f.x*S.scrollWidth-S.clientWidth/2)}
function lvRzZoom(zs){const L=LV;if(!L||!zs||!L.lf)return;lvRefit(0);setTimeout(()=>{if(LV!==L||!L.lf||(L.fz||1)>1)return;const b=lvStageBase();if(!b||b.gr<=b.gl||b.gb<=b.gt)return;lvStageOn(b);lvStageApply(zs.z,b.W/2-zs.z*(b.gl+zs.fx*(b.gr-b.gl)),b.H/2-zs.z*(b.gt+zs.fy*(b.gb-b.gt)));lvStageSettle();lvPadSet()},90)}
function lvRzDo(n){const L=LV;if(!L||!L.pdf){return}
 const p=L.rzp,flip=lvFit()!==L.lf;
 if(flip&&n<1){lvRz=setTimeout(()=>lvRzDo(n+1),700);return}
 L.rzp=0;const f=L.rzf,zs=L.rzs;L.rzs=null;if(f&&f.p)L.cur=f.p;else if(p)L.cur=p;
 const dw=Math.abs(innerWidth-(L.vw||0))>=2,dh=Math.abs(innerHeight-(L.vh||0))>=2;L.vw=innerWidth;L.vh=innerHeight;
 if(flip){const k=L.rzk;L.rzk={lf:L.lf,p:L.cur,f,s:zs,t:Date.now()};L.rzf=null;lvLayout();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(LV!==L)return;if(k&&k.lf===L.lf&&k.p===L.cur&&Date.now()-k.t<180000){if(k.f)lvRzPos(k.f);if(k.s)lvRzZoom(k.s)}}));return}
 if(!dw&&!dh)return;
 if(L.lf){L.rzf=null;if(L.fz>1)lvStageReset();lvPads();L.done.forEach(i=>L.stale.add(i));lvPump();if(L.cur)lvGo(L.cur,false);if(zs)lvRzZoom(zs);return}
 lvPads();if(dw){L.done.forEach(i=>L.stale.add(i));lvPump()}
 if(f){lvRzPos(f);requestAnimationFrame(()=>lvRzPos(f))}else if(p)lvGo(p,false);
 lvScroll()}
let lvRz=0;window.addEventListener('resize',()=>{lvRcDrop();if(!LV||!LV.pdf)return;if(LV.cmL){if(innerWidth==LV.cmW){lvUnscroll();return}lvKbOff();LV.taT=0}if(LV.ta||Date.now()<(LV.taT||0))return;
 if(!LV.rzp&&LV.vw!=null&&Math.abs(innerWidth-LV.vw)<2&&Math.abs(innerHeight-LV.vh)<2&&lvFit()===LV.lf)return;
 if(!LV.rzp){LV.rzp=LV.cur;lvRzCap()}
 clearTimeout(lvRz);lvRz=setTimeout(()=>lvRzDo(0),300)});
function lvRzChk(){const L=LV;if(!L||!L.pdf||L.rzp||L.ta||L.cmL||document.hidden)return;if(lvFit()!==L.lf||Math.abs(innerWidth-L.vw)>=2||Math.abs(innerHeight-L.vh)>=2)window.dispatchEvent(new Event('resize'))}
setInterval(lvRzChk,1500);window.addEventListener('focus',()=>setTimeout(lvRzChk,350));window.addEventListener('pageshow',()=>setTimeout(lvRzChk,350));window.addEventListener('orientationchange',()=>setTimeout(lvRzChk,500));
document.addEventListener('visibilitychange',()=>{if(LV&&document.visibilityState=='hidden'){try{lvTaDone()}catch(e){}lvAnFlush()}if(LV&&LV.keep&&document.visibilityState=='visible')lvWake(true);if(document.visibilityState=='visible')setTimeout(lvRzChk,350)});
function lvSave(){if(!LV)return;try{sessionStorage.setItem('qmLV',JSON.stringify({id:LV.m.id,p:LV.cur}))}catch(e){}clearTimeout(LV.st);LV.st=setTimeout(()=>{if(!LV)return;const m=LV.m;if(m.lp!=LV.cur){m.lp=LV.cur;libPut(m)}},900)}
function lvGoAsk(){if(!LV||$('#lvD')||!LV.pdf)return;const o=document.createElement('div');o.className='lvd';o.id='lvD';o.innerHTML=`<div class="lvdb"><b>اذهب إلى الصفحة</b><input id="lvGi" type="number" inputmode="numeric" min="1" max="${LV.np}" placeholder="رقم الصفحة (1-${LV.np})" onkeydown="if(event.key=='Enter')lvDOk()"><div class="row" style="gap:10px;margin-top:14px;flex-wrap:nowrap"><button type="button" class="g" style="flex:1" onclick="lvDX()">إلغاء</button><button type="button" style="flex:1" onclick="lvDOk()">انتقال</button></div></div>`;$('#libV').appendChild(o);setTimeout(()=>{const i=$('#lvGi');if(i)i.focus()},60)}
const lvDX=()=>{const d=$('#lvD');if(d)d.remove()};
function lvDOk(){const i=$('#lvGi'),n=parseInt(i&&i.value,10);lvDX();if(n>=1)lvGo(n,false)}
function lvBack(){if(LD){if(LD.find){ldFind(0);return true}ldClose();return true}if(!LV)return false;if($('#lvD')){lvDX();return true}if(LV.ed&&!LV.sheet){lvEdToggle(false);return true}if(LV.sheet){lvSheet('');return true}lvClose(true);return true}
function lvClose(){if(!LV)return;try{lvAnimStop(1)}catch(e){}try{const N=libNat();if(N){if(LV.fs&&N.immersive)N.immersive({on:false});if(LV.rot&&N.orient)N.orient({mode:'auto'})}}catch(e){}try{lvTaDone()}catch(e){}const v=LV;LV=null;try{sessionStorage.removeItem('qmLV')}catch(e){}clearTimeout(v.st);document.removeEventListener('keydown',lvKey);try{v.obs&&v.obs.disconnect();v.tobs&&v.tobs.disconnect()}catch(e){}v.els.forEach(g=>{try{g._t&&g._t.cancel()}catch(e){}try{g.querySelectorAll('canvas').forEach(c=>{c.width=c.height=0})}catch(e){}});try{v.wake&&v.wake.release()}catch(e){}
 const m=v.m;if(v.pdf){m.lp=v.cur;libPut(m)}try{v.pdf&&v.pdf.destroy()}catch(e){}const o=document.getElementById('libV');if(o)o.remove();if(tab=='lb')draw()}

function libResume(){try{const o=JSON.parse(sessionStorage.getItem('qmLV')||'null'),m=o&&o.id&&libM_(o.id);if(m&&!LV&&!LD){if(libIsDoc(m))libDocView(o.id,o.p||0);else libView(o.id,o.p)}}catch(e){dbg(e)}}
/* إعادة ضبط حجم الصفحة عند تغيّر ارتفاع الأشرطة (فتح التعديل/طيّ الشريط) كي لا تتشوّه الصفحة ولا ينزاح التحديد */
function lvRefit(d){const L=LV;if(!L)return;clearTimeout(L.rft);L.rft=setTimeout(()=>{if(LV!==L||!L.pdf||!L.lf)return;if((L.fz||1)>1){L.rfp=1;return}lvPads();const S=$('#lvS');let ch=0;
  L.els.forEach(g=>{const c=g._i&&g._i.querySelector('canvas:not(.lvtile)');if(!c||!g._r)return;const w=Math.max(50,Math.min(lvTw()?S.clientWidth/2:S.clientWidth,(S.clientHeight-L.padT-L.padB)/g._r));if(Math.abs((parseFloat(c.style.width)||0)-w)<2)return;ch=1;c.style.width=Math.round(w)+'px';const tl=g._i.querySelector('.textLayer');if(tl&&g._pw){const sc=w/g._pw;tl.style.setProperty('--scale-factor',sc);tl.style.setProperty('--total-scale-factor',sc)}if(g._i.querySelector('.lva'))lvAnRender(+g.dataset.p)});
  if(ch){L.done.forEach(i=>L.stale.add(i));lvPump()}},d==null?120:d)}
{const o=lvStageReset;lvStageReset=function(){const r=o.apply(this,arguments);if(LV&&LV.rfp){LV.rfp=0;lvRefit(60)}return r}}
function lvTheme(){if(!LV)return;lvBg(LV.bg=='night'?'orig':'night')}
function lvRot(){if(!LV)return;const M=[['auto','تدوير تلقائي'],['landscape','عرضي'],['portrait','طولي']];LV.rot=((LV.rot||0)+1)%3;const m=M[LV.rot];try{const N=libNat();if(N&&N.orient)N.orient({mode:m[0]}).catch(dbg);else if(screen.orientation&&screen.orientation.lock)screen.orientation.lock(m[0]=='auto'?'any':m[0]).catch(()=>lvNote('غير مدعوم هنا'))}catch(e){dbg(e)}lvNote(m[1])}
function lvFull(){try{const N=libNat();if(N&&N.immersive){LV.fs=!LV.fs;N.immersive({on:LV.fs}).catch(dbg);$('#libV').classList.toggle('lvh',LV.fs);lvNote(LV.fs?'ملء الشاشة':'إنهاء ملء الشاشة');return}const d=document;if(d.fullscreenElement){d.exitFullscreen()}else if(d.documentElement.requestFullscreen)d.documentElement.requestFullscreen()}catch(e){dbg(e)}}

/* ---------- متابعة الطلاب: مجموعات، طلاب بصور، إنجاز يومي، إحصاءات، مقارنات ---------- */
Object.assign(IC,{group:'<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20v-2a5 5 0 0 1 10 0v2M1.5 18.5v-1a3.5 3.5 0 0 1 4-3.4M22.5 18.5v-1a3.5 3.5 0 0 0-4-3.4"/>'});
const HQ_AYC=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
const HQ_CUM=(()=>{const c=[0];HQ_AYC.forEach(n=>c.push(c[c.length-1]+n));return c})();
const HQ_PER=[['1','اليوم'],['7','أسبوع'],['30','شهر'],['all','الكل']];
let hqV={v:'grp',g:0,s:0,per:'1',cmp:0,cg:0,rv:0,po:0,cf:'',ct:'',ek:'j'},hqFm=null,hqCr=null,hqEnt=null,hqOf=null;
const hqD=()=>(S.hq=S.hq&&Array.isArray(S.hq.g)?S.hq:{g:[]});
const hqSn=c=>String(SUR[c-1]||'').replace(/_/g,' ');
const hqGrp=id=>hqD().g.find(x=>x.id==id);
const hqStu=(g,id)=>g&&(g.st||[]).find(x=>x.id==id);
/* ----- حساب الإنجاز: صفحات وأجزاء وسور (بلا عدّ للآيات) ----- */
/* صفحات الجزء في مصحف المدينة: الأول 1-21 ثم عشرون صفحة لكل جزء والثلاثون 582-604 */
const HQ_JS=j=>j==1?1:20*(j-1)+2,HQ_JE=j=>j==30?604:20*j+1,HQ_JP=j=>HQ_JE(j)-HQ_JS(j)+1;
/* طول كل سورة بالصفحات: السور التي تبدأ في الصفحة نفسها تتقاسمها بنسبة عدد آياتها */
const HQ_SW=(()=>{const w=[];for(let i=0;i<114;){let j=i;while(j+1<114&&EXS[j+1]==EXS[i])j++;const L=(j+1<114?EXS[j+1]:605)-EXS[i];let t=0;for(let k=i;k<=j;k++)t+=HQ_AYC[k];for(let k=i;k<=j;k++)w[k]=L*HQ_AYC[k]/t;i=j+1}return w})();
const hqJl=e=>[...new Set(((e&&e.js)||[]).map(Number).filter(j=>j>=1&&j<=30))].sort((a,b)=>a-b);
const hqWhole=x=>Math.abs(x-Math.round(x))<.001;
/* السور المختارة (ss) أو النطاق القديم c..e • الصفحات المختارة نطاقات pr أو a..b القديمة */
const hqSl=e=>{if(!e)return[];if(Array.isArray(e.ss))return[...new Set(e.ss.map(Number).filter(c=>Number.isInteger(c)&&c>=1&&c<=114))].sort((a,b)=>a-b);const c=Math.max(1,Math.min(114,Math.floor(+e.c)||1)),d=Math.max(c,Math.min(114,Math.floor(+e.e)||c)),r=[];for(let i=c;i<=d;i++)r.push(i);return r};
const hqRm=r=>{const m=[];r.slice().sort((x,y)=>x[0]-y[0]).forEach(x=>{const l=m[m.length-1];if(l&&x[0]<=l[1]+1)l[1]=Math.max(l[1],x[1]);else m.push([x[0],x[1]])});return m};
const hqRg=e=>{if(!e)return[];const r=[];if(Array.isArray(e.pr)){e.pr.forEach(x=>{if(!Array.isArray(x))return;let a=Math.floor(+x[0]),b=Math.floor(+x[1]);if(!(a>=1))return;a=Math.min(604,a);if(!(b>=a))b=a;b=Math.min(604,b);r.push([a,b])})}else{const a=Math.max(1,Math.min(604,Math.floor(+e.a)||1)),b=Math.max(a,Math.min(604,Math.floor(+e.b)||a));r.push([a,b])}return hqRm(r)};
const hqRn=r=>r.reduce((t,x)=>t+x[1]-x[0]+1,0);
const hqP2R=a=>{const r=[];[...new Set(a.map(Number).filter(p=>Number.isInteger(p)&&p>=1&&p<=604))].sort((x,y)=>x-y).forEach(p=>{const l=r[r.length-1];if(l&&l[1]==p-1)l[1]=p;else r.push([p,p])});return r};
const hqR2P=r=>{const a=[];r.forEach(x=>{for(let p=x[0];p<=x[1];p++)a.push(p)});return a};
/* جزء الصفحة (حدود الأجزاء على حدود الصفحات في مصحف المدينة) */
const hqPJ=p=>p<=21?1:Math.min(30,Math.floor((p-2)/20)+1);
/* سور كل صفحة: من تبدأ فيها، وإلا السورة الممتدة عليها (بحسب صفحات بدايات السور) */
const hqSP=(()=>{const m=[];for(let p=0;p<=604;p++)m.push([]);for(let i=1;i<=114;i++){const a=EXS[i-1],n=i<114?EXS[i]:605,e=n>a?n-1:a;for(let p=a;p<=Math.min(e,604);p++)m[p].push(i)}return m})();
const hqRS=r=>{const t=new Set();r.forEach(x=>{for(let p=x[0];p<=x[1];p++)hqSP[p].forEach(c=>t.add(c))});return[...t].sort((a,b)=>a-b)};
const hqRJt=r=>{const t=new Set();r.forEach(x=>{for(let j=hqPJ(x[0]);j<=hqPJ(x[1]);j++)t.add(j)});return[...t].sort((a,b)=>a-b)};
/* الأجزاء الكاملة داخل نطاقات الصفحات */
const hqRJ=r=>{const o=[];for(let j=1;j<=30;j++)if(r.some(x=>x[0]<=HQ_JS(j)&&x[1]>=HQ_JE(j)))o.push(j);return o};
const hqEJ=e=>e.k=='j'?hqJl(e):e.k=='p'?hqRJ(hqRg(e)):[];
function hqEv(e){
 if(e.k=='p'){const r=hqRg(e);return{pg:hqRn(r),jz:hqRJ(r).length,sr:0,ap:false}}
 if(e.k=='j'){const L=hqJl(e);return{pg:L.reduce((t,j)=>t+HQ_JP(j),0),jz:L.length,sr:0,ap:false}}
 if(e.k=='s'){const L=hqSl(e);let p=0;L.forEach(c=>{p+=HQ_SW[c-1]});return{pg:p,jz:0,sr:L.length,ap:!hqWhole(p)}}
 const c=Math.max(1,Math.min(114,+e.c||1)),a=Math.max(1,+e.a||1),b=Math.max(a,Math.min(HQ_AYC[c-1],+e.b||a)),p=HQ_SW[c-1]*(b-a+1)/HQ_AYC[c-1];return{pg:p,jz:0,sr:(a==1&&b==HQ_AYC[c-1])?1:0,ap:!hqWhole(p)}}
/* الأجزاء المتتالية تُختصر: 1 - 3، 7 */
const hqJT=L=>{const r=[];L.forEach(j=>{const l=r[r.length-1];if(l&&l[1]==j-1)l[1]=j;else r.push([j,j])});return r.map(x=>x[0]==x[1]?String(x[0]):x[1]==x[0]+1?x[0]+'، '+x[1]:x[0]+' - '+x[1]).join('، ')};
/* السور: متتالية تُختصر «من أ إلى ب» */
const hqSrT=L=>{if(!L.length)return'';if(L.length==1)return'سورة '+hqSn(L[0])+' كاملة';const r=[];L.forEach(c=>{const l=r[r.length-1];if(l&&l[1]==c-1)l[1]=c;else r.push([c,c])});return'السور: '+r.map(x=>x[0]==x[1]?hqSn(x[0]):x[1]==x[0]+1?hqSn(x[0])+'، '+hqSn(x[1]):'من '+hqSn(x[0])+' إلى '+hqSn(x[1])).join('، ')};
const hqRT=r=>'ص '+r.map(x=>x[0]==x[1]?x[0]:x[0]+' - '+x[1]).join('، ');
function hqDescT(e){
 if(e.k=='p'){if(!Array.isArray(e.pr)&&e.c)return e.a==e.b?`سورة ${hqSn(e.c)} — ص ${e.a}`:`سورة ${hqSn(e.c)} — من ص ${e.a} - ${e.b}`;const r=hqRg(e),S2=hqRS(r);return hqRT(r)+(S2.length&&S2.length<=3?' — '+(S2.length==1?'سورة ':'سور ')+S2.map(hqSn).join('، '):'')}
 if(e.k=='s')return hqSrT(hqSl(e));
 if(e.k=='j'){const L=hqJl(e);return (L.length==1?'الجزء ':'الأجزاء ')+hqJT(L)}
 return e.a==e.b?`سورة ${hqSn(e.c)} — آية ${e.a}`:`سورة ${hqSn(e.c)} — من آية ${e.a} - ${e.b}`}
const hqDesc=e=>esc(hqDescT(e));
/* فلتر الإنجاز: الوضع (تسميع/مراجعة) ثم الفترة: all • عدد أيام • c (تاريخ يكتبه المعلم) • كائن {f,t} */
function hqIn(e,per){if(!!e.v!=!!hqV.rv)return false;if(per=='all')return true;if(per&&typeof per=='object')return e.d>=per.f&&e.d<=per.t;if(per=='c')return(!hqV.cf||e.d>=hqV.cf)&&(!hqV.ct||e.d<=hqV.ct);const n=+per,d=new Date();d.setDate(d.getDate()-(n-1));return e.d>=ymd(d)}
function hqGSum(g,per){const t={pg:0,jz:0,sr:0,n:0,ap:false,k:(g.st||[]).length,act:0};(g.st||[]).forEach(s=>{const x=hqSum(s,per);t.pg+=x.pg;t.jz+=x.jz;t.sr+=x.sr;t.n+=x.n;if(x.ap)t.ap=true;if(x.n)t.act++});t.avg=t.k?Math.round(t.pg/t.k*10)/10:0;return t}
const hqN=(n,ap)=>(ap?'≈ ':'')+(Math.round(Number(n)*10)/10).toLocaleString('en-US');
/* ----- أيام الدوام: من لم يسمّع اليوم + تعطيل يوم بسبب مكتوب ----- */
const HQ_DN=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],HQ_DO=[6,0,1,2,3,4,5];
const hqDaysClean=a=>[...new Set((Array.isArray(a)?a:[]).map(Number).filter(d=>Number.isInteger(d)&&d>=0&&d<=6))].sort((x,y)=>x-y);
const hqOffRec=g=>(g.off||[]).find(x=>x&&x.d==ymd(new Date()));
/* none: لم تُحدَّد الأيام • rest: اليوم ليس دواماً • off: معطّل اليوم • on: يوم دوام */
function hqDayState(g){const d=hqDaysClean(g.days);if(!d.length)return'none';if(!d.includes(new Date().getDay()))return'rest';return hqOffRec(g)?'off':'on'}
const hqHasToday=(s,td)=>(s.log||[]).some(e=>e.d==td&&!!e.v==!!hqV.rv);
const hqDaysTxt=g=>{const d=hqDaysClean(g.days);if(d.length==7)return'كل الأيام';if(d.join()=='0,1,2,3,4')return'الأحد - الخميس';return HQ_DO.filter(x=>d.includes(x)).map(x=>HQ_DN[x]).join('، ')};
const hqBadge=(s,dy,td)=>dy!='on'?'':hqHasToday(s,td)?`<span class="hqck" title="${hqW('سمّع اليوم','راجع اليوم')}">${svg('check')}</span>`:`<span class="hqnb">${svg('hourglass')}<span>${hqW('لم يسمّع','لم يراجع')}</span></span>`;
function hqDayChip(g){const dy=hqDayState(g),L=g.st||[];if(dy=='off')return `<div class="hqdc"><span class="hqnb hqoff">${svg('pause')}<span>الدوام معطّل اليوم</span></span></div>`;if(dy!='on'||!L.length)return'';const td=ymd(new Date()),N=L.filter(s=>!hqHasToday(s,td)).length;return `<div class="hqdc">${N?`<span class="hqnb">${svg('hourglass')}<span>${hqW('لم يسمّع','لم يراجع')} ${N} من ${L.length}</span></span>`:`<span class="hqnb hqdone">${svg('check')}<span>${hqW('سمّع الجميع','راجع الجميع')}</span></span>`}</div>`}
function hqDayCard(g,dy){const L=g.st||[],td=ymd(new Date()),ln=(ic,txt,btn)=>`<div class="hqdl">${svg(ic)}<span class="hqdt2">${txt}</span>${btn||''}</div>`;
 if(dy=='none')return ln('calendar','<span class="m">حدّد أيام دوام المجموعة ليظهر من لم يسمّع</span>',`<button type="button" class="g hqrb" onclick="hqGEdit(${g.id})">تحديد</button>`);
 if(dy=='rest')return ln('calendar',`<span class="m">اليوم خارج أيام الدوام • ${hqDaysTxt(g)}</span>`);
 if(dy=='off'){const o=hqOffRec(g);return ln('pause',`<span class="m"><b>الدوام معطّل اليوم</b>${o.r?' — '+esc(o.r):''}</span>`,`<button type="button" class="g hqrb" onclick="hqOffUndo(${g.id})">إلغاء التعطيل</button>`)}
 const N=L.filter(s=>!hqHasToday(s,td)).length;
 return ln('calendar',`<span class="m">${L.length?(N?`${hqW('سمّع','راجع')} ${L.length-N} من ${L.length} • ${hqW('لم يسمّع','لم يراجع')} ${N}`:hqW('سمّع جميع الطلاب','راجع جميع الطلاب')):'أضف طلاباً ليظهر من لم يسمّع'}</span>`,`<button type="button" class="hqdm" onclick="hqOffOpen(${g.id})" aria-label="تعطيل دوام اليوم" title="تعطيل دوام اليوم">${svg('pause')}</button>`)}
function hqOffOpen(gid){const g=hqGrp(gid);if(!g)return;hqOf={gid,r:''};hqOffSheet()}
function hqOffSheet(){const P=hqOf,g=P&&hqGrp(P.gid);if(!g){$('#sh').innerHTML='';return}
 $('#sh').innerHTML=shW(`<b>تعطيل دوام اليوم</b><div class="m" style="margin:4px 0 8px">${esc(g.n)} • ${HQ_DN[new Date().getDay()]} ${hqLtr(ymd(new Date()))}</div><div class="m">سبب التعطيل (مطلوب)</div><textarea id="hqor" rows="3" maxlength="200" placeholder="مثال: ظرف طارئ، إجازة رسمية، انشغال المعلم" style="width:100%;box-sizing:border-box;line-height:1.8;font-size:14px" oninput="hqOf.r=this.value">${esc(P.r)}</textarea><div class="m" style="margin:2px 0 6px">لن يظهر «لم يسمّع» لأي طالب في المجموعة اليوم، ويمكنك إلغاء التعطيل متى شئت.</div><button type="button" onclick="hqOffSave()">تعطيل اليوم</button><button type="button" class="g" onclick="hqOf=null;$('#sh').innerHTML=''">إلغاء</button>`)}
function hqOffSave(){const P=hqOf,g=P&&hqGrp(P.gid);if(!g)return;const ta=$('#hqor');if(ta)P.r=ta.value;const r=(P.r||'').trim();if(!r){toast('اكتب سبب التعطيل');if(ta)ta.focus();return}
 const td=ymd(new Date()),c=new Date();c.setDate(c.getDate()-120);g.off=(g.off||[]).filter(x=>x&&x.d!=td&&x.d>=ymd(c));g.off.push({d:td,r:r.slice(0,200)});hqOf=null;save();$('#sh').innerHTML='';toast('تم تعطيل دوام اليوم');draw()}
function hqOffUndo(gid){const g=hqGrp(gid);if(!g)return;const td=ymd(new Date());g.off=(g.off||[]).filter(x=>x&&x.d!=td);save();toast('أُلغي التعطيل');draw()}
/* ----- مكوّنات العرض ----- */
const hqAv=(s,c)=>`<span class="hqa ${c||''}">${s&&s.im?`<img src="${esc(s.im)}" alt="">`:esc(((s&&s.n)||'?').trim().charAt(0)||'?')}</span>`;
const hqGAv=(g,c)=>g&&g.im?`<span class="hqa ${c||''}"><img src="${esc(g.im)}" alt=""></span>`:`<span class="hqgi">${svg('group')}</span>`;
const hqMedal=i=>i<3?`<span class="hqrk hqmd m${i+1}">${svg('medal')}</span>`:`<span class="hqrk">${i+1}</span>`;
/* وضع المراجعة: نفس الصفحات بصياغة المراجعة */
const hqW=(a,b)=>hqV.rv?b:a;
const hqLb=(n,k)=>S.lang=='en'?({p:['page','pages'],j:['juz','juz'],s:['full surah','full surahs'],n:['session','sessions']}[k][+n==1?0:1]):({p:'صفحة',j:'جزء',s:'سورة كاملة',n:'جلسة'}[k]);
/* تصدير بالإنجليزية: بيانات المستخدم (أسماء/ملاحظات) تُحجَز برموز خاصة كي لا تُترجم، ثم تُترجم القوالب فقط */
let hqUq=[];const hqU=x=>S.lang=='en'?(hqUq.push(String(x)),'\uE000'+(hqUq.length-1)+'\uE001'):x,hqFin=t=>{if(S.lang!='en')return t;const q=hqUq;hqUq=[];return trs(t).replace(/\uE000(\d+)\uE001/g,(m,i)=>q[i]!==undefined?q[i]:'')},hqDir=()=>S.lang=='en'?'ltr':'rtl',hqT=(a,b)=>S.lang=='en'?b:a;
const hqCdt=(w,v)=>`<input type="date" value="${esc(v)}" max="${ymd(new Date())}" onchange="hqCd('${w}',this.value)">`;
/* شريط الفترة: صف واحد هادئ (اليوم • أسبوع • شهر • الكل • أخرى). زر المراجعة يظهر فقط خارج المجموعة (الرئيسية والمقارنات) */
const hqRvBtn=()=>`<button type="button" class="hqrv ${hqV.rv?'on':'g'}" onclick="hqRvT()" aria-pressed="${hqV.rv?'true':'false'}">${svg('repeat')}<span>المراجعة</span></button>`;
const hqPerBar=mode=>{
 if(mode=='rv')return `<div class="hqpb">${hqRvBtn()}</div>`;
 return `<div class="hqch hqpc">${[...HQ_PER,['c','أخرى']].map(([k,t])=>`<button type="button" class="${hqV.per==k?'on':'g'}" onclick="hqPSet('${k}')">${t}</button>`).join('')}</div>`
 +(hqV.per=='c'?`<div class="hqcd"><label><span class="m">من</span>${hqCdt('f',hqV.cf)}</label><label><span class="m">إلى</span>${hqCdt('t',hqV.ct)}</label></div>`:'')};
function hqPSet(k){hqV.per=k;hqV.po=0;if(k=='c'&&!hqV.cf&&!hqV.ct){const d=new Date();hqV.ct=ymd(d);d.setDate(d.getDate()-6);hqV.cf=ymd(d)}draw()}
function hqCd(w,v){if(!/^\d{4}-\d{2}-\d{2}$/.test(v||''))return;if(w=='f'){hqV.cf=v;if(hqV.ct&&hqV.ct<v)hqV.ct=v}else{hqV.ct=v;if(hqV.cf&&hqV.cf>v)hqV.cf=v}draw()}
function hqRvT(){hqV.rv=hqV.rv?0:1;draw()}
const hqHead=(t,back,act)=>`<div class="row sp" style="padding:4px 14px;flex-wrap:nowrap"><span class="hqht"><b style="font-size:17px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t}</b>${hqV.rv?`<span class="hqtag">مراجعة</span>`:''}</span><span class="row hqhd" style="gap:8px;flex-wrap:nowrap;flex:none">${act||''}<button type="button" class="g" style="padding:4px 12px" onclick="${back}">رجوع</button></span></div>`;
function hqPage(){
 if(hqV.v=='s'){const g=hqGrp(hqV.g),s=hqStu(g,hqV.s);if(g&&s)return hqStudent(g,s);hqV.v='g'}
 if(hqV.v=='g'){const g=hqGrp(hqV.g);if(g)return hqGroup(g);hqV.v='grp'}
 return hqHome()}
function hqBack(){if(tab!='hq')return false;if(hqV.v=='s'){hqV.v='g';draw();return true}if(hqV.v=='g'){hqV.v='grp';draw();return true}if(hqV.cmp&&hqV.cg){hqV.cg=0;draw();return true}if(hqV.cmp){hqV.cmp=0;draw();return true}return false}
function hqOpenG(id){hqV.v='g';hqV.g=id;hqV.gt='st';hqV.per='1';hqV.po=0;draw();window.scrollTo(0,0)}
function hqHome(){const D=hqD(),tabs=`<div class="hqch" style="margin:6px 14px"><button type="button" class="${hqV.cmp?'':'on'}" onclick="hqV.cmp=0;draw()">المجموعات</button><button type="button" class="${hqV.cmp?'on':''}" onclick="hqV.cmp=1;hqV.cg=0;hqV.per='7';hqV.po=0;draw()">مقارنات</button></div>`;
 return hqHead('متابعة الطلاب',"go('home')",hqV.cmp?'':(D.g.length?hqARIc(0,0)+hqXIc(0,0):'')+'<button type="button" style="padding:4px 12px" onclick="hqGNew()">+ مجموعة</button>')+tabs+(hqV.cmp?hqCmp():hiCard()+hqPerBar('rv')+hqList(D))}
function hqList(D){if(!D.g.length)return `<div class="c" style="text-align:center"><div class="m" style="margin:6px 0 12px">لا توجد مجموعات بعد. أنشئ مجموعة (مثل «النسور» أو «الصقور») ثم أضف طلابها.</div><button type="button" onclick="hqGNew()">+ إنشاء أول مجموعة</button></div>`;
 return D.g.map(g=>{const t=hqGSum(g,'all');return `<div class="c hqg" onclick="hqOpenG(${g.id})"><div class="row sp" style="flex-wrap:nowrap"><span class="row" style="gap:10px;flex-wrap:nowrap;min-width:0">${hqGAv(g)}<span style="min-width:0"><b>${esc(g.n)}</b><div class="m">${hqSJ(t.k)} • ${hqN(t.pg,t.ap)} صفحة</div>${hqDayChip(g)}</span></span><span class="ch">${svg('chev')}</span></div></div>`}).join('')}
/* ----- مجموعات: إضافة وتعديل ----- */
function hqGNew(){hqFm={grp:1,id:0,n:'',im:'',days:[],wa:''};hqGSheet()}
function hqGEdit(id){const g=hqGrp(id);if(!g)return;hqFm={grp:1,id,n:g.n,im:g.im||'',days:hqDaysClean(g.days),wa:g.wa||''};hqGSheet()}
function hqShBack(){if(hqFm&&hqFm.grp)hqGSheet();else hqSSheet()}
function hqGSheet(){const F=hqFm;$('#sh').innerHTML=shW(`<b>${F.id?'تعديل المجموعة':'مجموعة جديدة'}</b><div class="row" style="gap:12px;flex-wrap:nowrap;margin:8px 0">${F.im?hqAv({n:F.n,im:F.im},'big'):`<span class="hqgi" style="width:72px;height:72px;border-radius:50%">${svg('group')}</span>`}<span class="row" style="gap:8px"><button type="button" class="g" style="padding:6px 12px" onclick="$('#hqf').click()">${F.im?'تغيير الصورة':'إضافة صورة'}</button>${F.im?`<button type="button" class="g" style="padding:6px 12px" onclick="hqCropOpen(hqFm.im)">قص/تعديل</button><button type="button" class="g" style="padding:6px 12px;color:var(--bad)" onclick="hqFm.im='';hqGSheet()">إزالة</button>`:''}</span></div><input id="hqf" type="file" accept="image/*" style="display:none" onchange="hqPick(this)"><input id="hqgn" value="${esc(F.n)}" placeholder="اسم المجموعة (مثل: النسور)" maxlength="40" oninput="hqFm.n=this.value"><div class="m" style="margin-top:10px">${svg('link')} ${hqT('رابط مجموعة الواتساب (اختياري)','WhatsApp group link (optional)')}</div><input id="hqgw" type="url" dir="ltr" value="${esc(F.wa||'')}" placeholder="https://chat.whatsapp.com/…" oninput="hqFm.wa=this.value" autocomplete="off"><div class="m" style="font-size:12px">${hqT('يُستعمل لإرسال تقرير المجموعة إلى مجموعة الواتساب.','Used to send the group report to the WhatsApp group.')}</div><div class="m" style="margin-top:10px">أيام الدوام (اختياري)</div><div class="m" style="font-size:12px">في هذه الأيام يظهر بجانب كل طالب لم يسمّع «لم يسمّع».</div><div class="hqdg">${HQ_DO.map(d=>`<button type="button" class="${(F.days||[]).includes(d)?'on':'g'}" data-d="${d}" onclick="hqDayT(${d})">${HQ_DN[d]}</button>`).join('')}</div><div class="row" style="gap:8px;margin-bottom:6px"><button type="button" class="g hqrb" onclick="hqDaySet([0,1,2,3,4])">الأحد - الخميس</button><button type="button" class="g hqrb" onclick="hqDaySet([])">مسح الأيام</button></div><button type="button" onclick="hqGSave()">حفظ</button>${F.id?`<button type="button" class="r" onclick="hqGDel(${F.id})">حذف المجموعة</button>`:''}<button type="button" class="g" onclick="hqFm=null;$('#sh').innerHTML=''">إلغاء</button>`)}
function hqGSave(){const F=hqFm;if(!F)return;const n=(F.n||'').trim();if(!n){toast('اكتب اسم المجموعة');return}const D=hqD();const dys=hqDaysClean(F.days),wa=hqWaLink(F.wa);if(wa===null){toast('رابط واتساب غير صالح — الصق رابط الدعوة (chat.whatsapp.com/…)');return}if(F.id){const g=hqGrp(F.id);if(g){g.n=n;g.im=F.im||'';g.days=dys;if(wa)g.wa=wa;else delete g.wa}}else{const g={id:S.id++,n,im:F.im||'',st:[],days:dys};if(wa)g.wa=wa;D.g.push(g)}hqFm=null;save();$('#sh').innerHTML='';draw()}
function hqDayT(d){const F=hqFm;if(!F)return;const a=hqDaysClean(F.days),i=a.indexOf(d);if(i<0)a.push(d);else a.splice(i,1);F.days=hqDaysClean(a);hqDayUi()}
function hqDaySet(a){const F=hqFm;if(!F)return;F.days=hqDaysClean(a);hqDayUi()}
function hqDayUi(){const a=hqDaysClean(hqFm&&hqFm.days);document.querySelectorAll('.hqdg button').forEach(b=>{b.className=a.includes(+b.dataset.d)?'on':'g'})}
function hqGDel(id){const g=hqGrp(id);if(!g)return;ask(`حذف مجموعة «${g.n}» مع كل طلابها وإنجازاتهم؟`,()=>{const D=hqD();D.g=D.g.filter(x=>x.id!=id);hqV.v='grp';save();$('#sh').innerHTML='';draw()},'نعم، احذف')}
/* ----- طلاب: إضافة وتعديل مع صورة ----- */
function hqSNew(gid){hqFm={gid,id:0,n:'',im:'',f:0,ph:''};hqSSheet()}
function hqSEdit(gid,sid){const s=hqStu(hqGrp(gid),sid);if(!s)return;hqFm={gid,id:sid,n:s.n,im:s.im||'',f:s.f?1:0,ph:s.ph||''};hqSSheet()}
function hqSSheet(){const F=hqFm;$('#sh').innerHTML=shW(`<b>${F.id?'تعديل الطالب':'طالب جديد'}</b><div class="row" style="gap:12px;flex-wrap:nowrap;margin:8px 0">${hqAv({n:F.n,im:F.im},'big')}<span class="row" style="gap:8px"><button type="button" class="g" style="padding:6px 12px" onclick="$('#hqf').click()">${F.im?'تغيير الصورة':'إضافة صورة'}</button>${F.im?`<button type="button" class="g" style="padding:6px 12px" onclick="hqCropOpen(hqFm.im)">قص/تعديل</button><button type="button" class="g" style="padding:6px 12px;color:var(--bad)" onclick="hqFm.im='';hqSSheet()">إزالة</button>`:''}</span></div><input id="hqf" type="file" accept="image/*" style="display:none" onchange="hqPick(this)"><input id="hqsn" value="${esc(F.n)}" placeholder="اسم الطالب" maxlength="60" oninput="hqFm.n=this.value"><div class="m" style="margin-top:8px">النوع (لصياغة رسائل أولياء الأمور)</div><div class="hqch hqxc" style="padding:4px 0;grid-template-columns:1fr 1fr"><button type="button" class="${F.f?'g':'on'}" onclick="hqFm.f=0;hqSSheet()">طالب</button><button type="button" class="${F.f?'on':'g'}" onclick="hqFm.f=1;hqSSheet()">طالبة</button></div><div class="m" style="margin-top:8px">رقم ولي الأمر (واتساب) — اختياري</div><input id="hqsp" type="tel" inputmode="tel" dir="ltr" value="${esc(F.ph||'')}" placeholder="962791234567 أو 0791234567" oninput="hqFm.ph=this.value"><button type="button" onclick="hqSSave()">حفظ</button>${F.id?`<button type="button" class="r" onclick="hqSDel()">حذف الطالب</button>`:''}<button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button>`)}
function hqSSave(){const F=hqFm,n=(F.n||'').trim();if(!n){toast('اكتب اسم الطالب');return}const g=hqGrp(F.gid);if(!g)return;if(F.id){const s=hqStu(g,F.id);if(s){s.n=n;s.im=F.im||'';s.f=F.f?1:0;s.ph=hqPhone(F.ph||'')}}else{(g.st=g.st||[]).push({id:S.id++,n,im:F.im||'',f:F.f?1:0,ph:hqPhone(F.ph||''),log:[]})}save();$('#sh').innerHTML='';hqFm=null;draw()}
function hqSDel(){const F=hqFm,g=hqGrp(F.gid),s=hqStu(g,F.id);if(!s)return;ask(`حذف الطالب «${s.n}» مع كل إنجازاته؟`,()=>{g.st=g.st.filter(x=>x.id!=F.id);hqV.v='g';hqFm=null;save();$('#sh').innerHTML='';draw()},'نعم، احذف')}
/* ----- قص الصورة: سحب + تكبير ----- */
function hqPick(inp){const f=inp.files[0];inp.value='';if(!f)return;const rd=new FileReader();rd.onload=()=>hqCropOpen(rd.result);rd.readAsDataURL(f)}
function hqCropOpen(src){if(!src)return;const im=new Image();im.onerror=()=>toast('تعذّر فتح الصورة');im.onload=()=>{const V=260,mn=V/Math.min(im.width,im.height);hqCr={im,V,mn,z:mn,x:(V-im.width*mn)/2,y:(V-im.height*mn)/2,px:0,py:0,dr:0};
 $('#sh').innerHTML=shW(`<b>قص الصورة</b><div class="m" style="margin:4px 0">اسحب الصورة لتحريكها وكبّر بالشريط</div><div style="display:flex;justify-content:center"><canvas id="hqcv" width="${V*2}" height="${V*2}" style="width:${V}px;height:${V}px;border-radius:50%;touch-action:none;background:#000;max-width:100%"></canvas></div><input id="hqz" type="range" min="100" max="400" value="100" style="width:100%;margin:10px 0" oninput="hqZoom(this.value/100)"><button type="button" onclick="hqCropOk()">تم</button><button type="button" class="g" onclick="hqShBack()">إلغاء</button>`);
 const cv=$('#hqcv');cv.onpointerdown=e=>{hqCr.dr=1;hqCr.px=e.clientX;hqCr.py=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(_){}};cv.onpointermove=e=>{if(!hqCr||!hqCr.dr)return;const k=hqCr.V/cv.getBoundingClientRect().width;hqCr.x+=(e.clientX-hqCr.px)*k;hqCr.y+=(e.clientY-hqCr.py)*k;hqCr.px=e.clientX;hqCr.py=e.clientY;hqCrDraw()};cv.onpointerup=cv.onpointercancel=()=>{if(hqCr)hqCr.dr=0};hqCrDraw()};im.src=src}
function hqCrDraw(){const C=hqCr,cv=$('#hqcv');if(!C||!cv)return;const w=C.im.width*C.z,h=C.im.height*C.z;C.x=Math.min(0,Math.max(C.V-w,C.x));C.y=Math.min(0,Math.max(C.V-h,C.y));const x=cv.getContext('2d'),k=cv.width/C.V;x.fillStyle='#000';x.fillRect(0,0,cv.width,cv.height);x.drawImage(C.im,C.x*k,C.y*k,w*k,h*k)}
function hqZoom(m){const C=hqCr;if(!C)return;const z=C.mn*m,c=C.V/2,r=z/C.z;C.x=c-(c-C.x)*r;C.y=c-(c-C.y)*r;C.z=z;hqCrDraw()}
function hqCropOk(){const C=hqCr;if(!C||!hqFm)return;const o=document.createElement('canvas'),Z=256;o.width=o.height=Z;const k=Z/C.V;o.getContext('2d').drawImage(C.im,C.x*k,C.y*k,C.im.width*C.z*k,C.im.height*C.z*k);hqFm.im=o.toDataURL('image/jpeg',.82);hqCr=null;hqShBack()}
/* ----- تسجيل الإنجاز: جزء | سورة | صفحة | آية ----- */
const HQ_EK=[['j','جزء'],['s','سورة'],['p','صفحة'],['a','آية']],HQ_SK={j:'js',s:'ss',p:'ps'},HQ_SMX={j:30,s:114,p:604};
const hqNm=t=>String(t||'').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[ً-ٰٟـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/_/g,' ').trim();
/* سور تبدأ في كل صفحة (لتسمية الصفحات في القائمة) */
const hqPS=(()=>{const m={};EXS.forEach((p,i)=>{(m[p]=m[p]||[]).push(i+1)});return m})();
/* الإدخال الصالح للحفظ، أو null */
const hqEntMsg=E=>E.k=='a'?'تحقق من أرقام الآيات (من ≤ إلى، وضمن عدد آيات السورة)':({j:'لم تحدّد أي جزء بعد',s:'لم تحدّد أي سورة بعد',p:'لم تحدّد أي صفحة بعد'})[E.k];
const hqHint=k=>({j:'اضغط على الجزء لتحديده أو إلغائه',s:'اضغط على السورة لتحديدها أو إلغائها',p:'اضغط على الصفحة لتحديدها أو إلغائها'})[k];
function hqGridUi(E){const k=E.k,tools=`<div class="hqtl"><div class="hqch"><button type="button" id="hqm0" class="on" onclick="hqRmT(0)">فردي</button><button type="button" id="hqm1" class="g" onclick="hqRmT(1)">نطاق</button></div><span class="hqtx"><button type="button" class="g hqrb" onclick="hqGAll()">تحديد الكل</button><button type="button" class="g hqrb" onclick="hqGClr()">مسح</button></span></div><div id="hqhint" class="m hqhint"></div>`;
 if(k=='j')return tools+`<div class="hqjg" id="hqgr" onclick="hqGt(event)">${[...Array(30)].map((_,i)=>{const z=E.jz&&E.jz[i+1];return `<button type="button" class="g${z&&z.d?' pp':''}${z&&z.r==0?' dn':''}"${z&&z.d?` style="--p:${hqPct(z.d,z.t)}"`:''} data-i="${i+1}">${i+1}</button>`}).join('')}</div>`;
 if(k=='s')return `<input id="hqsq" type="search" placeholder="ابحث عن سورة…" oninput="hqSq(this.value)" autocomplete="off">`+tools+`<div class="hqgs" id="hqgs"><div class="hqsg" id="hqgr" onclick="hqGt(event)">${SUR.map((_,i)=>`<button type="button" class="g" data-i="${i+1}" data-n="${esc(hqNm(hqSn(i+1)))}"><i>${i+1}</i><span>${esc(hqSn(i+1))}</span></button>`).join('')}</div></div>`;
 let g='';for(let j=1;j<=30;j++){const z=E.jz&&E.jz[j];g+=`<div class="hqgh"><b>الجزء ${j}</b>${z&&z.d?`<span class="m hzgp">${z.r?hqT('أنجز '+z.d+'/'+z.t,'Done '+z.d+'/'+z.t):hqT('مكتمل','Complete')}</span>`:''}<span class="hqtx">${z&&z.d&&z.r?`<button type="button" class="g hqrb" data-jzr="${j}">${hqT('المتبقي','What is left')}</button>`:''}<button type="button" class="g hqrb" data-jz="${j}">تحديد الجزء</button></span></div><div class="hqpg">`;for(let p=HQ_JS(j);p<=HQ_JE(j);p++){const st=hqPS[p];g+=`<button type="button" class="g${E.cv&&E.cv[p]?' dn':''}" data-i="${p}"><b>${p}</b>${st?`<small>${esc(hqSn(st[0]))}${st.length>1?' +':''}</small>`:''}</button>`}g+='</div>'}
 return `<div class="row hqra" style="gap:6px;flex-wrap:nowrap;align-items:center"><input id="hqra" type="number" inputmode="numeric" min="1" max="604" placeholder="من صفحة"><input id="hqrz" type="number" inputmode="numeric" min="1" max="604" placeholder="إلى صفحة"><button type="button" class="g hqrb" onclick="hqRAdd()">إضافة النطاق</button></div>`+tools+`<div class="hqgs" id="hqgs"><div id="hqgr" onclick="hqGt(event)">${g}</div></div>`}
function hqEk(k){const E=hqEnt;if(!E)return;E.k=k;E.rm=0;E.an=0;hqV.ek=k;hqEntSheet()}
function hqEs(c){const E=hqEnt;if(!E)return;const N=HQ_AYC[c-1]||1;E.c=c;E.a=Math.min(Math.max(1,E.a),N);E.b=Math.min(Math.max(E.a,E.b),N);hqEntSheet()}
function hqAWhole(){const E=hqEnt;if(!E)return;E.a=1;E.b=HQ_AYC[E.c-1]||1;hqEntSheet()}
function hqEf(f,v){const E=hqEnt;if(!E)return;E[f]=Math.floor(+v)||0;hqPrev()}
/* تحديد من القائمة: فردي أو نطاق (اضغط البداية ثم النهاية) */
function hqRmT(m){const E=hqEnt;if(!E)return;E.rm=m?1:0;E.an=0;hqSelUi()}
function hqSq(v){const q=hqNm(v);document.querySelectorAll('#hqgr [data-i]').forEach(b=>{b.hidden=!!q&&!((b.dataset.n||'').includes(q)||b.dataset.i==q)})}
function hqRAdd(){const E=hqEnt;if(!E||E.k!='p')return;const A=$('#hqra'),B=$('#hqrz');if(!A||!B)return;if(A.value===''){toast('اكتب رقم صفحة البداية');A.focus();return}
 const a=Math.floor(+A.value),b=B.value===''?a:Math.floor(+B.value);if(!(a>=1&&a<=604&&b>=1&&b<=604)){toast('أرقام الصفحات من 1 إلى 604');return}if(a>b){toast('صفحة البداية أكبر من صفحة النهاية');return}
 const set=new Set(E.ps);for(let p=a;p<=b;p++)set.add(p);E.ps=[...set].sort((x,y)=>x-y);A.value='';B.value='';hqSelUi();hqScr(a)}
const hqSnL=L=>L.slice(0,6).map(hqSn).join('، ')+(L.length>6?' (+'+(L.length-6)+')':'');
function hqEntSave(){const E=hqEnt;if(!E)return;const o=hqEntObj(E);if(!o){toast(hqEntMsg(E));return}const s=hqStu(hqGrp(E.gid),E.sid);if(!s)return;
 if(hqAtAbs(hqGrp(E.gid),E.sid,E.d||ymd(new Date()))){toast(hqT('الطالب غائب في هذا التاريخ — لا يمكن تسجيل إنجاز له','The student is absent on this date — cannot log a session'));hqAbUi();return}
 o.id=E.id||S.id++;o.d=E.d||ymd(new Date());if(E.v)o.v=1;s.log=s.log||[];
 if(E.id){const i=s.log.findIndex(x=>x.id==E.id);if(i>=0)s.log[i]=o;else s.log.push(o)}else s.log.push(o);
 hqV.ek=E.k;hqEnt=null;save();$('#sh').innerHTML='';toast(E.v?'تم حفظ المراجعة':'تم حفظ الإنجاز');draw()}
function hqEntDel(gid,sid,id){const s=hqStu(hqGrp(gid),sid);if(!s)return;ask(hqW('حذف هذا الإنجاز؟','حذف هذه المراجعة؟'),()=>{s.log=(s.log||[]).filter(x=>x.id!=id);save();$('#sh').innerHTML='';draw()},'نعم، احذف')}

/* ----- تفاصيل السور الكاملة / الصفحات المنجزة ----- */
/* ----- تصدير تقرير الطلاب: نص أو PDF، لمجموعة كاملة أو طالب، بعدد أيام يحدّده المعلم ----- */
const HQ_XD=[[1,'اليوم'],[2,'يومان'],[7,'أسبوع'],[14,'أسبوعان'],[30,'شهر']];
let hqX=null;
const hqLtr=d=>`<bdi dir="ltr" style="white-space:nowrap">${d}</bdi>`,hqJ=n=>n==1?'جلسة واحدة':n==2?'جلستان':n<=10?n+' جلسات':n+' جلسة',hqGJ=n=>n==1?'مجموعة واحدة':n==2?'مجموعتان':n<=10?n+' مجموعات':n+' مجموعة',hqZ=n=>n==1?'جزء واحد':n==2?'جزءان':n<=10?n+' أجزاء':n+' جزءاً',hqSJ=n=>n==1?'طالب واحد':n==2?'طالبان':n<=10?n+' طلاب':n+' طالباً';
/* زر التصدير: أيقونة صغيرة هادئة داخل بطاقة التعريف (لا زر عريض) */
const hqXIc=(gid,sid)=>`<button type="button" class="hqxi" onclick="hqXOpen(${gid||0},${sid||0})" aria-label="تصدير تقرير" title="تصدير تقرير">${svg('download')}</button>`;
const hqXRg=()=>hqV.per=='c'&&!!hqV.cf&&!!hqV.ct&&hqV.cf<=hqV.ct;
const hqXT=()=>hqV.rv?'تقرير مراجعة الطلاب':'تقرير متابعة الطلاب';
function hqXOpen(gid,sid){const p=+hqV.per;hqX={gid:gid||0,sid:sid||0,days:p>0?p:7,cu:0,rg:hqXRg()?1:0};hqXSheet()}
const hqXN=()=>Math.max(1,Math.min(3650,Math.floor(+hqX.days)||1));
const hqXLbl=(n,rg)=>rg?'فترة محددة':n==1?'اليوم':n==2?'آخر يومين':n==7?'آخر أسبوع':n==14?'آخر أسبوعين':n==30?'آخر شهر':'آخر '+n+' يوماً';
function hqXData(){const X=hqX;if(!X)return null;const rg=!!X.rg&&hqXRg(),n=rg?Math.round((Date.parse(hqV.ct)-Date.parse(hqV.cf))/864e5)+1:hqXN(),d0=new Date();d0.setDate(d0.getDate()-(n-1));const from=rg?hqV.cf:ymd(d0),to=rg?hqV.ct:ymd(new Date()),per=rg?{f:from,t:to}:n;
 const mk=(g,sid)=>{const sts=(sid?[hqStu(g,sid)].filter(Boolean):(g.st||[])).map(s=>({s,L:(s.log||[]).filter(e=>hqIn(e,per)).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.id-b.id),t:hqSum(s,per)})),T={jz:0,pg:0,sr:0,n:0,ap:false,act:0};
  sts.forEach(x=>{T.jz+=x.t.jz;T.pg+=x.t.pg;T.sr+=x.t.sr;T.n+=x.t.n;if(x.t.ap)T.ap=true;if(x.t.n)T.act++});
  return{g,n,from,to,sts,T,one:!!sid,rg}};
 if(!X.gid){const G=hqD().g.map(g=>mk(g,0));if(!G.length)return null;const T={jz:0,pg:0,sr:0,n:0,ap:false,act:0};G.forEach(x=>{T.jz+=x.T.jz;T.pg+=x.T.pg;T.sr+=x.T.sr;T.n+=x.T.n;T.act+=x.T.act;if(x.T.ap)T.ap=true});
  return{all:true,G,g:{n:'كل المجموعات'},n,from,to,sts:G.reduce((a,x)=>a.concat(x.sts),[]),T,one:false,rg}}
 const g=hqGrp(X.gid);return g?mk(g,X.sid):null}
function hqXSheet(){const X=hqX,all=!X.gid,g=all?null:hqGrp(X.gid);if(!all&&!g){$('#sh').innerHTML='';return}const G=hqD().g,n=hqXN(),pre=HQ_XD.some(x=>x[0]==n),rgOk=hqXRg(),rg=!!X.rg&&rgOk,
 chips=(rgOk?`<button type="button" class="${rg?'on':'g'}" onclick="hqX.rg=1;hqXSheet()">الفترة المحددة</button>`:'')+HQ_XD.map(([d,t])=>`<button type="button" class="${!rg&&!X.cu&&n==d?'on':'g'}" onclick="hqX.days=${d};hqX.cu=0;hqX.rg=0;hqXSheet()">${t}</button>`).join('')+`<button type="button" class="${!rg&&(X.cu||!pre)?'on':'g'}" onclick="hqX.cu=1;hqX.rg=0;hqXSheet();setTimeout(()=>{const i=$('#hqxd');if(i){i.focus();i.select()}},50)">غير ذلك</button>`;
 $('#sh').innerHTML=shW(`<b>${hqW('تصدير تقرير الطلاب','تصدير تقرير المراجعة')}</b>
<div class="m" style="margin-top:6px">المجموعة</div><select onchange="hqX.gid=+this.value;hqX.sid=0;hqXSheet()"><option value="0" ${all?'selected':''}>كل المجموعات (${G.length})</option>${G.map(q=>`<option value="${q.id}" ${X.gid==q.id?'selected':''}>${esc(q.n)}</option>`).join('')}</select>
${all?'':`<div class="m" style="margin-top:8px">الطلاب</div><select onchange="hqX.sid=+this.value;hqXPrev()"><option value="0" ${X.sid?'':'selected'}>كل طلاب المجموعة (${(g.st||[]).length})</option>${(g.st||[]).map(s=>`<option value="${s.id}" ${X.sid==s.id?'selected':''}>${esc(s.n)}</option>`).join('')}</select>`}
<div class="m" style="margin-top:8px">الفترة</div><div class="hqch hqxc">${chips}</div>
${!rg&&(X.cu||!pre)?`<div class="row" style="gap:8px;flex-wrap:nowrap;align-items:center;margin:6px 0"><span class="m" style="white-space:nowrap">آخر</span><input id="hqxd" type="number" inputmode="numeric" min="1" max="3650" value="${n}" style="flex:1;margin:0" oninput="hqX.days=this.value;hqXPrev()"><span class="m" style="white-space:nowrap">يوم</span></div>`:''}
<div id="hqxp" class="c hqpv"></div>
<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:4px"><button type="button" style="flex:1;min-width:120px" onclick="hqXGo('pdf')">${svg('file')} PDF</button><button type="button" class="g" style="flex:1;min-width:120px" onclick="hqXGo('copy')">${svg('copy')} نسخ كنص</button><button type="button" class="g" style="flex:1;min-width:120px" onclick="hqXGo('txt')">${svg('share')} مشاركة ملف نصي</button></div>
<button type="button" class="g" onclick="$('#sh').innerHTML=''">إغلاق</button>`);hqXPrev()}
function hqXPrev(){const p=$('#hqxp'),D=hqXData();if(!p||!D)return;const k=D.sts.length;
 p.innerHTML=`<b>${hqXLbl(D.n,D.rg)}</b><div class="m">من ${hqLtr(D.from)} إلى ${hqLtr(D.to)}</div><div class="m">${D.all?hqGJ(D.G.length)+' • ':''}${D.one?esc(D.sts[0]?D.sts[0].s.n:''):hqSJ(k)} • ${D.T.n} ${S.lang=='en'?(D.T.n==1?'entry':'entries'):hqW('إنجاز','مراجعة')} • ${hqN(D.T.pg,D.T.ap)} صفحة</div>${D.T.n?'':`<div class="m" style="color:var(--bad)">${hqW('لا توجد إنجازات مسجّلة في هذه الفترة (سيُصدَّر التقرير فارغاً).','لا توجد مراجعات مسجّلة في هذه الفترة (سيُصدَّر التقرير فارغاً).')}</div>`}`}
function hqXBodyT(D,L){const one=D.one&&D.sts[0],none=[];
 D.sts.forEach((x,i)=>{if(!x.L.length){none.push(hqU(x.s.n));return}
  L.push('','────────────');L.push((one?'':(i+1)+') ')+hqU(x.s.n)+' — '+hqN(x.t.pg,x.t.ap)+' صفحة • '+hqJ(x.t.n));
  x.L.forEach(e=>{const v=hqEv(e);L.push('  - '+e.d+': '+hqDescT(e)+' ('+hqN(v.pg,v.ap)+' صفحة)'+(e.n?' — '+hqU(e.n):''))})});
 if(none.length)L.push('','────────────',hqW('لم يسجّلوا إنجازاً: ','لم يسجّلوا مراجعة: ')+none.join('، '))}
const hqXPer=D=>D.rg?'من ‎'+D.from+' إلى ‎'+D.to:hqXLbl(D.n)+' (من ‎'+D.from+' إلى ‎'+D.to+')';
function hqXText(D){hqUq=[];const L=[],T=D.T,one=D.one&&D.sts[0];
 if(D.all){L.push(hqXT()+' — كل المجموعات','الفترة: '+hqXPer(D));
  L.push('المجموع: '+hqN(T.pg,T.ap)+' صفحة • '+hqZ(T.jz)+' • '+hqN(T.sr)+' '+hqLb(T.sr,'s')+' • '+hqW('أنجز ','راجع ')+T.act+' من '+D.sts.length+' • '+hqGJ(D.G.length));
  D.G.forEach((x,i)=>{L.push('','════════════════════','المجموعة '+(i+1)+': '+hqU(x.g.n)+' — '+hqN(x.T.pg,x.T.ap)+' صفحة • '+hqW('أنجز ','راجع ')+x.T.act+' من '+x.sts.length);if(!x.sts.length)L.push('لا طلاب في هذه المجموعة.');else if(!x.T.n)L.push(hqW('لا إنجازات مسجّلة في هذه الفترة.','لا مراجعات مسجّلة في هذه الفترة.'));else hqXBodyT(x,L)})}
 else{L.push(one?(hqV.rv?'تقرير مراجعة الطالب: ':'تقرير الطالب: ')+hqU(one.s.n):hqXT());L.push('المجموعة: '+hqU(D.g.n));
  L.push('الفترة: '+hqXPer(D));
  L.push('المجموع: '+hqN(T.pg,T.ap)+' صفحة • '+hqZ(T.jz)+' • '+hqN(T.sr)+' '+hqLb(T.sr,'s')+''+(one?'':' • '+hqW('أنجز ','راجع ')+T.act+' من '+D.sts.length+' طلاب'));
  hqXBodyT(D,L)}
 if(T.ap)L.push('','ملاحظة: الأرقام المسبوقة بـ ≈ تقريبية لأن بعض السور تشترك في الصفحة نفسها.');
 return hqFin(L.join('\n'))}
const HQ_TH=x=>`style="text-align:${S.lang=='en'?'left':'right'};padding:6px 8px;background:#e8efe9;border:1px solid #c5d3c8;font-size:12px${x||''}"`,HQ_TD='style="padding:6px 8px;border:1px solid #d8e0da;font-size:12.5px;vertical-align:top"',
 HQ_BX=(n,l)=>`<td style="text-align:center;padding:10px 6px;border:1px solid #c5d3c8;background:#f6faf7"><div style="font-size:20px;font-weight:700;color:#1b5e20">${n}</div><div style="font-size:11.5px;color:#555">${l}</div></td>`;
function hqXBodyH(D){const e=esc,one=D.one&&D.sts[0],T=D.T,th=HQ_TH,td=HQ_TD;let h='';
 if(!one&&D.sts.length>1){h+=`<h2 style="font-size:15px;margin:6px 0">ملخص الطلاب</h2><table style="width:100%;border-collapse:collapse;margin-bottom:14px"><thead><tr><th ${th()}>الطالب</th><th ${th()}>الصفحات</th><th ${th()}>الأجزاء</th><th ${th()}>السور الكاملة</th><th ${th()}>الجلسات</th></tr></thead><tbody>${D.sts.map(x=>`<tr style="page-break-inside:avoid"><td ${td}>${hqU(e(x.s.n))}</td><td ${td}>${hqN(x.t.pg,x.t.ap)}</td><td ${td}>${hqN(x.t.jz)}</td><td ${td}>${hqN(x.t.sr)}</td><td ${td}>${x.t.n}</td></tr>`).join('')}</tbody></table>`}
 D.sts.forEach(x=>{if(!x.L.length)return;h+=`<h2 style="font-size:15px;margin:14px 0 6px;page-break-after:avoid">${hqU(e(x.s.n))} <span style="font-weight:400;color:#555;font-size:12.5px">— ${hqN(x.t.pg,x.t.ap)} صفحة • ${hqJ(x.t.n)}</span></h2><table style="width:100%;border-collapse:collapse"><thead><tr><th ${th(';width:92px')}>التاريخ</th><th ${th()}>${hqW('الإنجاز','المراجعة')}</th><th ${th(';width:64px')}>الصفحات</th><th ${th()}>ملاحظة</th></tr></thead><tbody>${x.L.map(q=>{const v=hqEv(q);return `<tr style="page-break-inside:avoid"><td ${td}>${q.d}</td><td ${td}>${e(hqDescT(q))}</td><td ${td}>${hqN(v.pg,v.ap)}</td><td ${td}>${hqU(e(q.n||''))}</td></tr>`}).join('')}</tbody></table>`});
 const none=D.sts.filter(x=>!x.L.length).map(x=>hqU(e(x.s.n)));if(none.length)h+=`<p style="margin-top:14px;font-size:13px;color:#444"><b>${hqW('لم يسجّلوا إنجازاً:','لم يسجّلوا مراجعة:')}</b> ${none.join('، ')}</p>`;
 if(!T.n)h+=`<p style="margin-top:14px;font-size:13px;color:#777">${hqW('لا توجد إنجازات مسجّلة في هذه الفترة.','لا توجد مراجعات مسجّلة في هذه الفترة.')}</p>`;
 return h}
function hqXHtml(D){hqUq=[];const e=esc,T=D.T,one=D.one&&D.sts[0],th=HQ_TH,td=HQ_TD,per=D.rg?`الفترة: من ${hqLtr(D.from)} إلى ${hqLtr(D.to)}`:`الفترة: ${hqXLbl(D.n)} (من ${hqLtr(D.from)} إلى ${hqLtr(D.to)})`;
 let h=`<div dir="${hqDir()}" data-notr style="font-family:sans-serif;color:#111">`;
 if(D.all){
  h+=`<h1 style="font-size:22px;margin:0 0 4px">${hqXT()} — كل المجموعات</h1><div style="color:#555;font-size:13px;margin-bottom:12px">${hqGJ(D.G.length)} • ${hqSJ(D.sts.length)} • ${per}</div>
<table style="width:100%;border-collapse:collapse;margin-bottom:14px"><tr>${HQ_BX(hqN(T.pg,T.ap),hqLb(T.pg,'p'))}${HQ_BX(hqN(T.jz),hqLb(T.jz,'j'))}${HQ_BX(hqN(T.sr),hqLb(T.sr,'s'))}${HQ_BX(T.act+'/'+D.sts.length,hqW('طلاب أنجزوا','طلاب راجعوا'))}</tr></table>
<h2 style="font-size:15px;margin:6px 0">ملخص المجموعات</h2><table style="width:100%;border-collapse:collapse;margin-bottom:14px"><thead><tr><th ${th()}>المجموعة</th><th ${th()}>الطلاب</th><th ${th()}>${hqW('أنجزوا','راجعوا')}</th><th ${th()}>الصفحات</th><th ${th()}>الأجزاء</th><th ${th()}>الجلسات</th></tr></thead><tbody>${D.G.map(x=>`<tr style="page-break-inside:avoid"><td ${td}>${hqU(e(x.g.n))}</td><td ${td}>${x.sts.length}</td><td ${td}>${x.T.act}</td><td ${td}>${hqN(x.T.pg,x.T.ap)}</td><td ${td}>${hqN(x.T.jz)}</td><td ${td}>${x.T.n}</td></tr>`).join('')}</tbody></table>`;
  D.G.forEach(x=>{h+=`<div style="page-break-before:always"><h1 style="font-size:20px;margin:0 0 4px">المجموعة: ${hqU(e(x.g.n))}</h1><div style="color:#555;font-size:13px;margin-bottom:12px">${hqSJ(x.sts.length)} • ${per}</div>`+(x.sts.length?`<table style="width:100%;border-collapse:collapse;margin-bottom:14px"><tr>${HQ_BX(hqN(x.T.pg,x.T.ap),hqLb(x.T.pg,'p'))}${HQ_BX(hqN(x.T.jz),hqLb(x.T.jz,'j'))}${HQ_BX(hqN(x.T.sr),hqLb(x.T.sr,'s'))}${HQ_BX(x.T.act+'/'+x.sts.length,hqW('طلاب أنجزوا','طلاب راجعوا'))}</tr></table>`+hqXBodyH(x):`<p style="font-size:13px;color:#777">لا طلاب في هذه المجموعة.</p>`)+`</div>`})}
 else{
  h+=`<h1 style="font-size:22px;margin:0 0 4px">${one?(hqV.rv?'تقرير مراجعة الطالب: ':'تقرير الطالب: ')+hqU(e(one.s.n)):hqXT()}</h1><div style="color:#555;font-size:13px;margin-bottom:12px">المجموعة: ${hqU(e(D.g.n))} • ${per}</div>
<table style="width:100%;border-collapse:collapse;margin-bottom:14px"><tr>${HQ_BX(hqN(T.pg,T.ap),hqLb(T.pg,'p'))}${HQ_BX(hqN(T.jz),hqLb(T.jz,'j'))}${HQ_BX(hqN(T.sr),hqLb(T.sr,'s'))}${HQ_BX(one?T.n:T.act+'/'+D.sts.length,one?hqLb(T.n,'n'):hqW('طلاب أنجزوا','طلاب راجعوا'))}</tr></table>`+hqXBodyH(D)}
 return hqFin(h+`<div style="margin-top:18px;font-size:10.5px;color:#888;border-top:1px solid #ddd;padding-top:6px">أُنشئ بواسطة تطبيق مُثبِّت القرآن • ${hqLtr(ymd(new Date()))}</div></div>`)}
async function hqCopyTxt(t){try{await navigator.clipboard.writeText(t);return true}catch(e){}try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok}catch(e){return false}}
async function hqShareTxt(t,name){const N=typeof libNat=='function'?libNat():null;
 if(N&&N.cacheBegin&&N.cacheAppend&&N.shareFile&&natIs()){try{const u=new TextEncoder().encode('﻿'+t),r=await N.cacheBegin({id:'hqx_'+Date.now(),size:u.length});if(!r.ready)await N.cacheAppend({path:r.path,data:libU2B(u)});await N.shareFile({path:r.path,name,mime:'text/plain'});return true}catch(e){dbg(e,'hqshare')}}
 try{const f=new File(['﻿'+t],name,{type:'text/plain'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return true}}catch(e){if(e&&e.name=='AbortError')return true}
 try{dlBlob(new TextEncoder().encode('﻿'+t),name,'text/plain');return true}catch(e){dbg(e);return false}}
async function hqXGo(kind){const D=hqXData();if(!D){toast('تعذّر تجهيز التقرير');return}
 const base=(hqV.rv?hqT('مراجعة-','review-'):hqT('تقرير-','report-'))+(D.one&&D.sts[0]?D.sts[0].s.n:D.all?hqT('كل-المجموعات','all-groups'):D.g.n)+'-'+ymd(new Date());
 try{
  if(kind=='copy'){toast(await hqCopyTxt(hqXText(D))?'تم نسخ التقرير — الصقه في أي تطبيق':'تعذّر النسخ');return}
  if(kind=='txt'){if(!await hqShareTxt(hqXText(D),base.replace(/[\\/:*?"<>|]/g,'_')+'.txt'))toast('تعذّرت المشاركة');return}
  const html=hqXHtml(D);toast('جارٍ تجهيز الملف...');
  if(await qPrintHtml(html,base))return;
  const v=$('#pv');v.innerHTML=html;window.addEventListener('afterprint',()=>{v.innerHTML=''},{once:true});setTimeout(()=>window.print(),80)
 }catch(e){dbg(e);toast('تعذّر التصدير')}}

/* ---------- تقرير ولي الأمر ---------- */
const hqDy=n=>n==1?'يوم':n==2?'يومين':n<=10?n+' أيام':n+' يوماً';
const hqPhone=v=>{let d=String(v||'').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[^\d]/g,'');if(d.startsWith('00'))d=d.slice(2);else if(/^07\d{8}$/.test(d))d='962'+d.slice(1);return d};
const hqGn=s=>{const f=!!(s&&s.f);return{t:f?'الطالبة':'الطالب',tl:f?'للطالبة':'للطالب',b:f?'ابنتكم':'ابنكم',h:f?'ها':'ه',j:f?'ويجعلها':'ويجعله',l:f?'لها':'له',fy:f?'فيها':'فيه'}};
/* ---------- فترة التقرير: يوم • أسبوع • شهر • أخرى (من/إلى) — تُستعمل في تقارير الأولياء والمجموعة والحضور ---------- */
const HQ_RPK=[['d','يوم','Day'],['w','أسبوع','Week'],['m','شهر','Month'],['c','أخرى','Custom']],HQ_DRX=/^\d{4}-\d{2}-\d{2}$/;
const hqRpNew=k=>{const f=new Date();f.setDate(f.getDate()-6);return{k:k||'w',f:ymd(f),t:ymd(new Date())}};
/* الفترة الفعلية {k,f,t,n}: يوم = اليوم • أسبوع = آخر 7 أيام • شهر = آخر 30 يوماً • أخرى = من/إلى (حدّ أقصى 400 يوم) */
function hqRpR(P){const td=ymd(new Date());let f,t=td;
 if(P.k=='c'){f=HQ_DRX.test(P.f||'')?P.f:td;t=HQ_DRX.test(P.t||'')?P.t:td;if(t>td)t=td;if(f>t)f=t}
 else{const n=P.k=='d'?1:P.k=='m'?30:7,d=new Date();d.setDate(d.getDate()-(n-1));f=ymd(d)}
 let n=Math.round((Date.parse(t)-Date.parse(f))/864e5)+1;if(n>400){const d=new Date(t+'T12:00:00');d.setDate(d.getDate()-399);f=ymd(d);n=400}
 return{k:P.k,f,t,n}}
/* الفترة الافتراضية للتقرير = الفترة المعروضة الآن في الصفحة */
function hqRpFromPer(){const p=String(hqV.per),P=hqRpNew('w');if(p=='1')P.k='d';else if(p=='30')P.k='m';else if(p=='c'&&hqV.cf&&hqV.ct){P.k='c';P.f=hqV.cf;P.t=hqV.ct}else if(p=='all'){const R=hqPerRg();P.k='c';P.f=R.f;P.t=R.t}return P}
function hqRpSet(P,k,v){if(v===undefined){if(HQ_RPK.some(x=>x[0]==k))P.k=k;return}if(!HQ_DRX.test(v||''))return;const td=ymd(new Date());if(v>td)v=td;if(k=='f'){P.f=v;if(!HQ_DRX.test(P.t||'')||P.t<v)P.t=v}else{P.t=v;if(!HQ_DRX.test(P.f||'')||P.f>v)P.f=v}}
const hqRpUi=(P,fn)=>`<div class="hqch hqxc hqrp" style="padding:4px 0">${HQ_RPK.map(([k,a,b])=>`<button type="button" class="${P.k==k?'on':'g'}" onclick="${fn}('${k}')">${hqT(a,b)}</button>`).join('')}</div>`
 +(P.k=='c'?`<div class="hqcd" style="padding:2px 0 6px"><label><span class="m">${hqT('من','From')}</span><input type="date" value="${esc(P.f||'')}" max="${ymd(new Date())}" onchange="${fn}('f',this.value)"></label><label><span class="m">${hqT('إلى','To')}</span><input type="date" value="${esc(P.t||'')}" max="${ymd(new Date())}" onchange="${fn}('t',this.value)"></label></div>`:'');
/* وصف الفترة المقروء (للعناوين) */
const hqRpLbl=R=>R.n==1?hqT('يوم '+R.t,'Day '+R.t):hqT('من '+R.f+' إلى '+R.t,'From '+R.f+' to '+R.t);
/* ---------- رابط مجموعة الواتساب: g.wa (يُرسَل تقرير المجموعة إليها) ---------- */
function hqWaLink(v){v=String(v||'').trim();if(!v)return'';v=v.replace(/^http:\/\//i,'https://');if(!/^https:\/\//i.test(v))v='https://'+v.replace(/^\/+/,'');return/^https:\/\/(chat\.whatsapp\.com|wa\.me|whatsapp\.com|api\.whatsapp\.com)\/[A-Za-z0-9_\-.\/?=&%#+:~@]+$/i.test(v)?v:null}
function hqWaOpen(url){try{const w=window.open(url,'_blank');if(!w)location.href=url}catch(e){location.href=url}}
/* ---------- حالة الحضور داخل التقرير ---------- */
const HQ_ATL={p:['حاضر','Present'],l:['متأخر','Late'],e:['بعذر','Excused'],a:['غائب','Absent']};
const hqAtT=k=>HQ_ATL[k]?hqT(HQ_ATL[k][0],HQ_ATL[k][1]):hqT('غير مسجّل','Unmarked');
const hqDm=d=>d.slice(8)+'/'+d.slice(5,7);
/* حضور الطالب في الفترة: يوم واحد ← حالته • أكثر ← إحصاء وأيام الغياب */
function hqPrAt(g,s,R){const C=hqCtx(g,R);if(R.n==1){const o=hqAtOf(C,s,R.t);return{one:1,st:o.s,auto:o.auto}}
 const A=hqAtSt(C,s);return{one:0,A,held:C.H.length,abs:C.H.filter(d=>hqAtOf(C,s,d).s=='a').reverse()}}
/* ---------- نص تقرير ولي الأمر ---------- */
function hqPrData(g,s,R){const per={f:R.f,t:R.t};return{from:R.f,to:R.t,L:(s.log||[]).filter(e=>hqIn(e,per)).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.id-b.id),t:hqSum(s,per)}}
function hqPrHd(R){const rv=!!hqV.rv,k=R.n==1?'d':R.k=='c'?'c':R.k;
 return S.lang=='en'?(rv?'Review report':'Report')+(k=='d'?' — daily':k=='w'?' — weekly':k=='m'?' — monthly':' — for the period'):(rv?'تقرير مراجعة ':'تقرير ')+(k=='d'?'يومي':k=='w'?'أسبوعي':k=='m'?'شهري':'للفترة')}
function hqPrText(g,s,R,mode){const T=hqT,en=S.lang=='en',rv=!!hqV.rv,f=!!s.f,nm=s.n,w=hqGn(s),D=hqPrData(g,s,R),t=D.t,L=D.L,one=R.n==1,at=hqPrAt(g,s,R),son=f?'daughter':'son',her=f?'her':'him',
  st=one?at.st:'',abs=st=='a'||st=='e',
  o=en?['Peace be upon you, and the mercy and blessings of Allah','To the parent of '+nm+':','']:['السلام عليكم ورحمة الله وبركاته','ولي أمر '+w.t+': '+nm,''];
 o.push(hqPrHd(R)+' — '+g.n,one?T('التاريخ: ‎'+R.t,'Date: '+R.t):T('الفترة: من ‎'+R.f+' إلى ‎'+R.t,'Period: from '+R.f+' to '+R.t),'');
 if(one&&st)o.push(T('• الحضور: ','• Attendance: ')+(st=='a'?T('غائب','Absent'):st=='e'?T('غائب بعذر','Absent (excused)'):st=='l'?T('حاضر متأخراً','Present (late)'):T('حاضر','Present')));
 if(abs&&!t.n){
  if(st=='a')o.push('',T('غاب'+(f?'ت':'')+' '+w.t+' '+nm+' عن الحلقة في هذا اليوم.',nm+' was absent from the circle on this day.'),T('نرجو الاطمئنان على '+w.b+' وإبلاغنا بسبب الغياب.','Please check on your '+son+' and let us know the reason for the absence.'));
  else o.push('',T('تغيّب'+(f?'ت':'')+' '+w.t+' '+nm+' عن الحلقة بعذر.',nm+' was absent from the circle with an excuse.'),T('ونتطلع إلى حضور '+w.b+' في الحلقة القادمة بإذن الله.','We look forward to seeing your '+son+' at the next session, God willing.'))}
 else if(!t.n){
  o.push(T('لم يُسجَّل '+w.tl+' '+nm+(rv?' أي مراجعة في هذه الفترة.':' أي إنجاز في هذه الفترة.'),nm+(rv?' has not logged any review in this period.':' has not logged any achievement in this period.')),T('نرجو متابعة '+w.b+' في البيت، وإبلاغنا إن كان هناك عذر.','Please follow up with your '+son+' at home, and let us know if there is an excuse.'))}
 else{
  if(!one)o.push(en?'• Days of '+(rv?'review':'achievement')+': '+t.nd+' of '+R.n:hqW('• أيام الإنجاز: ','• أيام المراجعة: ')+t.nd+' من '+R.n);
  o.push(T('• عدد الجلسات: '+t.n,'• Sessions: '+t.n),en?'• '+(rv?'Reviewed':'Memorized & reviewed')+': '+hqN(t.pg,t.ap)+' pages':hqW('• المحفوظ والمراجَع: ','• المراجَع: ')+hqN(t.pg,t.ap)+' صفحة');
  if(t.jz)o.push(T('• أجزاء كاملة: '+t.jz,'• Complete juz: '+t.jz));if(t.sr)o.push(T('• سور كاملة: '+t.sr,'• Complete surahs: '+t.sr))}
 let low=false;
 if(!one&&at.A&&at.held){const A=at.A;o.push(T('• الحضور: حاضر '+A.p+' • متأخر '+A.l+' • بعذر '+A.e+' • غائب '+A.a,'• Attendance: present '+A.p+' • late '+A.l+' • excused '+A.e+' • absent '+A.a));
  if(A.rate!=null){o.push(T('• نسبة الحضور: '+A.rate+'%','• Attendance rate: '+A.rate+'%'));low=A.rate<60}
  if(at.abs.length)o.push(T('• أيام الغياب: ','• Absent on: ')+at.abs.slice(-6).map(hqDm).join(T('، ',', ')))}
 if(t.n){
  o.push('',en?(rv?'Highlights of what was reviewed:':'Highlights of what was achieved:'):hqW('أبرز ما أُنجز:','أبرز ما روجع:'));
  L.slice(-6).forEach(e=>o.push('- '+hqDm(e.d)+': '+(en?trs(hqDescT(e)):hqDescT(e))));
  if(L.length>6)o.push(en?(rv?'… and other reviews in this period':'… and other achievements in this period'):hqW('… وإنجازات أخرى في هذه الفترة','… ومراجعات أخرى في هذه الفترة'));
  const r=one?1:t.nd/R.n;
  o.push('',one?T('ما شاء الله، بارك الله '+w.fy+'.',"Masha'Allah, may Allah bless "+her+'.'):r>=.7?T('ما شاء الله، أداء مميّز وانتظام جميل، بارك الله '+w.fy+'.',"Masha'Allah, outstanding performance and great consistency — may Allah bless "+her+'.'):r>=.4?T('أداء جيد، ونرجو مزيداً من الانتظام لتثبيت الحفظ.','Good performance; we hope for more consistency to firm up the memorization.'):T('نرجو مزيداً من الاهتمام والمتابعة في البيت، ونحن معكم لأي مساعدة.','We hope for more attention and follow-up at home, and we are with you for any help.'));
  if(low)o.push(T('ونرجو الحرص على الحضور المنتظم للحلقة.','Please also help ensure regular attendance at the circle.'));
  o.push('',T('نسأل الله أن يبارك في '+w.b+' '+w.j+' من أهل القرآن.','We ask Allah to bless your '+son+' and make '+her+' one of the people of the Quran.'))}
 else if(low)o.push('',T('ونرجو الحرص على الحضور المنتظم للحلقة.','Please help ensure regular attendance at the circle.'));
 return o.concat(['',...(en?['Peace be upon you, and the mercy and blessings of Allah','— '+g.n]:['والسلام عليكم ورحمة الله وبركاته','— '+g.n])]).join('\n')}
function hqPrHtml(L){const e=esc,th=HQ_TH,td=HQ_TD;
 const en=S.lang=='en';return `<div dir="${hqDir()}" data-notr style="font-family:sans-serif;color:#111">`+L.map((x,i)=>{const D=hqPrData(x.g,x.s,x.R);
  return `<div style="${i?'page-break-before:always;':''}"><h1 style="font-size:21px;margin:0 0 4px">${en?(hqV.rv?'Student review report':'Student report'):(hqV.rv?'تقرير مراجعة':'تقرير')+' '+hqGn(x.s).t}: ${e(x.s.n)}</h1><div style="color:#555;font-size:13px;margin-bottom:14px">${e(x.g.n)} • ${x.R.n==1?(en?'Date ':'التاريخ ')+hqLtr(D.to):en?'Period from '+hqLtr(D.from)+' to '+hqLtr(D.to):'الفترة من '+hqLtr(D.from)+' إلى '+hqLtr(D.to)}</div>
<div style="white-space:pre-wrap;line-height:2;font-size:14.5px;border:1px solid #c5d3c8;border-radius:10px;padding:14px 18px;background:#f9fbf9">${e(x.t)}</div>`
  +(D.L.length?`<h2 style="font-size:15px;margin:18px 0 6px">${en?(hqV.rv?'Review details':'Achievement details'):hqW('تفاصيل الإنجازات','تفاصيل المراجعات')}</h2><table style="width:100%;border-collapse:collapse"><thead><tr><th ${th(';width:92px')}>${en?'Date':'التاريخ'}</th><th ${th()}>${en?(hqV.rv?'Review':'Achievement'):hqW('الإنجاز','المراجعة')}</th><th ${th(';width:64px')}>${en?'Pages':'الصفحات'}</th></tr></thead><tbody>${D.L.map(q=>{const v=hqEv(q);return `<tr style="page-break-inside:avoid"><td ${td}>${q.d}</td><td ${td}>${e(en?trs(hqDescT(q)):hqDescT(q))}</td><td ${td}>${hqN(v.pg,v.ap)}</td></tr>`}).join('')}</tbody></table>`:'')
  +`<div style="margin-top:18px;font-size:10.5px;color:#888;border-top:1px solid #ddd;padding-top:6px">${en?'Generated by Quran Keeper app':'أُنشئ بواسطة تطبيق مُثبِّت القرآن'} • ${hqLtr(ymd(new Date()))}</div></div>`}).join('')+`</div>`}
async function hqPrint(html,base){toast('جارٍ تجهيز الملف...');try{if(await qPrintHtml(html,base))return;const v=$('#pv');v.innerHTML=html;window.addEventListener('afterprint',()=>{v.innerHTML=''},{once:true});setTimeout(()=>window.print(),80)}catch(e){dbg(e);toast('تعذّر التصدير')}}
const hqPrIc=(gid,sid)=>`<button type="button" class="hqxi" onclick="${sid?`hqPrOpen(${gid},${sid},'wk')`:`hqPrAllOpen(${gid})`}" aria-label="تقرير ولي الأمر" title="تقرير ولي الأمر">${svg('mail')}</button>`;
const hqIc2=(gid,sid)=>`<span class="hqxw">${hqPrIc(gid,sid)}${hqXIc(gid,sid)}</span>`;
/* ----- نافذة تقرير طالب واحد (النص قابل للتعديل) ----- */
let hqPr=null,hqPa=null;
function hqPrOpen(gid,sid,mode,P,fromAll){const g=hqGrp(gid),s=hqStu(g,sid);if(!s)return;hqPr={gid,sid,P:P&&P.k?{k:P.k,f:P.f,t:P.t}:hqRpFromPer(),mode:mode||'wk',t:'',all:!!fromAll};hqPr.t=hqPrText(g,s,hqRpR(hqPr.P),hqPr.mode);hqPrSheet()}
function hqPrSheet(){const P=hqPr,g=P&&hqGrp(P.gid),s=g&&hqStu(g,P.sid);if(!s){$('#sh').innerHTML='';return}
 $('#sh').innerHTML=shW(`<b>تقرير ولي الأمر</b><div class="m" style="margin-top:4px">${esc(s.n)} • ${esc(g.n)}</div><div class="m" style="margin-top:8px">الفترة</div>${hqRpUi(P.P,'hqPrPer')}
<div class="m" style="margin-top:8px">نص الرسالة (يمكنك تعديله قبل الإرسال)</div><textarea id="hqpt" rows="11" style="width:100%;box-sizing:border-box;line-height:1.8;font-size:14px" oninput="hqPr.t=this.value">${esc(P.t)}</textarea>
<div class="m" style="margin-top:8px">رقم ولي الأمر (واتساب) — يُحفظ للمرة القادمة</div><input id="hqpp" type="tel" inputmode="tel" dir="ltr" value="${esc(s.ph||'')}" placeholder="962791234567 أو 0791234567" onchange="hqPrPh(this.value)">
<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" style="flex:1;min-width:110px" onclick="hqPrGo('wa')">واتساب</button><button type="button" class="g" style="flex:1;min-width:90px" onclick="hqPrGo('copy')">${svg('copy')} نسخ</button><button type="button" class="g" style="flex:1;min-width:90px" onclick="hqPrGo('pdf')">${svg('file')} PDF</button></div>
${P.all?`<button type="button" class="g" onclick="hqPrAllSheet()">رجوع للقائمة</button>`:''}<button type="button" class="g" onclick="$('#sh').innerHTML=''">إغلاق</button>`)}
function hqPrPer(k,v){const P=hqPr,g=P&&hqGrp(P.gid),s=g&&hqStu(g,P.sid);if(!s)return;hqRpSet(P.P,k,v);P.t=hqPrText(g,s,hqRpR(P.P),P.mode);hqPrSheet()}
function hqPrPh(v){const s=hqStu(hqGrp(hqPr&&hqPr.gid),hqPr&&hqPr.sid);if(!s)return;s.ph=hqPhone(v);save();const i=$('#hqpp');if(i)i.value=s.ph}
async function hqPrGo(k){const P=hqPr,g=P&&hqGrp(P.gid),s=g&&hqStu(g,P.sid);if(!s)return;const ta=$('#hqpt');if(ta)P.t=ta.value;const t=P.t;
 if(k=='copy'){toast(await hqCopyTxt(t)?'تم نسخ الرسالة':'تعذّر النسخ');return}
 if(k=='wa'){const pi=$('#hqpp'),ph=hqPhone(pi?pi.value:s.ph);if(ph!=(s.ph||'')){s.ph=ph;save()}hqWaOpen('https://wa.me/'+ph+'?text='+encodeURIComponent(t));return}
 if(k=='pdf')await hqPrint(hqPrHtml([{g,s,t,R:hqRpR(P.P)}]),(hqV.rv?hqT('تقرير-مراجعة-','review-report-'):hqT('تقرير-','report-'))+s.n+'-'+ymd(new Date()))}
/* ----- كل طلاب المجموعة: قائمة سريعة + تقرير المجموعة (للواتساب) + PDF لكل الطلاب ----- */
function hqPrAllOpen(gid){const g=hqGrp(gid);if(!g||!(g.st||[]).length){toast('لا طلاب في هذه المجموعة');return}hqPa={gid,P:hqRpFromPer(),m:'par',t:''};hqPrAllSheet()}
function hqPrAllPer(k,v){const P=hqPa;if(!P)return;hqRpSet(P.P,k,v);P.t='';hqPrAllSheet()}
function hqPrAllM(m){const P=hqPa;if(!P)return;P.m=m;hqPrAllSheet()}
function hqPrAllSheet(){const P=hqPa,g=P&&hqGrp(P.gid);if(!g){$('#sh').innerHTML='';return}
 const R=hqRpR(P.P),C=hqCtx(g,R),per={f:R.f,t:R.t},one=R.n==1;
 const tabs=`<div class="hqch hqxc" style="padding:4px 0;grid-template-columns:1fr 1fr"><button type="button" class="${P.m=='par'?'on':'g'}" onclick="hqPrAllM('par')">${hqT('أولياء الأمور','Parents')}</button><button type="button" class="${P.m=='grp'?'on':'g'}" onclick="hqPrAllM('grp')">${hqT('المجموعة','Group')}</button></div>`;
 let body='';
 if(P.m=='par'){
  body=(g.st||[]).map(s=>{const t=hqSum(s,per),o=one?hqAtOf(C,s,R.t):null,A=one?null:hqAtSt(C,s),sub=one?(o.s?`<span class="hqsts s${o.s}">${hqAtT(o.s)}</span> • `:'')+(t.n?hqN(t.pg,t.ap)+hqT(' صفحة',' pages'):hqT('لا إنجاز','No progress')):(t.n?hqN(t.pg,t.ap)+hqT(' صفحة • '+t.nd+' من '+R.n+' أيام',' pages • '+t.nd+' of '+R.n+' days'):hqT('لا إنجاز في الفترة','No progress in this period'))+(A&&A.rate!=null?' • '+hqT('حضور ','Attendance ')+A.rate+'%':'');
   return `<div class="row" style="flex-wrap:nowrap;gap:8px;padding:8px 0;border-top:1px solid var(--bd)">${hqAv(s)}<div style="flex:1;min-width:0"><b>${esc(s.n)}</b><div class="m">${sub}${s.ph?'':hqT(' • بلا رقم',' • No number')}</div></div><button type="button" class="g hqrb" onclick="hqPrOpen(${g.id},${s.id},'wk',hqPa.P,1)">${hqT('إرسال','Send')}</button></div>`}).join('')
   +`<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" style="flex:1;min-width:130px" onclick="hqPrAllGo('pdf')">${svg('file')} PDF لكل الطلاب</button><button type="button" class="g" style="flex:1;min-width:110px" onclick="hqPrAllGo('copy')">${svg('copy')} نسخ الكل</button></div>`}
 else{
  if(!P.t)P.t=hqGrpText(g,R);
  const wa=g.wa||'';
  body=`<div class="m" style="margin-top:4px">${hqT('نص رسالة المجموعة (يمكنك تعديله قبل الإرسال)','Group message (editable before sending)')}</div><textarea id="hqgt" rows="12" style="width:100%;box-sizing:border-box;line-height:1.8;font-size:14px" oninput="hqPa.t=this.value">${esc(P.t)}</textarea>
<div class="m" style="margin-top:8px">${svg('link')} ${hqT('رابط مجموعة الواتساب — يُحفظ للمجموعة','WhatsApp group link — saved for this group')}</div><input id="hqwl" type="url" dir="ltr" value="${esc(wa)}" placeholder="https://chat.whatsapp.com/…" onchange="hqWaSave(this.value)" autocomplete="off">
<button type="button" style="width:100%;margin-top:8px" onclick="hqGrpGo('wa')">${svg('chat')} ${hqT('إرسال للمجموعة (واتساب)','Send to WhatsApp group')}</button>
<div class="hqch hqxc" style="padding:6px 0 0"><button type="button" class="g" onclick="hqGrpGo('copy')">${svg('copy')} ${hqT('نسخ','Copy')}</button><button type="button" class="g" onclick="hqGrpGo('share')">${svg('share')} ${hqT('مشاركة','Share')}</button><button type="button" class="g" onclick="hqGrpGo('pdf')">${svg('file')} PDF</button></div>
<div class="m" style="margin:6px 2px 0;font-size:12px;line-height:1.7">${hqT('يُنسخ النص ثم يُفتح واتساب على المجموعة — الصق الرسالة وأرسلها (واتساب لا يسمح بوضع النص داخل المجموعة تلقائياً).','The text is copied, then WhatsApp opens on the group — paste and send (WhatsApp does not allow pre-filling a group chat).')}</div>`}
 $('#sh').innerHTML=shW(`<b>${hqT('تقارير — ','Reports — ')}${esc(g.n)}</b>${tabs}${hqRpUi(P.P,'hqPrAllPer')}${body}<button type="button" class="g" onclick="$('#sh').innerHTML=''">إغلاق</button>`)}
async function hqPrAllGo(k){const P=hqPa,g=P&&hqGrp(P.gid);if(!g)return;const R=hqRpR(P.P),L=(g.st||[]).map(s=>({g,s,R,t:hqPrText(g,s,R,'wk')}));if(!L.length)return;
 if(k=='copy'){toast(await hqCopyTxt(L.map(x=>x.t).join('\n\n════════════\n\n'))?'تم نسخ تقارير كل الطلاب':'تعذّر النسخ');return}
 await hqPrint(hqPrHtml(L),(hqV.rv?hqT('تقارير-مراجعة-أولياء-الأمور-','parent-review-reports-'):hqT('تقارير-أولياء-الأمور-','parent-reports-'))+g.n+'-'+ymd(new Date()))}
/* ----- تقرير المجموعة نفسها (نص للواتساب + PDF) ----- */
function hqGrpText(g,R){const T=hqT,rv=!!hqV.rv,C=hqCtx(g,R),per={f:R.f,t:R.t},one=R.n==1,L=g.st||[],
 row=L.map(s=>({s,x:hqSum(s,per),a:one?hqAtOf(C,s,R.t).s:'',A:one?null:hqAtSt(C,s)})).sort((a,b)=>b.x.pg-a.x.pg||(a.s.n||'').localeCompare(b.s.n||'')),
 c={p:0,l:0,e:0,a:0,u:0};row.forEach(r=>{if(one)c[r.a||'u']++;else{c.p+=r.A.p;c.l+=r.A.l;c.e+=r.A.e;c.a+=r.A.a}});
 const den=c.p+c.l+c.a,rate=den?Math.round((c.p+c.l)/den*100):null,tot=hqGSum(g,per),
 k=one?'d':R.k=='c'?'c':R.k,hd=S.lang=='en'?(rv?'Review report':'Report')+' — '+g.n+(k=='d'?' — daily':k=='w'?' — weekly':k=='m'?' — monthly':' — for the period'):(rv?'تقرير مراجعة مجموعة «':'تقرير مجموعة «')+g.n+'» — '+(k=='d'?'يومي':k=='w'?'أسبوعي':k=='m'?'شهري':'للفترة'),
 o=[T('السلام عليكم ورحمة الله وبركاته','Peace be upon you, and the mercy and blessings of Allah'),hd,one?T('التاريخ: ‎'+R.t,'Date: '+R.t):T('الفترة: من ‎'+R.f+' إلى ‎'+R.t,'Period: from '+R.f+' to '+R.t),''];
 if(c.p+c.l+c.e+c.a)o.push(T('• الحضور: حاضر '+c.p+' • متأخر '+c.l+' • بعذر '+c.e+' • غائب '+c.a+(one&&c.u?' • غير مسجّل '+c.u:''),'• Attendance: present '+c.p+' • late '+c.l+' • excused '+c.e+' • absent '+c.a+(one&&c.u?' • unmarked '+c.u:'')));
 if(rate!=null&&!one)o.push(T('• نسبة الحضور: '+rate+'%','• Attendance rate: '+rate+'%'));
 o.push(T(hqW('• المنجز: ','• المراجَع: ')+hqN(tot.pg,tot.ap)+' صفحة'+(tot.jz?' • '+hqZ(tot.jz):'')+(tot.sr?' • '+tot.sr+' '+hqLb(tot.sr,'s'):'')+' • '+tot.act+' من '+L.length+' '+hqW('أنجزوا','راجعوا'),'• '+(rv?'Reviewed':'Achieved')+': '+hqN(tot.pg,tot.ap)+' pages'+(tot.jz?' • '+tot.jz+' juz':'')+(tot.sr?' • '+tot.sr+' surahs':'')+' • '+tot.act+' of '+L.length+(rv?' reviewed':' achieved')));
 o.push('',T('الطلاب:','Students:'));
 row.forEach((r,i)=>o.push((i+1)+'. '+r.s.n+' — '+(r.x.n?hqN(r.x.pg,r.x.ap)+' '+T('صفحة','pages'):T('لا إنجاز','no progress'))+(one?(r.a?' — '+hqAtT(r.a):''):(r.A&&r.A.rate!=null?' — '+T('حضور ','attendance ')+r.A.rate+'%':''))));
 const ab=row.filter(r=>one?(r.a=='a'||r.a=='e'):r.A&&r.A.a>0).map(r=>r.s.n);if(ab.length)o.push('',T('الغياب: ','Absent: ')+ab.join(T('، ',', ')));
 o.push('',T('بارك الله فيكم وفي أبنائكم، ونسأل الله لهم التوفيق.','May Allah bless you and your children, and grant them success.'),'— '+g.n);
 return o.join('\n')}
function hqGrpHtml(g,R,t){const e=esc,th=HQ_TH,td=HQ_TD,en=S.lang=='en',C=hqCtx(g,R),per={f:R.f,t:R.t},one=R.n==1,
 rows=(g.st||[]).map(s=>({s,x:hqSum(s,per),a:one?hqAtOf(C,s,R.t).s:'',A:one?null:hqAtSt(C,s)})).sort((a,b)=>b.x.pg-a.x.pg);
 return `<div dir="${hqDir()}" data-notr style="font-family:sans-serif;color:#111"><h1 style="font-size:21px;margin:0 0 4px">${en?'Group report':'تقرير المجموعة'}: ${e(g.n)}</h1><div style="color:#555;font-size:13px;margin-bottom:14px">${one?(en?'Date ':'التاريخ ')+hqLtr(R.t):(en?'Period from ':'الفترة من ')+hqLtr(R.f)+(en?' to ':' إلى ')+hqLtr(R.t)}</div>
<div style="white-space:pre-wrap;line-height:2;font-size:14.5px;border:1px solid #c5d3c8;border-radius:10px;padding:14px 18px;background:#f9fbf9">${e(t)}</div>
<h2 style="font-size:15px;margin:18px 0 6px">${en?'Students':'الطلاب'}</h2><table style="width:100%;border-collapse:collapse"><thead><tr><th ${th()}>${en?'Student':'الطالب'}</th><th ${th(';width:70px')}>${en?'Pages':'الصفحات'}</th><th ${th(';width:110px')}>${en?'Attendance':'الحضور'}</th></tr></thead><tbody>${rows.map(r=>`<tr style="page-break-inside:avoid"><td ${td}>${e(r.s.n)}</td><td ${td}>${r.x.n?hqN(r.x.pg,r.x.ap):'—'}</td><td ${td}>${one?(r.a?hqAtT(r.a):'—'):(r.A&&r.A.rate!=null?r.A.rate+'%':'—')}</td></tr>`).join('')}</tbody></table>
<div style="margin-top:18px;font-size:10.5px;color:#888;border-top:1px solid #ddd;padding-top:6px">${en?'Generated by Quran Keeper app':'أُنشئ بواسطة تطبيق مُثبِّت القرآن'} • ${hqLtr(ymd(new Date()))}</div></div>`}
function hqWaSave(v){const g=hqPa&&hqGrp(hqPa.gid);if(!g)return;const u=hqWaLink(v),i=$('#hqwl');if(u===null){toast(hqT('رابط واتساب غير صالح — الصق رابط الدعوة (chat.whatsapp.com/…)','Invalid WhatsApp link — paste the invite link (chat.whatsapp.com/…)'));return}g.wa=u;if(!u)delete g.wa;save();if(i)i.value=u;toast(u?hqT('تم حفظ رابط المجموعة','Group link saved'):hqT('أُزيل رابط المجموعة','Group link removed'))}
async function hqGrpGo(k){const P=hqPa,g=P&&hqGrp(P.gid);if(!g)return;const ta=$('#hqgt');if(ta)P.t=ta.value;const t=P.t||'',wi=$('#hqwl');
 if(wi&&wi.value.trim()!=(g.wa||'')){const u=hqWaLink(wi.value);if(u!==null){if(u)g.wa=u;else delete g.wa;save()}}
 if(k=='copy'){toast(await hqCopyTxt(t)?'تم نسخ الرسالة':'تعذّر النسخ');return}
 if(k=='share'){try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name=='AbortError')return}toast(await hqCopyTxt(t)?'تم نسخ الرسالة':'تعذّر النسخ');return}
 if(k=='wa'){if(!g.wa){toast(hqT('أضف رابط مجموعة الواتساب أولاً','Add the WhatsApp group link first'));if(wi)wi.focus();return}
  const ok=await hqCopyTxt(t);toast(ok?hqT('نُسخت الرسالة — الصقها في المجموعة','Message copied — paste it in the group'):hqT('تعذّر النسخ تلقائياً — انسخ النص يدوياً','Could not copy — copy the text manually'));setTimeout(()=>hqWaOpen(g.wa),ok?700:200);return}
 if(k=='pdf')await hqPrint(hqGrpHtml(g,hqRpR(P.P),t),(hqV.rv?hqT('تقرير-مراجعة-','review-report-'):hqT('تقرير-','report-'))+g.n+'-'+ymd(new Date()))}

/* ===== متابعة الطالب: تقدّم الأجزاء (كم أنجز وكم بقي) + التصميم الجديد ===== */
/* hqT(عربي،إنجليزي): نص حسب اللغة مباشرة (معرّف في 12-students.js) */
const hqPgs=n=>{n=Math.round(n);return S.lang=='en'?n+(n==1?' page':' pages'):n==1?'صفحة واحدة':n==2?'صفحتان':n<=10?n+' صفحات':n+' صفحة'};
/* صفحات السورة في المصحف (تقريبي: تبدأ من صفحة بدايتها وتنتهي قبل صفحة بداية التالية) */
const hqSpan=c=>{const a=EXS[c-1],n=c<114?EXS[c]:605;return[a,Math.max(a,n-1)]};
/* الصفحات التي أنجزها الطالب فعلاً (حسب الوضع: تسميع/مراجعة). ex = إدخال يُستثنى عند تعديله.
   pg[p]=1 لكل صفحة منجزة، ap[j]=1 إن دخلت في الجزء j صفحات محسوبة من سورة كاملة (تقريبية) */
function hqCov(s,rv,ex){const pg=new Uint8Array(606),ap=new Uint8Array(31);
 const mk=(a,b,x)=>{for(let p=Math.max(1,a);p<=Math.min(604,b);p++){pg[p]=1;if(x)ap[hqPJ(p)]=1}};
 (s.log||[]).forEach(e=>{if(!!e.v!=!!rv||(ex&&e.id==ex))return;
  if(e.k=='p')hqRg(e).forEach(r=>mk(r[0],r[1],0));
  else if(e.k=='j')hqJl(e).forEach(j=>mk(HQ_JS(j),HQ_JE(j),0));
  else if(e.k=='s')hqSl(e).forEach(c=>{const r=hqSpan(c);mk(r[0],r[1],1)});
  else{const c=Math.max(1,Math.min(114,Math.floor(+e.c)||1));if((Math.floor(+e.a)||1)==1&&(Math.floor(+e.b)||0)>=HQ_AYC[c-1]){const r=hqSpan(c);mk(r[0],r[1],1)}}});
 return{pg,ap}}
/* تقدّم كل جزء: d منجز، t الكل، r المتبقي، miss نطاقات الصفحات المتبقية */
function hqJz(s,rv,ex){const c=hqCov(s,rv,ex),o=[null];
 for(let j=1;j<=30;j++){let d=0;const miss=[];for(let p=HQ_JS(j);p<=HQ_JE(j);p++){if(c.pg[p])d++;else{const l=miss[miss.length-1];if(l&&l[1]==p-1)l[1]=p;else miss.push([p,p])}}
  o.push({j,d,t:HQ_JP(j),r:HQ_JP(j)-d,miss,ap:!!c.ap[j]})}
 o.cov=c.pg;return o}
/* الجزء الحالي: آخر جزء لمسه الطالب وهو لم يكتمل بعد */
function hqCur(s,rv,jz){const E=(s.log||[]).filter(e=>!!e.v==!!rv).slice().sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(a.id||0)-(b.id||0)),lt={};
 E.forEach((e,i)=>{let L=[];if(e.k=='p')L=hqRJt(hqRg(e));else if(e.k=='j')L=hqJl(e);else{const cs=e.k=='s'?hqSl(e):[Math.max(1,Math.min(114,Math.floor(+e.c)||1))];cs.forEach(c=>{const r=hqSpan(c);for(let j=hqPJ(r[0]);j<=hqPJ(r[1]);j++)L.push(j)})}L.forEach(j=>{lt[j]=i})});
 let b=0,bi=-1;for(let j=1;j<=30;j++){const z=jz[j];if(z.d>0&&z.r>0&&lt[j]!==undefined&&lt[j]>bi){bi=lt[j];b=j}}return b?jz[b]:null}
const hqPct=(d,t)=>t?Math.round(d/t*100):0;
const hqAvg=s=>{const x=hqSum(s,'all');return x.n?x.pg/x.n:0};
function hqSessT(r,avg){if(!(avg>=1)||!(r>0))return'';const k=Math.max(1,Math.ceil(r/avg-1e-9));return S.lang=='en'?'≈ '+k+(k==1?' session':' sessions')+' at their pace':'≈ '+hqJ(k)+' بمعدّله'}
/* نسبة ما أنجزه الطالب من المصحف */
const hqQp=cov=>{let n=0;for(let p=1;p<=604;p++)n+=cov[p];return n?Math.max(1,Math.round(n/6.04)):0};
function hqDayL(d){const td=ymd(new Date()),y=new Date();y.setDate(y.getDate()-1);if(d==td)return hqT('اليوم','Today');if(d==ymd(y))return hqT('أمس','Yesterday');const w=new Date(d+'T12:00:00');
 return(isNaN(w)?'':hqT(HQ_DN[w.getDay()],['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][w.getDay()])+' • ')+hqLtr(d)}
const hqBar=(t,back,act)=>`<div class="hzbar"><button type="button" class="hzbk" onclick="${back}" aria-label="${hqT('رجوع','Back')}">${svg('chev')}</button><span class="hqht"><b>${t}</b>${hqV.rv?`<span class="hqtag">${hqT('مراجعة','Review')}</span>`:''}</span><span class="hqxw">${act||''}</span></div>`;
const hqEdIc=(on)=>`<button type="button" class="hqxi" onclick="${on}" aria-label="${hqT('تعديل','Edit')}">${svg('edit')}</button>`;
/* ----- بطاقة الجزء الحالي (قابلة للضغط) ----- */
function hqCurCard(g,s,cur,avg){if(!cur)return'';const p=hqPct(cur.d,cur.t),st=hqSessT(cur.r,avg);
 return `<div class="hzcur" onclick="hqJzOpen(${g.id},${s.id},${cur.j})" role="button" tabindex="0"><div class="row sp" style="flex-wrap:nowrap"><b>${hqT('الجزء الحالي: ','Current juz: ')}${cur.j}</b><span class="hzcp">${p}%</span></div><div class="hqbar"><i style="width:${p}%"></i></div><div class="m">${hqT('أنجز '+cur.d+' من '+cur.t+' صفحة • متبقٍ '+hqPgs(cur.r),'Done '+cur.d+' of '+cur.t+' pages • '+hqPgs(cur.r)+' left')}${st?' • '+st:''}</div></div>`}
/* ----- شبكة تقدّم الأجزاء ----- */
function hqJzGrid(g,s,jz,cur){const full=jz.filter((z,i)=>i&&z.r==0).length;
 const cells=jz.slice(1).map(z=>`<button type="button" class="hzj${z.r==0?' dn':z.d?' pt':''}${cur&&cur.j==z.j?' cr':''}" style="--p:${hqPct(z.d,z.t)}" onclick="hqJzOpen(${g.id},${s.id},${z.j})" aria-label="${hqT('الجزء ','Juz ')}${z.j}: ${hqPct(z.d,z.t)}%"><b>${z.j}</b></button>`).join('');
 return `<div class="c hzjc"><div class="row sp" style="flex-wrap:nowrap"><b>${hqV.rv?hqT('مراجعة الأجزاء','Juz review'):hqT('تقدّم الأجزاء','Juz progress')}</b><span class="m">${hqT(full+' من 30 مكتمل',full+' of 30 complete')}</span></div><div class="hzjg">${cells}</div><div class="hzlg"><span><i class="dn"></i>${hqT('مكتمل','Complete')}</span><span><i class="pt"></i>${hqT('جارٍ','In progress')}</span><span><i></i>${hqT('لم يبدأ','Not started')}</span></div><div class="m" style="margin-top:6px">${hqT('اضغط على جزء لترى كم بقي منه','Tap a juz to see what is left')}</div></div>`}
/* ----- تفاصيل جزء: المنجز والمتبقي وزر تسجيل المتبقي ----- */
function hqJzOpen(gid,sid,j){const g=hqGrp(gid),s=hqStu(g,sid);if(!s)return;const jz=hqJz(s,hqV.rv),z=jz[j];if(!z)return;const p=hqPct(z.d,z.t),avg=hqAvg(s),st=hqSessT(z.r,avg);
 const body=z.r==0?`<div class="hzok">${svg('check')}<span>${hqT('الجزء مكتمل','This juz is complete')}</span></div>`
  :`<div class="m">${hqT('المتبقي: ','Left: ')}<b>${hqPgs(z.r)}</b></div><div class="m">${hqRT(z.miss)}</div>${st?`<div class="m">${st}</div>`:''}`;
 $('#sh').innerHTML=shW(`<b>${hqT('الجزء ','Juz ')}${j} — ${esc(s.n)}</b><div class="hzjd"><div class="hzbig"><b>${z.d}</b><span>/ ${z.t} ${hqT('صفحة','pages')}</span><em>${p}%</em></div><div class="hqbar"><i style="width:${p}%"></i></div>${body}${z.ap?`<div class="m">${hqT('الأرقام تقريبية لأن بعضها محسوب من سور كاملة.','Approximate: some pages are counted from whole surahs.')}</div>`:''}</div><div class="hqsv">${z.r?`<button type="button" onclick="hqEntOpen(${gid},${sid},0,{j:${j}})">${hqV.rv?hqT('سجّل المتبقي (مراجعة)','Record what is left (review)'):hqT('سجّل المتبقي','Record what is left')}</button>`:''}<button type="button" class="g" onclick="$('#sh').innerHTML=''">${hqT('إغلاق','Close')}</button></div>`)}
/* ----- إدخال جديد: أدوات تقدّم الأجزاء ----- */
const hqMissPg=(E,j)=>{const a=[];for(let p=HQ_JS(j);p<=HQ_JE(j);p++)if(!E.cv[p])a.push(p);return a};
/* من وضع «جزء»: سجّل المتبقي فقط (صفحات لم تُنجز بعد) بدل الجزء كاملاً */
/* أسطر المعاينة: وضع «جزء» ← ما أُنجز سابقاً، وضع «صفحة» ← كم يتبقى بعد هذا الإنجاز */
/* لا شيء محدد: اقتراح إكمال الجزء الحالي */
function hqCurHint(E){if(!E.cur||E.k=='a'||E.k=='s')return'';const c=E.cur;return `<div class="hzpl"><div class="m">${hqT('الجزء الحالي: '+c.j+' — أنجز '+c.d+' من '+c.t+' • المتبقي '+hqPgs(c.r),'Current juz: '+c.j+' — '+c.d+' of '+c.t+' done • '+hqPgs(c.r)+' left')}</div><button type="button" class="g hqrb" onclick="hqRestCur()">${hqT('اختر المتبقي من الجزء '+c.j,'Select what is left of juz '+c.j)}</button></div>`}
/* ===== صفحات المتابعة بالتصميم الجديد ===== */
const HQ_KI={j:'grid',s:'book',p:'lines',a:'tag'};
const hqKindT=n=>hqT(n==1?'جزء مكتمل':n==2?'جزءان مكتملان':n<=10?n+' أجزاء مكتملة':n+' جزءاً مكتملاً',n+' juz complete');
/* بطاقة طالب داخل المجموعة: صورة، اسم وحالة اليوم، ملخص الفترة، شريط الجزء الحالي، وزر إضافة سريعة */
/* بطاقة إنجاز في سجل الطالب */
const hqEnC=(g,s,e)=>{const v=hqEv(e);return `<div class="hze2"><span class="hzk k${HQ_KI[e.k]?e.k:'p'}">${svg(HQ_KI[e.k]||'lines')}</span><span class="hzb"><b>${hqDesc(e)}</b>${e.n?`<div class="m">${esc(e.n)}</div>`:''}</span><span class="hqbd">${hqN(v.pg,v.ap)}<small>${hqLb(v.pg,'p')}</small></span><span class="hzx"><button type="button" class="hzi" onclick="hqEntOpen(${g.id},${s.id},${e.id})" aria-label="${hqT('تعديل','Edit')}">${svg('edit')}</button><button type="button" class="hzi bad" onclick="hqEntDel(${g.id},${s.id},${e.id})" aria-label="${hqT('حذف','Delete')}">${svg('trash')}</button></span></div>`};
/* السجل مقسّم بالأيام مع مجموع كل يوم */
function hqLog(g,s,L){if(!L.length)return `<div class="c hze0"><span class="hzti">${svg('lines')}</span><div class="m">${hqW('لا إنجازات مسجّلة في هذه الفترة.','لا مراجعات مسجّلة في هذه الفترة.')}</div><button type="button" onclick="hqEntOpen(${g.id},${s.id},0)">${hqW('+ إنجاز','+ مراجعة')}</button></div>`;
 const days=[];L.forEach(e=>{const l=days[days.length-1];if(l&&l.d==e.d)l.L.push(e);else days.push({d:e.d,L:[e]})});
 return days.map(D=>{let pg=0,ap=false;D.L.forEach(e=>{const v=hqEv(e);pg+=v.pg;if(v.ap)ap=true});return `<div class="hzdh"><b>${hqDayL(D.d)}</b><span class="m">${hqN(pg,ap)} ${hqLb(pg,'p')}</span></div>`+D.L.map(e=>hqEnC(g,s,e)).join('')}).join('')}

/* ===== متابعة الطلاب (4): نافذة الإنجاز بتحديد موحّد وارتفاع ثابت ===== */
/* الصفحات هي الأصل: اختيار جزء أو سورة أو صفحة ينعكس على الباقي. E.ps صفحات صريحة، E.ss سور صريحة (تُحفظ كسور إن لم يُختر غيرها) */
const hqJRange=j=>{const a=[];for(let p=HQ_JS(j);p<=HQ_JE(j);p++)a.push(p);return a},hqSRange=c=>{const r=hqSpan(c),a=[];for(let p=r[0];p<=r[1];p++)a.push(p);return a},
 hqCnt=(a,set)=>{let n=0;a.forEach(p=>{if(set.has(p))n++});return n},
 hqEffSet=E=>{const s=new Set(E.ps);(E.ss||[]).forEach(c=>hqSRange(c).forEach(p=>s.add(p)));return s};
/* حالة عنصر في تبويبه: 2 محدّد كاملاً • 1 جزئياً • 0 لا شيء */
function hqItSt(E,k,i,eff,sp){if(k=='p')return eff.has(i)?2:0;
 if(k=='j'){const a=hqJRange(i),n=hqCnt(a,eff);return n==a.length?2:n?1:0}
 if((E.ss||[]).includes(i))return 2;const a=hqSRange(i),n=hqCnt(a,sp||new Set(E.ps));return n==a.length?2:n?1:0}
/* إضافة/إزالة صفحات؛ عند الإزالة تُفكَّك السور المختارة التي تمسّها إلى صفحات كي تبقى بقية صفحاتها */
function hqPgSet(E,pages,on,keep){const sp=new Set(E.ps);
 if(!on&&!keep)E.ss=(E.ss||[]).filter(c=>{const a=hqSRange(c);if(!a.some(p=>pages.has(p)))return true;a.forEach(p=>sp.add(p));return false});
 pages.forEach(p=>{if(on)sp.add(p);else sp.delete(p)});E.ps=[...sp].sort((a,b)=>a-b)}
function hqTogItem(E,k,i,on){const eff=hqEffSet(E);if(on===undefined)on=hqItSt(E,k,i,eff)!=2;
 if(k=='s'){if(on){if(!E.ss.includes(i))E.ss=[...E.ss,i].sort((a,b)=>a-b)}
  else{E.ss=E.ss.filter(c=>c!=i);const a=hqSRange(i);if(hqCnt(a,new Set(E.ps))==a.length)hqPgSet(E,new Set(a),false,1)}return}
 hqPgSet(E,new Set(k=='j'?hqJRange(i):[i]),on)}
function hqEntOpen(gid,sid,id,pre){const s=hqStu(hqGrp(gid),sid);if(!s)return;const e=id?(s.log||[]).find(x=>x.id==id):null;
 const E={gid,sid,id:e?e.id:0,d:ymd(new Date()),k:hqV.ek||'j',ss:[],ps:[],c:1,a:1,b:1,n:'',v:hqV.rv?1:0,rm:0,an:0};
 if(e){E.d=/^\d{4}-\d{2}-\d{2}$/.test(e.d||'')?e.d:E.d;E.n=e.n||'';E.v=e.v?1:0;E.k=e.k=='j'||e.k=='s'||e.k=='p'?e.k:'a';
  if(E.k=='j')hqJl(e).forEach(j=>{E.ps=E.ps.concat(hqJRange(j))});else if(E.k=='s')E.ss=hqSl(e);else if(E.k=='p')E.ps=hqR2P(hqRg(e));else{E.c=Math.max(1,Math.min(114,Math.floor(+e.c)||1));E.a=Math.floor(+e.a)||1;E.b=Math.floor(+e.b)||E.a}}
 E.jz=hqJz(s,E.v,E.id);E.cv=E.jz.cov;E.cur=hqCur(s,E.v,E.jz);
 if(pre&&pre.j&&!e){E.k='p';E.ps=hqMissPg(E,pre.j);hqV.ek='p'}
 hqEnt=E;hqEntSheet()}
/* الإدخال الصالح للحفظ، أو null. التمثيل: أجزاء كاملة بالضبط ← «جزء»، سور فقط ← «سورة»، غير ذلك ← صفحات */
function hqEntObj(E){const o={k:E.k,n:(E.n||'').trim()};
 if(E.k=='a'){const c=E.c,N=HQ_AYC[c-1];if(!(c>=1&&c<=114)||!Number.isInteger(E.a)||!Number.isInteger(E.b)||E.a<1||E.a>E.b||E.b>N)return null;o.c=c;o.a=E.a;o.b=E.b;return o}
 const eff=hqEffSet(E);if(!eff.size)return null;
 if(E.k=='j'){const J=[];let n=0;for(let j=1;j<=30;j++)if(hqCnt(hqJRange(j),eff)==HQ_JP(j)){J.push(j);n+=HQ_JP(j)}if(J.length&&n==eff.size){o.k='j';o.js=J;return o}}
 if(E.k=='s'&&E.ss.length&&!E.ps.length){o.k='s';o.ss=E.ss.slice();return o}
 o.k='p';o.pr=hqP2R([...eff]);return o}
function hqEntSheet(){const E=hqEnt;if(!E)return;
 const so=SUR.map((n,i)=>`<option value="${i+1}" ${E.c==i+1?'selected':''}>${i+1}. ${esc(hqSn(i+1))}</option>`).join(''),N=HQ_AYC[E.c-1]||1,
 num=(f,l)=>`<div style="flex:1;min-width:0"><div class="m">${l}</div><input type="number" inputmode="numeric" min="1" max="${N}" value="${E[f]>0?E[f]:''}" oninput="hqEf('${f}',this.value)"></div>`;
 const body=E.k=='a'?`<div class="m">السورة</div><select onchange="hqEs(+this.value)">${so}</select><div class="row" style="gap:8px;flex-wrap:nowrap">${num('a','من آية')}${num('b','إلى آية')}</div><div class="row" style="gap:10px;align-items:center;margin:2px 0 4px"><button type="button" class="g hqrb" onclick="hqAWhole()">السورة كاملة</button><span class="m">عدد آيات السورة: ${N}</span></div>`:hqGridUi(E);
 $('#sh').innerHTML=`<div class="sh" onclick="if(event.target==this)$('#sh').innerHTML=''"><div class="hqes" style="max-height:90%;overflow-y:auto"><div class="hqeh"><b>${E.id?(E.v?'تعديل المراجعة':'تعديل الإنجاز'):(E.v?'مراجعة جديدة':'إنجاز جديد')}</b><div class="hqch" style="margin:8px 0">${HQ_EK.map(([k,t])=>`<button type="button" class="${E.k==k?'on':'g'}" onclick="hqEk('${k}')">${t}</button>`).join('')}</div></div><div class="hqeb">${body}</div><div class="hqef"><div id="hqpv" class="c hqpv"></div><div id="hqab"></div><div class="row" style="gap:8px;flex-wrap:nowrap"><div style="flex:none;width:150px"><div class="m">التاريخ</div><input type="date" value="${esc(E.d)}" onchange="hqEnt.d=this.value||ymd(new Date());hqAbUi()"></div><div style="flex:1;min-width:0"><div class="m">ملاحظة (اختياري)</div><input maxlength="120" value="${esc(E.n)}" oninput="hqEnt.n=this.value"></div></div><div class="hqsv"><button type="button" onclick="hqEntSave()">حفظ</button><button type="button" class="g" onclick="$('#sh').innerHTML=''">إلغاء</button></div></div></div></div>`;
 hqSelUi();hqAbUi();if(E.k!='a'){const eff=[...hqEffSet(E)].sort((a,b)=>a-b),f=E.k=='s'?(E.ss[0]||0):E.k=='p'?(eff[0]||0):0;if(f)hqScr(f)}}
function hqScr(p){const g=$('#hqgs'),c=g&&g.querySelector('[data-i="'+p+'"]');if(g&&c)g.scrollTop=Math.max(0,c.offsetTop-g.clientHeight/2+c.offsetHeight/2)}
function hqGt(ev){const E=hqEnt;if(!E||E.k=='a')return;const b=ev.target.closest&&ev.target.closest('[data-i],[data-jz],[data-jzr]');if(!b)return;
 if(b.dataset.jzr){hqPJr(+b.dataset.jzr);return}
 if(b.dataset.jz){hqPJz(+b.dataset.jz);return}
 const i=+b.dataset.i,k=E.k;
 if(E.rm){if(!E.an){E.an=i}else{const x=Math.min(E.an,i),y=Math.max(E.an,i);for(let n=x;n<=y;n++)hqTogItem(E,k,n,true);E.an=0}}
 else hqTogItem(E,k,i);
 hqSelUi()}
function hqPJz(j){const E=hqEnt;if(!E||E.k!='p')return;hqTogItem(E,'j',j,hqItSt(E,'j',j,hqEffSet(E))!=2);hqSelUi()}
function hqPJr(j){const E=hqEnt;if(!E||E.k!='p'||!E.cv)return;hqPgSet(E,new Set(hqMissPg(E,j)),true);hqSelUi();const f=hqMissPg(E,j)[0];if(f)hqScr(f)}
function hqGAll(){const E=hqEnt;if(!E||E.k=='a')return;E.an=0;if(E.k=='s'){E.ps=[];E.ss=[...Array(114)].map((_,i)=>i+1)}else{E.ss=[];E.ps=[...Array(604)].map((_,i)=>i+1)}hqSelUi()}
function hqGClr(){const E=hqEnt;if(!E||E.k=='a')return;E.ps=[];E.ss=[];E.an=0;hqSelUi()}
function hqSelUi(){const E=hqEnt;if(!E)return;
 if(E.k!='a'){const eff=hqEffSet(E),sp=new Set(E.ps),k=E.k;
  document.querySelectorAll('#hqgr [data-i]').forEach(b=>{const i=+b.dataset.i,st=hqItSt(E,k,i,eff,sp);b.classList.toggle('g',st!=2);b.classList.toggle('pt',st==1);b.classList.toggle('an',E.an==i)});
  document.querySelectorAll('#hqgr [data-jz]').forEach(b=>{const j=+b.dataset.jz,t=hqItSt(E,'j',j,eff)==2?'إلغاء الجزء':'تحديد الجزء';if(b.textContent!=t&&b.textContent!=trs(t))b.textContent=t});
  const h=$('#hqhint');if(h)h.textContent=E.rm?(E.an?'الآن اختر نهاية النطاق':'اختر بداية النطاق ثم نهايته'):hqHint(E.k);
  [0,1].forEach(m=>{const b=$('#hqm'+m);if(b)b.className=(!!E.rm==!!m)?'on':'g'})}
 hqPrev()}
/* من الصفحات المحدّدة: الأجزاء الكاملة والسور الكاملة المكافئة */
function hqEntEq(E){const eff=hqEffSet(E),sp=new Set(E.ps),J=[],S2=new Set(E.ss);for(let j=1;j<=30;j++)if(hqCnt(hqJRange(j),eff)==HQ_JP(j))J.push(j);
 for(let c=1;c<=114;c++){if(S2.has(c))continue;const a=hqSRange(c);if(hqCnt(a,sp)==a.length)S2.add(c)}return{n:eff.size,J,S:[...S2].sort((a,b)=>a-b)}}
function hqPrev(){const E=hqEnt,p=$('#hqpv');if(!p||!E)return;const o=hqEntObj(E);
 if(!o){p.innerHTML=`<span class="m"${E.k=='a'?' style="color:var(--bad)"':''}>${hqEntMsg(E)}</span>`+hqCurHint(E);return}
 const v=hqEv(o);let x=`<b>${hqDesc(o)}</b>`,q=null;
 if(o.k!='a'){q=hqEntEq(E);x+=`<div class="m">${hqN(v.pg,v.ap)} ${hqT('صفحة','pages')}${q.J.length?' • '+hqT(q.J.length+(q.J.length==1?' جزء كامل':' أجزاء كاملة'),q.J.length+' full juz'):''}${q.S.length?' • '+hqT(q.S.length+' سورة كاملة',q.S.length+(q.S.length==1?' full surah':' full surahs')):''}</div>`}
 else x+=`<div class="m">${hqN(v.pg,v.ap)} ${hqT('صفحة','pages')}${v.sr?' • '+hqT('سورة كاملة','full surah'):''}</div>`;
 if(o.k=='p'){const J=hqRJt(o.pr),S2=hqRS(o.pr);x+=`<div class="m">${J.length==1?'الجزء ':'الأجزاء '}${hqJT(J)} • ${S2.length==1?'السورة: ':'السور: '}${esc(hqSnL(S2))}</div>`}
 if(v.ap)x+=`<div class="m">عدد الصفحات تقريبي لأن بعض السور تشترك في الصفحة نفسها.</div>`;
 x+=hqJzLines(E);
 p.innerHTML=x}
/* أسطر المعاينة: لكل جزء يمسّه التحديد ← ما يتبقى بعد هذا الإنجاز، وزر «سجّل المتبقي فقط» إن تداخل مع ما أُنجز سابقاً */
function hqJzLines(E){if(!E.jz||!E.cv||E.k=='a')return'';const eff=hqEffSet(E);if(!eff.size)return'';const L=[];let dup=false;
 [...new Set([...eff].map(hqPJ))].slice(0,6).forEach(j=>{let left=0,ov=0,sel=0;const z=E.jz[j];for(let p=HQ_JS(j);p<=HQ_JE(j);p++){if(eff.has(p)){sel++;if(E.cv[p])ov++}else if(!E.cv[p])left++}
  if(ov)dup=true;const pre=z&&z.d?hqT('أنجز سابقاً '+z.d+'/'+z.t+' • ','Done before '+z.d+'/'+z.t+' • '):'';
  L.push(left?hqT('الجزء '+j+': '+pre+'يتبقى بعد هذا '+hqPgs(left),'Juz '+j+': '+pre+hqPgs(left)+' left after this'):(ov==sel&&sel==HQ_JP(j)?hqT('الجزء '+j+': مكتمل سابقاً','Juz '+j+': already complete'):hqT('الجزء '+j+': يكتمل بهذا الإنجاز ✓','Juz '+j+': complete after this ✓')))});
 if(!L.length)return'';return `<div class="hzpl">${L.map(t=>`<div class="m">${t}</div>`).join('')}${dup?`<button type="button" class="g hqrb" onclick="hqRestSel()">${hqT('سجّل المتبقي فقط','Record only what is left')}</button>`:''}</div>`}
/* احذف ما أُنجز سابقاً من التحديد (يبقى المتبقي فقط) */
function hqRestSel(){const E=hqEnt;if(!E||!E.cv)return;const set=[...hqEffSet(E)].filter(p=>!E.cv[p]);E.k='p';E.ps=set;E.ss=[];E.rm=0;E.an=0;hqV.ek='p';hqEntSheet()}
function hqRestCur(){const E=hqEnt;if(!E||!E.cur)return;E.k='p';E.ps=hqMissPg(E,E.cur.j);E.ss=[];E.rm=0;E.an=0;hqV.ek='p';hqEntSheet()}
/* ===== إحصاءات موحّدة: الأجزاء والسور الكاملة تُشتق من الصفحات المسجّلة (أيّ طريقة تسجيل) ===== */
/* P كل الصفحات (للأجزاء) • Q صفحات من تسجيلات الصفحات/الأجزاء (لاشتقاق السور) • S سور صريحة (سورة كاملة أو آيات تغطيها) */
function hqPer(st,per){const P=new Uint8Array(606),Q=new Uint8Array(606),S2=new Set();
 (st.log||[]).forEach(e=>{if(!hqIn(e,per))return;const mk=(a,b,q)=>{for(let p=Math.max(1,a);p<=Math.min(604,b);p++){P[p]=1;if(q)Q[p]=1}};
  if(e.k=='p')hqRg(e).forEach(r=>mk(r[0],r[1],1));
  else if(e.k=='j')hqJl(e).forEach(j=>mk(HQ_JS(j),HQ_JE(j),1));
  else if(e.k=='s')hqSl(e).forEach(c=>{S2.add(c);const r=hqSpan(c);mk(r[0],r[1],0)});
  else{const c=Math.max(1,Math.min(114,Math.floor(+e.c)||1));if((Math.floor(+e.a)||1)==1&&(Math.floor(+e.b)||0)>=HQ_AYC[c-1]){S2.add(c);const r=hqSpan(c);mk(r[0],r[1],0)}}});
 const J=[];for(let j=1;j<=30;j++){let all=true;for(let p=HQ_JS(j);p<=HQ_JE(j);p++)if(!P[p]){all=false;break}if(all)J.push(j)}
 for(let c=1;c<=114;c++){if(S2.has(c))continue;const r=hqSpan(c);let all=true;for(let p=r[0];p<=r[1];p++)if(!Q[p]){all=false;break}if(all)S2.add(c)}
 let up=0;for(let p=1;p<=604;p++)up+=P[p];return{P,Q,J,S:[...S2].sort((a,b)=>a-b),up}}
function hqSum(st,per){const t={pg:0,jz:0,sr:0,n:0,last:'',ap:false,up:0},ds=new Set();(st.log||[]).forEach(e=>{if(!hqIn(e,per))return;const v=hqEv(e);t.pg+=v.pg;t.n++;ds.add(e.d);if(e.d>t.last)t.last=e.d;if(v.ap)t.ap=true});
 const d=hqPer(st,per);t.jz=d.J.length;t.sr=d.S.length;t.up=d.up;t.nd=ds.size;return t}
function hqLists(kind,gid,sid){const g=hqGrp(gid);if(!g)return;const sts=sid?[hqStu(g,sid)].filter(Boolean):(g.st||[]);
 const secs=sts.map(s=>{const d=hqPer(s,hqV.per);
  if(kind=='s')return{n:s.n,c:d.S.length,h:d.S.map(c=>`<span class="hqtg">${esc(hqSn(c))}</span>`).join('')};
  if(kind=='j')return{n:s.n,c:d.J.length,h:d.J.map(j=>`<span class="hqtg">${hqT('الجزء ','Juz ')}${j}</span>`).join('')};
  const pg=[];for(let p=1;p<=604;p++)if(d.P[p])pg.push(p);
  return{n:s.n,c:d.up,h:hqP2R(pg).map(x=>`<span class="hqtg">${x[0]==x[1]?'ص '+x[0]:'ص '+x[0]+' - '+x[1]}</span>`).join('')}});
 const nm=kind=='s'?'السور الكاملة':kind=='j'?'الأجزاء المنجزة':'الصفحات المنجزة',one=!!sid,any=secs.some(x=>x.c);
 const body=any?secs.filter(x=>x.c).map(x=>`<div class="hqsec">${one?'':`<b>${esc(x.n)}</b> <span class="m">(${x.c})</span><div></div>`}${x.h}</div>`).join(''):'<div class="m" style="padding:10px 0;text-align:center">لا شيء في هذه الفترة</div>';
 $('#sh').innerHTML=shW(`<b>${nm}</b><div class="m" style="margin:2px 0 6px">${hqT('تُحسب من كل ما سُجّل بالصفحات والأجزاء والسور معاً، بدون تكرار','Counted from everything logged by pages, juz and surahs together, without repeats')}</div><div style="max-height:55vh;overflow:auto">${body}</div><button type="button" class="g" onclick="$('#sh').innerHTML=''">إغلاق</button>`)}

/* ===== الحضور والدوام: g.att[تاريخ][معرّف الطالب] = p حاضر • l متأخر • e بعذر • a غائب. من سمّع في اليوم يُعدّ حاضراً تلقائياً ===== */
const HQ_AS=[['p','حاضر','Present','check'],['l','متأخر','Late','hourglass'],['e','بعذر','Excused','pause'],['a','غائب','Absent','userx']];
const hqIsWork=(g,d)=>{const w=new Date(d+'T12:00:00').getDay();return hqDaysClean(g.days).includes(w)&&!(g.off||[]).some(x=>x&&x.d==d)};
/* سياق حساب لمجموعة: الأيام المعدودة (دوام أو فيها تسجيل) من الأحدث، وتواريخ تسميع كل طالب */
function hqCtx(g,n){const R=n&&typeof n=='object'?n:null,N=R?Math.min(400,R.n):n,ds={},all=new Set();(g.st||[]).forEach(s=>{const z=new Set((s.log||[]).map(e=>e.d));ds[s.id]=z;z.forEach(d=>all.add(d))});
 const H=[],a0=R?new Date(R.t+'T12:00:00'):new Date();for(let i=0;i<N;i++){const x=new Date(a0);x.setDate(x.getDate()-i);const d=ymd(x),a=g.att&&g.att[d];if(hqIsWork(g,d)||all.has(d)||(a&&Object.keys(a).length)||(R&&R.n==1))H.push(d)}return{g,n:N,ds,H}}
const hqAtOf=(C,s,d)=>{const m=C.g.att&&C.g.att[d]&&C.g.att[d][s.id];return m?{s:m,auto:0}:C.ds[s.id]&&C.ds[s.id].has(d)?{s:'p',auto:1}:{s:'',auto:0}};
/* إحصاء الحضور: النسبة = (حاضر+متأخر) ÷ (حاضر+متأخر+غائب) • «بعذر» وغير المسجّل لا يدخلان في النسبة */
function hqAtSt(C,s,nd){const t={p:0,l:0,e:0,a:0,u:0,n:C.H.length};const td=ymd(new Date());let k=0,brk=false;
 C.H.forEach(d=>{const x=hqAtOf(C,s,d).s;if(x)t[x]++;else t.u++;
  if(!brk){if(x=='p'||x=='l')k++;else if(x=='e'||(d==td&&!x)){}else brk=true}});
 const den=t.p+t.l+t.a;t.rate=den?Math.round((t.p+t.l)/den*100):null;t.streak=k;t.dots=C.H.slice(0,nd||10).reverse().map(d=>hqAtOf(C,s,d).s||'u');return t}
const hqAtDate=()=>{const td=ymd(new Date());return hqV.ad&&hqV.ad<td?hqV.ad:td};
/* غائب/بعذر لا يجتمع مع إنجاز مسجّل في اليوم نفسه: إن وُجد إنجاز يُطلب حذفه أولاً */
const hqAtAbs=(g,sid,d)=>{const m=g&&g.att&&g.att[d]&&g.att[d][sid];return m=='a'||m=='e'?m:''};
function hqAbUi(){const el=$('#hqab'),E=hqEnt;if(!el||!E)return;const g=hqGrp(E.gid),ab=hqAtAbs(g,E.sid,E.d||ymd(new Date()));
 el.innerHTML=ab?`<div class="hqabw"><span>${svg('userx')}<span>${ab=='a'?hqT('الطالب غائب في هذا التاريخ — لا يمكن تسجيل إنجاز.','The student is absent on this date — cannot log a session.'):hqT('الطالب غائب بعذر في هذا التاريخ — لا يمكن تسجيل إنجاز.','The student is excused on this date — cannot log a session.')}</span></span><button type="button" class="g hqrb" onclick="hqAbFix()">${hqT('اجعله حاضراً','Mark present')}</button></div>`:''}
function hqAbFix(){const E=hqEnt;if(!E)return;const g=hqGrp(E.gid);if(!g)return;const d=E.d||ymd(new Date());g.att=g.att||{};(g.att[d]=g.att[d]||{})[E.sid]='p';save();hqAbUi()}
function hqAtSet(gid,sid,d,st){const g=hqGrp(gid),s0=g&&hqStu(g,sid);if(!s0)return;
 if((st=='a'||st=='e')&&!(g.att&&g.att[d]&&g.att[d][sid]==st)&&(s0.log||[]).some(e=>e.d==d)){toast(hqT('لا يمكن تسجيله غائباً: لديه إنجاز مسجّل في هذا اليوم — احذف الإنجاز أولاً.','Cannot mark absent: there is a session logged on this day — delete it first.'));return}
 g.att=g.att||{};const a=g.att[d]=g.att[d]||{};if(a[sid]==st)delete a[sid];else a[sid]=st;if(!Object.keys(a).length)delete g.att[d];
 const t=new Date(),c=new Date(t);c.setDate(c.getDate()-400);let lim=ymd(c);const py=(t.getFullYear()-1)+'-01-01';if(py<lim)lim=py;Object.keys(g.att).forEach(k=>{if(k<lim)delete g.att[k]});save();hqAtRefresh()}
function hqAtAll(gid,d){const g=hqGrp(gid);if(!g)return;g.att=g.att||{};const a=g.att[d]=g.att[d]||{};(g.st||[]).forEach(s=>{if(!a[s.id])a[s.id]='p'});save();hqAtRefresh();toast(hqT('تم تسجيل الجميع حاضرين','Everyone marked present'))}
function hqAtClr(gid,d){const g=hqGrp(gid);if(!g)return;ask(hqT('مسح تسجيل حضور هذا اليوم؟ (يبقى من سمّع حاضراً تلقائياً)','Clear this day\'s attendance marks? (Students who recited stay present automatically)'),()=>{if(g.att)delete g.att[d];save();hqAtRefresh()},hqT('نعم، امسح','Yes, clear'))}
function hqAtNav(n){const td=ymd(new Date()),x=new Date(hqAtDate()+'T12:00:00');x.setDate(x.getDate()+n);const d=ymd(x);hqV.ad=d>=td?td:d;hqAtRefresh()}
function hqAtToday(){hqV.ad=ymd(new Date());hqAtRefresh()}
/* فتح ملف الطالب مباشرة (من صف الحضور وغيره): نفس تنقّل بقية القوائم + رجوع لأعلى الصفحة */
function hqStOpen(gid,sid){hqV.g=gid;hqV.v='s';hqV.s=sid;draw();window.scrollTo(0,0)}
function hqAtGo(gid){hqV.v='g';hqV.g=gid;hqV.gt='at';hqV.ad=ymd(new Date());draw();window.scrollTo(0,0)}
function hqAtRefresh(){const g=hqGrp(hqV.g),el=$('#hvat');if(g&&el&&tab=='hq'&&hqV.v=='g'&&(hqV.gt||'st')=='at')el.outerHTML=hqAtView(g);else draw()}
function hqAtCnt(C,d){const c={p:0,l:0,e:0,a:0,u:0};(C.g.st||[]).forEach(s=>{const x=hqAtOf(C,s,d).s;c[x||'u']++});return c}
function hqAtDayChip(g,d){const off=(g.off||[]).find(x=>x&&x.d==d);if(off)return `<span class="hvst off">${hqT('الدوام معطّل','Class cancelled')}${off.r?': '+esc(off.r):''}</span>`;if(!hqDaysClean(g.days).length)return'';
 return hqIsWork(g,d)?`<span class="hvst on">${hqT('يوم دوام','Class day')}</span>`:`<span class="hvst">${hqT('خارج أيام الدوام','Not a class day')}</span>`}
const hqDots=a=>`<span class="hvdots">${a.map(x=>`<i class="${x}"></i>`).join('')}</span>`;
function hqAtRow(C,s,d){const g=C.g,o=hqAtOf(C,s,d),A=hqAtSt(C,s,10);
 const seg=HQ_AS.map(([k,a,b,ic])=>`<button type="button" class="s${k}${o.s==k?' on':''}${o.s==k&&o.auto?' au':''}" onclick="hqAtSet(${g.id},${s.id},'${d}','${k}')" aria-pressed="${o.s==k}">${svg(ic)}<span>${hqT(a,b)}</span></button>`).join('');
 return `<div class="hva"><div class="hvah"><button type="button" class="hvbt hvlk" onclick="hqStOpen(${g.id},${s.id})" aria-label="${hqT('فتح ملف الطالب: ','Open student profile: ')}${esc(s.n)}">${hqAv(s)}<span class="hvn"><b>${esc(s.n)}</b>${hqDots(A.dots)}</span><span class="ch">${svg('chev')}</span></button><span class="hvrt"><b>${A.rate==null?'—':A.rate+'%'}</b><small>${A.streak?svg('flame')+' '+A.streak:hqT('نسبة الحضور','Attendance')}</small></span></div>${o.auto?`<div class="m hvau">${hqT('حاضر تلقائياً لأنه سمّع اليوم — اضغط «حاضر» لتثبيته','Present automatically (recited today) — tap Present to confirm')}</div>`:''}<div class="hvsg">${seg}</div></div>`}
function hqAtView(g){const L=g.st||[],d=hqAtDate(),C=hqCtx(g,30),td=ymd(new Date()),w=new Date(d+'T12:00:00'),c=hqAtCnt(C,d);
 const dn=hqT(HQ_DN[w.getDay()],['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][w.getDay()]);
 const chips=[['p',c.p],['l',c.l],['e',c.e],['a',c.a],['u',c.u]].map(([k,n])=>`<span class="hvc c${k}"><b>${n}</b>${k=='u'?hqT('غير مسجّل','Unmarked'):hqT(HQ_AS.find(x=>x[0]==k)[1],HQ_AS.find(x=>x[0]==k)[2])}</span>`).join('');
 return `<div id="hvat" class="hvat"><div class="hvdn"><button type="button" class="hvnb" onclick="hqAtNav(-1)" aria-label="${hqT('اليوم السابق','Previous day')}">${svg('chev')}</button><div class="hvdt"><b>${dn}</b><span>${hqLtr(d)}</span>${d==td?`<em>${hqT('اليوم','Today')}</em>`:`<button type="button" class="g hvtd" onclick="hqAtToday()">${hqT('اليوم','Today')}</button>`}</div><button type="button" class="hvnb nx" onclick="hqAtNav(1)" ${d>=td?'disabled':''} aria-label="${hqT('اليوم التالي','Next day')}">${svg('chev')}</button></div>`
 +`<div class="hvdc">${hqAtDayChip(g,d)}</div>`
 +(L.length?`<div class="hvcs">${chips}</div><div class="hvact"><button type="button" onclick="hqAtAll(${g.id},'${d}')">${svg('check')} ${hqT('الكل حاضر','All present')}</button><button type="button" class="g" onclick="hqAtClr(${g.id},'${d}')">${hqT('مسح التسجيل','Clear marks')}</button><button type="button" class="g" onclick="hqAROpen(${g.id},0)">${svg('file')} ${hqT('تقرير PDF','PDF report')}</button></div>`+L.map(s=>hqAtRow(C,s,d)).join('')
 :`<div class="c hze0"><span class="hzti">${svg('group')}</span><div class="m">${hqT('لا طلاب في هذه المجموعة بعد.','No students in this group yet.')}</div><button type="button" onclick="hqSNew(${g.id})">+ ${hqT('طالب','Student')}</button></div>`)
 +`<div class="hvlg"><span><i class="p"></i>${hqT('حاضر','Present')}</span><span><i class="l"></i>${hqT('متأخر','Late')}</span><span><i class="e"></i>${hqT('بعذر','Excused')}</span><span><i class="a"></i>${hqT('غائب','Absent')}</span><span><i class="u"></i>${hqT('غير مسجّل','Unmarked')}</span></div><div class="m hvnt">${hqT('النقاط: آخر 10 أيام دوام. النسبة تُحسب من آخر 30 يوماً، ولا يدخل فيها «بعذر» ولا غير المسجّل.','Dots: last 10 class days. The rate covers the last 30 days; excused and unmarked days are not counted.')}</div></div>`}
/* شارة حضور اليوم على بطاقة الطالب (غائب/بعذر/متأخر)، وإلا شارة «سمّع/لم يسمّع» */
function hqAtChip(g,s,td){const m=g.att&&g.att[td]&&g.att[td][s.id];const x=HQ_AS.find(a=>a[0]==m);return m&&m!='p'?`<span class="hvbd s${m}">${svg(x[3])}<span>${hqT(x[1],x[2])}</span></span>`:''}
/* ===== الترتيب ===== */
const HQ_RM=[['pg','الصفحات','Pages'],['cv','حفظ المصحف','Quran %'],['at','الحضور','Attendance'],['st','الالتزام','Streak']];
const hqPerDays=()=>/^\d+$/.test(String(hqV.per))?+hqV.per:30;
function hqRkRows(g,m){const C=hqCtx(g,hqPerDays());
 const R=(g.st||[]).map(s=>{let v=0,t='',pr=0;
  if(m=='pg'){const x=hqSum(s,hqV.per);v=x.pg;t=hqN(x.pg,x.ap)+' '+hqLb(x.pg,'p');pr=x.n}
  else if(m=='cv'){const q=hqQp(hqJz(s,hqV.rv).cov);v=q;t=q+'%';pr=q}
  else if(m=='at'){const A=hqAtSt(C,s);v=A.rate==null?-1:A.rate;t=A.rate==null?'—':A.rate+'%';pr=A.rate==null?0:1}
  else{const A=hqAtSt(C,s);v=A.streak;t=A.streak+' '+hqT('يوم','d');pr=A.streak}
  return{s,v,t,pr}});
 R.sort((a,b)=>b.v-a.v||(a.s.n||'').localeCompare(b.s.n||''));return R}
function hqRank(g){const m=hqV.rkm||'pg',R=hqRkRows(g,m),mx=Math.max(1,...R.map(x=>x.v)),go=s=>`onclick="hqV.v='s';hqV.s=${s.id};draw()"`;
 const chips=`<div class="hqch hvrc">${HQ_RM.map(([k,a,b])=>`<button type="button" class="${m==k?'on':'g'}" onclick="hqV.rkm='${k}';draw()">${hqT(a,b)}</button>`).join('')}</div>`;
 if(!R.length)return chips+`<div class="c hze0"><span class="hzti">${svg('trophy')}</span><div class="m">${hqT('أضف طلاباً ليظهر الترتيب.','Add students to see the ranking.')}</div></div>`;
 const top=R.filter(x=>x.pr>0).slice(0,3),pod=top.length?`<div class="hvpod">${[1,0,2].filter(i=>top[i]).map(i=>{const x=top[i];return `<div class="hvp p${i+1}" ${go(x.s)} role="button" tabindex="0"><span class="hvpa">${hqAv(x.s,'big')}<em>${i+1}</em></span><b>${esc(x.s.n)}</b><span class="hvv">${hqLtr(x.t)}</span><i class="hvb"></i></div>`}).join('')}</div>`:'';
 const rest=R.map((x,i)=>({x,i})).filter(o=>!(o.i<3&&o.x.pr>0));
 const rows=rest.map(({x,i})=>`<div class="hvr" ${go(x.s)} role="button" tabindex="0"><span class="hvrn">${i+1}</span>${hqAv(x.s)}<span class="hvrm"><b>${esc(x.s.n)}</b><span class="hqbar"><i style="width:${x.v>0?Math.round(x.v/mx*100):0}%"></i></span></span><span class="hqbd">${hqLtr(x.t)}</span></div>`).join('');
 return chips+(pod||`<div class="c hze0"><span class="hzti">${svg('trophy')}</span><div class="m">${m=='at'?hqT('سجّل الحضور ليظهر الترتيب.','Take attendance to see the ranking.'):hqT('لا بيانات في هذه الفترة.','No data in this period.')}</div></div>`)+(rows?`<div class="hvrl">${rows}</div>`:'')+`<div class="m hvnt">${m=='at'?hqT('الحضور من آخر '+hqPerDays()+' يوماً','Attendance over the last '+hqPerDays()+' days'):m=='cv'?hqT('نسبة ما أنجزه كل طالب من المصحف (بلا تكرار)','Share of the Quran each student has covered (no repeats)'):m=='st'?hqT('أيام الدوام المتتالية بحضور','Consecutive class days attended'):hqT('مجموع الصفحات في الفترة المختارة','Total pages in the selected period')}</div>`}

/* ===== صفحة المجموعة بالتصميم الجديد: الطلاب • الحضور • الترتيب ===== */

/* ---------- متابعة الطلاب (تصميم هادئ): صفحة المجموعة • صفحة الطالب • تقرير الحضور PDF • المقارنات بالرسم البياني ---------- */
Object.assign(IC,{link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'});
/* ----- مكوّنات صغيرة مشتركة ----- */
const hqStrip=a=>`<div class="hzst">${a.map(([n,l,oc])=>`<div class="hzsi"${oc?` onclick="${oc}" role="button" tabindex="0"`:''}><b>${hqLtr(n)}</b><span>${l}</span></div>`).join('')}</div>`;
/* حالة الطيّ: ما ضغطه المستخدم يُحفظ؛ وإن لم يضغط بعد يُفتح القسم افتراضياً إذا طُلب (def) */
const hqAcOpen=(k,def)=>hqV.ac&&k in hqV.ac?!!hqV.ac[k]:!!def;
function hqAcT(k,el){hqV.ac=hqV.ac||{};const c=el&&el.closest('.hzac'),on=c?!c.classList.contains('open'):!hqAcOpen(k);hqV.ac[k]=on?1:0;if(c){c.classList.toggle('open',on);el.setAttribute('aria-expanded',on?'true':'false')}}
const hqAcc=(k,title,sum,body,def)=>`<div class="c hzac${hqAcOpen(k,def)?' open':''}"><button type="button" class="hzah" onclick="hqAcT('${k}',this)" aria-expanded="${hqAcOpen(k,def)}"><b>${title}</b><span class="hzas">${sum}</span><span class="ch">${svg('chev')}</span></button><div class="hzab"><div class="hzai"><div class="hzap">${body}</div></div></div></div>`;
function hqWaOpenG(id){const g=hqGrp(id);if(g&&g.wa)hqWaOpen(g.wa)}
/* ----- صف طالب داخل المجموعة ----- */
function hqSc(g,s,dy,td,rk){const x=hqSum(s,hqV.per),jz=hqJz(s,hqV.rv),cur=hqCur(s,hqV.rv,jz),p=cur?hqPct(cur.d,cur.t):0,ac=hqAtChip(g,s,td);
 return `<div class="hzs" onclick="hqV.v='s';hqV.s=${s.id};draw()"><span class="hzsm">${hqAv(s)}${rk?`<span class="hvmk m${rk}">${rk}</span>`:''}</span><span class="hzb"><div class="hqnm"><b>${esc(s.n)}</b>${ac||hqBadge(s,dy,td)}</div><div class="m">${x.n?`${hqN(x.pg,x.ap)} صفحة • ${hqJ(x.n)}`:hqW('لا إنجاز في هذه الفترة','لا مراجعة في هذه الفترة')}</div>${cur?`<div class="hzpb"><i style="width:${p}%"></i></div><div class="m hzcm">${hqT('الجزء '+cur.j+' • بقي '+hqPgs(cur.r),'Juz '+cur.j+' • '+hqPgs(cur.r)+' left')}</div>`:''}</span><button type="button" class="hzq" onclick="event.stopPropagation();hqEntOpen(${g.id},${s.id},0)" aria-label="${hqT(hqW('إضافة إنجاز','إضافة مراجعة'),hqV.rv?'Add review':'Add session')}">${svg('plus')}</button><span class="ch">${svg('chev')}</span></div>`}
function hqStList(g,dy,td){const L=g.st||[];if(!L.length)return `<div class="c hze0"><span class="hzti">${svg('group')}</span><div class="m">${hqT('لا طلاب في هذه المجموعة بعد.','No students in this group yet.')}</div><button type="button" onclick="hqSNew(${g.id})">+ ${hqT('طالب','Student')}</button></div>`;
 const so=hqV.so||'pg';let A=L.map(s=>({s,pg:hqSum(s,hqV.per).pg}));
 if(so=='pg')A.sort((a,b)=>b.pg-a.pg||(a.s.n||'').localeCompare(b.s.n||''));else if(so=='abc')A.sort((a,b)=>(a.s.n||'').localeCompare(b.s.n||''));
 return A.map((o,i)=>hqSc(g,o.s,dy,td,so=='pg'&&i<3&&o.pg>0&&hqV.per!='1'?i+1:0)).join('')}
const hqSoSel=()=>{const so=hqV.so||'pg';return `<select class="hzso" onchange="hqV.so=this.value;draw()" aria-label="${hqT('ترتيب القائمة','Sort')}">${[['pg','الأكثر إنجازاً','Most progress'],['abc','الأبجدي','A–Z'],['add','ترتيب الإضافة','Added order']].map(([k,a,b])=>`<option value="${k}"${so==k?' selected':''}>${hqT(a,b)}</option>`).join('')}</select>`};
/* ----- صفحة المجموعة: رأس صغير • تبويبات • فترة بصف واحد • شريط إحصاءات • قائمة ----- */
function hqGroup(g){const t=hqGSum(g,hqV.per),L=g.st||[],dy=hqDayState(g),td=ymd(new Date()),gt=hqV.gt=['at','rk'].includes(hqV.gt)?hqV.gt:'st';
 const C=hqCtx(g,1),ct=hqAtCnt(C,td),pres=ct.p+ct.l,tdc=dy=='on'||ct.p+ct.l+ct.e+ct.a?`<span class="hzch">${svg('calendar')} ${hqT('حضور اليوم '+pres+'/'+L.length,'Present today '+pres+'/'+L.length)}</span>`:'';
 const seg=`<div class="hvseg3" role="tablist">${[['st','users',hqT('الطلاب','Students')],['at','calendar',hqT('الحضور','Attendance')],['rk','trophy',hqT('الترتيب','Ranking')]].map(([k,ic,tt])=>`<button type="button" class="${gt==k?'on':''}" onclick="hqV.gt='${k}';draw()" role="tab" aria-selected="${gt==k}">${svg(ic)}<span>${tt}</span></button>`).join('')}</div>`;
 let body='';
 if(gt=='st')body=hqDayCard(g,dy)+hqPerBar()+hqStrip([[hqN(t.pg,t.ap),hqLb(t.pg,'p'),`hqLists('p',${g.id},0)`],[hqN(t.jz),hqLb(t.jz,'j'),`hqLists('j',${g.id},0)`],[hqN(t.sr),hqLb(t.sr,'s'),`hqLists('s',${g.id},0)`],[t.act+'/'+t.k,hqW('طلاب أنجزوا','طلاب راجعوا')]])
  +`<div class="hzsec hzsc2"><b>${hqT('الطلاب','Students')}<span class="m">${L.length}</span></b><span class="hzsx">${L.length>1?hqSoSel():''}<button type="button" class="g hqrb" onclick="hqSNew(${g.id})">+ ${hqT('طالب','Student')}</button></span></div>`+hqStList(g,dy,td)+'<div style="height:24px"></div>';
 else if(gt=='at')body=hqAtView(g)+'<div style="height:24px"></div>';
 else body=hqPerBar()+hqRank(g)+'<div style="height:24px"></div>';
 return hqBar(hqT('متابعة الطلاب','Students'),"hqV.v='grp';draw()",hqEdIc(`hqGEdit(${g.id})`)+(L.length?hqARIc(g.id,0)+hqIc2(g.id,0):''))
 +`<div class="hzh hzg"><div class="hzh1">${hqGAv(g,'big')}<span class="hzn"><b class="hzt1">${esc(g.n)}</b><div class="m">${hqSJ(t.k)}</div>${tdc?`<div class="hzchs">${tdc}</div>`:''}</span>${g.wa?`<button type="button" class="hqxi" onclick="hqWaOpenG(${g.id})" aria-label="${hqT('فتح مجموعة الواتساب','Open WhatsApp group')}" title="${hqT('فتح مجموعة الواتساب','Open WhatsApp group')}">${svg('chat')}</button>`:''}</div></div>`+(L.length?cmBtn(g.id):'')+seg+body}
/* ----- شبكة تقدّم الأجزاء (داخل القسم القابل للطيّ) ----- */
function hqJzGridIn(g,s,jz,cur){const cells=jz.slice(1).map(z=>`<button type="button" class="hzj${z.r==0?' dn':z.d?' pt':''}${cur&&cur.j==z.j?' cr':''}" style="--p:${hqPct(z.d,z.t)}" onclick="hqJzOpen(${g.id},${s.id},${z.j})" aria-label="${hqT('الجزء ','Juz ')}${z.j}: ${hqPct(z.d,z.t)}%"><b>${z.j}</b></button>`).join('');
 return `<div class="hzjc"><div class="hzjg">${cells}</div><div class="hzlg"><span><i class="dn"></i>${hqT('مكتمل','Complete')}</span><span><i class="pt"></i>${hqT('جارٍ','In progress')}</span><span><i></i>${hqT('لم يبدأ','Not started')}</span></div><div class="m" style="margin-top:6px">${hqT('اضغط على جزء لترى كم بقي منه','Tap a juz to see what is left')}</div></div>`}
/* ----- لوحة «اليوم» في صفحة الطالب: حضور اليوم + زر إنجاز ----- */
function hqStDay(g,s){const td=ymd(new Date()),C=hqCtx(g,1),o=hqAtOf(C,s,td),ab=hqAtAbs(g,s.id,td),
 seg=HQ_AS.map(([k,a,b,ic])=>`<button type="button" class="s${k}${o.s==k?' on':''}${o.s==k&&o.auto?' au':''}" onclick="hqAtSet(${g.id},${s.id},'${td}','${k}')" aria-pressed="${o.s==k}">${svg(ic)}<span>${hqT(a,b)}</span></button>`).join('');
 return `<div class="c hzdy"><div class="row sp" style="flex-wrap:nowrap"><b>${hqT('اليوم','Today')}</b><span class="m">${hqDNm(td)+' '+hqDm(td)}</span></div><div class="hvsg">${seg}</div>`
 +(o.auto?`<div class="m hvau">${hqT('حاضر تلقائياً لأنه سمّع اليوم — اضغط «حاضر» لتثبيته','Present automatically (recited today) — tap Present to confirm')}</div>`:'')
 +`<button type="button" class="hzadd" onclick="hqEntOpen(${g.id},${s.id},0)"${ab?' disabled':''}>${svg('plus')} ${hqT(hqW('إنجاز جديد','مراجعة جديدة'),hqV.rv?'New review':'New session')}</button>`
 +(ab?`<div class="m hzabn">${hqT(ab=='a'?'الطالب غائب اليوم — لا يمكن تسجيل إنجاز.':'الطالب غائب بعذر اليوم — لا يمكن تسجيل إنجاز.',ab=='a'?'Absent today — cannot log a session.':'Excused today — cannot log a session.')}</div>`:'')+`</div>`}
/* ----- صفحة الطالب ----- */
/* ===== سجل الغياب: تواريخ الغياب (a) والغياب بعذر (e) لطالب، من الأحدث للأقدم =====
   days: عدد الأيام للخلف (الافتراضي 90) أو فترة {f,t} (مثل ناتج hqRpR/hqPerRg). كل عنصر: {d:'2026-11-19', k:'a'|'e', dn:'الخميس', l:'الخميس 2026-11-19'} */
function hqAbsDates(g,sid,days){const td=ymd(new Date());let f,t=td;
 if(days&&typeof days=='object'&&days.f&&days.t){f=days.f;t=days.t>td?td:days.t}
 else{const n=Math.max(1,Math.min(400,Math.round(+days)||90)),d=new Date();d.setDate(d.getDate()-(n-1));f=ymd(d)}
 const A=g&&g.att||{},out=[];Object.keys(A).forEach(d=>{const k=A[d]&&A[d][sid];if((k=='a'||k=='e')&&d>=f&&d<=t)out.push({d,k})});
 out.sort((x,y)=>x.d<y.d?1:x.d>y.d?-1:0);
 return out.map(x=>{const w=new Date(x.d+'T12:00:00'),i=isNaN(w)?-1:w.getDay();x.dn=i<0?'':hqT(HQ_DN[i],HQ_DNE[i]);x.l=(x.dn?x.dn+' ':'')+x.d;return x})}
const hqDyW=n=>hqT(n==1?'يوم واحد':n==2?'يومان':n<=10?n+' أيام':n+' يوماً',n+(n==1?' day':' days'));
/* نافذة سجل الغياب في ملف الطالب: الفترة المختارة إن كانت أوسع من يوم، وإلا آخر 90 يوماً */
function hqAbWin(){const p=String(hqV.per);
 if(p=='all')return{w:400,lbl:hqT('كل المدة المسجّلة','All recorded time')};
 if(p=='7'||p=='30'||(p=='c'&&hqV.cf&&hqV.ct)){const R=hqPerRg();return{w:R,lbl:hqRpLbl(R)}}
 return{w:90,lbl:hqT('آخر 90 يوماً','Last 90 days')}}
const hqAbChip=(x,cls)=>`<span class="hvabc ${x.k}${cls?' '+cls:''}"><i></i>${esc(x.dn)} ${hqLtr(x.d)}${x.k=='e'?' • '+hqT('بعذر','Excused'):''}</span>`;
function hqAbT(el){const c=el&&el.closest('.hvab');if(!c)return;const on=c.classList.toggle('all');el.textContent=on?el.dataset.l:el.dataset.m;el.setAttribute('aria-expanded',on?'true':'false')}
/* قسم «سجل الغياب»: ملخص بالعدد + شرائح التواريخ (أول lim ثم «عرض الكل») */
function hqAbSec(g,s,W,lim){lim=lim||6;const L=hqAbsDates(g,s.id,W.w),a=L.filter(x=>x.k=='a').length,e=L.length-a;
 const sm=!L.length?`<div class="m hvab0">${hqT('لا يوجد غياب مسجّل','No absence recorded')}</div>`
  :`<div class="hvabs">${a?`<span class="a">${hqT('غاب','Absent')} <b>${hqDyW(a)}</b></span>`:`<span class="a0">${hqT('لا غياب بدون عذر','No unexcused absence')}</span>`}${e?`<span class="e">${hqT('بعذر','Excused')} <b>${hqDyW(e)}</b></span>`:''}</div>`;
 return `<div class="hvab"><div class="hvabh"><b>${hqT('سجل الغياب','Absence log')}</b><span class="m">${W.lbl}</span></div>${sm}`
  +(L.length?`<div class="hvabl">${L.map((x,i)=>hqAbChip(x,i>=lim?'x':'')).join('')}</div>`:'')
  +(L.length>lim?`<button type="button" class="g hvabm" onclick="hqAbT(this)" aria-expanded="false" data-m="${esc(hqT('عرض الكل','Show all')+' ('+L.length+')')}" data-l="${esc(hqT('عرض أقل','Show less'))}">${esc(hqT('عرض الكل','Show all')+' ('+L.length+')')}</button>`:'')+`</div>`}
function hqStudent(g,s){const x=hqSum(s,hqV.per),xa=hqSum(s,'all'),L=(s.log||[]).filter(e=>hqIn(e,hqV.per)).slice().sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:b.id-a.id),dy=hqDayState(g),td=ymd(new Date());
 const jz=hqJz(s,hqV.rv),cur=hqCur(s,hqV.rv,jz),avg=xa.n?xa.pg/xa.n:0,full=jz.filter((z,i)=>i&&z.r==0).length,q=hqQp(jz.cov),
  last=xa.last?hqT(hqW('آخر إنجاز','آخر مراجعة'),hqV.rv?'Last review':'Last session')+': '+hqDayL(xa.last):hqT(hqW('لا إنجازات بعد','لا مراجعات بعد'),hqV.rv?'No reviews yet':'No sessions yet'),
  A=hqAtSt(hqCtx(g,30),s,14),AW=hqAbWin(),AB=hqAbSec(g,s,AW),abAny=hqAbsDates(g,s.id,AW.w).some(q=>q.k=='a'),
  atSum=A.n?(A.rate==null?'—':A.rate+'%')+' • '+hqT('حاضر','Present')+' '+(A.p+A.l)+' • '+hqT('غائب','Absent')+' '+A.a:hqT('لا أيام دوام بعد','No class days yet'),
  atBody=(A.n?`<button type="button" class="hvbt hvtap" onclick="hqAROpen(${g.id},${s.id})" aria-label="${hqT('تقرير الحضور','Attendance report')}"><span class="hvac1"><span class="hvring" style="--p:${A.rate==null?0:A.rate}"><b>${A.rate==null?'—':A.rate+'%'}</b></span><span class="hvstt"><span class="sp2"><b>${A.p}</b>${hqT('حاضر','Present')}</span><span class="sl"><b>${A.l}</b>${hqT('متأخر','Late')}</span><span class="se"><b>${A.e}</b>${hqT('بعذر','Excused')}</span><span class="sa"><b>${A.a}</b>${hqT('غائب','Absent')}</span></span></span>${hqDots(A.dots)}</button>${A.streak?`<div class="hvsk">${svg('flame')}<span>${hqT(A.streak+(A.streak==1?' يوم متواصل':' أيام متواصلة'),A.streak+(A.streak==1?' day in a row':' days in a row'))}</span></div>`:''}`:`<div class="m" style="margin:4px 0 8px">${hqT('لا أيام دوام مسجّلة بعد. حدّد أيام دوام المجموعة أو سجّل حضوراً.','No class days yet. Set the group\'s class days or mark attendance.')}</div>`)
   +AB+`<button type="button" class="g hvgo" style="margin:0 0 8px" onclick="ayOpen(${g.id},${s.id})">${svg('calendar')} ${hqT('سجل الحضور للسنة (جدول ملوّن)','Yearly attendance (colour grid)')}</button><div class="row" style="gap:8px;flex-wrap:nowrap"><button type="button" class="g hvgo" style="flex:1" onclick="hqAtGo(${g.id})">${svg('calendar')} ${hqT('تسجيل الحضور','Take attendance')}</button><button type="button" class="g hvgo" style="flex:1" onclick="hqAROpen(${g.id},${s.id})">${svg('file')} ${hqT('تقرير الحضور','Attendance report')}</button></div>`;
 return hqBar(esc(g.n),"hqV.v='g';draw()",hqEdIc(`hqSEdit(${g.id},${s.id})`)+hqIc2(g.id,s.id))
 +`<div class="hzh hzs2"><div class="hzh1"><span class="hzr" style="--p:${q}">${hqAv(s,'big')}</span><span class="hzn"><div class="hqnm"><b class="hzt1">${esc(s.n)}</b>${hqBadge(s,dy,td)}</div><div class="m">${last}</div><div class="hzchs">${full?`<span class="hzch">${hqKindT(full)}</span>`:''}${q?`<span class="hzch">${q}% ${hqT('من المصحف','of the Quran')}</span>`:''}</div></span></div>${hqCurCard(g,s,cur,avg)}</div>`
 +hqStDay(g,s)+hqPerBar()
 +hqStrip([[hqN(x.pg,x.ap),hqLb(x.pg,'p'),`hqLists('p',${g.id},${s.id})`],[hqN(x.jz),hqLb(x.jz,'j'),`hqLists('j',${g.id},${s.id})`],[hqN(x.sr),hqLb(x.sr,'s'),`hqLists('s',${g.id},${s.id})`],[x.n,hqLb(x.n,'n')]])
 +(x.n?`<div class="m hzavg">${hqT(x.nd+' يوم • المتوسط '+hqN(Math.round(x.pg/x.n*10)/10)+' صفحة للجلسة',x.nd+' days • average '+hqN(Math.round(x.pg/x.n*10)/10)+' pages per session')}</div>`:'')
 +(x.n?`<div class="hzak"><button type="button" class="g hvgo" onclick="acStudent(${g.id},${s.id})">${svg('trophy')} ${hqT('كرت إنجاز للمشاركة','Share achievement card')}</button></div>`:'')
 +mkCard(g,s)
 +hqAcc('at',hqT('الحضور والدوام','Attendance'),atSum,atBody,abAny)
 +hqAcc('jz',hqV.rv?hqT('مراجعة الأجزاء','Juz review'):hqT('تقدّم الأجزاء','Juz progress'),hqT(full+' من 30 مكتمل',full+' of 30 complete'),hqJzGridIn(g,s,jz,cur))
 +`<div class="hzsec"><b>${hqT(hqV.rv?'سجل المراجعات':'سجل الإنجازات',hqV.rv?'Review log':'Progress log')}</b><span class="m">${L.length}</span></div>`+hqLog(g,s,L)+'<div style="height:24px"></div>'}
/* ===== تقرير الحضور والدوام (PDF / نص): مجموعة • كل المجموعات • طالب — يوم / أسبوع / شهر / أخرى ===== */
let hqAR=null;
const hqARIc=(gid,sid)=>`<button type="button" class="hqxi" onclick="hqAROpen(${gid||0},${sid||0})" aria-label="${hqT('تقرير الحضور','Attendance report')}" title="${hqT('تقرير الحضور','Attendance report')}">${svg('calendar')}</button>`;
function hqAROpen(gid,sid){hqAR={gid:gid||0,sid:sid||0,P:hqRpFromPer()};hqARSheet()}
function hqARPer(k,v){if(!hqAR)return;hqRpSet(hqAR.P,k,v);hqARSheet()}
function hqARData(){const X=hqAR;if(!X)return null;const R=hqRpR(X.P);
 const mk=(g,sid)=>{const C=hqCtx(g,R),sts=(sid?[hqStu(g,sid)].filter(Boolean):(g.st||[])).map(s=>({s,A:hqAtSt(C,s,10),o:R.n==1?hqAtOf(C,s,R.t):null,abs:C.H.filter(d=>hqAtOf(C,s,d).s=='a').reverse()})),T={p:0,l:0,e:0,a:0,u:0};
  sts.forEach(x=>{T.p+=x.A.p;T.l+=x.A.l;T.e+=x.A.e;T.a+=x.A.a;T.u+=x.A.u});const den=T.p+T.l+T.a;T.rate=den?Math.round((T.p+T.l)/den*100):null;return{g,C,sts,T}};
 if(!X.gid){const G=hqD().g.filter(g=>(g.st||[]).length).map(g=>mk(g,0));return G.length?{R,all:1,one:0,G}:null}
 const g=hqGrp(X.gid);if(!g)return null;const m=mk(g,X.sid);return m.sts.length?{R,all:0,one:!!X.sid,G:[m]}:null}
const hqARTot=D=>{const T={p:0,l:0,e:0,a:0,u:0};D.G.forEach(m=>['p','l','e','a','u'].forEach(k=>{T[k]+=m.T[k]}));const den=T.p+T.l+T.a;T.rate=den?Math.round((T.p+T.l)/den*100):null;return T};
function hqARSheet(){const X=hqAR;if(!X)return;const G=hqD().g,all=!X.gid,g=all?null:hqGrp(X.gid);if(!all&&!g){$('#sh').innerHTML='';return}
 $('#sh').innerHTML=shW(`<b>${hqT('تقرير الحضور والدوام','Attendance report')}</b>
<div class="m" style="margin-top:6px">${hqT('المجموعة','Group')}</div><select onchange="hqAR.gid=+this.value;hqAR.sid=0;hqARSheet()"><option value="0"${all?' selected':''}>${hqT('كل المجموعات','All groups')} (${G.length})</option>${G.map(q=>`<option value="${q.id}"${X.gid==q.id?' selected':''}>${esc(q.n)}</option>`).join('')}</select>
${all?'':`<div class="m" style="margin-top:8px">${hqT('الطالب','Student')}</div><select onchange="hqAR.sid=+this.value;hqARPrev()"><option value="0"${X.sid?'':' selected'}>${hqT('كل طلاب المجموعة','All students in the group')} (${(g.st||[]).length})</option>${(g.st||[]).map(s=>`<option value="${s.id}"${X.sid==s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select>`}
<div class="m" style="margin-top:8px">${hqT('الفترة','Period')}</div>${hqRpUi(X.P,'hqARPer')}
<div id="hqarp" class="c hqpv"></div>
<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:4px"><button type="button" style="flex:1;min-width:120px" onclick="hqARGo('pdf')">${svg('file')} PDF</button><button type="button" class="g" style="flex:1;min-width:120px" onclick="hqARGo('copy')">${svg('copy')} ${hqT('نسخ كنص','Copy as text')}</button></div>
<button type="button" class="g" onclick="$('#sh').innerHTML=''">${hqT('إغلاق','Close')}</button>`);hqARPrev()}
function hqARPrev(){const p=$('#hqarp');if(!p)return;const D=hqARData();if(!D){p.innerHTML=`<div class="m">${hqT('لا طلاب في الاختيار الحالي.','No students in the current selection.')}</div>`;return}
 const T=hqARTot(D),k=D.G.reduce((a,x)=>a+x.sts.length,0);
 p.innerHTML=`<b>${hqRpLbl(D.R)}</b><div class="m">${D.all?D.G.length+' '+hqT('مجموعة','groups')+' • ':''}${k} ${hqT('طالب','students')}</div><div class="hqarc">${['p','l','e','a'].map(c=>`<span class="c${c}"><b>${T[c]}</b>${hqAtT(c)}</span>`).join('')}<span class="cr"><b>${T.rate==null?'—':T.rate+'%'}</b>${hqT('النسبة','Rate')}</span></div>`+(T.p+T.l+T.e+T.a?'':`<div class="m" style="color:var(--bad)">${hqT('لا حضور مسجّل في هذه الفترة (سيصدر التقرير بلا بيانات).','No attendance recorded in this period (the report will be empty).')}</div>`)+hqARAbs(D)}
/* تواريخ غياب الطالب (وبعذر) كاملة بنفس فترة التقرير — عند اختيار طالب واحد */
function hqARAbs(D){if(!D||!D.one)return'';const m=D.G[0],x=m.sts[0];if(!x)return'';const L=hqAbsDates(m.g,x.s.id,D.R);
 return `<div class="hvab all" style="margin-top:8px"><div class="hvabh"><b>${hqT('أيام الغياب','Absent days')}</b><span class="m">${L.length?hqDyW(L.length):''}</span></div>`+(L.length?`<div class="hvabl" style="max-height:28vh;overflow:auto">${L.map(q=>hqAbChip(q)).join('')}</div>`:`<div class="m hvab0">${hqT('لا يوجد غياب مسجّل','No absence recorded')}</div>`)+`</div>`}
const HQ_ACL={p:'#2e7d32',l:'#e08a00',e:'#1e6fd0',a:'#d13b3b',u:'#777'};
const hqAcS=k=>`<b style="color:${HQ_ACL[k||'u']}">${k?hqAtT(k):'—'}</b>`;
const HQ_DNE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const hqDNm=d=>{const w=new Date(d+'T12:00:00').getDay();return hqT(HQ_DN[w],HQ_DNE[w])};
function hqARHtml(D){const e=esc,th=HQ_TH,td=HQ_TD,R=D.R,one=R.n==1,T=hqARTot(D),sc=D.all?hqT('كل المجموعات','All groups'):D.G[0].g.n+(D.one?' — '+D.G[0].sts[0].s.n:''),
 bx=(n,l,c)=>`<td style="text-align:center;padding:10px 6px;border:1px solid #c5d3c8;background:#f6faf7"><div style="font-size:20px;font-weight:700;color:${c}">${n}</div><div style="font-size:11.5px;color:#555">${l}</div></td>`;
 let h=`<div dir="${hqDir()}" data-notr style="font-family:sans-serif;color:#111"><h1 style="font-size:22px;margin:0 0 4px">${hqT('تقرير الحضور والدوام','Attendance report')}</h1><div style="color:#555;font-size:13px;margin-bottom:12px">${e(sc)} • ${one?hqT('اليوم ','Day ')+hqLtr(R.t):hqT('الفترة من ','Period from ')+hqLtr(R.f)+hqT(' إلى ',' to ')+hqLtr(R.t)}</div>
<table style="width:100%;border-collapse:collapse;margin-bottom:14px"><tr>${bx(T.p,hqAtT('p'),HQ_ACL.p)}${bx(T.l,hqAtT('l'),HQ_ACL.l)}${bx(T.e,hqAtT('e'),HQ_ACL.e)}${bx(T.a,hqAtT('a'),HQ_ACL.a)}${bx(T.rate==null?'—':T.rate+'%',hqT('نسبة الحضور','Attendance rate'),'#1b5e20')}</tr></table>`;
 D.G.forEach((m,gi)=>{
  h+=`<div style="${gi?'page-break-before:always;':''}"><h2 style="font-size:16px;margin:8px 0 6px">${e(m.g.n)} <span style="font-weight:400;color:#555;font-size:12.5px">— ${hqT('نسبة الحضور','attendance rate')} ${m.T.rate==null?'—':m.T.rate+'%'}</span></h2>`;
  if(one)h+=`<table style="width:100%;border-collapse:collapse"><thead><tr><th ${th()}>${hqT('الطالب','Student')}</th><th ${th(';width:130px')}>${hqT('الحالة','Status')}</th></tr></thead><tbody>${m.sts.map(x=>`<tr style="page-break-inside:avoid"><td ${td}>${e(x.s.n)}</td><td ${td}>${hqAcS(x.o.s)}${x.o.auto?` <span style="color:#777;font-size:11px">(${hqT('سمّع','recited')})</span>`:''}</td></tr>`).join('')}</tbody></table>`;
  else h+=`<table style="width:100%;border-collapse:collapse"><thead><tr><th ${th()}>${hqT('الطالب','Student')}</th><th ${th(';width:48px')}>${hqAtT('p')}</th><th ${th(';width:48px')}>${hqAtT('l')}</th><th ${th(';width:48px')}>${hqAtT('e')}</th><th ${th(';width:48px')}>${hqAtT('a')}</th><th ${th(';width:56px')}>${hqT('النسبة','Rate')}</th><th ${th()}>${hqT('أيام الغياب','Absent days')}</th></tr></thead><tbody>${m.sts.map(x=>`<tr style="page-break-inside:avoid"><td ${td}>${e(x.s.n)}</td><td ${td}>${x.A.p}</td><td ${td}>${x.A.l}</td><td ${td}>${x.A.e}</td><td ${td}>${x.A.a}</td><td ${td}><b>${x.A.rate==null?'—':x.A.rate+'%'}</b></td><td ${td}>${x.abs.length?e(x.abs.slice(-8).map(hqDm).join(hqT('، ',', '))+(x.abs.length>8?' …':'')):'—'}</td></tr>`).join('')}</tbody></table>`;
  if(D.one){const x=m.sts[0],days=m.C.H.slice().reverse();h+=`<h2 style="font-size:15px;margin:16px 0 6px">${hqT('تفصيل الأيام','Day by day')}</h2>`+(days.length?`<table style="width:100%;border-collapse:collapse"><thead><tr><th ${th(';width:96px')}>${hqT('التاريخ','Date')}</th><th ${th(';width:90px')}>${hqT('اليوم','Day')}</th><th ${th()}>${hqT('الحالة','Status')}</th></tr></thead><tbody>${days.map(d=>{const o=hqAtOf(m.C,x.s,d);return `<tr style="page-break-inside:avoid"><td ${td}>${d}</td><td ${td}>${hqDNm(d)}</td><td ${td}>${hqAcS(o.s)}${o.auto?` <span style="color:#777;font-size:11px">(${hqT('حاضر تلقائياً لأنه سمّع','present automatically — recited')})</span>`:''}</td></tr>`}).join('')}</tbody></table>`:`<p style="font-size:13px;color:#777">${hqT('لا أيام دوام في هذه الفترة.','No class days in this period.')}</p>`)}
  h+='</div>'});
 return h+`<p style="margin-top:14px;font-size:11.5px;color:#666;line-height:1.8">${hqT('نسبة الحضور = (حاضر + متأخر) ÷ (حاضر + متأخر + غائب). لا يدخل في النسبة «بعذر» ولا اليوم غير المسجَّل. من سمّع في يوم يُعدّ حاضراً تلقائياً ما لم يُسجَّل غير ذلك.','Rate = (present + late) ÷ (present + late + absent). Excused and unmarked days are not counted. A student who recited that day counts as present unless marked otherwise.')}</p><div style="margin-top:12px;font-size:10.5px;color:#888;border-top:1px solid #ddd;padding-top:6px">${hqT('أُنشئ بواسطة تطبيق مُثبِّت القرآن','Generated by Quran Keeper app')} • ${hqLtr(ymd(new Date()))}</div></div>`}
function hqARText(D){const R=D.R,one=R.n==1,T=hqARTot(D),o=[hqT('تقرير الحضور والدوام','Attendance report')+' — '+(D.all?hqT('كل المجموعات','All groups'):D.G[0].g.n+(D.one?' — '+D.G[0].sts[0].s.n:'')),one?hqT('اليوم: ‎'+R.t,'Day: '+R.t):hqT('الفترة: من ‎'+R.f+' إلى ‎'+R.t,'Period: from '+R.f+' to '+R.t),
 hqT('المجموع: حاضر '+T.p+' • متأخر '+T.l+' • بعذر '+T.e+' • غائب '+T.a+(T.rate==null?'':' • النسبة '+T.rate+'%'),'Total: present '+T.p+' • late '+T.l+' • excused '+T.e+' • absent '+T.a+(T.rate==null?'':' • rate '+T.rate+'%'))];
 D.G.forEach(m=>{o.push('','════════════',hqT('المجموعة: ','Group: ')+m.g.n+(m.T.rate==null?'':' — '+m.T.rate+'%'));
  m.sts.forEach(x=>{o.push(one?'  - '+x.s.n+': '+(x.o.s?hqAtT(x.o.s):hqT('غير مسجّل','Unmarked')):'  - '+x.s.n+': '+(x.A.rate==null?'—':x.A.rate+'%')+' ('+hqT('حاضر '+x.A.p+' • متأخر '+x.A.l+' • بعذر '+x.A.e+' • غائب '+x.A.a,'present '+x.A.p+' • late '+x.A.l+' • excused '+x.A.e+' • absent '+x.A.a)+')'+(x.abs.length?' — '+hqT('غاب: ','absent: ')+x.abs.slice(-6).map(hqDm).join(hqT('، ',', ')):''))})});
 return o.join('\n')}
async function hqARGo(k){const D=hqARData();if(!D){toast(hqT('لا طلاب في الاختيار الحالي','No students in the current selection'));return}
 const base=hqT('حضور-','attendance-')+(D.all?hqT('كل-المجموعات','all-groups'):D.G[0].g.n+(D.one?'-'+D.G[0].sts[0].s.n:''))+'-'+ymd(new Date());
 if(k=='copy'){toast(await hqCopyTxt(hqARText(D))?'تم نسخ التقرير — الصقه في أي تطبيق':'تعذّر النسخ');return}
 await hqPrint(hqARHtml(D),base)}
/* ===== المقارنات: رسوم بيانية (أعمدة للمجموعات • خط للنشاط اليومي • أشرطة لأعلى الطلاب) ===== */
const HQ_CM=[['pg','الصفحات','Pages'],['av','متوسط للطالب','Avg per student'],['at','الحضور','Attendance']];
const hqGc=g=>`var(--hc${Math.max(0,hqD().g.findIndex(x=>x.id==g.id))%6+1})`;
/* الفترة المختارة كمدى تواريخ {f,t,n} */
function hqPerRg(){const td=ymd(new Date()),p=String(hqV.per);let f,t=td;
 if(p=='c'&&hqV.cf&&hqV.ct){f=hqV.cf;t=hqV.ct}
 else if(p=='all'){let m='';hqD().g.forEach(g=>(g.st||[]).forEach(s=>(s.log||[]).forEach(e=>{if(!!e.v==!!hqV.rv&&(!m||e.d<m))m=e.d})));f=m||td}
 else{const n=p=='30'?30:p=='7'?7:1,d=new Date();d.setDate(d.getDate()-(n-1));f=ymd(d)}
 return hqRpR({k:'c',f,t})}
const hqCmU=m=>m=='at'?'%':'';
const hqNice=(mx,cap)=>{if(cap)return cap;if(!(mx>0))return 4;const v=mx*1.08;for(const b of [4,5,8,10,15,20,25,40,50,80,100,150,200,300,400,500,800,1000,1500,2000,3000,5000])if(b>=v)return b;return Math.ceil(v/1000)*1000};
function hqCmV(g,m,R){const per={f:R.f,t:R.t},L=g.st||[];
 if(m=='at'){const C=hqCtx(g,R);let p=0,l=0,a=0;L.forEach(s=>{const A=hqAtSt(C,s);p+=A.p;l+=A.l;a+=A.a});const d=p+l+a;return d?Math.round((p+l)/d*100):null}
 const t=hqGSum(g,per);return m=='av'?Math.round(t.avg*10)/10:Math.round(t.pg*10)/10}
function hqCmSv(g,s,m,R){if(m=='at'){const A=hqAtSt(hqCtx(g,R),s);return A.rate==null?null:A.rate}return Math.round(hqSum(s,{f:R.f,t:R.t}).pg*10)/10}
/* اتجاه يومي: لكل مجموعة قيمة كل يوم من النافذة (أحدث 7 أو 30 يوماً ضمن الفترة) */
function hqCmTrend(m,R,gs){const W=R.n<=1?7:Math.min(R.n,30),dates=[],a0=new Date(R.t+'T12:00:00');for(let i=W-1;i>=0;i--){const x=new Date(a0);x.setDate(a0.getDate()-i);dates.push(ymd(x))}
 return{dates,series:gs.map(g=>{const L=g.st||[],C=m=='at'?hqCtx(g,{f:dates[0],t:dates[W-1],n:W}):null;
  return{n:g.n,c:hqGc(g),v:dates.map(d=>{
   if(m=='at'){if(!L.length||!C.H.includes(d))return null;let p=0,l=0,a=0;L.forEach(s=>{const x=hqAtOf(C,s,d).s;if(x=='p')p++;else if(x=='l')l++;else if(x=='a')a++});const t=p+l+a;return t?Math.round((p+l)/t*100):null}
   let pg=0;L.forEach(s=>{pg+=hqSum(s,{f:d,t:d}).pg});return m=='av'?(L.length?Math.round(pg/L.length*10)/10:0):Math.round(pg*10)/10})}})}}
let hqChD=null;
/* مقياس مشترك للرسمين */
function hqSvgAxes(W,H,ps,pe,pt,pb,top,u,rtl){const yb=H-pb,yy=v=>yb-v/top*(yb-pt),xs=rtl?W-ps+6:ps-8,an='end',ax=rtl?W-ps:ps,x1=rtl?pe:ps,x2=rtl?W-ps:W-pe;
 return [0,top/2,top].map((v,i)=>`<line x1="${x1}" x2="${x2}" y1="${yy(v)}" y2="${yy(v)}" class="${i?'hqgl':'hqgb'}"/><text x="${xs}" y="${yy(v)+4}" text-anchor="${an}">${hqN(v)}${u}</text>`).join('')}
function hqSvgLine(ch){const dates=ch.dates,series=ch.series,u=ch.u,n=dates.length,W=360,H=196,ps=42,pe=12,pt=12,pb=26,rtl=S.lang!='en',yb=H-pb;let mx=0;series.forEach(s=>s.v.forEach(v=>{if(v!=null&&v>mx)mx=v}));
 const top=hqNice(mx,u=='%'?100:0),X=i=>{const t=n>1?i/(n-1):.5;return Math.round((rtl?W-ps-t*(W-ps-pe):ps+t*(W-ps-pe))*10)/10},Y=v=>Math.round((yb-v/top*(yb-pt))*10)/10;
 let sv=hqSvgAxes(W,H,ps,pe,pt,pb,top,u,rtl);
 const lab=[...new Set([0,Math.floor((n-1)/2),n-1])];lab.forEach(i=>{const x=X(i);sv+=`<text x="${x}" y="${H-8}" text-anchor="${x<24?(rtl?'end':'start'):x>W-24?(rtl?'start':'end'):'middle'}">${hqDm(dates[i])}</text>`});
 series.forEach(s=>{let seg=[],segs=[];s.v.forEach((v,i)=>{if(v==null){if(seg.length)segs.push(seg);seg=[]}else seg.push([X(i),Y(v),i])});if(seg.length)segs.push(seg);
  segs.forEach(g=>{if(g.length>1){const d='M'+g.map(p=>p[0]+' '+p[1]).join('L');if(series.length==1)sv+=`<path d="${d}L${g[g.length-1][0]} ${yb}L${g[0][0]} ${yb}Z" fill="${s.c}" opacity=".13"/>`;sv+=`<path d="${d}" fill="none" stroke="${s.c}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`}});
  let last=null;s.v.forEach((v,i)=>{if(v!=null)last=i});
  s.v.forEach((v,i)=>{if(v!=null&&(n<=10||i==last))sv+=`<circle cx="${X(i)}" cy="${Y(v)}" r="${i==last?4.5:3.5}" fill="${s.c}" stroke="var(--card)" stroke-width="2"/>`})});
 const sw=(W-ps-pe)/Math.max(1,n);sv+=`<line id="hqcl" x1="0" x2="0" y1="${pt}" y2="${yb}" class="hqcl" visibility="hidden"/>`;
 for(let i=0;i<n;i++)sv+=`<rect x="${Math.round((X(i)-sw/2)*10)/10}" y="${pt}" width="${Math.round(sw*10)/10}" height="${yb-pt}" fill="transparent" onclick="hqCmTip(${i})"/>`;
 hqChD=ch;
 return `<div class="hqsvw"><svg class="hqsvc" viewBox="0 0 ${W} ${H}" role="img" aria-label="${hqT('رسم بياني للنشاط اليومي','Daily activity chart')}">${sv}</svg></div><div id="hqtp" class="hqtp m">${hqT('اضغط على يوم لعرض القيم','Tap a day to see the values')}</div>`
 +(series.length>1?`<div class="hqlg">${series.map(s=>`<span><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join('')}</div>`:'')}
function hqCmTip(i){const ch=hqChD,tp=$('#hqtp'),cl=$('#hqcl');if(!ch||!tp)return;const svg0=cl&&cl.ownerSVGElement,n=ch.dates.length,W=360,ps=42,pe=12,rtl=S.lang!='en',t=n>1?i/(n-1):.5,x=rtl?W-ps-t*(W-ps-pe):ps+t*(W-ps-pe);
 if(cl){cl.setAttribute('x1',x);cl.setAttribute('x2',x);cl.setAttribute('visibility','visible')}
 tp.innerHTML=`<b>${hqDNm(ch.dates[i])} ${hqDm(ch.dates[i])}</b> `+ch.series.map(s=>`<span class="hqtv"><i style="background:${s.c}"></i>${ch.series.length>1?esc(s.n)+' ':''}<b>${s.v[i]==null?'—':hqN(s.v[i])+ch.u}</b></span>`).join('')}
function hqSvgBars(rows,u){const n=rows.length,rtl=S.lang!='en',ps=40,pe=8,pt=24,pb=36,H=210,W=Math.max(336,n*66+ps+pe),yb=H-pb;let mx=0;rows.forEach(r=>{if(r.v!=null&&r.v>mx)mx=r.v});
 const top=hqNice(mx,u=='%'?100:0),Y=v=>Math.round((yb-v/top*(yb-pt))*10)/10,sw=(W-ps-pe)/n,bw=Math.min(38,sw*.56);let sv=hqSvgAxes(W,H,ps,pe,pt,pb,top,u,rtl);
 rows.forEach((r,i)=>{const cx=Math.round((rtl?W-ps-(i+.5)*sw:ps+(i+.5)*sw)*10)/10,x0=Math.round((cx-bw/2)*10)/10,nm=r.n.length>9?r.n.slice(0,8)+'…':r.n,yt=r.v==null?yb:Y(r.v),h=yb-yt,rr=Math.min(4,h);
  sv+=`<g class="hqbg" onclick="hqV.cg=${r.id};draw()" role="button"><rect x="${Math.round((cx-sw/2)*10)/10}" y="${pt-18}" width="${Math.round(sw*10)/10}" height="${yb-pt+18+34}" fill="transparent"/>`
   +(h>0?`<path d="M${x0} ${yb}V${yt+rr}Q${x0} ${yt} ${x0+rr} ${yt}H${x0+bw-rr}Q${x0+bw} ${yt} ${x0+bw} ${yt+rr}V${yb}Z" fill="${r.c}"/>`:'')
   +`<text x="${cx}" y="${yt-6}" text-anchor="middle" class="hqcv">${r.v==null?'—':hqN(r.v)+u}</text><text x="${cx}" y="${yb+17}" text-anchor="middle">${esc(nm)}</text></g>`});
 return `<div class="hqsvw"><svg class="hqsvc" viewBox="0 0 ${W} ${H}" style="${W>336?`width:${W}px;max-width:none`:'width:100%'}" role="img" aria-label="${hqT('رسم بياني لمقارنة المجموعات','Group comparison chart')}">${sv}</svg></div>`}
const hqCmRows=(rows,u,mono)=>{const mx=Math.max(1,...rows.map(x=>x.v||0));return rows.map((x,i)=>`<div class="hzbr" onclick="hqV.v='s';hqV.g=${x.g.id};hqV.s=${x.s.id};draw()" role="button" tabindex="0"><span class="hzbn">${i+1}</span>${hqAv(x.s)}<span class="hzbm"><span class="hzbh"><b>${esc(x.s.n)}</b>${mono?'':`<span class="m">${esc(x.g.n)}</span>`}</span><span class="hzbt"><i style="width:${x.v>0?Math.max(2,Math.round(x.v/mx*100)):0}%;background:${hqGc(x.g)}"></i></span></span><span class="hzbv">${x.v==null?'—':hqN(x.v)+u}</span></div>`).join('')};
function hqCmp(){const D=hqD();if(!D.g.length)return `<div class="c m" style="text-align:center">${hqT('أنشئ مجموعات وسجّل إنجازات لتظهر المقارنات.','Create groups and log sessions to see comparisons.')}</div>`;
 const m=['pg','av','at'].includes(hqV.cmm)?hqV.cmm:'pg',u=hqCmU(m),R=hqPerRg(),og=hqV.cg&&hqGrp(hqV.cg),
 sub={pg:hqT('مجموع الصفحات','Total pages'),av:hqT('متوسط الصفحات للطالب','Average pages per student'),at:hqT('نسبة الحضور %','Attendance rate %')}[m],
 mch=`<div class="hqch hvrc hqcm">${HQ_CM.map(([k,a,b])=>`<button type="button" class="${m==k?'on':'g'}" onclick="hqV.cmm='${k}';draw()">${hqT(a,b)}</button>`).join('')}</div>`;
 let h=hqPerBar('cmp')+mch+`<div class="row sp hqcr" style="flex-wrap:nowrap"><span class="m">${hqRpLbl(R)}</span>${hqRvBtn()}</div>`;
 if(og){
  const S2=(og.st||[]).map(s=>({s,g:og,v:hqCmSv(og,s,m,R)})).sort((a,b)=>(b.v==null?-1:b.v)-(a.v==null?-1:a.v)||(a.s.n||'').localeCompare(b.s.n||'')),tr=hqCmTrend(m,R,[og]);
  return h+`<div class="c hqcc"><div class="row sp" style="flex-wrap:nowrap"><b>${hqT('طلاب «'+esc(og.n)+'»','Students of “'+esc(og.n)+'”')}</b><button type="button" class="g hqrb" onclick="hqV.cg=0;draw()">${hqT('كل المجموعات','All groups')}</button></div><div class="m">${sub}</div>`+(S2.length?hqCmRows(S2,u,1):`<div class="m" style="text-align:center;padding:10px">${hqT('لا طلاب في هذه المجموعة.','No students in this group.')}</div>`)+`</div>`
  +`<div class="c hqcc"><b>${hqT('النشاط اليومي','Daily activity')}</b><div class="m">${sub}</div>${hqSvgLine({dates:tr.dates,series:tr.series,u})}</div>`}
 const G=D.g.map(g=>({id:g.id,g,n:g.n,c:hqGc(g),v:hqCmV(g,m,R)})).sort((a,b)=>(b.v==null?-1:b.v)-(a.v==null?-1:a.v)||a.n.localeCompare(b.n)),has=G.some(x=>x.v>0),tr=has?hqCmTrend(m,R,D.g):null;
 h+=`<div class="c hqcc"><b>${hqT('مقارنة المجموعات','Group comparison')}</b><div class="m">${sub} • ${hqT('اضغط عموداً لعرض طلاب المجموعة','tap a bar to see its students')}</div>`+(has?hqSvgBars(G,u):`<div class="m" style="text-align:center;padding:18px 6px">${hqT('لا بيانات في هذه الفترة.','No data in this period.')}</div>`)+`</div>`;
 if(has&&tr){const allSeries=tr.series;h+=`<div class="c hqcc"><b>${hqT('النشاط اليومي','Daily activity')}</b><div class="m">${sub}</div>${hqSvgLine({dates:tr.dates,series:allSeries,u})}</div>`}
 const ALL=[];D.g.forEach(g=>(g.st||[]).forEach(s=>ALL.push({g,s,v:hqCmSv(g,s,m,R)})));ALL.sort((a,b)=>(b.v==null?-1:b.v)-(a.v==null?-1:a.v)||(a.s.n||'').localeCompare(b.s.n||''));const top=ALL.filter(x=>x.v>0).slice(0,8);
 h+=`<div class="c hqcc"><b>${hqW('أعلى الطلاب إنجازاً','أعلى الطلاب مراجعةً')}</b><div class="m">${hqT('من كل المجموعات','Across all groups')} • ${sub}</div>`+(top.length?hqCmRows(top,u,0):`<div class="m" style="text-align:center;padding:14px 6px">${hqW('لا إنجازات في هذه الفترة.','لا مراجعات في هذه الفترة.')}</div>`)+`</div>`;
 return h}

/* ---------- ودجت الشاشة الرئيسية: المهام • متابعة الصلاة • التذكيرات (أندرويد، يحتاج نسخة تدعمه) ----------
   التطبيق يرسل لقطة بيانات صغيرة (widData ← widExtra) إلى الودجت الأصلي. ضغطات الودجت (إنجاز مهمة / تسجيل صلاة)
   تُحفظ في طابور داخل الهاتف، وحين يُفتح التطبيق يسحبها widPull() ويطبّقها على بياناتك بنفس قواعد التطبيق. */
const WID_TABS=['home','td','pr','re','wr','kh','hp','rv','gl'];
/* أي لون CSS ← #rrggbb (يحتاج الودجت الأصلي لوناً صريحاً) */
function widCol(v,fb){try{const c=document.createElement('canvas').getContext('2d');c.fillStyle='#000000';c.fillStyle=String(v||'').trim();const s=String(c.fillStyle);if(/^#[0-9a-f]{6}$/i.test(s))return s.toLowerCase();const m=/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(s);if(m)return '#'+[m[1],m[2],m[3]].map(n=>Math.max(0,Math.min(255,+n)).toString(16).padStart(2,'0')).join('')}catch(e){dbg(e)}return fb}
/* ألوان الثيم الحالي (فاتح/داكن/الألوان المخصّصة) كما هي في التطبيق */
function widTheme(){const cs=getComputedStyle(document.documentElement),g=(k,f)=>widCol(cs.getPropertyValue(k),f);
 return{bg:g('--card','#ffffff'),fg:g('--tx','#1a1f4d'),mu:g('--mut','#6b7090'),ac:g('--pri','#1a237e'),bd:g('--bd','#dfe2f0'),bad:g('--bad','#c62828'),on:g('--on','#ffffff')}}
/* نص للودجت: سطر واحد، وللعناوين الجاهزة تُحذف الإيموجي (أيقونات الودجت من أيقونات التطبيق نفسها) */
function widClean(s,n,noEmoji){let t=String(s==null?'':s);if(noEmoji)t=t.replace(/[\u{1F000}-\u{1FFFF}☀-➿️‍]/gu,'');return t.replace(/\s+/g,' ').trim().slice(0,n)}
function widTasks(){const T=(typeof tdL=='function'?tdL():(S.td||[])).filter(x=>!x.s);return{n:T.length,o:T.slice(0,12).map(x=>({i:x.id,t:widClean(x.t,60)})).filter(x=>x.t)}}
function widPray(){const P=S.pr||{start:'',days:{}},k=ymd(new Date()),r=P.days[k]||{},s={};PK.forEach(p=>{s[p]=(r[p]&&r[p].s)||''});let st=0;try{st=prStreak(P)}catch(e){dbg(e)}return{d:k,s,st}}
function widRem(){const out=[],off=S.remOff||{};
 (S.rem||[]).filter(r=>r.hm&&!r.done).slice().sort((a,b)=>String(a.at).localeCompare(String(b.at))).forEach(r=>{const t=new Date(r.at);if(isNaN(t))return;out.push({k:'rem',t:widClean(r.t,60),s:D[t.getDay()]+' • '+hm(t),g:'re'})});
 REM_SRC.filter(x=>!off[x[0]]).forEach(([k,n,f])=>{let h='';try{h=f()}catch(e){dbg(e)}if(!h)return;const box=document.createElement('div');box.innerHTML=h;
  box.querySelectorAll(':scope>.c').forEach(c=>{const b=c.querySelector('b'),ms=[...c.querySelectorAll('.m')].map(m=>widClean(m.textContent,80,1)).filter(Boolean);
   out.push({k,t:widClean(b?b.textContent:n,48,1),s:widClean(ms.join(' • '),90,1),g:k})})});
 return out.filter(x=>x.t).slice(0,8)}
/* «تابع القراءة»: آخر كتاب (من qmLast) + دقائق اليوم/الهدف/السلسلة من إحصاءات القراءة */
function widReading(){let c=null;try{c=JSON.parse(localStorage.getItem('qmLast')||'null')}catch(e){}
 if(!c||!c.id||!(c.np>1))return null;
 const o={n:widClean(c.n,60),lp:Math.max(1,Math.min(c.np,+c.lp||1)),np:+c.np};
 try{if(typeof rdLoad=='function'){const r=rdLoad();o.m=Math.floor(rdSecs(r,0)/60);o.g=r.g|0;o.s=rdStreak(r)}}catch(e){dbg(e)}
 return o}
function widExtra(){const x={th:widTheme(),d:ymd(new Date())};
 try{x.rd=widReading()}catch(e){dbg(e)}
 try{x.tk=widTasks()}catch(e){dbg(e)}
 try{x.pr=widPray()}catch(e){dbg(e)}
 try{x.rm=widRem()}catch(e){dbg(e)}
 return x}
/* تطبيق ضغطة واحدة من الودجت؛ يرجع 1 إن غيّرت شيئاً */
function widDo(a){if(!a)return 0;
 if(a.k=='td'){const L=tdL(),x=L.find(y=>y.id==a.i);if(!x||x.s)return 0;x.s=1;x.at=Date.now();S.td=L.filter(y=>y.id!=a.i);(S.tda=S.tda||[]).push(x);return 1}
 /* الصلاة: يُسجَّل فقط ما كان فارغاً (حماية من اللمس بالخطأ كما في «هل تريد التغيير؟»)؛ التعديل يكون من التطبيق */
 if(a.k=='pr'){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(a.day))||PK.indexOf(a.p)<0||(a.v!='m'&&a.v!='h'))return 0;
  const P=prP(),d=P.days[a.day]||{};if(d[a.p]&&d[a.p].s)return 0;d[a.p]={s:a.v};P.days[a.day]=d;return 1}
 return 0}
/* فتح الصفحة المطلوبة من الودجت */
function widGo(t){t=String(t||'');if(t=='rb'){remOpen=1;go('home');return}
 if(t=='rd'){try{const c=JSON.parse(localStorage.getItem('qmLast')||'null');if(c&&c.id){homeResumeGo(c.id);return}}catch(e){dbg(e)}go('lb');return}const add=t=='td+';if(add)t='td';if(WID_TABS.indexOf(t)<0)return;if(t=='pr')prY=0;go(t);if(add)setTimeout(()=>{const e=document.getElementById('tdi');if(e)try{e.focus()}catch(x){}},250)}
var widBusy=false;
/* يسحب ضغطات الودجت المخزّنة ويطبّقها ثم يحدّث الودجت؛ يُستدعى عند فتح التطبيق/عودته */
async function widPull(){const N=libNat();if(!N||!N.takeWidgetActions||!(natD&&natD.widget2)||widBusy)return;widBusy=true;
 try{try{if(typeof idbReady!='undefined')await idbReady}catch(e){dbg(e)}
  const r=await N.takeWidgetActions(),A=(r&&r.a)||[];let n=0,td=0,pr=0;
  A.forEach(a=>{try{if(widDo(a)){n++;if(a.k=='td')td++;else pr++}}catch(e){dbg(e)}});
  if(n){save();try{draw()}catch(e){dbg(e)}
   toast('طُبّق من الودجت: '+[td?td+(td==1?' مهمة منجزة':' مهام منجزة'):'',pr?pr+(pr==1?' صلاة مسجّلة':' صلوات مسجّلة'):''].filter(Boolean).join(' • '))}
  await widSync(A.length>0);
  if(r&&r.go)widGo(r.go)}catch(e){dbg(e)}finally{widBusy=false}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')setTimeout(widPull,350)});
window.addEventListener('resume',()=>setTimeout(widPull,350));
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>setTimeout(widQ,600))}catch(e){dbg(e)}
setTimeout(()=>{try{const N=libNat();if(N&&N.addListener)N.addListener('widgetGo',()=>setTimeout(widPull,200))}catch(e){dbg(e)}},3000);

/* ---------- شريط التاريخ ---------- */
function tickDate(){const d=new Date(),en=S.lang=='en';$('#dd').textContent=d.toLocaleDateString(en?'en-US':'ar-SY-u-nu-latn',{weekday:'short',day:'numeric',month:'short'});$('#dtm').textContent=d.toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',second:'2-digit'});const an=$('#dan');if(an){let nm='';try{if(fu)nm=accName(accList().find(x=>x.uid==fu.uid)||{uid:fu.uid,name:fu.displayName,email:fu.email})}catch(e){dbg(e)}if(an.textContent!==nm)an.textContent=nm}}
tickDate();setInterval(()=>{if(!document.hidden)tickDate()},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)try{tickDate()}catch(e){dbg(e)}});
migrate();if((S.profile||{}).country=='IL')S.profile.country='PS';S.since=S.since||ymd(new Date());if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()))window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(reg=>{
 const upd=w=>{if($('#updb'))return;updW=w||null;const b=document.createElement('div');b.className='c';b.id='updb';b.innerHTML='<div class="row sp"><b>تتوفر نسخة جديدة من التطبيق</b><button type="button" onclick="updGo()" style="padding:6px 14px">تحديث الآن</button></div>';const bn=$('#ban');if(bn)bn.appendChild(b)};
 if(reg.waiting&&navigator.serviceWorker.controller)upd(reg.waiting);
 reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state=='installed'&&navigator.serviceWorker.controller)upd(w)})});
 const verSig=()=>fetch('index.html',{method:'HEAD',cache:'no-store'}).then(r=>r.ok?(r.headers.get('etag')||r.headers.get('last-modified')||r.headers.get('content-length')):null).catch(()=>null);let verBase=null;
 const chk=()=>{try{reg.update()}catch(e){dbg(e)}verSig().then(v=>{if(!v)return;if(verBase===null)verBase=v;else if(v!==verBase)upd(null)})};
 chk();setInterval(chk,36e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()});
}).catch(()=>{}));
let updW=null,updR=0;
function updGo(){updR=1;try{updW&&updW.postMessage({type:'SKIP_WAITING'})}catch(e){dbg(e)}setTimeout(()=>location.reload(),1200)}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updR)location.reload()});window.addEventListener('online',()=>{try{if(fu){pushNow();syncDown()}}catch(e){dbg(e)}});document.addEventListener('visibilitychange',()=>{try{if(document.visibilityState==='hidden'){if(pt){clearTimeout(pt);pt=null;pushNow()}}else syncDown()}catch(e){dbg(e)}});window.addEventListener('focus',()=>{try{syncDown()}catch(e){dbg(e)}});const idbReady=(async()=>{try{const t=await idb.get('S');if(!t)return;const o=JSON.parse(t);
 if((o._u||0)>(S._u||0)&&(!S._uid||!o._uid||o._uid===S._uid)){S=Object.assign(EMPTY(),o);S.lang=BOOT_LANG;migrate();try{localStorage.setItem('qmrm',JSON.stringify(S))}catch(e){dbg(e)}applyTheme();draw()}}catch(e){dbg(e)}})();
/* ---------- زر الرجوع في الهاتف: يتراجع خطوة خطوة، ثم يعود لليوم، ثم يسأل عن الخروج ---------- */
let bbArmed=false,bbExit=false,bbTm=0;
function bbArm(){if(bbArmed||bbExit)return;try{history.pushState({qmrm:1},'');bbArmed=true}catch(e){dbg(e)}}
function bbQuit(){try{const N=typeof libNat=='function'&&libNat();if(N&&N.exitApp){N.exitApp().catch(dbg);return}}catch(e){dbg(e)}bbExit=true;try{history.back()}catch(e){dbg(e)}setTimeout(()=>{try{window.close()}catch(e){dbg(e)}},120);setTimeout(()=>{try{toast('اضغط زر الرجوع مرة أخرى للخروج')}catch(e){dbg(e)}},700);clearTimeout(bbTm);bbTm=setTimeout(()=>{bbExit=false;bbArmed=false;bbArm()},5000)}
function bbStep(){
 if(document.getElementById('ay')||document.getElementById('mk')){const s0=document.getElementById('sh');if(s0&&s0.innerHTML.trim()){pf=null;s0.innerHTML='';return true}}
 if(document.getElementById('ay')&&typeof ayClose=='function'){ayClose();return true}
 if(document.getElementById('mk')&&typeof mkClose=='function'){mkClose();return true}
 if(document.getElementById('cm')&&typeof cmS!='undefined'&&cmS){if(cmS.ph=='sum')cmBack();else cmQuit();return true}
 if(typeof lkMode!='undefined'&&lkMode){if(lkMode=='fg')lkBack();else if(lkMode!='unlock')lkCancel();return true}
 if((typeof LV!='undefined'&&LV)||(typeof LD!='undefined'&&LD)){lvBack();return true}
 const dg=document.querySelector('.exdg');if(dg){const c=dg.querySelector('button[data-k="0"]');c?c.click():dg.remove();return true}
 if(document.getElementById('exPp')){exPaperX();return true}
 if(document.getElementById('exOv')){exClose();return true}
 const sh=document.getElementById('sh');
 if(sh&&sh.innerHTML.trim()){if(document.getElementById('crh')&&typeof colCancel=='function')colCancel();else{pf=null;sh.innerHTML=''}return true}
 if(tab=='lb'&&typeof libSel!='undefined'&&libSel){libSel=null;draw();return true}
 if(tab=='lb'&&typeof libQv!='undefined'&&libQv){libQv=0;draw();return true}
 if(document.getElementById('lkbar')){nbLkHide();nbLk=null;return true}
 const aw=document.getElementById('aw');
 if(aw&&aw.style.display==='block'&&aw.innerHTML.trim()){if(awMode==='up'){awSet('in');return true}if(!aw.querySelector('.awspin')&&confirm(trL('هل تريد الخروج من التطبيق؟')))bbQuit();return true}
 if(tab=='nb'&&nbCur){if(tbSec||nbDraw){tbSec='';nbDraw='';draw();return true}nbOpen.delete(nbCur);nbCur=0;draw();return true}
 if(tab=='ar'&&arPvOpen){arPvOpen=false;pvOk=false;draw();return true}
 if(tab=='hq'&&hqBack())return true
 if(tab=='ct'&&ctTab!=='list'){ctTab='list';draw();return true}
 if(tab=='pv'){go('td');return true}
 if(tab!=='home'){go('home');return true}
 ask('هل تريد الخروج من التطبيق؟',bbQuit,'نعم، اخرج','لا، ابقَ');return true}
/* يستدعيه زر الرجوع الأصلي في أندرويد (MainActivity): true = عالجه التطبيق، false = يترك النظام يتصرف */
window.qmBack=()=>{try{return bbStep()===true}catch(e){dbg(e);return false}};
function bbInit(){if(!(window.history&&history.pushState&&window.addEventListener))return;try{history.replaceState({qmrm:0},'')}catch(e){dbg(e)}
 const evs=['pointerup','click','touchend','keydown'];const arm=()=>{try{if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return}catch(e){dbg(e)}evs.forEach(t=>window.removeEventListener(t,arm,true));bbArm()};evs.forEach(t=>window.addEventListener(t,arm,true));
 window.addEventListener('popstate',()=>{if(bbExit||!bbArmed)return;bbArmed=false;try{bbStep()}catch(e){dbg(e)}bbArm()})}
/* ---------- سحب للأسفل لتحديث الصفحة (عند أعلى الصفحة فقط؛ لا يعمل داخل القارئ أو الدفتر أو الحقول) ---------- */
let ptrY=0,ptrOn=0,ptrD=0,ptrBusy=0;
function ptrSet(y,an){const e=document.getElementById('ptrInd');if(!e)return;e.style.transition=an?'transform .25s,opacity .25s':'none';e.style.transform='translate(-50%,'+(y-52)+'px) rotate('+(y*4)+'deg)';e.style.opacity=Math.min(1,y/50)}
async function ptrRun(){ptrBusy=1;const e=document.getElementById('ptrInd');if(e)e.classList.add('on');ptrSet(64,1);const t0=Date.now();
 try{try{const r=await navigator.serviceWorker.getRegistration();r&&r.update()}catch(x){}
  if(typeof syncDown=='function')await Promise.race([Promise.resolve(syncDown()),new Promise(r=>setTimeout(r,6000))]);
  if(tab=='lb'&&typeof libScan=='function'){libLast=0;await libScan(true)}}catch(x){dbg(x)}
 try{draw()}catch(x){dbg(x)}
 setTimeout(()=>{if(e)e.classList.remove('on');ptrSet(0,1);ptrBusy=0;if(tab!='lb')try{toast('تم التحديث')}catch(x){}},Math.max(0,800-(Date.now()-t0)))}
function ptrInit(){const ind=document.createElement('div');ind.id='ptrInd';ind.innerHTML='<i></i>';document.body.appendChild(ind);ptrSet(0);
 const top=()=>(window.scrollY||document.documentElement.scrollTop||0)<=0;
 const ok=t=>{if(typeof remPullOk=='function'&&remPullOk())return false;if(ptrBusy||(typeof LV!='undefined'&&LV)||(typeof LD!='undefined'&&LD))return false;const sh=document.getElementById('sh');if(sh&&sh.innerHTML.trim())return false;const aw=document.getElementById('aw');if(aw&&aw.style.display==='block')return false;if(t&&t.closest&&t.closest('canvas,textarea,input,select,[contenteditable],.exdg,#exOv,#exPp,#lkbar'))return false;return top()};
 window.addEventListener('touchstart',e=>{ptrOn=0;ptrD=0;if(e.touches.length!=1||!ok(e.target))return;ptrY=e.touches[0].clientY;ptrOn=1},{passive:true});
 window.addEventListener('touchmove',e=>{if(!ptrOn)return;if(e.touches.length!=1||!top()){ptrOn=0;ptrSet(0,1);return}const d=e.touches[0].clientY-ptrY;if(d<=0){ptrD=0;ptrSet(0);if(d<-8)ptrOn=0;return}ptrD=Math.min(120,d*.5);ptrSet(ptrD)},{passive:true});
 window.addEventListener('touchend',()=>{if(!ptrOn)return;ptrOn=0;if(ptrD>=55)ptrRun();else ptrSet(0,1)},{passive:true});
 window.addEventListener('touchcancel',()=>{if(ptrOn){ptrOn=0;ptrSet(0,1)}},{passive:true})}
try{const rt=sessionStorage.getItem('qmTab');if(rt&&['pr','td','tc','lb','ar','st','al','nb','re','bk','hp','wr','jm','rv','kh','ap'].includes(rt))tab=rt}catch(e){dbg(e)}
applyTheme();initLang();draw();try{window.qSplashHide&&window.qSplashHide()}catch(e){}try{bbInit()}catch(e){dbg(e)}try{ptrInit()}catch(e){dbg(e)}
try{const y=+sessionStorage.getItem('qmY')||0;if(y){[120,700].forEach(d=>setTimeout(()=>{if(!(typeof LV!='undefined'&&LV))window.scrollTo(0,y)},d))}addEventListener('pagehide',()=>{try{sessionStorage.setItem('qmY',String(Math.round(window.scrollY)))}catch(e){}})}catch(e){dbg(e)}if(window.firebase)fbInit();else addEventListener('DOMContentLoaded',()=>{if(window.firebase)fbInit();else addEventListener('load',fbInit)});remTick();bkCheck();

/* بدائل فارغة: التشخيص أُزيل، وبقيت هذه الدوال لأن كود القارئ يستدعيها */
function qlog(){}function qJank(){}function libSlow(){}function qdIn(){}function qdMv(){}function qdEnd(){}
var libCapK=(()=>{try{const v=parseFloat(localStorage.getItem('qmCapK'));return v>=.5&&v<=1?v:1}catch(e){return 1}})();
