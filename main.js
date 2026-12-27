const $=s=>document.querySelector(s), A=$('#app'), D=$('#dialog')
const paths={
train:'M6 4h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M7 21h10M9 10l2 2 4-4',
dict:'M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15',
stats:'M5 20v-7m7 7V4m7 16V9',
mark:'M6 3h12q1 0 1 2v16l-7-5-7 5V5q0-2 1-2Z',
gear:'M10 2h4l.7 2.4 2 .9 2.4-1.1 2 3.5-2 1.8.2 2.2 2.4 1.4-1 4-2.8-.1-1.5 1.7L16 21l-4 1-1.2-2.4-2.2-.5-2.1 1.3-2.8-3 1.1-2.3-.7-2.1L2 12V8.6l2.8-.8 1.4-1.7-.1-2.2L9 3.1Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
settings:'M4 6h4m4 0h8M4 18h8m4 0h4M4 12h10m4 0h2M8 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m6 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m-2 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
down:'m6 9 6 6 6-6',shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4M14 9q2-3 4-3h3m-3-3 3 3-3 3',
flip:'M8 6l9-2q2-.5 2.5 1.5l2 11Q22 18 20 18.5L11 21q-2 .5-2.5-1.5L6 8q-.3-1.5 2-2M3 16 1.5 5Q1 3 3 2.7L11 2',
test:'M8 3h8v4H8ZM7 5H5q-1 0-1 2v13q0 1 1 1h14q1 0 1-1V7q0-2-1-2h-3M8 13l3 3 5-5',
write:'m4 15-1 6 6-1L21 8q1-1 0-2l-3-3q-1-1-2 0ZM14 5l5 5',
trans:'M2 5h12M8 2v3M5 8q1 4 6 7m1-10Q11 12 3 17m9 4 5-13 5 13m-8-4h6',
syn:'M4 9h16M4 15h16',ant:'M4 9h16M4 15h16M17 3 7 21',
errors:'M4 10a8.6 8.6 0 1 1 2 8M4 4v6h6M12 8v5m0 3v.1',
ok:'m5 12 4 4L19 6',x:'M6 6l12 12M6 18 18 6',
eye:'M2 12Q12 -4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
hide:'M3 3l18 18M6 6Q3 8 2 12q6 9 14 6M10 5q7-1 12 7l-2 3',
list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
done:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0m-13 0 3 3 5-6',wrong:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M9 9l6 6m-6 0 6-6',
mix:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'}
function icon(i,n=20,f=false){return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="${f?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`}
const B=(act,v,html,cl='',label='')=>`<button class="${cl}" data-do="${act}" data-v="${v}" ${label?'aria-label="'+label+'" title="'+label+'"':''}>${html}</button>`
const ar=x=>'<bdi lang="ar" dir="rtl">'+x+'</bdi>', plain=x=>x.replace(/[\u064b-\u065f\u0670\u0640]/g,''), norm=x=>plain(x).toLowerCase().replace(/ё/g,'е').replace(/[.,!?«»…،؟–—]/g,' ').replace(/\s+/g,' ').trim(), searchKey=x=>norm(x).replace(/[أإآ]/g,'ا')
const esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const lessons={12:'Цели Лиги исламского мира',13:'Сосед Абу Ханифы',14:'Честность',15:'Забавные истории о глупцах',16:'Имам аш-Шафии',17:'Хиджра',18:'Мы, мусульмане',19:'Присяга довольства'}
const pages={12:'88–90',13:'94–96',14:'101–102',15:'107–109',16:'113–115',17:'121–123',18:'130–132',19:'136–138'}
const src=['Все слова','Серые рамки','Пометки на полях','Дополнительно из текста']
let lesson,tag
function pair(s){if(!s)return null;let [a,r]=s.replace(/^[~*]/,'').split(':');return {a,r,close:s.startsWith('~'),contrast:s.startsWith('*')}}
const words=[]
for(let line of raw.trim().split('\n')){
 if(line[0]=='@'){lesson=+line.slice(1);tag=1;continue}
 if(line=='!'){tag=2;continue}if(line=='+'){tag=3;continue}
 let [a,r,s,t,c,alias='']=line.split('|').map(v=>v.trim())
 words.push({id:words.length,l:lesson,tag,a,r,syn:pair(s),ant:pair(t),c:pair(c),alias,search:searchKey(line)})
}
const marked={12:'أهداف تذليل عقبات مساندة عنصرية الشعوبية',13:'أضاع غنى كريهة سداد ثغر الشرطة شفع أرضى أقلع السهر الجوار',14:'رعى اختبر مؤتمن اختطف شرد القطيع السر رقيب أجار ارتجف أوجس نعم طليق رق',15:'ضرب أصابع دقيق حمل بخلاء أديب بخيل ويحك مرق ديك كلية قلب رئيس الحواس صفاء أصفى دماغ أهش جهل',17:'أوقف ثأر تواعد حاصر هم شك بردة سد أغشى خيبة جائزة أطلع أزعج حزن أبصار رفيق كلف',18:'أتباع خير شرير طالح المشط مسؤول ثقة قانون'}
function inTag(w,n){return !n||w.tag===n||n===2&&marked[w.l]?.split(' ').includes(plain(w.a).split(' ')[0])}
const modes={flip:'Карточки',test:'Тест',write:'Ввод слова'}, tasks={trans:'Перевод',syn:'Синонимы',ant:'Антонимы',mix:'Вперемешку'}, groups={all:'Все слова',fav:'Избранное',errors:'Мои ошибки'}, directions={ar:'С арабского на русский',ru:'С русского на арабский'}
const read=()=>{try{return JSON.parse(localStorage.getItem('kalima-1'))||{}}catch{return {}}}
let st={mode:'test',task:'trans',dir:'ar',size:10,l:0,tag:0,group:'all',fav:[],err:[],seen:{},yes:0,no:0,deck:[],pos:0,results:[],...read()}
let tab='train',query='',dl=0,df='all',dt=0,expanded=new Set(),vowel=true,allV=true,shown=false,context=false,timer,answer=null,options=[],answered='',warn=false
function save(){try{localStorage.setItem('kalima-1',JSON.stringify(st))}catch{if(!warn){toast('Браузер заблокировал сохранение прогресса');warn=true}}}
function toast(msg){$('#notice').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',2700)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const saved=id=>st.fav.includes(id), failed=id=>st.err.some(k=>+k.split('.')[0]===id)
const allTasks=w=>['trans','syn','ant'].filter(t=>t==='trans'||w[t])
function split(k){let [id,t,d]=k.split('.');return {w:words[id],t,d}}
function pool(){
 if(st.group==='errors')return st.err.filter(k=>!st.l||split(k).w.l===st.l)
 return words.filter(w=>(!st.l||w.l===st.l)&&inTag(w,st.tag)&&(st.group!=='fav'||saved(w.id))&&(st.task==='mix'||allTasks(w).includes(st.task))).map(w=>{
 let t=st.task==='mix'?shuffle(allTasks(w))[0]:st.task
 return [w.id,t,t==='trans'?st.dir:'ar'].join('.')})
}
function clear(){vowel=true;shown=false;context=false;options=[];answered='';answer=null}
function start(first=false,keys=null,random=false){
 let list=shuffle(keys||pool())
 if(!random&&!keys)list.sort((a,b)=>(st.seen[a]?.tries||0)-(st.seen[b]?.tries||0))
 if(first){let i=list.findIndex(k=>plain(split(k).w.a)==='تعاون');if(i>0)list.unshift(...list.splice(i,1))}
 st.deck=keys?list:list.slice(0,st.size||list.length);st.pos=0;st.results=[];st.pending=null;clear();save()
}
if(!st.deck.length)start(true)
if(st.pending){answer=st.pending.ok;answered=st.pending.typed;options=st.pending.options;shown=true;vowel=true}
function header(){
 $('#nav').innerHTML=Object.entries({train:'Тренировка',dict:'Словарь',stats:'Прогресс'}).map(([k,v])=>B('nav',k,icon(k)+v,tab===k?'active':'')).join('')
 $('#actions').innerHTML=B('bookmarks','',icon('mark',21,tab==='dict'&&df==='fav')+st.fav.length,tab==='dict'&&df==='fav'?'active':'','Избранное')+'<i></i>'+B('modal','settings',icon('settings',23),'','Настройки')
}
const mark=(id,inCard=false)=>B('fav',id,icon('mark',21,saved(id)),(inCard?'star glass':'icon')+(saved(id)?' saved':''),saved(id)?'Убрать из избранного':'В избранное')
const lessonBtn=(l,act='lessons')=>B('modal',act,icon('dict',18)+(l?'Урок '+l:'Все уроки')+icon('down',16),'btn')
function side(obj,key){return Object.entries(obj).map(([k,v])=>{
 const active=st[key]===k&&(key!=='task'||st.group!=='errors')
 return B(key,k,icon(k,21)+v+(active?'<span class="tail">'+icon('ok',18)+'</span>':''),'side '+(active?'active':''))}).join('')}
function sidebar(){
 return '<aside class="panel"><div class="label">Режим</div>'+side(modes,'mode')+'<hr><div class="label">Задание</div>'+side(tasks,'task')+'<hr>'+B('errors','',icon('errors',21)+'Мои ошибки <span class="badge tail">'+st.err.length+'</span>','side '+(st.group==='errors'?'active':''))+'</aside>'
}
const track=(n,total)=>'<div class="track"><i style="width:'+(total?100*n/total:0)+'%"></i></div>'
function render(){
 header()
 if(tab==='dict')return dictionary()
 if(tab==='stats')return stats()
 A.innerHTML=`<div class="between heading"><h1>Тренировка</h1><div class="row">${lessonBtn(st.l)}${B('shuffle','',icon('shuffle',19)+'<span class="desktop">Перемешать</span>','btn','Перемешать')}</div></div>
 <div class="grid">${sidebar()}<section><div class="mobile mode">${B('modal','mode',icon(st.mode,17)+modes[st.mode]+icon('down',13),'btn')}${B('modal','task',icon(st.group==='errors'?'errors':st.task,17)+(st.group==='errors'?'Ошибки':tasks[st.task])+icon('down',13),'btn active')}${B('errors','',icon('errors',18)+st.err.length,'btn','Мои ошибки')}</div><div id="play"></div></section></div>`
 play()
}
function play(){
 const p=$('#play'),n=st.deck.length,i=st.pos,good=st.results.filter(Boolean).length
 const banner=st.group!=='all'||st.tag&&st.group!=='errors'||st.l?`<div class="between spread" style="margin-bottom:13px"><span class="small">${[lessons[st.l],st.group!=='all'?groups[st.group]:'',st.tag&&st.group!=='errors'?src[st.tag]:''].filter(Boolean).join(' · ')}</span>${B('reset','','Сбросить фильтры','text')}</div>`:''
 if(!n){p.innerHTML=banner+'<div class="box center">'+icon(st.group==='errors'?'done':'dict',44)+'<h2>'+(st.group==='errors'?'Ошибок для повтора нет':'Нет подходящих слов')+'</h2><p class="muted">'+(st.group==='fav'?'Сохрани слова с помощью закладки на карточке.':'Здесь можно выбрать другой урок или вернуться ко всем словам.')+'</p>'+B('reset','','Ко всем словам','btn primary')+'</div>';return}
 if(i>=n){p.innerHTML=banner+`<div class="box center">${icon('done',54)}<h2>Раунд завершён</h2><p>Верно <b>${good} из ${n}</b> · ${Math.round(100*good/n)}%</p><div class="row">${good<n?B('retry','','Повторить ошибки · '+(n-good),'btn'):''}${B('again','','Ещё раунд','btn primary')}</div></div><div class="box"><h3>Ответы</h3>${st.deck.map((k,j)=>{let {w,t}=split(k);return '<div class="item"><span class="'+(st.results[j]?'good':'bad')+'">'+icon(st.results[j]?'done':'wrong')+'</span><b>'+ar(w.a)+'</b><span>'+ (t==='trans'?w.r:ar(w[t].a)+' · '+w[t].r)+'</span></div>'}).join('')}</div>`;return}
 const {w,t,d}=split(st.deck[i]),rev=d==='ru',z=t==='trans'?w:w[t],visible=vowel||shown||answer!==null
 const srcWord=rev?w.r:visible?w.a:plain(w.a),len=plain(srcWord).length
 const ambiguous=(!rev&&['حمل','يقضي','دقيق','علم','أعلام','عين','أعضاء','خير','حمل / يحمل','عين / يعين','قضى / يقضي','الهدى','شعار','ضرب مثلا','قلب / يقلب','مرق','سنه','البيعة','طليق','رق','رعى / يرعى','رعى الأمانة','دار','سراح','قوي / يقوى','أرضى / يرضي','أطلع / يطلع','جائزة','أشاع / يشيع','مثل / يمثل','حديثة','عامة','الشرطة','الخير'].includes(plain(w.a)))||words.some(o=>o.id!==w.id&&(rev?o.r===w.r:plain(o.a.split(' /')[0])===plain(w.a.split(' /')[0])))
 const prompt=t==='syn'?(z.close?'близкое по смыслу слово':'синоним'):t==='ant'?(z.contrast?'противопоставление по смыслу':'антоним'):'перевод'
 const ask=st.mode==='test'?'Выбери ':st.mode==='write'?'Напиши ':'Вспомни '
 p.innerHTML=banner+`<div class="progress"><span>${i+1} из ${n}</span>${track(i+1,n)}<span class="good">${icon('done',19)} ${good}</span><span class="bad">${icon('wrong',19)} ${st.results.length-good}</span></div>
 <div class="scene"><div class="between corners"><span class="chip">${icon('dict',16)} Урок ${w.l}</span>${mark(w.id,true)}</div>
 <div class="word ${len>21?'long':len>12?'mid':''} ${rev?'ru':''}">${rev?srcWord:ar(srcWord)}</div>
 ${!rev&&(ambiguous||context)?'<div class="hint">'+ar(visible?w.c.a:plain(w.c.a))+'</div>':''}
 <div class="tools">${rev&&st.mode!=='test'?'<span class="chip">На арабский</span>':answer!==null||shown?'':B('vowel','',icon(visible?'hide':'eye',18)+(visible?'Скрыть огласовки':'Показать огласовки'),'glass')}${rev||ambiguous||shown||answer!==null?'':B('context','',icon('dict',16)+(context?'Скрыть пример':'Пример'),'glass')}</div></div>
 <div id="task"></div>`
 const q=$('#task')
 if(shown||answer!==null){
 let title=answer===null?'Проверь себя':answer?'Верно!':'Нужно повторить'
 q.innerHTML=`<div class="box feedback"><div class="between"><h3 class="${answer===null?'':answer?'good':'bad'}" tabindex="-1">${title}</h3>${answer!==null?B('next','',i+1===n?'Итоги':'Дальше','btn primary'):''}</div>${answered?'<p style="margin-top:10px">Твой ответ — <bdi dir="auto">'+esc(answered)+'</bdi></p>':''}${definition(w,t,true)}${answer===null?'<div class="answers">'+B('rate',0,icon('x')+'Повторить','btn miss')+B('rate',1,icon('ok')+'Знаю','btn hit')+'</div>':!answer&&st.mode==='write'&&answered?B('override','','Мой вариант тоже верный','text'):''}</div>`
 if(answer!==null&&st.mode==='test'&&options.length)q.innerHTML+=choices(w,t,rev,true)
 return
 }
 q.innerHTML='<div class="between under"><h3>'+ask+prompt+'</h3>'+(st.mode==='flip'?'':B('skip','','Не знаю','text'))+'</div>'
 if(st.mode==='test'){q.innerHTML+=choices(w,t,rev,false)+'<div class="foot">Выбрать ответ можно клавишами &nbsp; <kbd>1</kbd> – <kbd>4</kbd></div>'}
 if(st.mode==='flip')q.innerHTML+=B('reveal','',icon('flip')+'Перевернуть карточку','btn primary wide')+'<div class="foot">Нажми <kbd>Пробел</kbd>, чтобы увидеть ответ</div>'
 if(st.mode==='write'){
 let arabic=rev||t!=='trans'
 q.innerHTML+='<form id="write" class="row write"><input class="field" id="typed" required autocomplete="off" maxlength="160" spellcheck="false" aria-label="Ответ" '+(arabic?'dir="rtl" lang="ar" placeholder="اُكْتُبْ هُنَا"':'placeholder="Перевод на русский"')+'>'+B('check','','Проверить','btn primary')+'</form><p class="small" style="margin-top:12px">'+(arabic?'Можно без огласовок. Для глагола достаточно одной из двух форм.':'Достаточно одного значения. Другой верный вариант можно зачесть вручную.')+'</p>'
 $('#write').onsubmit=e=>{e.preventDefault();check()}
 }
}
function definition(w,t,show){
 let row=(label,x)=>'<div class="pair"><span class="small">'+label+'</span>'+ar(show?x.a:plain(x.a))+'<span>'+x.r+'</span></div>'
 let relation=k=>row(k==='syn'?w[k].close?'Близко по смыслу':'Синоним':w[k].contrast?'Противопоставление':'Антоним',w[k])
 return '<div class="definition">'+row('Перевод',w)+[...new Set([t,'syn','ant'])].filter(k=>k!=='trans'&&w[k]).map(relation).join('')+row('Пример',w.c)+'</div><p class="small" style="margin-bottom:10px">Урок '+w.l+' · с. '+pages[w.l]+' · '+(src[w.tag]+(w.tag!==2&&inTag(w,2)?' · Пометки на полях':''))+'</p>'
}
function choices(w,t,rev,locked){
 const rus=t==='trans'&&!rev, target=t==='trans'?w:w[t],get=o=>t==='trans'?o:o[t]
 if(!options.length){
   const parts=x=>[...x.a.split(' / ').map(searchKey),...x.r.split(',').map(r=>norm(r).slice(0,5))].filter(Boolean)
   let used=[w,w.syn,w.ant].filter(Boolean).flatMap(parts)
   options=[w.id]
   const others=words.filter(o=>get(o)&&o.id!==w.id)
   const verb=w.a.includes('/')
   const score=o=>Number(o.a.includes('/')===verb)*2+Number(o.l===w.l);let pool=shuffle(others).sort((a,b)=>score(b)-score(a))
   for(let o of pool){
     let vals=parts(get(o))
     if(vals.some(v=>used.includes(v)))continue
     options.push(o.id);used.push(...vals);if(options.length===4)break
   }
   options=shuffle(options)
 }
 return '<div class="answers">'+options.map((id,j)=>{
   const x=get(words[id]),correct=id===w.id,wrong=locked&&!correct&&id===st.pending?.pick
   return '<button class="opt '+(locked?(correct?'hit':wrong?'miss':''):'')+'" data-do="choose" data-v="'+id+'" '+(locked?'disabled':'')+'><span class="num">'+(j+1)+'</span>'+(rus?x.r:ar(locked||vowel?x.a:plain(x.a))+(locked?'<small>'+x.r+'</small>':''))+(locked&&(correct||wrong)?icon(correct?'done':'wrong'):'')+'</button>'
 }).join('')+'</div>'
}
function check(){
 let typed=$('#typed').value.trim();if(!typed)return
 const {w,t,d}=split(st.deck[st.pos]),x=t==='trans'?w:w[t],arabic=d==='ru'||t!=='trans'
 let forms=arabic?[x.a,...x.a.split(' / '),...x.a.split(' / ').filter(f=>/ (ب|ل|عن|على|في|إلى)$/.test(plain(f))).map(f=>f.split(' ')[0])]:[w.r,...w.r.split(','),...w.alias.split(',')]
 const prepare=v=>arabic?norm(v).replace(/^ال/,''):norm(v).replace(/^я /,'')
 rate(!!prepare(typed)&&forms.some(f=>prepare(f)===prepare(typed)),typed)
}
function rate(ok,typed='',pick=null,override=false){
 if(answer!==null&&!override)return
 const key=st.deck[st.pos],seen=st.seen[key]??={tries:0,hits:0}
 if(override){st.no--;st.results.pop();seen.tries--}
 seen.tries++;seen.last=ok;seen.hits+=Number(ok);st.results.push(ok)
 if(ok){st.yes++;st.err=st.err.filter(k=>k!==key)}
 else{st.no++;if(!st.err.includes(key))st.err.push(key)}
 answer=ok;answered=typed;st.pending={ok,typed,pick,options}
 save();render();revealScroll()
}
function revealScroll(){let e=$('.feedback');if(e&&e.getBoundingClientRect().bottom>innerHeight-8)e.scrollIntoView({block:'nearest',behavior:'instant'})}
function backToCard(){let e=$('.progress')||$('#play');if(e&&e.getBoundingClientRect().top<0)e.scrollIntoView({block:'start'})}
function next(){
 if(answer===null)return
 st.pending=null;st.pos++;clear();save();render();backToCard()
}
function begin(keys,random=false){tab='train';start(false,keys,random);render();backToCard()}
function dictionary(){
 A.innerHTML=`<div class="between heading"><h1>${df==='fav'?'Избранное':'Словарь'}</h1>${B('dictTrain','','Тренировать','btn primary')}</div><div class="filters"><input class="field" placeholder="Поиск на арабском или русском" aria-label="Поиск в словаре" id="search" dir="auto" value="${esc(query)}">${lessonBtn(dl,'dl')}${select('df',groups,df,'Подборка')}${select('dt',src,dt,'Источник слов')}${B('showAll','',icon(allV?'hide':'eye',17)+(allV?'Скрыть огласовки':'Показать огласовки'),'btn '+(allV?'active':''))}</div><div class="between" style="margin-bottom:14px"><p class="small" id="count"></p><span class="small">Нажми на слово для разбора</span></div><div class="dict" id="entries"></div>`
 $('#search').oninput=e=>{query=e.target.value;entries()}
 $('#df').onchange=e=>{df=e.target.value;dictionary();header()}
 $('#dt').onchange=e=>{dt=+e.target.value;entries()}
 entries()
}
function selected(){return words.filter(w=>(!dl||w.l===dl)&&inTag(w,dt)&&(df==='all'||(df==='fav'?saved(w.id):failed(w.id)))&&w.search.includes(searchKey(query)))}
function entries(){
 const list=selected().sort((a,b)=>a.l-b.l||a.tag-b.tag)
 $('#count').textContent='Найдено · '+list.length
 $('#entries').innerHTML=list.map(w=>`<article class="entry box"><div class="row">${B('expand',w.id,'<span class="small">Урок '+w.l+'</span>'+ar(allV||expanded.has(w.id)?w.a:plain(w.a))+'<span class="ru">'+w.r+'</span>'+icon('down',17),'main')}${mark(w.id)}</div>${expanded.has(w.id)?definition(w,'trans',true):''}</article>`).join('')||'<div class="box center">'+icon('dict',40)+'<h3>'+(df==='fav'?'Здесь будут твои закладки':df==='errors'?'Ошибок не найдено':'Совпадений нет')+'</h3>'+B('dictReset','','Показать весь словарь','btn')+'</div>'
}
function stats(){
 const known=words.filter(w=>Object.keys(st.seen).some(k=>split(k).w===w&&st.seen[k].last)&&!failed(w.id)),total=st.yes+st.no
 A.innerHTML=`<div class="between heading"><h1>Прогресс</h1>${B('errors','',icon('errors')+'Ошибки · '+st.err.length,'btn')}</div>
 <div class="stats">${[[known.length+' / '+words.length,'Знаю слов'],[total,'Ответов'],[total?Math.round(st.yes*100/total)+'%':'—','Точность']].map(([n,s])=>'<div class="box"><strong>'+n+'</strong><span class="small">'+s+'</span></div>').join('')}</div>
 <div class="box"><h2>По урокам</h2><p class="small">Слово засчитывается после верного ответа, если по нему нет ошибок. Выбери урок для тренировки.</p>${Object.entries(lessons).map(([id,name])=>{
 let n=known.filter(w=>w.l==id).length,m=words.filter(w=>w.l==id).length
 return B('lesson',id,'<span class="badge">'+id+'</span><b>'+name+'</b>'+track(n,m)+'<span class="small">'+n+' / '+m+'</span>','item')}).join('')}</div><p class="small" style="margin-top:16px">Прогресс и закладки хранятся в этом браузере на этом устройстве.</p>`
}
function select(id,obj,value,label){return '<select id="'+id+'" aria-label="'+label+'">'+Object.entries(obj).map(([k,v])=>'<option value="'+k+'" '+(k==value?'selected':'')+'>'+v+'</option>').join('')+'</select>'}
function modal(kind){
 let title={lessons:'Выбери урок',dl:'Выбери урок',mode:'Режим',task:'Задание',settings:'Настройки тренировки'}[kind],body=''
 if(kind==='settings'){
   let sel=(key,label,data)=>'<label for="'+key+'">'+label+'</label>'+select(key,data,st[key],label)
   body=sel('dir','Направление перевода',directions)+sel('size','Заданий за раунд',{5:'5 заданий',10:'10 заданий',20:'20 заданий',30:'30 заданий',999:'Все доступные'})+sel('tag','Слова из учебника',src)+sel('group','Подборка',groups)+'<p class="small" style="margin-top:16px">Огласовки видны сразу. Их можно скрыть для самопроверки. В ошибках повторяются исходные задания по выбранным урокам. Отбор по источнику к ошибкам не применяется.</p>'+B('apply','','Начать раунд','btn primary')
 }else if(['mode','task'].includes(kind))body=side(kind==='mode'?modes:tasks,kind)+(kind==='task'?B('errors','',icon('errors')+'Мои ошибки · '+st.err.length,'side'):'')
 else body=Object.entries({0:'Все уроки',...lessons}).map(([k,v])=>{
 const on=k==(kind==='dl'?dl:st.l)
 return B(kind==='dl'?'dl':'lesson',k,(+k?'<span class="badge">'+k+'</span>':icon('dict'))+'<b>'+v+'</b><span class="small">'+words.filter(w=>!+k||w.l==k).length+'</span>'+(on?icon('ok') :''),'item '+(on?'active':''))}).join('')
 D.innerHTML='<div class="between"><h2>'+title+'</h2>'+B('close','',icon('x'),'icon','Закрыть')+'</div>'+body
 D.showModal()
}
function act(k,v){
 if(k==='modal'){modal(v);return}
 if(D.open)D.close()
 switch(k){
 case 'close':return
 case 'nav':tab=v;if(v==='dict'){df='all';dl=dt=0;query=''}render();scrollTo(0,0);break
 case 'bookmarks':tab='dict';df='fav';dl=dt=0;query='';render();scrollTo(0,0);break
 case 'mode':st.mode=v;if(answer===null){shown=false;options=[]}save();render();break
 case 'task':if(st.group==='errors')st.group='all';st.task=v;begin();break
 case 'lesson':st.l=+v;if(tab==='stats'){st.group='all';st.tag=0}begin();break
 case 'dl':dl=+v;dictionary();break
 case 'apply':st.dir=$('#dir').value;st.size=+$('#size').value;st.tag=+$('#tag').value;st.group=$('#group').value;begin();scrollTo(0,0);break
 case 'errors':if(st.group==='errors'&&tab==='train'){st.group='all'}else{st.group='errors';if(!pool().length)st.l=0}begin();break
 case 'reset':st.tag=st.l=0;st.group='all';begin();break
 case 'shuffle':begin(null,true);toast('Слова перемешаны');break
 case 'again':if(st.group==='errors'&&!pool().length)st.group='all';begin();break
 case 'retry':begin(st.deck.filter((k,i)=>!st.results[i]));break
 case 'fav':if(saved(+v))st.fav=st.fav.filter(id=>id!==+v);else st.fav.push(+v);save();header();if(tab==='dict')entries();else $('.corners button').outerHTML=mark(+v,true);toast(saved(+v)?'Добавлено в избранное':'Закладка удалена');break
 case 'vowel':case 'context':{let input=$('#typed')?.value;if(k==='vowel')vowel=!vowel;else context=!context;play();if(input)$('#typed').value=input;break}
 case 'reveal':shown=true;play();revealScroll();break
 case 'skip':rate(false);break
 case 'choose':rate(+v===split(st.deck[st.pos]).w.id,'',+v);break
 case 'override':rate(true,answered,null,true);break
 case 'rate':rate(v==='1');next();break
 case 'next':next();break
 case 'showAll':allV=!allV;dictionary();break
 case 'expand':if(expanded.has(+v))expanded.delete(+v);else expanded.add(+v);entries();break
 case 'dictReset':query='';df='all';dl=dt=0;render();break
 case 'dictTrain':{
 const list=selected()
 if(!list.length){toast('Выбери слова для тренировки');break}
 st.l=dl;st.group=df;st.tag=dt;st.task='trans'
 const ids=list.map(w=>w.id),keys=df==='errors'?st.err.filter(k=>ids.includes(split(k).w.id)):ids.map(id=>id+'.trans.'+st.dir)
 begin(shuffle(keys).slice(0,st.size));scrollTo(0,0);break}
 }
}
document.addEventListener('click',e=>{
 if(e.target.closest('.scene')&&!e.target.closest('button')&&st.mode==='flip'&&!shown&&answer===null){act('reveal');return}
 if(e.target===D){const r=D.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)D.close();return}
 let b=e.target.closest('button[data-do]')
 if(b&&!b.disabled)act(b.dataset.do,b.dataset.v)
})
document.addEventListener('keydown',e=>{
 if(D.open||tab!=='train'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,select')||st.pos>=st.deck.length)return
 if(answer!==null&&['Enter',' '].includes(e.key)&&!e.target.matches('button')){e.preventDefault();next();return}
 if(st.mode==='test'&&answer===null&&'1234'.includes(e.key)&&options[+e.key-1]!==undefined){e.preventDefault();act('choose',options[+e.key-1])}
 if(st.mode==='flip'&&!shown&&e.key===' '&&!e.target.matches('button')){e.preventDefault();act('reveal')}
})
render()

