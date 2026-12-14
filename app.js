'use strict';
const $=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
const arrow='<svg viewBox="0 0 28 18" aria-hidden="true"><use href="#arrow"/></svg>';
all('i').forEach(el=>el.outerHTML=arrow);
const modal=$('dialog');
const nav=$('#nav');
function menu(state){
 nav.classList.toggle('open',state);
 $('#menu').setAttribute('aria-expanded',state);
 $('#menu').textContent=state?'Close':'Menu';
}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);$('#menu').focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
$('.skip').onclick=e=>{e.preventDefault();$('#content').focus()};
function route(){
 modal.close();
 const pages=all('main>section');
 const page=pages.find(s=>'#'+s.id===location.hash)||pages[0];
 pages.forEach(s=>s.hidden=s!==page);
 all('header a').forEach(a=>a.hash==='#'+page.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=(page.id==='home'?'Lowestoft Town Hall':page.querySelector('h1').textContent+' | Lowestoft Town Hall')+' • Preview';
 if(location.hash)$('#content').focus({preventScroll:true});
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function show(title,copy){
 $('#detail').innerHTML='<h2 id="subject" tabindex="-1">'+title+'</h2>'+copy;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;$('#subject').focus({preventScroll:true});
}
const collection=[
 ['10.jpeg','Town Hall and High Street','A postcard view along the tramlines, with the clock tower above the corner of the High Street.','history-of-lowestoft-town-hall/'],
 ['8.jpg','Inside the clock tower','The clock faces returned in 2026 after restoration by Haward Horological. Photograph by Julian Claxton.','clock-faces-return-to-the-town-hall/'],
 ['9.png','The chamber windows','John Thomas designed the stained glass for the Council Chamber. Samuel Morton Peto donated the windows.','heritagetreasure-celebrated-as-historic-stained-glass-restored/'],
 ['11.jpg','Above the rooftops','Scaffolding surrounds the roof during restoration work in 2025.','town-hall-project-update/'],
 ['1.jpg','A model of the Town Hall','An architectural model shows the relationship between the High Street frontage and the buildings behind it.',''],
 ['0.jpg','The corner of High Street','A street view of the brick façade, arched windows and clock tower.','']
];
const photo=i=>'assets/'+collection[i][0];
let slide=0;
function change(n){
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 $('.postcard').animate([{opacity:.4,transform:'rotate(-5deg) translateY(6px)'},{opacity:1,transform:'rotate(-3deg)'}],{duration:340});
 slide=(slide+n+4)%4;
 $('#heroImage').src=photo(slide);
 $('#heroImage').alt=$('#caption').textContent=collection[slide][1];
 $('#counter').textContent=(slide+1)+' / 4';
}
$('#prev').onclick=()=>change(-1);
$('#next').onclick=()=>change(1);
let topic=0;
const groups=[[0,1,2,3,4,5],[0,5],[1,2],[3,4]];
choices('#topics',['All photographs','Street views','Craft & detail','Restoration'],i=>{topic=i;archive()});
function archive(){
 const query=$('#search').value.toLowerCase().trim();
 $('#results').innerHTML=collection.map(([file,title,copy],i)=>groups[topic].includes(i)&&(title+' '+copy).toLowerCase().includes(query)?
 '<button class="card" data-photo="'+i+'"><img src="'+photo(i)+'" alt=""><span>'+title+'</span></button>':'').join('')||'<p>No matching photographs. Try another word.</p>';
}
$('#search').oninput=archive;
$('#caption').onclick=()=>viewPhoto(slide);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-photo]');if(!b)return;
 viewPhoto(Number(b.dataset.photo));
});
function viewPhoto(i){
 const [,title,copy,path]=collection[i];
 const url='https://lowestofttowncouncil.gov.uk/'+(i===0||!path?'council-services/the-town-hall/':'')+path;
 show(title,'<img src="'+photo(i)+'" alt="'+title+'"><p>'+copy+'</p><small>Source: Lowestoft Town Council. Rights remain with the respective creators.</small><p><a class="link" target="_blank" rel="noopener" href="'+url+'">Original source ↗</a></p><div class="row"><button id="backPhoto" class="link">← Previous</button><button id="morePhoto" class="link">Next image →</button></div>');
 $('#backPhoto').onclick=()=>viewPhoto((i+collection.length-1)%collection.length);
 $('#morePhoto').onclick=()=>viewPhoto((i+1)%collection.length);
};
modal.addEventListener('keydown',e=>{
 if(!$('#morePhoto'))return;
 if(e.key==='ArrowRight')$('#morePhoto').click();
 if(e.key==='ArrowLeft')$('#backPhoto').click();
});
function choices(id,labels,select){
 const box=$(id);
 box.innerHTML=labels.map((x,i)=>'<button data-choice="'+i+'">'+x+'</button>').join('');
 function set(i){[...box.children].forEach((b,n)=>b.setAttribute('aria-pressed',i===n));select(i)}
 box.onclick=e=>{const b=e.target.closest('button');if(b)set(Number(b.dataset.choice))};
 set(0);
}
const places=[
 ['Town Hall','High Street','Start at the clock tower and discover the Council Chamber and its stained glass.','#visit',63,42],
 ['Lowestoft Maritime Museum','Sparrow’s Nest Gardens','Explore the fishing industry and the people who worked on the North Sea.','https://lowestoftmaritimemuseum.co.uk/plan-your-visit/',57,20],
 ['Royal Naval Patrol Service Museum','Sparrow’s Nest Gardens','Visit the wartime base of HMS Europa to learn about patrol crews and minesweepers.','https://www.rnpsa.navy/museum',66,11],
 ['Lowestoft Museum','Nicholas Everitt Park, Oulton Broad','Discover local archaeology and Lowestoft porcelain on the edge of Oulton Broad.','https://lowestoftmuseum.org/',17,67]
];
$('#waves').innerHTML=Array.from({length:27},(_,i)=>{
 const y=135+i*7;
 return '<path d="M-5 '+(y+35*Math.cos(i/8))+' C240 '+(330+i*7)+' 400 '+(90+i*9)+' 680 '+(167+i*6)+' S1120 '+(366+i*3)+' 1450 '+(25+i*9)+'"/>';
}).join('');
const saved=new Set();
let currentStop=0;
function plan(){
 const picked=saved.has(currentStop);
 $('#addStop').textContent=picked?'Remove from my visit':'Add to my visit +';
 $('#addStop').setAttribute('aria-pressed',picked);
 const n=saved.size;
 $('nav a[href="#visit"]').textContent=n?'My visit ('+n+')':'Plan your visit';
 for(const box of [$('#plan'),$('#visitPlan')]){
  box.hidden=!n;
  box.innerHTML='<div class="row"><h2>My visit</h2><button class="link" data-print>Print guide</button></div>'+
   [...saved].map(i=>{
    const [title,address,copy,url]=places[i];
    return '<article><div class="row"><h3>'+title+'</h3><button class="link" data-remove="'+i+'" aria-label="Remove '+title+'">Remove</button></div><b>'+address+'</b><p>'+copy+'</p><a href="'+url+'" class="link" '+(i?'target="_blank" rel="noopener"':'')+'>'+(i?'Museum website ↗':'Plan your visit')+'</a></article>';
   }).join('')+'<p>Check opening times before travelling. This list lasts until you reload the page.</p><a class="link" href="#heritage">View heritage map</a>';
 }
}
$('#addStop').onclick=()=>{if(saved.has(currentStop))saved.delete(currentStop);else saved.add(currentStop);plan()};
document.addEventListener('click',e=>{
 if(e.target.matches('[data-remove]')){saved.delete(+e.target.dataset.remove);plan()}
 if(e.target.matches('[data-print]')){document.body.classList.add('printing');window.print();document.body.classList.remove('printing')}
});
$('#markers').innerHTML=places.map(([name,,,,x,y],i)=>'<button style="left:'+x+'%;top:'+y+'%" aria-label="'+name+'">'+(i+1)+'</button>').join('');
choices('#places',places.map(([name],i)=>(i+1)+'. '+name),i=>{
 currentStop=i;plan();const [,address,description,url]=places[i];
 $('#place').innerHTML='<h3>'+address+'</h3><p>'+description+'</p><a class="link" href="'+url+'" '+(i?'target="_blank" rel="noopener"':'')+'>'+(i?'Museum website ↗':'Plan your visit')+'</a>';
 all('#markers button').forEach((b,n)=>{b.setAttribute('aria-pressed',i===n);b.onclick=()=>$('#places').children[n].click()});
});
$('#place').setAttribute('aria-live','polite');
const historyNotes={
 '1860':'The Town Hall opened on the High Street. The Council Chamber survives from this building.',
 '1900':'The High Street was widened. Much of the Town Hall was rebuilt to a design by George Henry Hanby.',
 '1914':'A new extension reached Mariners Street, adding offices and a committee room.',
 '1993':'The Town Hall became a Grade II listed building.',
 '2015':'The building fell vacant, beginning more than a decade behind closed doors.',
 '2026':'The restored clock faces returned to the tower ahead of the planned reopening.'
};
choices('#years',Object.keys(historyNotes),i=>$('#story').textContent=Object.values(historyNotes)[i]);
const events=[
 ['Inside the clock tower','Talk','15 May 2027','11:00',1,6,'See how the clock faces came down, how they were repaired and how they made their way back up the tower.'],
 ['Light through glass','Workshop','22 May 2027','14:00',2,14,'Use coloured paper and light to make a panel inspired by the Council Chamber windows.'],
 ['Lowestoft from above','Exhibition','05 Jun 2027','10:00',3,0,'Compare views of the town across the decades, from the roof of the Town Hall to the harbour.'],
 ['A walk down the High Street','Walk','12 Jun 2027','10:30',0,5,'Follow the old tram route with a local guide and match archive photographs to the buildings of today.']
];
const cash=n=>'£'+Number(n).toFixed(2).replace(/\.00$/,'');
function eventCard([title,kind,date,time,id,price],i){
 const [day,month]=date.split(' ');
 return '<button class="card" data-event="'+i+'"><img src="'+photo(id)+'" alt=""><strong class="date">'+day+'<em>'+month+'</em></strong><small>'+kind+' · 2027'+'</small><span>'+title+'</span>'+time+' · '+(price?cash(price):'Free')+'</button>';
}
$('#highlights').innerHTML=events.slice(0,3).map(eventCard).join('');
const types=['All events',...new Set(events.map(e=>e[1]))];
choices('#categories',types,i=>$('#list').innerHTML=events.map((e,n)=>!i||e[1]===types[i]?eventCard(e,n):'').join(''));
function finish(){
 show('Preview complete','<p>No booking has been made and no payment has been taken. This independent preview uses illustrative dates and prices.</p><button class="btn" id="done">Close preview</button>');
 $('#done').onclick=()=>modal.close();
}
document.addEventListener('click',e=>{
 const item=e.target.closest('[data-event]');if(!item)return;
 const [title,kind,date,time,id,price,copy]=events[item.dataset.event];
 show(title,'<p>'+kind+' · '+date+' · '+time+'</p><img src="'+photo(id)+'" alt=""><p>'+copy+'</p><label>Tickets<select id="qty">'+[1,2,3,4,5,6].map(n=>'<option>'+n+'</option>').join('')+'</select></label><h3 id="total" aria-live="polite"></h3><p>Illustrative event. No real tickets will be issued.</p><button class="btn" id="finish">Preview ticket booking</button>');
 const qty=$('#qty');qty.onchange=()=>$('#total').textContent='Total · '+cash(price*qty.value);qty.onchange();
 $('#finish').onclick=finish;
});
const rooms=[['Council Chamber',80,180,2],['Meeting room',16,60,4],['Coworking desk',1,12,3]];
const form=$('#booking'),f=form.elements;
function options(id,field,labels){
 const box=$(id);
 box.innerHTML=labels.map((label,i)=>'<button type="button" data-index="'+i+'">'+label+'</button>').join('');
 box.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  field.selectedIndex=+b.dataset.index;
  field.dispatchEvent(new Event('change'));
  quote();
 };
}
options('#spaces',f.room,rooms.map(([name,max,rate])=>name+'<small>'+max+(max===1?' seat':' seats')+' · '+cash(rate)+'</small>'));
options('#slots',f.slot,['Morning','Afternoon','Evening'].map((label,i)=>label+'<small>'+f.slot.options[i].text+'</small>'));
function quote(){
 all('#spaces button').forEach((b,i)=>b.setAttribute('aria-pressed',i===f.room.selectedIndex));
 all('#slots button').forEach((b,i)=>b.setAttribute('aria-pressed',i===f.slot.selectedIndex));
 const [name,max,rate,img]=rooms[f.room.selectedIndex];
 f.people.max=max;
 if(max===1)f.people.value=1;
 f.people.readOnly=max===1;
 const group=f.group.selectedIndex===1,late=f.slot.selectedIndex===2;
 const hire=rate*(late?1.25:1)*(group ? .8 : 1);
 const catering=Number(f.food.value)*Math.max(0,Number(f.people.value));
 $('#roomImg').src=photo(img);$('#roomImg').alt=collection[img][1];
 $('#review').innerHTML='Review booking · '+cash(hire+catering)+arrow;
 const rows=[['Base hire',cash(rate)],['Evening supplement',late?'+'+cash(rate*.25):'—'],['Community discount',group?'−'+cash(rate*(late?1.25:1)*.2):'—'],['Catering',cash(catering)],['Estimated total',cash(hire+catering)]];
 const detail='<h2>'+name+'</h2><small>Up to '+max+(max===1?' person':' people')+' · 3 hours</small>'+rows.map(([label,value])=>'<div class="row"><span>'+label+'</span><strong>'+value+'</strong></div>').join('');
 $('#estimate').innerHTML=detail;
 return detail;
}
form.oninput=quote;
f.room.onchange=()=>{f.people.value=Math.min(rooms[f.room.selectedIndex][1],Math.max(1,Number(f.people.value)));quote()};
form.onsubmit=e=>{
 e.preventDefault();
 show('Review your booking','<p>'+new Date(f.day.value+'T12:00').toLocaleDateString('en-GB',{dateStyle:'long'})+' · '+f.slot.value+'<br>Party of '+Number(f.people.value)+' · '+f.food.selectedOptions[0].text+'</p>'+quote()+'<p>Sample booking only. Availability is simulated.</p><div class="actions"><button class="btn" id="finish">Finish preview</button><button class="link" id="edit">Edit details</button></div>');
 $('#edit').onclick=()=>modal.close();$('#finish').onclick=finish;
};
archive();quote();route();
