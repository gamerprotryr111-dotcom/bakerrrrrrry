// Каталог тортов «Круглое счастье»
// Данные и цены сохранены из исходного каталога.
const P = [
["Шоколадный сметанник",1700,"k","Шоколадный бисквит, сливочно-сметанный крем, глазурь из молочного шоколада",6,["chocolate"]],
["Глинтвейн (сезонный)",1750,"k","Пряные бисквиты с виноградной пропиткой, крем-чиз, малина и ежевика, брусничная глазурь",6,["berry"]],
["Маковый лимончело",1700,"k","Маковые бисквиты и освежающий лимонный крем-чиз со сливками",6,["classic"]],
["Рафаэль",1750,"k","Бисквиты с миндальной мукой и амаретто, хрустящий слой, крем из белого шоколада, кокосовая стружка",6,["nut"]],
["Баунти",1650,"k","Шоколадный бисквит и нежный кокосовый крем",6,["chocolate"]],
["Варенька",1700,"k","Ванильный бисквит, крем-чиз со сливками и варёной сгущёнкой, орехи (арахис, грецкий)",6,["nut"]],
["Пломбир",1650,"k","Ванильный бисквит, клубничная начинка, крем как подтаявшее мороженое",6,["berry"]],
["Фисташка малина",1750,"k","Бисквит с фисташковой пастой и миндальной мукой, малина и ежевика, крем-чиз. Украшение ягодами +500 ₽",6,["berry", "nut"]],
["Фирменный «Круглое счастье»",1750,"k","Бисквит с грецкими орехами, крем из белого шоколада и сливок, немного брусники",6,["berry", "nut"]],
["Меренговый рулет",1400,"o","Нежный меренговый рулет с прослойкой крем-чиз со сливками и ягодами",0,["berry"],"1 шт"],
["Груша дор блю",1590,"k","Шифоновый бисквит, крем с сыром дор блю, кусочки груши, орешки кешью",6,["nut"]],
["Шоколад-малина",1700,"k","Шоколадный бисквит, крем-чиз, прослойка из малины и ежевики. Декор кремом и голубикой, малиной за доплату",6,["berry", "chocolate"]],
["Капкейки",180,"p","Ванильная или шоколадная основа, начинка на выбор: вишня, клубника, ежевика, малина, варёная сгущёнка",0,["berry"]],
["Трюфельный",1750,"k","Шоколадный бисквит, крем из шоколада и сливок",6,["chocolate"]],
["Прага",1750,"k","Шоколадный бисквит с ромовой пропиткой (не алкогольной), шоколадный крем, абрикосовый джем, глазурь",6,["chocolate", "classic"]],
["Медовик",1450,"k","Пропитанные медовые коржи, нежный сливочно-сметанный крем",7,["classic"]],
["Графские развалины",1750,"k","Хрустящее безе, крем на сливочном масле и сгущённом молоке, чернослив и грецкий орех",6,["nut", "classic"]],
["Эстерхази",2650,"o","Классический рецепт: миндальные коржи, крем из сливочного масла и сгущённого молока, белый шоколад. 10–12 порций",0,["nut", "classic"],"1,4 кг"],
["Красный бархат с вишней",1700,"k","Коржи с какао, прослойка крем-чиз со сливками, вишня",6,["berry", "chocolate"]],
["Наполеон",1200,"o","Коржи из слоёного теста, прослойка из заварного крема со сливками",0,["classic"],"1 кг"],
["Сметанник с брусникой и белым шоколадом",1700,"k","Ванильный бисквит, сливочно-сметанный крем, брусника, ганаш из белого шоколада",6,["berry"]],
["Чёрный лес",1700,"k","Шоколадные бисквиты с вишнёвым сиропом, вишнёвое конфи, взбитые сливки",6,["berry", "chocolate", "classic"]],
["Морковный торт",1700,"k","Слегка пряные бисквиты с морковью, изюмом и орехами, крем-чиз со сливками",6,["nut"]]
];

const U={k:{unit:"кг",step:.5,min:1},p:{unit:"шт",step:1,min:6},o:{unit:"шт",step:1,min:1}};
const $=s=>document.querySelector(s);
const R=n=>Math.round(n).toLocaleString("ru-RU")+" ₽";
let C={}; let activeFilter="all";
try{C=JSON.parse(localStorage.getItem("cart")||"{}");}catch(e){C={};}

const categoryNames={chocolate:"Шоколадный",berry:"Ягодный",nut:"С орехами",classic:"Классический"};
function formatVal(v,type){if(type==="k")return v.toFixed(1).replace(".0","")+" кг";return v+" шт";}
function portionCount(p,weight){return p[2]==="k"&&p[4]?Math.floor(p[4]*weight):0;}

function card(p,i){
  const type=p[2],weighted=type==="k",value=Number(C[i]||0);
  const portions=weighted?`<div class="portion-detail">${p[4]} порций примерно на 1 кг${value?` · около ${portionCount(p,value)} порций при ${formatVal(value,type)}`:""}</div>`:
    (p[2]==="o"&&p[4]?`<div class="portion-detail">Фиксированный формат: ${p[4]}</div>`:"");
  let controls=value>0?(type==="o"?`<div class="weight-ctrl"><span class="weight-val">${p[4]||"1 шт"}</span><button class="btn-sm" type="button" onclick="chg(${i},-100)">Убрать</button></div>`:`<div class="weight-ctrl"><button class="btn-sm" type="button" onclick="chg(${i},-1)" aria-label="Уменьшить">−</button><span class="weight-val">${formatVal(value,type)}</span><button class="btn-sm" type="button" onclick="chg(${i},1)" aria-label="Увеличить">+</button></div>` ) : `<button class="btn" style="width:100%;margin-top:10px" type="button" onclick="chg(${i},1)">${type==="p"?"Добавить от 6 шт":type==="o"?"Добавить в заказ":"Выбрать вес"}</button>`;
  const calc=weighted&&!value?`<div class="calc-wrap"><div class="calc-row"><label for="g${i}">Сколько гостей?</label><input type="number" min="1" max="500" id="g${i}" placeholder="Например, 12" onchange="calcWeight(${i},this.value)"></div><div class="calc-hint" id="h${i}">Подскажем примерный вес торта</div></div>`:"";
  return `<article class="card" data-category="${p[5].join(" ")}">
    <div class="ph"><img src="img/${i+1}.jpg" alt="${p[0]}" loading="lazy" onerror="this.style.display='none'"></div>
    <span class="cake-type">${p[5].map(c=>categoryNames[c]).join(" · ")}</span>
    <h3>${p[0]}</h3><p>${p[3]}</p>
    <b>${R(p[1])}${type==="k"?" / кг":type==="p"?" / шт":""}</b>
    ${portions}${calc}${controls}
  </article>`;
}

function draw(){
  const grid=$("#grid");
  if(!grid)return;
  grid.innerHTML=P.map((p,i)=>({p,i})).filter(({p})=>activeFilter==="all"||p[5].includes(activeFilter)).map(({p,i})=>card(p,i)).join("");
  const ids=Object.keys(C).filter(i=>Number(C[i])>0);
  $("#items").innerHTML=ids.map(i=>{
    const p=P[i],type=p[2],qty=Number(C[i]);
    const amount=type==="k"?p[1]*qty:type==="p"?p[1]*qty:p[1];
    const label=type==="k"?`${formatVal(qty,type)} · около ${portionCount(p,qty)} порций`:type==="p"?`${qty} шт`:p[4]||"1 шт";
    return `<div class="row"><div><b>${p[0]}</b><br><small>${label}</small></div><div style="text-align:right"><div>${R(amount)}</div><button type="button" class="remove-item" onclick="chg(${i},-100)">удалить</button></div></div>`;
  }).join("")||"<p style='text-align:center;color:#999'>Корзина пуста</p>";
  $("#total").textContent=R(total());
  $("#cnt").textContent=ids.reduce((sum,i)=>sum+(P[i][2]==="k"?1:Number(C[i])),0);
}
function total(){return Object.keys(C).reduce((sum,i)=>{const p=P[i],q=Number(C[i]);return sum+(p[2]==="o"?p[1]:p[1]*q);},0);}
function chg(i,d){
  const p=P[i],conf=U[p[2]];let value=Number(C[i]||0);
  if(d===-100){delete C[i];}
  else {value=value===0?conf.min:value+d*conf.step;if(value<conf.min)delete C[i];else C[i]=value;}
  try{localStorage.setItem("cart",JSON.stringify(C));}catch(e){}
  draw();
}
window.chg=chg;
window.calcWeight=(i,guests)=>{
  const g=Math.max(0,parseInt(guests,10)||0),p=P[i],perKg=p[4]||6;
  const hint=$(`#h${i}`);if(!hint)return;
  if(!g){hint.textContent="Введите количество гостей";return;}
  const weight=Math.max(1,Math.ceil((g/perKg)*2)/2);
  hint.textContent=`Рекомендуем примерно ${weight.toLocaleString("ru-RU")} кг · около ${Math.floor(weight*perKg)} порций. Нажмите «Выбрать вес», чтобы добавить 1 кг, затем настройте вес кнопками +/−.`;
};

document.addEventListener("click",e=>{
  const btn=e.target.closest("[data-filter]");if(!btn)return;
  activeFilter=btn.dataset.filter;
  document.querySelectorAll(".filter-btn").forEach(x=>x.classList.toggle("active",x===btn));
  draw();
});

$("#dl").onchange=e=>{$("#addr").hidden=e.target.value!=="Доставка";$("#addr").required=!$("#addr").hidden;};
const dateInput=$("#order-date");
if(dateInput){const min=new Date();min.setDate(min.getDate()+4);const localDate=new Date(min.getTime()-min.getTimezoneOffset()*60000).toISOString().slice(0,10);dateInput.min=localDate;}

$("#f").onsubmit=async e=>{
  e.preventDefault();
  const ids=Object.keys(C).filter(i=>Number(C[i])>0);
  if(!ids.length){alert("Добавьте торт или десерт в заказ");return;}
  const form=e.target,fd=new FormData(form),d=Object.fromEntries(fd);
  d.consent=!!fd.get("consent");
  d.items=ids.map(i=>{
    const p=P[i],q=Number(C[i]),cost=p[2]==="o"?p[1]:p[1]*q;
    const label=p[2]==="k"?`${formatVal(q,"k")}, около ${portionCount(p,q)} порций`:p[2]==="p"?`${q} шт`:p[4]||"1 шт";
    return {n:p[0],q:label,s:cost};
  });
  d.total=total();
  d.comment=[fd.get("decoration"),fd.get("comment")].filter(Boolean).join(" | ");
  const photo=$("#photo-input")?.files?.[0];
  if(photo){
    if(!["image/jpeg","image/png","image/webp"].includes(photo.type)){alert("Поддерживаются только JPG, PNG или WebP.");return;}
    if(photo.size>4*1024*1024){alert("Файл должен быть не больше 4 МБ.");return;}
    try{d.photo=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(photo);});}
    catch(err){alert("Не удалось прочитать фотографию.");return;}
  }
  const submit=form.querySelector('button[type="submit"],button:not([type])');
  if(submit){submit.disabled=true;submit.textContent="Отправляем…";}
  try{
    const response=await fetch("order.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});
    if(!response.ok)throw new Error("send failed");
    C={};try{localStorage.removeItem("cart");}catch(x){}
    form.reset();draw();$("#cart").close();
    alert("Спасибо! Заявка отправлена. Мы свяжемся с вами для подтверждения деталей.");
  }catch(err){alert("Не удалось отправить заказ. Проверьте подключение или позвоните нам: +7 (911) 789-31-55.");}
  finally{if(submit){submit.disabled=false;submit.textContent="Отправить заказ";}}
};

draw();
