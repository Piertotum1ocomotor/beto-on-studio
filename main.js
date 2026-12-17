'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const price=n=>n.toLocaleString('ru-RU',{useGrouping:'always'})+' ₽',mega=$('#mega'),items=$('#items'),filters=$('#filters'),cats=$('#categories');
const themeKey=document.body.className+'-studio-theme';
function theme(n){
 document.body.dataset.theme=n;
 $$('[data-themeid]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeid===String(n))));
 try{localStorage.setItem(themeKey,n)}catch{}
}
try{theme(localStorage.getItem(themeKey)||2)}catch{theme(2)}
$$('[data-themeid]').forEach(b=>b.onclick=()=>{theme(b.dataset.themeid);$('#themes').close()});
function menu(show){
 mega.hidden=!show;
 $$('[aria-controls=mega]').forEach(b=>b.setAttribute('aria-expanded',show))
}
$$('[aria-controls=mega]').forEach(b=>b.onclick=()=>menu(mega.hidden))
$('.close').onclick=()=>menu(false)
document.addEventListener('click',e=>{if(!e.target.closest('[aria-controls=mega]')&&(!mega.contains(e.target)||e.target.closest('a,button')))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mega.hidden){menu(false);$('.mob-menu').offsetWidth?$('.mob-menu').focus():$('.cat-btn').focus()}})
let timer;
$$('.copy').forEach(b=>b.onclick=async()=>{
 const a=b.previousElementSibling,mail=a.textContent.trim();
 let msg='Почта скопирована'
 try{await navigator.clipboard.writeText(mail)}catch{
 const r=document.createRange();r.selectNodeContents(a);getSelection().removeAllRanges();getSelection().addRange(r);
 try{if(!document.execCommand('copy'))throw Error();getSelection().removeAllRanges()}catch{msg='Скопируйте адрес вручную: '+mail}}
 const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(timer);timer=setTimeout(()=>t.hidden=true,2500)
})
function catalog(){menu(false);$('#catalog').scrollIntoView()}


const grades=[
[100,'7,5',3415,'Подготовка основания под фундамент'],
[150,'12,5',3978,'Стяжки полов, садовые дорожки'],
[200,'15',4216,'Площадки, отмостки и лестницы'],
[250,'20',4471,'Ленточные фундаменты, крыльцо'],
[300,'22,5',4539,'Фундаментные плиты, стены и перекрытия'],
[350,'25',4811,'Колонны, балки и монолитные перекрытия'],
[400,'30',4998,'Мостовые конструкции, опорные элементы'],
[450,'35',5151,'Гидротехнические сооружения'],
[550,'40',5542,'Высоконагруженные конструкции']
]
const groups=['Товарный бетон','Керамзитобетон','Растворы','Фибробетон','ЖБИ','Спецтехника']
const products=[
grades.map(([g,c,p,d])=>['Бетон М'+g,'В'+c,p,d]),
[100,150,200,250].map((g,i)=>['Керамзитобетон М'+g,'',[4590,4845,5100,5270][i],['Выравнивание основания','Стяжки пола','Лёгкие ограждающие конструкции','Монолитные элементы'][i]]),
...[['Монтажный раствор','Кладочный раствор']].map(types=>types.flatMap((t,j)=>(j?[3995,3995,4165,4335,4505]:[2686,2839,3196,3417,3502,3774]).map((p,i)=>[t+' М'+[75,100,150,200,250,300][i],'',p,j?'Кирпичная и блочная кладка':'Монтаж и заделка стыков']))),
['Стеклофибробетон','Стальной фибробетон','Полипропиленовый фибробетон','Базальтовый фибробетон'].map((n,i)=>[n,'',0,['Декоративные элементы','Промышленные полы','Стяжки и площадки','Изделия сложной формы'][i]]),
['Блоки ФБС','Фундаментные подушки','Железобетонные заборы','Бордюрный камень','Лотки и каналы','Кольца колодцев','Лестничные марши и ступени','Перемычки','Плиты БПР','Дорожные плиты','Плиты перекрытия','Тротуарные плиты','Сваи','Безнапорные трубы','Балки','Колонны','Ригели','Стеновые панели','ЖБИ по чертежам'].map(n=>[n,'',0,'']),
[['Автобетононасосы','',0,'Стрелы от 15 до 62 м'],['Автобетоносмесители','',0,'Поставка смеси на объект'],['Самосвалы','',0,'Перевозка сыпучих материалов']]
]
groups.forEach((g,i)=>{
 const tag='<button class="chip" data-group="'+i+'">'+g+'</button>'
 filters.insertAdjacentHTML('beforeend',tag)
 cats.insertAdjacentHTML('beforeend',tag)
})
function display(i){
 $$('[data-group]').forEach(b=>b.classList.toggle('selected',+b.dataset.group===i))
 items.innerHTML=products[i].map(([n,c,p,d],k)=>'<article class="'+(i===0&&k===4?'hit':'')+'"><h3>'+n+'</h3>'+(c?'<small>Класс '+c+'</small>':'')+(i===0&&k===4?'<span>Хит продаж</span>':'')+'<p>'+d+'</p><strong>'+(p?'от '+price(p)+'/м³':'Цена по запросу')+'</strong><button class="btn '+(i===0&&k===4?'':'dark')+'">'+(i===5&&!k?'Выбрать насос':'Заказать')+'</button></article>').join('')
 $$('#items article button').forEach((b,k)=>b.onclick=()=>{if(i===5&&!k)return $('#pumps').scrollIntoView();openForm('order',products[i][k][0])})
}
$$('[data-group]').forEach(b=>b.onclick=()=>{display(+b.dataset.group);catalog()})
display(0)
const options=grades.map(([n,c],i)=>'<option value="'+i+'">М'+n+' · В'+c+'</option>').join('')
$('#grade').innerHTML='<option value="">Нужна консультация</option>'+options;
$('#mix').innerHTML=options;$('#mix').value='4'
document.querySelectorAll('.quick-btn').forEach(el=>el.addEventListener('click',()=>$('#quick').dispatchEvent(new Event('input'))))
const tel=$('#quick input')
tel.oninput=()=>tel.setCustomValidity('')
$('#quick').onsubmit=e=>{
 e.preventDefault()
 if(!validPhone(tel.value)){tel.setCustomValidity('Введите номер в формате +7 (999) 123-45-67');tel.reportValidity();return}
 $('#inquiry').close();demoSubmit(e.target,$('#grade').selectedOptions[0].textContent)
}
const dims=$$('.dim'),shape=$('#shape'),fmt=(n,d=2)=>n.toLocaleString('ru-RU',{maximumFractionDigits:d})
function recalc(){
 const s=shape.selectedIndex
 dims[1].parentNode.hidden=s===2
 dims.slice(0,3).forEach((d,i)=>d.previousElementSibling.textContent=[['Длина, м','Ширина, м','Толщина, м'],['Общая длина, м','Ширина, м','Высота, м'],['Диаметр, м','','Высота, м']][s][i])
 const vals=dims.map((d,i)=>{
  if(i===1&&s===2)return 1
  const v=d.value.trim().replace(',','.')
  return /^(?:\d+\.?\d*|\.\d+)$/.test(v)&&+v>0&&+v<=(i===3?5000:10000)?+v:NaN
 })
 const [l,w,h,rho]=vals,vol=(s===2?Math.PI*l*l/4:l*w)*h*1.05
 const ok=Number.isFinite(vol*rho)&&vol>=0.0005
 $('#buy').disabled=!ok
 $('#volume').textContent=ok?fmt(vol,3)+' м³':'—'
 const [grade,c,p]=grades[+$('#mix').value]
 $('#cost').textContent=ok?'Масса ≈ '+fmt(vol*rho/1000,3)+' т · от '+price(Math.round(vol*p))+' без доставки'+(vol<5?' · Минимальная поставка 5 м³':''):'Проверьте размеры и плотность'
 $('#buy').onclick=()=>openForm('order','Бетон М'+grade+' · '+shape.selectedOptions[0].textContent+' · '+$('#volume').textContent+' с запасом'+(vol<5?' · минимальная поставка 5 м³':''))
}
$('.inputs').oninput=recalc; $('.inputs').onchange=recalc;recalc()
