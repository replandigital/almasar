/* المسار الرائدة: بحث المشاريع، تفاصيل المشروع بمخطط الوحدات، حجز معاينة، حاسبة تمويل، نموذج تواصل. نسخة تجريبية؛ لا يتم إرسال أي بيانات. */
{
const D = window.AM;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IMG = (id, w = 900) => { const m = innerWidth <= 640; return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${m ? Math.min(w, 800) : Math.min(w, 1600)}&q=${m ? 60 : 75}`; };
const sar = n => Math.round(n).toLocaleString('en-US') + ' ر.س';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const store = {get(k, d) { try { return JSON.parse(localStorage.getItem('am_' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('am_' + k, JSON.stringify(v)); } catch (e) {} }};
const rng = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1e4) / 1e4; }; };
let fav = store.get('fav', []), visits = store.get('visits', []);
let tt; const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2500); };
$$('[data-bg]').forEach(el => el.style.setProperty('--img', `url(${IMG(el.dataset.bg, 1800)})`));
const wa = t => `https://wa.me/${D.wa}?text=${encodeURIComponent(t)}`;
$('#waF').href = wa('السلام عليكم، أرغب بالاستفسار عن مشاريع المسار الرائدة'); $('#waF').target = '_blank'; $('#waF').rel = 'noopener';
$('#callTop').href = 'tel:' + D.phones[0];

/* counters */
const io = new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting) return; o.unobserve(e.target); const to = +e.target.dataset.count, t0 = performance.now(); const st = t => { const k = Math.min(1, (t - t0) / 1300); e.target.textContent = '+' + Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }));
$$('[data-count]').forEach(el => io.observe(el));

/* ---------- projects ---------- */
$('#fCity').insertAdjacentHTML('beforeend', D.cities.map(c => `<option>${c}</option>`).join(''));
$('#kProj').insertAdjacentHTML('beforeend', D.projects.map(p => `<option>${p.n}</option>`).join(''));
let F = {status: '', type: '', city: '', max: 0}, tab = 'all';
const TABS = [['all', 'كل المشاريع'], ['متاح', 'متاح للبيع'], ['قيد الإنشاء', 'قيد الإنشاء'], ['مباع بالكامل', 'مشاريع مكتملة']];
const card = p => `<article class="pc" data-proj="${p.id}" tabindex="0">
  <div class="pc-img"><img src="${IMG(p.img, 700)}" alt="${p.n}" loading="lazy"><span class="st st-${p.status === 'متاح' ? 'ok' : p.status === 'قيد الإنشاء' ? 'build' : 'sold'}">${p.status}</span>${p.hot ? '<span class="feat">مميز</span>' : ''}
    <button class="fav ${fav.includes(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="أضف للمفضلة"><svg class="ic"><use href="#i-heart"/></svg></button>
    <span class="loc"><svg class="ic"><use href="#i-pin"/></svg>${p.city} · ${p.dist}</span></div>
  <div class="pc-b"><h3>${p.n}</h3><p>${p.d}</p>
    <div class="specs"><span><svg class="ic"><use href="#i-area"/></svg>${p.area[0]}–${p.area[1]} م²</span><span><svg class="ic"><use href="#i-bed"/></svg>${p.rooms} غرف</span><span><svg class="ic"><use href="#i-bath"/></svg>${p.baths} دورات</span><span><svg class="ic"><use href="#i-cal"/></svg>${p.year}</span></div>
    <div class="pc-f"><div><small>${p.status === 'مباع بالكامل' ? 'كانت الأسعار تبدأ من' : 'الأسعار تبدأ من'}</small><b>${sar(p.from)}</b></div><span class="more">التفاصيل <svg class="ic"><use href="#i-arrow"/></svg></span></div></div></article>`;
const renderProjects = () => {
  $('#pTabs').innerHTML = TABS.map(([v, n]) => `<button role="tab" aria-selected="${tab === v}" class="${tab === v ? 'is-on' : ''}" data-tab="${v}">${n}</button>`).join('');
  const list = D.projects.filter(p => (tab === 'all' || p.status === tab) && (!F.status || p.status === F.status) && (!F.type || p.type === F.type) && (!F.city || p.city === F.city) && (!F.max || p.from <= F.max));
  $('#pgrid').innerHTML = list.map(card).join(''); $('#pEmpty').hidden = !!list.length;
};
$('#finder').onsubmit = e => { e.preventDefault(); F = {status: $('#fStatus').value, type: $('#fType').value, city: $('#fCity').value, max: +$('#fMax').value}; tab = 'all'; renderProjects(); $('#projects').scrollIntoView({behavior: 'smooth'}); };

/* ---------- news & partners ---------- */
const fd = iso => new Date(iso + 'T12:00').toLocaleDateString('ar-SA-u-ca-gregory', {day: 'numeric', month: 'long', year: 'numeric'});
$('#ngrid').innerHTML = D.news.map(([t, c, d, img, s], i) => `<article class="nc"><img src="${IMG(img, 700)}" alt="" loading="lazy"><div><small><b>${c}</b> · ${fd(d)}</small><h3>${t}</h3><p>${s}</p><button class="more" data-news="${i}">اقرأ المزيد <svg class="ic"><use href="#i-arrow"/></svg></button></div></article>`).join('');
$('#partners').innerHTML = D.partners.map(p => `<span>${p}</span>`).join('');

/* ---------- sheet ---------- */
const sheet = $('#sheet'), scrim = $('#scrim'); let lastFocus;
const open = (html, wide) => { lastFocus = lastFocus || document.activeElement; sheet.innerHTML = html; sheet.classList.toggle('wide', !!wide); sheet.classList.add('is-open'); scrim.classList.add('is-open'); document.body.classList.add('lock'); sheet.scrollTop = 0; setTimeout(() => sheet.querySelector('button,input')?.focus(), 50); };
const close = () => { sheet.classList.remove('is-open'); scrim.classList.remove('is-open'); document.body.classList.remove('lock'); lastFocus?.focus?.(); lastFocus = null; };
scrim.onclick = close; document.addEventListener('keydown', e => e.key === 'Escape' && close());
const head = (t, s = '') => `<div class="sh-h"><div><h3>${t}</h3>${s ? `<small>${s}</small>` : ''}</div><button class="ibtn" data-close aria-label="إغلاق"><svg class="ic"><use href="#i-x"/></svg></button></div>`;

/* units generated per project (same every visit) */
const unitsOf = p => { const r = rng(p.id), out = [], perFloor = Math.max(2, Math.round(p.units / p.floors));
  for (let f = 1; f <= Math.min(p.floors, 12); f++) for (let u = 1; u <= Math.min(perFloor, 6); u++) {
    const area = Math.round(p.area[0] + (p.area[1] - p.area[0]) * r()), price = Math.round(p.from * (area / p.area[0]) * (1 + f * .006) / 1000) * 1000;
    const x = r(), status = p.status === 'مباع بالكامل' ? 'sold' : x < .45 ? 'sold' : x < .58 ? 'rsv' : 'ok';
    out.push({no: `${f}${String(u).padStart(2, '0')}`, f, area, price, status, view: ['شارع رئيسي', 'واجهة خلفية', 'زاوية', 'شارعين'][Math.floor(r() * 4)]}); }
  return out; };
let curP = null, gi = 0;
const project = id => {
  const p = D.projects.find(x => x.id === id); if (!p) return; curP = p; gi = 0;
  const U = unitsOf(p), avail = U.filter(u => u.status === 'ok').length;
  open(head(p.n, `${p.city} · ${p.dist} · ${p.type}`) + `<div class="sh-body pd">
    <div class="gal"><img id="gMain" src="${IMG(p.gallery[0], 1200)}" alt=""><div class="thumbs">${p.gallery.map((g, i) => `<button class="${i ? '' : 'is-on'}" data-g="${i}"><img src="${IMG(g, 200)}" alt=""></button>`).join('')}</div></div>
    <div class="pd-top"><div><span class="st st-${p.status === 'متاح' ? 'ok' : p.status === 'قيد الإنشاء' ? 'build' : 'sold'}">${p.status}</span><h2>${p.n}</h2><p>${p.d}</p></div><div class="pd-price"><small>الأسعار تبدأ من</small><b>${sar(p.from)}</b><small>شامل ضريبة التصرفات العقارية 5%</small></div></div>
    <div class="facts"><div><svg class="ic"><use href="#i-area"/></svg><b>${p.area[0]}–${p.area[1]} م²</b><small>المساحات</small></div><div><svg class="ic"><use href="#i-bed"/></svg><b>${p.rooms}</b><small>غرف</small></div><div><svg class="ic"><use href="#i-bath"/></svg><b>${p.baths}</b><small>دورات مياه</small></div><div><svg class="ic"><use href="#i-car"/></svg><b>${p.parking}</b><small>المواقف</small></div><div><svg class="ic"><use href="#i-cal"/></svg><b>${p.year}</b><small>سنة التسليم</small></div></div>
    <h4>مميزات المشروع</h4><ul class="feats">${p.f.map(x => `<li><svg class="ic"><use href="#i-check"/></svg>${x}</li>`).join('')}</ul>
    <h4>الوحدات <small>${avail} وحدة متاحة من ${U.length}</small></h4>
    <div class="legend"><span><i class="u ok"></i>متاحة</span><span><i class="u rsv"></i>محجوزة</span><span><i class="u sold"></i>مباعة</span></div>
    <div class="bld">${[...new Set(U.map(u => u.f))].reverse().map(f => `<div class="floor"><span class="fl-n">الدور ${f}</span>${U.filter(u => u.f === f).map(u => `<button class="u ${u.status}" data-unit="${u.no}" ${u.status !== 'ok' ? 'disabled' : ''} aria-label="وحدة ${u.no} ${u.status === 'ok' ? 'متاحة' : 'غير متاحة'}">${u.no}</button>`).join('')}</div>`).join('')}</div>
    <div class="uinfo" id="uinfo"><p class="dim">اضغط على وحدة متاحة لعرض تفاصيلها وحجز معاينة.</p></div>
    <div class="map"><svg class="ic"><use href="#i-pin"/></svg><div><b>${p.dist}، ${p.city}</b><small>10 دقائق من طريق الملك عبدالعزيز · قريب من المدارس والمراكز التجارية</small></div></div>
  </div><div class="sh-foot two"><a class="btn btn-line" href="${wa('أرغب بالاستفسار عن ' + p.n)}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"/></svg>واتساب</a><button class="btn btn-b" data-visit="${p.id}" ${p.status === 'مباع بالكامل' ? 'disabled' : ''}>احجز معاينة</button></div>`, true);
  sheet._units = U;
};
const unitInfo = no => { const u = sheet._units.find(x => x.no === no); if (!u) return; $$('.u.sel', sheet).forEach(b => b.classList.remove('sel')); sheet.querySelector(`[data-unit="${no}"]`).classList.add('sel');
  const down = u.price * .1, loan = u.price - down, m = monthly(loan, 5.2, 25);
  $('#uinfo').innerHTML = `<div class="ucard"><div><small>وحدة رقم</small><b>${u.no}</b></div><div><small>الدور</small><b>${u.f}</b></div><div><small>المساحة</small><b>${u.area} م²</b></div><div><small>الإطلالة</small><b>${u.view}</b></div><div class="w"><small>السعر</small><b class="big">${sar(u.price)}</b><small>قسط تقريبي ${sar(m)} / شهر (دفعة أولى 10%، 25 سنة)</small></div><button class="btn btn-b" data-visit="${curP.id}" data-u="${u.no}">احجز معاينة لهذه الوحدة</button></div>`; };

/* ---------- visit booking ---------- */
const visit = (pid, uno) => { const p = D.projects.find(x => x.id === pid), prof = store.get('profile', {});
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; }).filter(d => d.getDay() !== 5);
  open(head('حجز معاينة', `${p.n}${uno ? ' · وحدة ' + uno : ''}`) + `<form class="sh-body" id="vF" novalidate>
    <h4>اختر اليوم</h4><div class="days">${days.map((d, i) => `<label><input type="radio" name="vd" value="${d.toISOString().slice(0, 10)}" ${i ? '' : 'checked'}><span><small>${d.toLocaleDateString('ar-SA-u-ca-gregory', {weekday: 'long'})}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('ar-SA-u-ca-gregory', {month: 'short'})}</small></span></label>`).join('')}</div>
    <h4>الوقت</h4><div class="times">${['10:00 ص', '11:30 ص', '1:00 م', '4:30 م', '6:00 م', '7:30 م', '9:00 م'].map((t, i) => `<label><input type="radio" name="vt" value="${t}" ${i === 3 ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
    <h4>طريقة الشراء</h4><div class="times"><label><input type="radio" name="vp" value="تمويل بنكي" checked><span>تمويل بنكي</span></label><label><input type="radio" name="vp" value="كاش"><span>كاش</span></label><label><input type="radio" name="vp" value="دعم سكني"><span>دعم سكني</span></label></div>
    <div class="row2"><label class="fl"><span>الاسم</span><input id="vN" value="${esc(prof.name || '')}" autocomplete="name"></label><label class="fl"><span>رقم الجوال</span><input id="vP" type="tel" dir="ltr" placeholder="05xxxxxxxx" value="${esc(prof.phone || '')}" autocomplete="tel"></label></div>
    <p class="msg" id="vOut" role="alert"></p></form>
    <div class="sh-foot"><button class="btn btn-b btn-full" form="vF">تأكيد الموعد</button></div>`);
  $('#vF').onsubmit = e => { e.preventDefault(); const n = $('#vN').value.trim(), ph = $('#vP').value.replace(/\D/g, '').replace(/^966/, '0'), o = $('#vOut');
    const err = n.length < 3 ? 'يرجى كتابة الاسم' : !/^05\d{8}$/.test(ph) ? 'رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام' : '';
    if (err) { o.className = 'msg is-err'; o.textContent = err; return; }
    store.set('profile', {name: n, phone: ph});
    const v = {code: 'AM' + String(Date.now()).slice(-6), p: p.n, u: uno || '', d: $('[name=vd]:checked').value, t: $('[name=vt]:checked').value, pay: $('[name=vp]:checked').value};
    visits.unshift(v); store.set('visits', visits);
    open(head('تم تأكيد موعدك ✓', `رقم الحجز ${v.code}`) + `<div class="sh-body done"><div class="okc"><svg class="ic"><use href="#i-check"/></svg></div><h3>${esc(n.split(' ')[0])}، بانتظارك</h3>
      <div class="ucard"><div class="w"><small>المشروع</small><b>${v.p}${v.u ? ' · وحدة ' + v.u : ''}</b></div><div><small>التاريخ</small><b>${fd(v.d)}</b></div><div><small>الوقت</small><b>${v.t}</b></div><div class="w"><small>طريقة الشراء</small><b>${v.pay}</b></div></div>
      <p class="dim">سيتواصل معك مستشار المبيعات على <span dir="ltr">${ph}</span> لتأكيد الموعد ومشاركة الموقع.</p><p class="dim sm">نسخة تجريبية: لم يتم إرسال الحجز لأي جهة.</p></div>
      <div class="sh-foot two"><a class="btn btn-line" href="${wa(`حجز معاينة ${v.code}: ${v.p} ${v.u} يوم ${v.d} الساعة ${v.t}`)}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"/></svg>أرسل عبر واتساب</a><button class="btn btn-b" data-close>تم</button></div>`); };
};

/* ---------- finance calculator ---------- */
const monthly = (loan, rate, years) => { const r = rate / 100 / 12, n = years * 12; return loan * r / (1 - Math.pow(1 + r, -n)); };
const calc = () => { const price = +$('#cPrice').value, down = +$('#cDown').value, years = +$('#cYears').value, rate = +$('#cRate').value, loan = price * (1 - down / 100), m = monthly(loan, rate, years);
  $('#vPrice').textContent = sar(price); $('#vDown').textContent = `${down}% · ${sar(price * down / 100)}`; $('#vYears').textContent = `${years} سنة`; $('#vRate').textContent = `${rate.toFixed(1)}%`;
  $('#rMonthly').textContent = sar(m); $('#rLoan').textContent = sar(loan); $('#rSalary').textContent = sar(m / .45);
  $$('#calc input[type=range]').forEach(i => i.style.setProperty('--p', ((i.value - i.min) / (i.max - i.min) * 100) + '%')); };
$('#calc').addEventListener('input', calc);

/* ---------- contact ---------- */
const contact = () => { $('#contact').scrollIntoView({behavior: 'smooth'}); setTimeout(() => $('#kName').focus(), 600); };
$('#contactF').onsubmit = e => { e.preventDefault(); const n = $('#kName').value.trim(), ph = $('#kPhone').value.replace(/\D/g, ''), o = $('#kOut');
  const err = n.length < 3 ? 'يرجى كتابة الاسم' : !/^05\d{8}$/.test(ph) ? 'رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام' : '';
  o.className = 'msg ' + (err ? 'is-err' : 'is-ok'); o.textContent = err || `شكرًا ${n.split(' ')[0]}، تم استلام رسالتك وسنتواصل معك خلال يوم عمل. (نسخة تجريبية)`; if (!err) e.target.reset(); };

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const g = s => e.target.closest(s);
  if (g('[data-close]')) return close();
  if (g('[data-fav]')) { e.stopPropagation(); const id = g('[data-fav]').dataset.fav, k = fav.indexOf(id); k > -1 ? fav.splice(k, 1) : fav.push(id); store.set('fav', fav); g('[data-fav]').classList.toggle('on', k < 0); toast(k > -1 ? 'تمت الإزالة من المفضلة' : 'تمت الإضافة للمفضلة'); return; }
  if (g('[data-tab]')) { tab = g('[data-tab]').dataset.tab; return renderProjects(); }
  if (g('[data-visit]')) { const b = g('[data-visit]'); return visit(b.dataset.visit, b.dataset.u); }
  if (g('[data-unit]')) return unitInfo(g('[data-unit]').dataset.unit);
  if (g('[data-g]')) { gi = +g('[data-g]').dataset.g; $('#gMain').src = IMG(curP.gallery[gi], 1200); $$('[data-g]', sheet).forEach((b, i) => b.classList.toggle('is-on', i === gi)); return; }
  if (g('[data-proj]')) return project(g('[data-proj]').dataset.proj);
  if (g('[data-news]')) { const [t, c, d, img, s] = D.news[+g('[data-news]').dataset.news]; return open(head(c, fd(d)) + `<div class="sh-body"><img class="nimg" src="${IMG(img, 1000)}" alt=""><h2 class="ntitle">${t}</h2><p>${s}</p><p>تأتي هذه الخطوة ضمن استراتيجية المسار الرائدة لرفع جودة مشاريعها وتعزيز ثقة عملائها، وتوفير منتجات سكنية تتوافق مع مستهدفات رؤية المملكة 2030 في رفع نسبة التملك وتحسين جودة الحياة.</p></div>`); }
  if (g('[data-contact]')) { close(); return contact(); }
  if (g('#playVid')) return open(head('جولة داخل وحدة نموذجية', 'برج المسار برايم') + `<div class="sh-body"><div class="vbox" style="--img:url(${IMG('1600607687939-ce8a6c25118c', 1200)})"><svg class="ic"><use href="#i-play"/></svg></div><p class="dim">هنا يُعرض فيديو الجولة الخاص بالشركة (يوتيوب). يمكن ربط رابط الفيديو الحقيقي بسهولة.</p></div>`, true);
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.pc')) project(e.target.dataset.proj); });

/* ---------- menu ---------- */
$('#mnav').innerHTML = $('#nav').innerHTML;
const drawer = $('#drawer'), ovl = $('#ovl');
function setMenu(on) { drawer.classList.toggle('is-open', on); ovl.classList.toggle('is-open', on); drawer.setAttribute('aria-hidden', !on); }
$('#burger').onclick = () => setMenu(true); ovl.onclick = () => setMenu(false);
drawer.addEventListener('click', e => { if (e.target.closest('a,[data-close-menu]')) setMenu(false); });
addEventListener('scroll', () => $('#hd').classList.toggle('is-stuck', scrollY > 40), {passive: true});
$('#yr').textContent = new Date().getFullYear();
renderProjects(); calc();
}
