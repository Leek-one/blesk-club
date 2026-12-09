// Общие помощники сайта «Блеск»: тень у шапки, цены, метро и билет встречи.
{
  const head=document.querySelector('.site-head');
  if(head){const on=()=>head.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',on,{passive:true});on()}
  // Цвета линий метро для станций из афиши (пересадочные — несколько точек).
  const LINES={
    'Маяковская':['#2DBE2C'],'Китай-город':['#ED9121','#800080'],'Кропоткинская':['#EF161E'],'Курская':['#0078BE','#8D5B2D'],
    'Парк культуры':['#EF161E','#8D5B2D'],'ВДНХ':['#ED9121'],'Белорусская':['#2DBE2C','#8D5B2D'],'Пушкинская':['#800080'],
    'Сокольники':['#EF161E'],'Чистые пруды':['#EF161E'],'Бауманская':['#0078BE'],'Фрунзенская':['#EF161E'],'Арбатская':['#0078BE'],'Выхино':['#800080']
  };
  const AV=['#ffc9d9','#ffe0cc','#f8dea6','#e8dcf7','#ffd1e0'];
  const rub=n=>n.toLocaleString('ru-RU')+' ₽';
  const pin='<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="5" width="8" height="6" rx="1.5" fill="currentColor"/><path d="M4 5V3.6a2 2 0 0 1 4 0V5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  const metro=m=>{
    if(m==='центр')return 'центр';
    const d=(LINES[m]||[]).map(c=>`<i style="background:${c}"></i>`).join('');
    return `<span style="white-space:nowrap">${d?`<span class="mdots" aria-hidden="true">${d}</span>`:''}м. ${m}</span>`;
  };
  const host=h=>{
    if(!h)return '';
    const special={'весь клуб':['✦','Готовим всем клубом'],'основательница':['✦','Устраивает основательница клуба'],'на компанию':['✦','Нашли и забронировали на компанию']};
    if(special[h])return `<p class="host"><i style="background:#ffd1e0">${special[h][0]}</i>${special[h][1]}</p>`;
    const col=AV[[...h].reduce((a,c)=>a+c.charCodeAt(0),0)%AV.length];
    return `<p class="host"><i style="background:${col}">${h[0]}</i>${h.includes(' и ')?'Придумали':'Придумала'} ${h}</p>`;
  };
  const short=e=>e.mo.slice(0,3).toLowerCase();
  // Цена встречи: с подпиской — только внешние расходы (билет, материалы, бронь), гостье — вход + те же расходы.
  const cost=e=>({sub:e.ext||0,guest:(e.gf||500)+(e.ext||0)});
  const priceHTML=e=>{const c=cost(e);return e.ext?`<b>${rub(c.sub)}</b><span>с подпиской · ${e.extL}</span><span>гостье ${rub(c.guest)}</span>`:`<b>В подписке</b><span>без доплаты</span><span>гостье ${rub(c.guest)}</span>`};
  const ticket=(e,o={})=>{
    const S=window.SPL||{dance:''};
    const btn=o.btn===false?'':`<a class="btn sm${o.solid?'':' line'}" href="${o.href||'afisha.html'}">${o.label||'Подробнее'}</a>`;
    return `<article class="ev"><div class="d">${e.d}<small>${short(e)}, ${e.wd}</small></div><div><div class="tags"><span class="tag${e.ty===S.dance?' dance':''}">${e.ty}</span><span class="place">${pin}Место сообщим участницам</span></div><h3>${e.t}</h3><p>${e.desc}</p><p class="m">${e.time} · ${metro(e.m)}${e.self?` · на месте: ${e.self}`:''}</p>${host(e.host)}</div><div class="price">${priceHTML(e)}${o.extra||''}${btn}</div></article>`;
  };
  window.SPLU={rub,pin,metro,host,short,cost,ticket,gen:{'Декабрь':'декабря','Январь':'января','Февраль':'февраля','Март':'марта'}};
}
