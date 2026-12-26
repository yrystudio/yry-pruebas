/* Web hecha por YRY (yry.es) para Kebab Pizzería Donde Sarah. Idiomas ES/EN/FR/DE. Pedidos online. */
document.querySelectorAll('[role=tablist]').forEach(function(list){
  var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
  tabs.forEach(function(t,i){t.addEventListener('click',function(){tabs.forEach(function(o){var on=o===t;o.setAttribute('aria-selected',on);document.getElementById(o.getAttribute('aria-controls')).hidden=!on;});});
  t.addEventListener('keydown',function(ev){var d=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+tabs.length)%tabs.length];n.focus();n.click();}});});
});
document.querySelectorAll('.wa-form').forEach(function(f){
  f.addEventListener('submit',function(ev){ev.preventDefault();var err=f.querySelector('.f-err');var ok=true;var lines=[f.dataset.prefix];
    [].forEach.call(f.querySelectorAll('input,select,textarea'),function(c){var v=valorEs(c);if(c.required&&!v){ok=false;}if(v)lines.push(labelEs(c)+': '+v);});
    if(!ok){err.hidden=false;return;}err.hidden=true;window.location.href='https://wa.me/'+(document.body.dataset.whatsapp||'')+'?text='+encodeURIComponent(lines.join('\n'));});
});
var y=document.getElementById('y');if(y)y.textContent=new Date().getFullYear();

/* ===== mejoras comunes ===== */
(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  if(btn&&nav){if(!nav.children.length)btn.hidden=true;
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);});
    nav.addEventListener('click',function(ev){if(ev.target.closest('a')){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});}
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{rootMargin:'0px 0px -8% 0px'});
    [].forEach.call(document.querySelectorAll('main > section'),function(s,i){if(i===0)return;var r=s.getBoundingClientRect();if(r.top>innerHeight){s.classList.add('rv');io.observe(s);}});
  }
})();

/* ===== idiomas ===== */
var YRY_LANG='es';
var UIS={es:{closed:'Ese día está cerrado. Elige otro, por favor.',past:'Elige una fecha a partir de hoy.',dates:'La salida tiene que ser después de la llegada.',req:'Rellena los campos obligatorios.',hour:'Elige una hora.',nights:'noches',night:'noche',days:'días',day:'día',people:'personas',person:'persona',est:'Precio orientativo',from:'desde',min:'El pedido mínimo es',empty:'Tu pedido está vacío.',added:'Añadido',add:'Añadir',del:'Quitar'},
 en:{closed:'We are closed that day. Please choose another date.',past:'Please choose a date from today.',dates:'Check-out must be after check-in.',req:'Please fill in the required fields.',hour:'Please choose a time.',nights:'nights',night:'night',days:'days',day:'day',people:'people',person:'person',est:'Estimated price',from:'from',min:'Minimum order is',empty:'Your order is empty.',added:'Added',add:'Add',del:'Remove'},
 de:{closed:'An diesem Tag ist geschlossen. Bitte wählen Sie ein anderes Datum.',past:'Bitte wählen Sie ein Datum ab heute.',dates:'Die Abreise muss nach der Anreise liegen.',req:'Bitte füllen Sie die Pflichtfelder aus.',hour:'Bitte wählen Sie eine Uhrzeit.',nights:'Nächte',night:'Nacht',days:'Tage',day:'Tag',people:'Personen',person:'Person',est:'Richtpreis',from:'ab',min:'Mindestbestellwert:',empty:'Ihre Bestellung ist leer.',added:'Hinzugefügt',add:'Hinzufügen',del:'Entfernen'}};
function S(k){return (UIS[YRY_LANG]||UIS.es)[k]||UIS.es[k];}
(function(){
  var langs=(document.body.dataset.langs||'es').split(',');if(langs.length<2)return;
  function apply(l){YRY_LANG=l;document.documentElement.lang=l;
    [].forEach.call(document.querySelectorAll('[data-tr]'),function(el){if(el.dataset.es===undefined)el.dataset.es=el.textContent;var t={};try{t=JSON.parse(el.dataset.tr);}catch(e){}el.textContent=l==='es'?el.dataset.es:(t[l]||el.dataset.es);});
    [].forEach.call(document.querySelectorAll('[data-trh]'),function(el){if(el.dataset.es===undefined)el.dataset.es=el.innerHTML;var t={};try{t=JSON.parse(el.dataset.trh);}catch(e){}el.innerHTML=l==='es'?el.dataset.es:(t[l]||el.dataset.es);});
    [].forEach.call(document.querySelectorAll('[data-ph]'),function(el){if(el.dataset.phes===undefined)el.dataset.phes=el.placeholder;var t={};try{t=JSON.parse(el.dataset.ph);}catch(e){}el.placeholder=l==='es'?el.dataset.phes:(t[l]||el.dataset.phes);});
    [].forEach.call(document.querySelectorAll('.langs button'),function(b){b.setAttribute('aria-pressed',b.dataset.lang===l);});
    document.dispatchEvent(new Event('yry-lang'));}
  [].forEach.call(document.querySelectorAll('.langs button'),function(b){b.addEventListener('click',function(){apply(b.dataset.lang);try{localStorage.setItem('yry-lang',b.dataset.lang);}catch(e){}});});
  var saved=null;try{saved=localStorage.getItem('yry-lang');}catch(e){}
  var nav=(navigator.language||'es').slice(0,2).toLowerCase();
  var l=saved&&langs.indexOf(saved)>=0?saved:(langs.indexOf(nav)>=0?nav:'es');
  if(l!=='es')apply(l);
})();

/* ===== utilidades ===== */
function eur(n){return (Math.round(n*100)/100).toLocaleString('es-ES',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' €';}
function hoyISO(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function dias(a,b){return Math.round((Date.parse(b)-Date.parse(a))/86400000);}
function wa(lines){window.location.href='https://wa.me/'+(document.body.dataset.whatsapp||'')+'?text='+encodeURIComponent(lines.join('\n'));}
function labelEs(el){var f=el.closest('.field');return f&&f.dataset.k?f.dataset.k:el.name;}
function valorEs(el){if(el.tagName==='SELECT'){var o=el.options[el.selectedIndex];return o?o.value:'';}var v=(el.value||'').trim();if(el.type==='date'&&/^\d{4}-\d{2}-\d{2}$/.test(v)){var d=new Date(v+'T12:00');v=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][d.getDay()]+' '+v.slice(8,10)+'/'+v.slice(5,7)+'/'+v.slice(0,4);}return v;}
[].forEach.call(document.querySelectorAll('.stepper'),function(s){var i=s.querySelector('input');[].forEach.call(s.querySelectorAll('button'),function(b){b.addEventListener('click',function(){var v=(parseInt(i.value,10)||0)+parseInt(b.dataset.step,10);v=Math.max(parseInt(i.min,10)||0,Math.min(parseInt(i.max,10)||99,v));i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));});});});

/* ===== reservas y citas ===== */
[].forEach.call(document.querySelectorAll('form.bk'),function(f){
  var mode=f.dataset.mode,closed=(f.dataset.closed||'').split(',').filter(String).map(Number),hoy=hoyISO();
  var msg=f.querySelector('.bk-msg'),sum=f.querySelector('.bk-sum');
  [].forEach.call(f.querySelectorAll('input[type=date]'),function(d){d.min=hoy;});
  function q(role){return f.querySelector('[data-role='+role+']');}
  function err(t){msg.textContent=t;msg.hidden=!t;}
  function cerrado(iso){if(!iso)return false;var wd=new Date(iso+'T12:00').getDay();return closed.indexOf(wd)>=0;}
  function horasPasadas(){var fe=q('fecha'),now=new Date(),mins=now.getHours()*60+now.getMinutes();
    [].forEach.call(f.querySelectorAll('.slots input'),function(r){var p=r.value.split(':');var m=+p[0]*60+ +p[1];r.disabled=!!fe&&fe.value===hoy&&m<=mins+30;if(r.disabled&&r.checked)r.checked=false;});}
  function calc(){
    var o=q('opcion'),precio=o&&o.options[o.selectedIndex]?parseFloat(o.options[o.selectedIndex].dataset.precio):NaN,lines=[];
    if(mode==='estancia'||mode==='vehiculo'){var a=q('desde'),b=q('hasta');if(a.value){b.min=a.value;}
      if(a.value&&b.value){var n=dias(a.value,b.value);if(mode==='vehiculo')n=Math.max(1,n);if(n>0){var u=mode==='estancia'?(n===1?S('night'):S('nights')):(n===1?S('day'):S('days'));lines.push('<div>'+n+' '+u+'</div>');if(!isNaN(precio))lines.push('<div class="tot"><span>'+S('est')+'</span><b>'+eur(precio*n)+'</b></div>');f.dataset.total=isNaN(precio)?'':eur(precio*n);f.dataset.cant=n+' '+u;}}}
    else if(mode==='actividad'&&!isNaN(precio)){var p=parseInt((q('personas')||{}).value,10)||1;lines.push('<div class="tot"><span>'+S('est')+' · '+p+' '+(p===1?S('person'):S('people'))+'</span><b>'+eur(precio*p)+'</b></div>');f.dataset.total=eur(precio*p);}
    else if(mode==='cita'&&precio>0){lines.push('<div class="tot"><span>'+S('est')+'</span><b>'+eur(precio)+'</b></div>');f.dataset.total=eur(precio);}
    sum.innerHTML=lines.join('');sum.hidden=!lines.length;
  }
  f.addEventListener('input',function(ev){var t=ev.target;
    if(t.type==='date'){if(t.value&&t.value<hoy){err(S('past'));t.value='';}else if(cerrado(t.value)){err(S('closed'));t.value='';}else err('');horasPasadas();}
    calc();});
  f.addEventListener('change',calc);document.addEventListener('yry-lang',calc);horasPasadas();calc();
  f.addEventListener('submit',function(ev){ev.preventDefault();err('');var ok=true,lines=[f.dataset.prefix];
    [].forEach.call(f.querySelectorAll('input,select,textarea'),function(c){if(c.type==='radio')return;var v=valorEs(c);if(c.required&&!v){ok=false;c.setAttribute('aria-invalid','true');}else c.removeAttribute('aria-invalid');});
    var sl=f.querySelector('.slots');if(sl&&!f.querySelector('.slots input:checked')){err(S('hour'));return;}
    if(!ok){err(S('req'));return;}
    var a=q('desde'),b=q('hasta');if(a&&b&&dias(a.value,b.value)<(mode==='estancia'?1:0)){err(S('dates'));return;}
    [].forEach.call(f.querySelectorAll('input,select,textarea'),function(c){if(c.type==='radio'){if(c.checked)lines.push('Hora: '+c.value);return;}var v=valorEs(c);if(v)lines.push(labelEs(c)+': '+v);});
    if(f.dataset.cant)lines.push('Duración: '+f.dataset.cant);if(f.dataset.total)lines.push('Precio orientativo: '+f.dataset.total);
    if(YRY_LANG!=='es')lines.push('Idioma del cliente: '+YRY_LANG.toUpperCase());
    wa(lines);});
});

/* ===== catálogo: filtros y buscador ===== */
[].forEach.call(document.querySelectorAll('[data-catalog]'),function(grid){
  var sec=grid.closest('section'),chips=[].slice.call(sec.querySelectorAll('.chip')),search=sec.querySelector('.cat-search'),empty=sec.querySelector('.cat-empty'),cat='*';
  function run(){var t=(search&&search.value||'').trim().toLowerCase(),n=0;
    [].forEach.call(grid.children,function(it){var vis=(cat==='*'||it.dataset.cat===cat)&&(!t||it.dataset.s.indexOf(t)>=0||it.textContent.toLowerCase().indexOf(t)>=0);it.hidden=!vis;if(vis)n++;});
    if(empty)empty.hidden=n>0;}
  chips.forEach(function(c){c.addEventListener('click',function(){cat=c.dataset.cat;chips.forEach(function(o){o.setAttribute('aria-pressed',o===c);});run();});});
  if(search)search.addEventListener('input',run);
});

/* ===== carrito ===== */
(function(){
  var bar=document.querySelector('.cart-bar'),dlg=document.querySelector('dialog.cart');if(!bar||!dlg)return;
  var form=dlg.querySelector('form'),list=dlg.querySelector('.cart-list'),envio=parseFloat(form.dataset.envio)||0,minimo=parseFloat(form.dataset.minimo)||0,msg=form.querySelector('.bk-msg');
  var key='yry-pedido-'+location.pathname,items=[];try{items=JSON.parse(localStorage.getItem(key)||'[]');}catch(e){}
  function save(){try{localStorage.setItem(key,JSON.stringify(items));}catch(e){}}
  function sub(){return items.reduce(function(a,x){return a+x.p*x.q;},0);}
  function domicilio(){var s=form.querySelector('[data-role=entrega]');return s&&s.selectedIndex===1;}
  function paint(){var n=items.reduce(function(a,x){return a+x.q;},0);bar.hidden=!n;bar.querySelector('.n').textContent=n;bar.querySelector('.t').textContent=eur(sub());
    list.innerHTML=items.map(function(x,i){return '<li><span>'+x.n.replace(/[<>&]/g,'')+'</span><span class="q"><button type="button" data-i="'+i+'" data-d="-1" aria-label="-">−</button><b>'+x.q+'</b><button type="button" data-i="'+i+'" data-d="1" aria-label="+">+</button></span><span class="p">'+eur(x.p*x.q)+'</span></li>';}).join('');
    var env=domicilio()?envio:0;dlg.querySelector('.c-sub').textContent=eur(sub());dlg.querySelector('.c-envio-row').hidden=!env;dlg.querySelector('.c-envio').textContent=eur(env);dlg.querySelector('.c-tot').textContent=eur(sub()+env);
    dlg.querySelector('.c-dir').hidden=!domicilio();var d=dlg.querySelector('#c-dir');if(d)d.required=domicilio();
    [].forEach.call(document.querySelectorAll('.add'),function(b){var on=items.some(function(x){return x.n===b.dataset.add;});b.classList.toggle('done',on);});}
  document.addEventListener('click',function(ev){var b=ev.target.closest('.add');if(!b)return;var it=items.find(function(x){return x.n===b.dataset.add;});if(it)it.q++;else items.push({n:b.dataset.add,p:parseFloat(b.dataset.precio)||0,q:1});save();paint();});
  list.addEventListener('click',function(ev){var b=ev.target.closest('button[data-i]');if(!b)return;var it=items[+b.dataset.i];it.q+=+b.dataset.d;if(it.q<=0)items.splice(+b.dataset.i,1);save();paint();if(!items.length)dlg.close();});
  bar.addEventListener('click',function(){msg.hidden=true;dlg.showModal();});
  dlg.querySelector('[data-close]').addEventListener('click',function(){dlg.close();});
  form.addEventListener('change',paint);
  form.addEventListener('submit',function(ev){ev.preventDefault();msg.hidden=true;
    if(!items.length){msg.textContent=S('empty');msg.hidden=false;return;}
    if(minimo&&sub()<minimo){msg.textContent=S('min')+' '+eur(minimo);msg.hidden=false;return;}
    var ok=true;[].forEach.call(form.querySelectorAll('[required]'),function(c){if(!(c.value||'').trim())ok=false;});if(!ok){msg.textContent=S('req');msg.hidden=false;return;}
    var lines=[form.dataset.prefix];items.forEach(function(x){lines.push('• '+x.q+' × '+x.n+' = '+eur(x.p*x.q));});
    var env=domicilio()?envio:0;if(env)lines.push('Envío: '+eur(env));lines.push('TOTAL: '+eur(sub()+env));
    [].forEach.call(form.querySelectorAll('input,select,textarea'),function(c){var v=valorEs(c);if(v&&!(c.closest('.field')||{}).hidden)lines.push(labelEs(c)+': '+v);});
    if(YRY_LANG!=='es')lines.push('Idioma del cliente: '+YRY_LANG.toUpperCase());
    items=[];save();paint();dlg.close();wa(lines);});
  document.addEventListener('yry-lang',paint);paint();
})();

/* ===== animación de entrada: el logo aparece y se coloca en la cabecera. Se salta al tocarla; una vez por visita ===== */
(function(){var i=document.querySelector('.splash');if(!i)return;
  try{sessionStorage.setItem('sarah-intro','1');}catch(e){}
  if(getComputedStyle(i).display==='none'){i.remove();return;}
  var L=i.querySelector('.intro-logo'),H=document.querySelector('.top .brand-img'),hecho=false;
  function quitar(){if(hecho)return;hecho=true;if(H)H.style.opacity='';i.remove();}
  function fin(){if(hecho)return;i.classList.add('fuera');setTimeout(quitar,380);}
  i.addEventListener('click',fin);
  i.addEventListener('animationend',function(ev){if(ev.animationName==='introFade')quitar();});
  var t=performance.now();if(!L||!H||t>1500||!H.offsetWidth)return;
  i.classList.add('js');H.style.opacity='0';
  setTimeout(function(){if(hecho)return;
    var a=L.getBoundingClientRect(),b=H.getBoundingClientRect();
    L.classList.add('vuela');i.classList.add('vuela');
    L.style.transform='translate('+((b.left+b.width/2)-(a.left+a.width/2))+'px,'+((b.top+b.height/2)-(a.top+a.height/2))+'px) scale('+(b.width/a.width)+')';
    setTimeout(quitar,900);
  },Math.max(0,1700-t));
})();

/* YRY · Kebab Pizzería Donde Sarah · conexión con Firebase (Firestore + Auth) por REST, sin librerías externas. */
var FB = { p: 'donde-sarah-pedidos-8f15b', k: 'AIzaSyCIRD2oXZAnesjrV7E4J6jdmvMKRPdJYPI' };
FB.base = 'https://firestore.googleapis.com/v1/projects/' + FB.p + '/databases/(default)/documents';
FB.toV = function (v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(FB.toV) } };
  var f = {}; for (var k in v) if (v[k] !== undefined) f[k] = FB.toV(v[k]);
  return { mapValue: { fields: f } };
};
FB.fromV = function (x) {
  if (!x) return null;
  if ('stringValue' in x) return x.stringValue;
  if ('integerValue' in x) return +x.integerValue;
  if ('doubleValue' in x) return x.doubleValue;
  if ('booleanValue' in x) return x.booleanValue;
  if ('nullValue' in x) return null;
  if ('timestampValue' in x) return x.timestampValue;
  if ('arrayValue' in x) return (x.arrayValue.values || []).map(FB.fromV);
  if ('mapValue' in x) { var o = {}, f = x.mapValue.fields || {}; for (var k in f) o[k] = FB.fromV(f[k]); return o; }
  return null;
};
FB.fields = function (o) { var f = {}; for (var k in o) if (o[k] !== undefined) f[k] = FB.toV(o[k]); return f; };
FB.doc = function (d) { var o = {}; var f = d.fields || {}; for (var k in f) o[k] = FB.fromV(f[k]); o._id = d.name.split('/').pop(); o._upd = d.updateTime; return o; };
FB.req = function (method, url, body, token) {
  var h = { 'Content-Type': 'application/json' };
  if (token) h.Authorization = 'Bearer ' + token;
  return fetch(url + (url.indexOf('?') < 0 ? '?' : '&') + 'key=' + FB.k, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' })
    .then(function (r) { return r.text().then(function (t) { var j = null; try { j = t ? JSON.parse(t) : {}; } catch (e) { } if (!r.ok) { var err = new Error((j && j.error && (j.error.message || j.error.status)) || ('HTTP ' + r.status)); err.status = r.status; throw err; } return j; }); });
};
FB.get = function (path, token) { return FB.req('GET', FB.base + '/' + path, null, token).then(FB.doc); };
/* Guarda un documento completo (crea o reemplaza) */
FB.set = function (path, obj, token) { return FB.req('PATCH', FB.base + '/' + path, { fields: FB.fields(obj) }, token).then(FB.doc); };
/* Actualiza solo unos campos */
FB.update = function (path, obj, token) {
  var q = Object.keys(obj).map(function (k) { return 'updateMask.fieldPaths=' + encodeURIComponent(k); }).join('&');
  return FB.req('PATCH', FB.base + '/' + path + '?' + q + '&currentDocument.exists=true', { fields: FB.fields(obj) }, token).then(FB.doc);
};
/* Crea un documento con la hora del servidor en "creado" */
FB.createWithTime = function (col, id, obj, token) {
  var name = 'projects/' + FB.p + '/databases/(default)/documents/' + col + '/' + id;
  return FB.req('POST', FB.base.replace(/\/documents$/, '/documents:commit'), {
    writes: [{ update: { name: name, fields: FB.fields(obj) }, currentDocument: { exists: false }, updateTransforms: [{ fieldPath: 'creado', setToServerValue: 'REQUEST_TIME' }] }]
  }, token);
};
FB.query = function (q, token) {
  return FB.req('POST', FB.base + ':runQuery', { structuredQuery: q }, token).then(function (rows) {
    return (rows || []).filter(function (r) { return r.document; }).map(function (r) { return FB.doc(r.document); });
  });
};
FB.del = function (path, token) { return FB.req('DELETE', FB.base + '/' + path, null, token); };
FB.id = function (n) { var a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789', s = '', r = new Uint8Array(n || 20); crypto.getRandomValues(r); for (var i = 0; i < r.length; i++) s += a[r[i] % a.length]; return s; };

/* ===== Inicio de sesión del personal (correo y contraseña) ===== */
var AUTH = { key: 'ds-sesion' };
AUTH.load = function () { try { return JSON.parse(localStorage.getItem(AUTH.key) || 'null'); } catch (e) { return null; } };
AUTH.save = function (s) { try { if (s) localStorage.setItem(AUTH.key, JSON.stringify(s)); else localStorage.removeItem(AUTH.key); } catch (e) { } AUTH.s = s; };
AUTH.s = AUTH.load();
AUTH.call = function (what, body) { return FB.req('POST', 'https://identitytoolkit.googleapis.com/v1/accounts:' + what, body); };
AUTH.keep = function (j) {
  var s = { email: j.email || (AUTH.s && AUTH.s.email), id: j.idToken || j.id_token, rt: j.refreshToken || j.refresh_token, exp: Date.now() + ((+(j.expiresIn || j.expires_in) || 3600) - 120) * 1000 };
  AUTH.save(s); return s;
};
AUTH.login = function (email, pass) { return AUTH.call('signInWithPassword', { email: email, password: pass, returnSecureToken: true }).then(AUTH.keep).then(AUTH.check); };
AUTH.signup = function (email, pass) {
  return AUTH.call('signUp', { email: email, password: pass, returnSecureToken: true }).then(AUTH.keep).then(function (s) {
    return AUTH.call('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: s.id }).then(function () { return s; });
  });
};
AUTH.reset = function (email) { return AUTH.call('sendOobCode', { requestType: 'PASSWORD_RESET', email: email }); };
AUTH.check = function (s) {
  return AUTH.call('lookup', { idToken: s.id }).then(function (j) {
    var u = (j.users || [])[0] || {};
    s.verified = !!u.emailVerified; AUTH.save(s);
    if (!s.verified) return AUTH.call('sendOobCode', { requestType: 'VERIFY_EMAIL', idToken: s.id }).catch(function () { }).then(function () { var e = new Error('EMAIL_NOT_VERIFIED'); throw e; });
    return s;
  });
};
AUTH.token = function () {
  var s = AUTH.s; if (!s) return Promise.reject(new Error('NO_SESSION'));
  if (Date.now() < s.exp) return Promise.resolve(s.id);
  return fetch('https://securetoken.googleapis.com/v1/token?key=' + FB.k, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(s.rt) })
    .then(function (r) { return r.json().then(function (j) { if (!r.ok) { AUTH.save(null); throw new Error('NO_SESSION'); } return AUTH.keep(j).id; }); });
};
AUTH.logout = function () { AUTH.save(null); };
AUTH.msg = function (e) {
  var m = (e && e.message) || '';
  if (/EMAIL_NOT_VERIFIED/.test(m)) return 'Te hemos enviado un correo para confirmar tu dirección. Ábrelo, pulsa el enlace y vuelve a entrar.';
  if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND/.test(m)) return 'Correo o contraseña incorrectos.';
  if (/EMAIL_EXISTS/.test(m)) return 'Ya existe una cuenta con ese correo. Entra con tu contraseña.';
  if (/WEAK_PASSWORD/.test(m)) return 'La contraseña tiene que tener al menos 6 caracteres.';
  if (/TOO_MANY_ATTEMPTS/.test(m)) return 'Demasiados intentos. Espera unos minutos.';
  if (/PERMISSION_DENIED|403/.test(m)) return 'Esta cuenta no tiene permiso. Pide a YRY que la autorice.';
  if (/Failed to fetch|NetworkError/.test(m)) return 'Sin conexión a internet.';
  return 'Error: ' + m;
};
function eur2(n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ',') + ' €'; }

/* ===== Distancia al local (reparto a domicilio) ===== */
var GEO = { lat: 28.3160062, lng: -16.4096375 };
GEO.km = function (lat, lng) {
  var R = 6371, r = Math.PI / 180, dLa = (lat - GEO.lat) * r, dLo = (lng - GEO.lng) * r;
  var a = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(GEO.lat * r) * Math.cos(lat * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
};
/* Busca una dirección en OpenStreetMap (gratis). Devuelve {lat,lng,km,txt} o null */
GEO.buscar = function (dir) {
  /* Se prueba la dirección completa y, si no sale, sin el número (en el mapa muchas casas no tienen número) */
  var base = String(dir || '').replace(/\s+/g, ' ').trim(), pueblo = /g[uü][ií]mar|candelaria|arafo|tenerife|fasnia|arico|puertito|socorro|puerto de g/i.test(base);
  var sinNum = base.replace(/\b(n[ºo°.]?\s*)?\d+[a-z]?\b/gi, ' ').replace(/\b(bloque|portal|piso|puerta|bajo|esc(alera)?)\b.*$/i, '').replace(/[\s,]+$/, '').replace(/\s+/g, ' ').trim();
  var tries = [base]; if (sinNum && sinNum !== base) tries.push(sinNum);
  var uno = function (q) {
    q = q + (pueblo ? '' : ', Güímar') + ', Tenerife, España';
    var u = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=es&accept-language=es&bounded=1&viewbox=-16.75,28.55,-16.15,28.05&q=' + encodeURIComponent(q);
    return fetch(u, { headers: { 'Accept': 'application/json' } }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j[0]) return null; var la = +j[0].lat, lo = +j[0].lon;
      return { lat: Math.round(la * 1e5) / 1e5, lng: Math.round(lo * 1e5) / 1e5, km: GEO.km(la, lo), txt: j[0].display_name };
    }).catch(function () { return null; });
  };
  var i = 0, sig = function () { if (i >= tries.length) return Promise.resolve(null); return uno(tries[i++]).then(function (g) { return g || sig(); }); };
  return sig();
};
/* Dirección a partir de la ubicación GPS (OpenStreetMap, gratis): «Calle, número, pueblo» */
GEO.inversa = function (lat, lng) {
  var u = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&accept-language=es&lat=' + lat + '&lon=' + lng;
  return fetch(u, { headers: { 'Accept': 'application/json' } }).then(function (r) { return r.json(); }).then(function (j) {
    var a = (j && j.address) || {}, calle = a.road || a.pedestrian || a.footway || a.path || a.square || a.neighbourhood || '';
    var pueblo = a.village || a.town || a.city || a.hamlet || a.suburb || a.municipality || '';
    var barrio = (a.suburb && a.suburb !== pueblo) ? a.suburb : (a.neighbourhood && a.neighbourhood !== calle ? a.neighbourhood : '');
    var out = [calle ? calle + (a.house_number ? ' ' + a.house_number : '') : '', barrio, pueblo].filter(function (x) { return x; }).join(', ');
    return out || (j && j.display_name ? String(j.display_name).split(',').slice(0, 3).join(',') : '');
  }).catch(function () { return ''; });
};
/* ---- Extras de la carta: grupos de opciones (tamaño, extras…) asignados a productos con it.g = [ids] ---- */
var EXT = {};
EXT.aplicar = function (C, D) { if (!C || !C.cats || C.grupos || !D) return false; C.grupos = JSON.parse(JSON.stringify(D.grupos)); C.cats.forEach(function (c) { (c.items || []).forEach(function (it) { if (!it.g && D.asig[it.id]) it.g = D.asig[it.id].slice(); }); }); return true; };

/* Carta nueva (24-11-2026: entrantes fríos y calientes, sin números, hojas de parra, bebidas y alérgenos).
   Se toma la carta de la web y se conservan del local lo que haya tocado: agotados, extras asignados y fotos. */
var BEBIDAS_ID = 'bebidas-2026-12-12';
/* Bebidas con precio (12/12/2026): sustituyen a «Refrescos», «Cervezas», «Agua», «Agua con gas» y «Jugos» genéricos */
function bebidasNuevas(C) {
  var NUEVAS = [{"id": "beb-coca-cola", "n": "Coca-Cola", "p": 1.77, "on": true}, {"id": "beb-coca-cola-zero", "n": "Coca-Cola Zero", "p": 1.77, "on": true}, {"id": "beb-fanta-naranja", "n": "Fanta naranja", "p": 1.77, "on": true, "nt": {"en": "Fanta orange", "fr": "Fanta orange", "de": "Fanta Orange"}}, {"id": "beb-fanta-limon", "n": "Fanta limón", "p": 1.77, "on": true, "nt": {"en": "Fanta lemon", "fr": "Fanta citron", "de": "Fanta Zitrone"}}, {"id": "beb-sprite", "n": "Sprite", "p": 1.77, "on": true}, {"id": "beb-7up", "n": "7Up", "p": 1.77, "on": true}, {"id": "beb-tonica", "n": "Tónica", "p": 1.77, "on": true, "nt": {"en": "Tonic water", "fr": "Tonic", "de": "Tonic Water"}}, {"id": "beb-clipper", "n": "Clipper", "p": 1.77, "on": true}, {"id": "beb-nestea", "n": "Nestea", "p": 1.86, "on": true}, {"id": "beb-nestea-maracuya", "n": "Nestea maracuyá", "p": 1.86, "on": true, "nt": {"en": "Nestea passion fruit", "fr": "Nestea fruit de la passion", "de": "Nestea Maracuja"}}, {"id": "beb-aquarius", "n": "Aquarius", "p": 1.86, "on": true}, {"id": "beb-aquarius-limon", "n": "Aquarius limón", "p": 1.86, "on": true, "nt": {"en": "Aquarius lemon", "fr": "Aquarius citron", "de": "Aquarius Zitrone"}}, {"id": "beb-appletiser", "n": "Appletiser", "p": 1.86, "on": true}, {"id": "beb-red-bull", "n": "Red Bull", "p": 2.8, "on": true}, {"id": "beb-agua", "n": "Agua", "p": 1.12, "on": true, "nt": {"en": "Water", "fr": "Eau", "de": "Wasser"}}, {"id": "beb-agua-con-gas", "n": "Agua con gas", "p": 1.21, "on": true, "nt": {"en": "Sparkling water", "fr": "Eau gazeuse", "de": "Mineralwasser mit Kohlensäure"}}, {"id": "beb-jugo-pina", "n": "Jugo de piña", "p": 1.4, "on": true, "nt": {"en": "Pineapple juice", "fr": "Jus d’ananas", "de": "Ananassaft"}}, {"id": "beb-jugo-mango", "n": "Jugo de mango", "p": 1.4, "on": true, "nt": {"en": "Mango juice", "fr": "Jus de mangue", "de": "Mangosaft"}}, {"id": "beb-jugo-melocoton", "n": "Jugo de melocotón", "p": 1.4, "on": true, "nt": {"en": "Peach juice", "fr": "Jus de pêche", "de": "Pfirsichsaft"}}, {"id": "beb-jugo-maracuya", "n": "Jugo de maracuyá", "p": 1.4, "on": true, "nt": {"en": "Passion fruit juice", "fr": "Jus de fruit de la passion", "de": "Maracujasaft"}}, {"id": "beb-jugo-zanahoria", "n": "Jugo de zanahoria", "p": 1.4, "on": true, "nt": {"en": "Carrot juice", "fr": "Jus de carotte", "de": "Karottensaft"}}, {"id": "beb-1906", "n": "Cerveza 1906", "p": 2.33, "on": true, "nt": {"en": "1906 beer", "fr": "Bière 1906", "de": "Bier 1906"}, "al": "G"}, {"id": "beb-estrella-galicia", "n": "Estrella Galicia", "p": 1.86, "on": true, "al": "G"}, {"id": "beb-estrella-galicia-tostada-00", "n": "Estrella Galicia Tostada 0,0", "p": 1.4, "on": true, "al": "G"}, {"id": "beb-heineken", "n": "Heineken", "p": 1.68, "on": true, "al": "G"}, {"id": "beb-dorada-especial", "n": "Dorada Especial", "p": 1.86, "on": true, "al": "G"}, {"id": "beb-cerveza-limon", "n": "Cerveza con limón", "p": 1.77, "on": true, "nt": {"en": "Lemon beer (shandy)", "fr": "Bière citron", "de": "Radler (Zitrone)"}, "al": "G"}], QUITA = ["bebida-0", "bebida-3", "bebida-6", "bebida-7", "bebida-8"];
  (C.cats || []).forEach(function (c) {
    if (c.id !== 'bebidas') return;
    var viejas = {}; (c.items || []).forEach(function (i) { viejas[i.id] = i; });
    var resto = (c.items || []).filter(function (i) { return QUITA.indexOf(i.id) < 0 && i.id.indexOf('beb-') !== 0; });
    c.items = NUEVAS.map(function (n) { var v = viejas[n.id]; if (v && v.on === false) n.on = false; return n; }).concat(resto);
  });
  C.cambios = (C.cambios || []).concat([BEBIDAS_ID]);
  return C;
}
var COPAS_ID = 'cafes-licores-2026-12-16';
/* Cafés, rones, whiskys y ginebras, y cervezas con los precios del TPV del local (16/12/2026, precios con IGIC) */
function copasNuevas(C) {
  var CAFES = [{"id": "caf-solo", "n": "Café solo", "p": 1.028, "on": true, "nt": {"en": "Espresso", "fr": "Café noir", "de": "Espresso"}}, {"id": "caf-cortado", "n": "Café cortado", "p": 1.1215, "on": true, "nt": {"en": "Cortado (espresso with a dash of milk)", "fr": "Café noisette", "de": "Cortado (Espresso mit etwas Milch)"}}, {"id": "caf-leche-leche", "n": "Cortado leche y leche", "p": 1.215, "on": true, "nt": {"en": "Leche y leche (espresso with condensed milk)", "fr": "Café au lait concentré", "de": "Espresso mit Kondensmilch"}}, {"id": "caf-natural-largo", "n": "Cortado natural largo", "p": 1.3084, "on": true, "nt": {"en": "Long cortado", "fr": "Noisette allongé", "de": "Langer Cortado"}}, {"id": "caf-barraquito", "n": "Barraquito", "p": 1.4019, "on": true, "nt": {"en": "Barraquito (Canarian layered coffee)", "fr": "Barraquito (café canarien)", "de": "Barraquito (kanarischer Kaffee)"}}, {"id": "caf-barraquito-especial", "n": "Barraquito especial", "p": 1.8692, "on": true, "nt": {"en": "Special barraquito (with liqueur)", "fr": "Barraquito spécial (avec liqueur)", "de": "Barraquito spezial (mit Likör)"}}, {"id": "caf-con-leche", "n": "Café con leche", "p": 1.4019, "on": true, "nt": {"en": "White coffee", "fr": "Café au lait", "de": "Milchkaffee"}}, {"id": "caf-cola-cao", "n": "Cola Cao", "p": 1.6822, "on": true, "nt": {"en": "Cola Cao (hot chocolate)", "fr": "Cola Cao (chocolat chaud)", "de": "Cola Cao (Kakao)"}}, {"id": "caf-infusion", "n": "Infusión", "p": 1.1215, "on": true, "nt": {"en": "Herbal tea", "fr": "Infusion", "de": "Kräutertee"}}, {"id": "caf-infusion-frutos-rojos", "n": "Infusión de frutos rojos", "p": 1.215, "on": true, "nt": {"en": "Red berry tea", "fr": "Infusion aux fruits rouges", "de": "Früchtetee rote Beeren"}}];
  var LIC = [{"id": "lic-arehucas-blanco", "n": "Ron Arehucas blanco", "p": 2.9907, "on": true, "nt": {"en": "Arehucas white rum", "fr": "Rhum blanc Arehucas", "de": "Weißer Rum Arehucas"}}, {"id": "lic-arehucas-oro", "n": "Ron Arehucas oro", "p": 2.8037, "on": true, "nt": {"en": "Arehucas gold rum", "fr": "Rhum ambré Arehucas", "de": "Goldener Rum Arehucas"}}, {"id": "lic-havana-7", "n": "Ron Havana Club 7", "p": 3.7383, "on": true, "nt": {"en": "Havana Club 7 rum", "fr": "Rhum Havana Club 7", "de": "Rum Havana Club 7"}}, {"id": "lic-jw-rojo", "n": "Whisky Johnnie Walker Rojo", "p": 3.7383, "on": true, "nt": {"en": "Johnnie Walker Red Label whisky", "fr": "Whisky Johnnie Walker Red Label", "de": "Whisky Johnnie Walker Red Label"}}, {"id": "lic-jw-negro", "n": "Whisky Johnnie Walker Negro", "p": 4.6729, "on": true, "nt": {"en": "Johnnie Walker Black Label whisky", "fr": "Whisky Johnnie Walker Black Label", "de": "Whisky Johnnie Walker Black Label"}}, {"id": "lic-gb", "n": "Ginebra GB", "p": 3.271, "on": true, "nt": {"en": "GB gin", "fr": "Gin GB", "de": "Gin GB"}}, {"id": "lic-gordons", "n": "Ginebra Gordon's", "p": 3.271, "on": true, "nt": {"en": "Gordon's gin", "fr": "Gin Gordon's", "de": "Gin Gordon's"}}, {"id": "lic-beefeater", "n": "Ginebra Beefeater", "p": 3.7383, "on": true, "nt": {"en": "Beefeater gin", "fr": "Gin Beefeater", "de": "Gin Beefeater"}}, {"id": "lic-puerto-indias", "n": "Ginebra Puerto de Indias", "p": 3.7383, "on": true, "nt": {"en": "Puerto de Indias gin", "fr": "Gin Puerto de Indias", "de": "Gin Puerto de Indias"}}];
  var CERV = [{"id": "beb-cana", "n": "Caña", "p": 1.4953, "on": true, "nt": {"en": "Small draught beer", "fr": "Demi pression", "de": "Kleines Bier vom Fass"}, "al": "G"}, {"id": "beb-jarra", "n": "Jarra de cerveza", "p": 2.7103, "on": true, "nt": {"en": "Beer jug", "fr": "Chope de bière", "de": "Bierkrug"}, "al": "G"}, {"id": "beb-dorada-pilsen", "n": "Dorada Pilsen", "p": 1.4019, "on": true, "al": "G"}, {"id": "beb-dorada-especial", "n": "Dorada Especial", "p": 1.7757, "on": true, "al": "G"}, {"id": "beb-dorada-sin-gluten", "n": "Dorada sin gluten", "p": 1.8692, "on": true, "nt": {"en": "Dorada gluten-free", "fr": "Dorada sans gluten", "de": "Dorada glutenfrei"}}, {"id": "beb-heineken", "n": "Heineken", "p": 1.4019, "on": true, "al": "G"}, {"id": "beb-cerveza-limon", "n": "Cerveza con limón", "p": 1.6822, "on": true, "al": "G", "nt": {"en": "Lemon beer (shandy)", "fr": "Bière citron (panaché)", "de": "Radler (Bier mit Zitrone)"}}, {"id": "beb-alhambra", "n": "Alhambra", "p": 2.3364, "on": true, "al": "G"}];
  var cats = C.cats || (C.cats = []), viejo = {};
  cats.forEach(function (c) { (c.items || []).forEach(function (i) { viejo[i.id] = i; }); });
  var on = function (l) { return l.map(function (n) { var v = viejo[n.id]; if (v && v.on === false) n.on = false; return n; }); };
  var beb = cats.filter(function (c) { return c.id === 'bebidas'; })[0];
  if (beb) {
    var cv = {}; CERV.forEach(function (n) { cv[n.id] = 1; });
    var i0 = -1; beb.items = (beb.items || []).filter(function (i, k) { if (cv[i.id]) { if (i0 < 0) i0 = k; return false; } return true; });
    var pos = i0 < 0 ? beb.items.length : Math.min(i0, beb.items.length); Array.prototype.splice.apply(beb.items, [pos, 0].concat(on(CERV)));
  }
  var at = beb ? cats.indexOf(beb) + 1 : cats.length;
  if (!cats.some(function (c) { return c.id === 'cafes'; })) cats.splice(at++, 0, { id: 'cafes', n: { es: 'Cafés e infusiones', en: 'Coffee & tea', fr: 'Cafés et infusions', de: 'Kaffee & Tee' }, items: on(CAFES) });
  if (!cats.some(function (c) { return c.id === 'licores'; })) cats.splice(at, 0, { id: 'licores', n: { es: 'Rones, whiskys y ginebras', en: 'Rum, whisky & gin', fr: 'Rhums, whiskys et gins', de: 'Rum, Whisky & Gin' }, items: on(LIC) });
  C.cambios = (C.cambios || []).concat([COPAS_ID]);
  return C;
}
var AJUSTE_ID = 'ajuste-bebidas-2026-12-16';
/* 16/12/2026: Arehucas blanco a 3,20 € (con IGIC); fuera Cerveza 1906 y Estrella Galicia (no están en el TPV) */
function ajusteBebidas(C) {
  var QUITA = ['beb-1906', 'beb-estrella-galicia'];
  (C.cats || []).forEach(function (c) {
    c.items = (c.items || []).filter(function (i) { return QUITA.indexOf(i.id) < 0; });
    c.items.forEach(function (i) { if (i.id === 'lic-arehucas-blanco') { i.p = 2.9907; delete i.p0; } if (i.id === 'beb-jarra') { i.p = 2.7103; delete i.p0; } });
  });
  C.cambios = (C.cambios || []).concat([AJUSTE_ID]);
  return C;
}
var SINPRECIO_ID = 'quitar-sin-precio-2026-12-16';
/* 16/12/2026: fuera las bebidas «consultar precio» (Cafés, Tés, Caña, Jarra, Rones, Whiskeys, Ginebras): ya están con su precio del TPV */
function quitarSinPrecio(C) {
  var QUITA = ['bebida-1', 'bebida-2', 'bebida-4', 'bebida-5', 'bebida-9', 'bebida-10', 'bebida-11'];
  (C.cats || []).forEach(function (c) { c.items = (c.items || []).filter(function (i) { return QUITA.indexOf(i.id) < 0; }); });
  C.cambios = (C.cambios || []).concat([SINPRECIO_ID]);
  return C;
}
var CARTA_NUEVA_ID = 'carta-2026-11-24';
function cartaNueva(vieja, base) {
  var C = JSON.parse(JSON.stringify(base)), old = {};
  ((vieja && vieja.cats) || []).forEach(function (c) { (c.items || []).forEach(function (it) { old[it.id] = it; }); });
  C.cats.forEach(function (c) { (c.items || []).forEach(function (it) { var o = old[it.id]; if (!o) return; if (o.g) it.g = o.g.slice(); if (o.on === false) it.on = false; if (o.img && !it.img) it.img = o.img; }); });
  if (vieja) { if (vieja.grupos) C.grupos = vieja.grupos; if (vieja.rac != null) C.rac = vieja.rac; C.v = vieja.v || 1; }
  C.cambios = ((vieja && vieja.cambios) || []).concat([CARTA_NUEVA_ID]);
  return C;
}
EXT.grupo = function (C, id) { var g = (C && C.grupos) || []; for (var i = 0; i < g.length; i++) if (g[i].id === id) return g[i]; return null; };
EXT.de = function (C, it) { return ((it && it.g) || []).map(function (id) { return EXT.grupo(C, id); }).filter(function (g) { return g && g.ops && g.ops.length; }); };
EXT.key = function (id, ops) { return ops && ops.length ? id + '|' + ops.join(',') : id; };
EXT.parse = function (k) { var i = k.indexOf('|'); return i < 0 ? { id: k, ops: [] } : { id: k.slice(0, i), ops: k.slice(i + 1).split(',') }; };
/* precio con extras y lista de extras elegidos (nombres en español para la cocina) */
EXT.linea = function (C, it, ops) {
  var p = +it.p || 0, x = [], gs = EXT.de(C, it);
  gs.forEach(function (g) { g.ops.forEach(function (o) { if (ops.indexOf(o.id) >= 0) { p += +o.p || 0; x.push({ n: typeof o.n === 'object' ? (o.n.es || '') : String(o.n || ''), p: +o.p || 0, o: o }); } }); });
  return { p: Math.round(p * 100) / 100, x: x };
};
/* Ración y media ración como productos separados (antes era un «Tamaño» a elegir).
   El precio base pasa a ser el de la ración completa y se crea «… (½ ración)» con el precio de la media. */
var MIG = {};
MIG.RAC = { 'papas-bumba': 2.6, 'papas-chetoni': 1.8, 'papas-trueno': 1.7, 'papas-salchipapas': 1.4, 'papas-supersalchipapas': 1.6, 'papas-especiales': 0.9, 'papas-mixtas': 1.4 };
MIG.racion = function (C) {
  if (!C || !C.cats || C.rac >= 1) return false;
  var ids = {}; C.cats.forEach(function (c) { (c.items || []).forEach(function (it) { ids[it.id] = 1; }); });
  C.cats.forEach(function (c) {
    var out = [];
    (c.items || []).forEach(function (it) {
      var gs = (it.g || []).filter(function (x) { return /^tam-/.test(x); }), extra = MIG.RAC[it.id];
      gs.forEach(function (gid) { var g = EXT.grupo(C, gid); if (g && g.ops && g.ops[1]) extra = +g.ops[1].p || extra; });
      if (extra == null || ids[it.id + '-media']) { out.push(it); return; }
      var g2 = (it.g || []).filter(function (x) { return !/^tam-/.test(x); });
      var full = JSON.parse(JSON.stringify(it)), half = JSON.parse(JSON.stringify(it)), base = String(it.n).replace(/\s*[-–·(]*\s*(elegir|elige)\s+(el\s+)?tama[ñn]o\s*\)?\s*$/i, '').trim();
      full.n = base + ' (ración)'; full.p = Math.round((+it.p + extra) * 100) / 100;
      half.id = it.id + '-media'; half.n = base + ' (½ ración)'; half.top = false;
      if (g2.length) { full.g = g2; half.g = g2.slice(); } else { delete full.g; delete half.g; }
      out.push(full, half);
    });
    c.items = out;
  });
  if (C.grupos) C.grupos = C.grupos.filter(function (g) { return !/^tam-/.test(g.id); });
  C.rac = 1; return true;
};
/* Foto de un producto guardada en Firebase (img = 'fs:<id>:<versión>') */
var FOTO = { cache: {} };
FOTO.es = function (img) { return /^fs:/.test(img || ''); };
FOTO.cargar = function (img) {
  if (FOTO.cache[img]) return FOTO.cache[img];
  var id = String(img).split(':')[1], k = 'ds-foto-' + img;
  FOTO.cache[img] = new Promise(function (ok) {
    try { var c = localStorage.getItem(k); if (c) return ok(c); } catch (e) { }
    FB.get('fotos/' + id).then(function (d) { var v = d && d.d; if (v) { try { localStorage.setItem(k, v); } catch (e) { } } ok(v || ''); }).catch(function () { ok(''); });
  });
  return FOTO.cache[img];
};
/* rellena las <img data-foto="fs:..."> que haya dentro de un elemento */
FOTO.pintar = function (root) { [].forEach.call((root || document).querySelectorAll('img[data-foto]'), function (im) { var f = im.getAttribute('data-foto'); im.removeAttribute('data-foto'); FOTO.cargar(f).then(function (u) { if (u) im.src = u; }); }); };
/* Conos de reparto: el círculo alrededor del local se divide en GEO.N porciones (como una tarta).
   El dueño puede quitar las porciones a las que no quiere repartir (tienda.conosOff = [índices]). */
GEO.N = 16;
GEO.xy = function (lat, lng) { return { x: (lng - GEO.lng) * 97.85, y: (lat - GEO.lat) * 110.57 }; };
GEO.cono = function (lat, lng) { var p = GEO.xy(lat, lng), a = Math.atan2(p.x, p.y) * 180 / Math.PI; if (a < 0) a += 360; return Math.floor(a / (360 / GEO.N)) % GEO.N; };
/* zonas de precio dibujadas (con puntos): fuera de todas no se reparte */
GEO.zonasP = function (T) { return ((T && T.anillos) || []).filter(function (a) { return a.p && a.p.length >= 3; }).map(function (a) { return a.p; }); };
GEO.limita = function (T) { return !!T && ((T.radioKm > 0) || GEO.zonasP(T).length > 0 || (T.conosOff && T.conosOff.length > 0) || (T.zona && T.zona.length >= 3)); };
/* ¿está el punto dentro de la zona dibujada por el dueño? (zona = [{a: lat, o: lng}, …]) */
GEO.dentro = function (lat, lng, Z) {
  var n = Z.length, c = 0;
  for (var i = 0; i < n; i++) { var p = Z[i], q = Z[(i + 1) % n]; if ((p.a > lat) !== (q.a > lat) && lng < (q.o - p.o) * (lat - p.a) / (q.a - p.a) + p.o) c++; }
  return c % 2 === 1;
};
/* 'ok' | 'lejos' (fuera del radio) | 'cono' (zona quitada por el dueño) */
GEO.zona = function (g, T) {
  if (!GEO.limita(T)) return 'ok';
  if (T.radioKm > 0 && g.km > T.radioKm) return 'lejos';
  if (T.conosOff && T.conosOff.indexOf(GEO.cono(g.lat, g.lng)) >= 0 && g.km > 0.15) return 'cono';
  /* se reparte dentro de la zona roja o de cualquier zona de precio; fuera de todas, no */
  var P = GEO.zonasP(T), R = T.zona && T.zona.length >= 3;
  if ((R || P.length) && !((R && GEO.dentro(g.lat, g.lng, T.zona)) || P.some(function (z) { return GEO.dentro(g.lat, g.lng, z); }))) return 'cono';
  return 'ok';
};
GEO.RUMBOS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
GEO.gps = function () {
  return new Promise(function (ok, ko) {
    if (!navigator.geolocation) return ko(new Error('nogps'));
    navigator.geolocation.getCurrentPosition(function (p) { var la = p.coords.latitude, lo = p.coords.longitude; ok({ lat: Math.round(la * 1e5) / 1e5, lng: Math.round(lo * 1e5) / 1e5, km: GEO.km(la, lo), gps: true }); }, ko, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  });
};

/* Actualización automática: si se publica una versión nueva, la app se recarga sola */
(function () {
  var m = document.querySelector('meta[name="app-version"]'); if (!m) return; var mine = m.content;
  function check() {
    fetch('../app/version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.v && j.v !== mine && !window.__dirty) { var k = 'ds-upd-' + j.v; try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) { } var u = location.pathname + '?v=' + j.v; location.replace(u); }
    }).catch(function () { });
  }
  setTimeout(check, 3000); setInterval(check, 2 * 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
})();

/* ===== Pedidos online (carta en Firebase, carrito y envío del pedido) ===== */
(function () {
  var box = document.getElementById('pedir-app'); if (!box) return;
  /* /carta: solo para ver la carta (sin añadir ni carrito) */
  var VER = box.getAttribute('data-ver') === '1';
  var T = {
    es: { pNext: 'Siguiente', pBack: 'Atrás', pOf: 'Paso {a} de {b}', pS: { pedido: 'Tu pedido', entrega: 'Entrega', datos: 'Tus datos', dir: 'Dirección', hora: 'Hora y pago', horaR: 'Hora', confirm: 'Confirmar' }, pH: { datos: 'Tus datos', dir: '¿Dónde te lo llevamos?', hora: '¿Cuándo y cómo pagas?', horaR: '¿Para cuándo lo quieres?' }, pHs: { datos: 'Para avisarte si hace falta.', dir: 'Calle y número. Comprobamos que estés dentro de la zona de reparto.', hora: 'Elige la hora y la forma de pago.', horaR: 'Elige la hora a la que pasarás a recogerlo.' }, notaA: '✏️ Añadir nota', notaC: '✏️ Cambiar nota', notaT: 'Nota para', notaH: 'Por ejemplo: sin salsa, sin cebolla, poco picante…', notaCu: '¿Para cuántos de los {n}?', notaG: 'Guardar nota', notaQ: 'Quitar nota', notaX: ['Sin salsa', 'Sin cebolla', 'Sin tomate', 'Picante', 'Sin lechuga'], howT: '¿Cómo lo quieres?', howS: 'Elige una opción para continuar.', howD: 'Te lo llevamos a casa', howP: 'Av. Obispo Pérez Cáceres, Güímar · sin gastos de envío', chg: 'Cambiar', review: 'Revisar mi pedido', cfT: '¿Está todo bien?', cfS: 'Revisa tu pedido antes de enviarlo.', cfE: 'Entrega', cfP: 'Tu pedido', cfPay: 'Pago', cfN: 'Nota', cfOk: '✅ Confirmar y enviar pedido', cfBack: 'Volver y cambiar algo', cfPick: 'Pagas al recogerlo, en efectivo o con tarjeta.', cfCash: 'Efectivo · pagas con {c} (cambio {v})', cfCard: 'Tarjeta al recibirlo', geoFound: 'Dirección encontrada: {d} ✓. Si no es esa, escríbela con calle y pueblo o pulsa «Usar mi ubicación».', bebO: 'Otras bebidas (pregunta en el local):', shipChg: 'El envío a tu dirección es de {e}. Revisa el total y pulsa otra vez «Enviar pedido».', shipD: 'Envío (según la distancia)', cashQ: '¿Con cuánto vas a pagar? (para llevarte el cambio)', cashPh: 'Ej.: 20 €', cashReq: 'Indica con cuánto vas a pagar en efectivo (igual o más que el total).', payT: 'Forma de pago', payE: 'Efectivo', payC: 'Tarjeta', payReq: 'Elige si vas a pagar en efectivo o con tarjeta.', domH: 'Horario de reparto a domicilio: {h}. Ahora puedes pedirlo para recoger en el local.', domL: 'Horario de reparto a domicilio: {h}. Elige abajo a qué hora lo quieres.', optT: 'Elige tus opciones', reqd: 'Obligatorio', upto: 'Hasta {n}', addO: 'Añadir al pedido', optMiss: 'Elige una opción en «{g}».', email: 'Correo electrónico (opcional): te avisamos cuando aceptemos tu pedido y cuánto tardará. Si no lo ves, mira en la carpeta de spam o correo no deseado', cdT: 'Tu pedido estará listo en', cdA: 'Hora aproximada: {h}', cdD: '¡Tu pedido ya debería estar listo!', cdW: 'Cuando lo aceptemos verás aquí la cuenta atrás.', opts: 'con opciones', geoCone: 'Lo sentimos, no repartimos a domicilio en esa zona. Puedes pedirlo para recoger en el local.', geoBtn: '📍 Usar mi ubicación', geoOk: 'a {k} km del local ✓', geoFar: 'Esa dirección está a {k} km y solo llevamos a domicilio hasta {r} km. Puedes pedirlo para recoger en el local.', geoNo: 'No encontramos esa dirección. Escríbela con calle, número y pueblo (por ejemplo «Calle Real 5, Arafo»), o pulsa «Usar mi ubicación».', geoWait: 'Comprobando la distancia…', geoDen: 'No se pudo obtener tu ubicación. Activa la ubicación del móvil y permite el acceso al navegador, o pide para recoger en el local.', geoReq: 'Escribe tu dirección (calle, número y barrio). Si quieres, pulsa «Usar mi ubicación» para que el repartidor la encuentre más rápido.', upTo: 'hasta {r} km', add: 'Añadir', cart: 'Tu pedido', empty: 'Tu pedido está vacío. Añade algo de la carta.', sub: 'Subtotal', disc: 'Descuento', ship: 'Envío a domicilio', bag: 'Bolsa', bagQ: 'Bolsa para llevar', total: 'Total', totalS: 'Total sin IGIC', totalR: 'Total con IGIC (a pagar)', go: 'Hacer el pedido', send: 'Enviar pedido', back: 'Seguir pidiendo', pick: 'Recoger en el local', deliv: 'A domicilio', name: 'Nombre', tel: 'Teléfono', dir: 'Calle y número', bloque: 'Bloque o portal', piso: 'Piso y puerta', bloqueT: 'Bloque', pisoT: 'Piso', note: 'Notas para la cocina (opcional)', when: '¿Para cuándo?', asap: 'Lo antes posible', min: 'Pedido mínimo a domicilio:', closed: 'Ahora mismo no estamos recibiendo pedidos online. Puedes llamarnos al 611 84 43 46.', closedH: 'Ahora estamos cerrados. Puedes hacer tu pedido en nuestro horario.', sending: 'Enviando…', okT: '¡Pedido recibido!', okP: 'Tu número de pedido es', okN: 'Lo estamos preparando. Pagas al recogerlo o al recibirlo. Si hay algún problema te llamamos.', st: { nuevo: 'Recibido, pendiente de confirmar', aceptado: 'Confirmado, en preparación', listo: 'Listo para recoger / en camino', entregado: 'Entregado', cancelado: 'Cancelado: llámanos si tienes dudas' }, stT: 'Estado de tu pedido', err: 'No se pudo enviar el pedido. Revisa tu conexión o llámanos al 611 84 43 46.', req: 'Rellena nombre, teléfono y, si es a domicilio, la dirección.', all: 'Todo', off: 'Agotado', pay: 'Pago en efectivo o tarjeta al recoger o recibir el pedido. Precios con IGIC incluido.', promo: 'de descuento en pedidos desde', items: 'productos', loading: 'Cargando la carta…', new: 'Hacer otro pedido', top: 'Lo más pedido', search: 'Buscar en la carta…', ask: 'Pregunta', alT: 'Alérgenos', alN: 'Si tienes alguna alergia o intolerancia, avísanos al pedir y te confirmamos los ingredientes.', bebN: 'Bebidas: pídelas en el local o pregúntanos por las marcas y los precios.' },
    en: { pNext: 'Next', pBack: 'Back', pOf: 'Step {a} of {b}', pS: { pedido: 'Your order', entrega: 'Delivery', datos: 'Your details', dir: 'Address', hora: 'Time & payment', horaR: 'Time', confirm: 'Confirm' }, pH: { datos: 'Your details', dir: 'Where should we bring it?', hora: 'When and how will you pay?', horaR: 'When do you want it?' }, pHs: { datos: 'So we can contact you if needed.', dir: 'Street and number. We check that you are inside our delivery area.', hora: 'Choose the time and payment method.', horaR: 'Choose when you will pick it up.' }, notaA: '✏️ Add a note', notaC: '✏️ Change note', notaT: 'Note for', notaH: 'For example: no sauce, no onion, mild…', notaCu: 'For how many of the {n}?', notaG: 'Save note', notaQ: 'Remove note', notaX: ['No sauce', 'No onion', 'No tomato', 'Spicy', 'No lettuce'], howT: 'How do you want it?', howS: 'Choose an option to continue.', howD: 'We bring it to your door', howP: 'Av. Obispo Pérez Cáceres, Güímar · no delivery fee', chg: 'Change', review: 'Review my order', cfT: 'Is everything right?', cfS: 'Check your order before sending it.', cfE: 'Delivery', cfP: 'Your order', cfPay: 'Payment', cfN: 'Note', cfOk: '✅ Confirm and send order', cfBack: 'Go back and change something', cfPick: 'You pay when you pick it up, cash or card.', cfCash: 'Cash · you pay with {c} (change {v})', cfCard: 'Card on delivery', geoFound: 'Address found: {d} ✓. If that is not it, add the street and town or tap “Use my location”.', bebO: 'Other drinks (ask us):', shipChg: 'Delivery to your address costs {e}. Check the total and tap “Send order” again.', shipD: 'Delivery (by distance)', cashQ: 'How much cash will you pay with? (so we bring change)', cashPh: 'E.g. €20', cashReq: 'Tell us how much cash you will pay with (equal to or more than the total).', payT: 'Payment method', payE: 'Cash', payC: 'Card', payReq: 'Choose whether you will pay by cash or card.', domH: 'Delivery hours: {h}. Right now you can order for pick-up at the restaurant.', domL: 'Delivery hours: {h}. Choose below what time you want it.', optT: 'Choose your options', reqd: 'Required', upto: 'Up to {n}', addO: 'Add to order', optMiss: 'Choose an option in “{g}”.', email: 'Email (optional): we will let you know when we accept your order and how long it will take. If you do not see it, check your spam or junk folder', cdT: 'Your order will be ready in', cdA: 'Approximate time: {h}', cdD: 'Your order should be ready now!', cdW: 'When we accept it you will see the countdown here.', opts: 'with options', geoCone: 'Sorry, we don\'t deliver to that area. You can order for collection instead.', geoBtn: '📍 Use my location', geoOk: '{k} km from the restaurant ✓', geoFar: 'That address is {k} km away and we only deliver up to {r} km. You can order for collection instead.', geoNo: 'We could not find that address. Write street, number and area, or tap “Use my location”.', geoWait: 'Checking the distance…', geoDen: 'Could not get your location. Turn on location on your phone and allow the browser to use it, or order for collection.', geoReq: 'Type your address (street, number and area). If you like, tap “Use my location” so the rider finds you faster.', upTo: 'up to {r} km', add: 'Add', cart: 'Your order', empty: 'Your order is empty. Add something from the menu.', sub: 'Subtotal', disc: 'Discount', ship: 'Delivery', bag: 'Bag', bagQ: 'Carrier bag', total: 'Total', totalS: 'Total before IGIC (tax)', totalR: 'Total incl. IGIC (to pay)', go: 'Place order', send: 'Send order', back: 'Keep ordering', pick: 'Collect at the restaurant', deliv: 'Delivery', name: 'Name', tel: 'Phone', dir: 'Street and number', bloque: 'Block / entrance', piso: 'Floor and door', bloqueT: 'Bloque', pisoT: 'Piso', note: 'Notes for the kitchen (optional)', when: 'When?', asap: 'As soon as possible', min: 'Minimum delivery order:', closed: 'We are not taking online orders right now. You can call us on 611 84 43 46.', closedH: 'We are closed right now. You can order during our opening hours.', sending: 'Sending…', okT: 'Order received!', okP: 'Your order number is', okN: 'We are preparing it. You pay on collection or delivery. If there is any problem we will call you.', st: { nuevo: 'Received, awaiting confirmation', aceptado: 'Confirmed, being prepared', listo: 'Ready to collect / on its way', entregado: 'Delivered', cancelado: 'Cancelled: call us if you have questions' }, stT: 'Order status', err: 'The order could not be sent. Check your connection or call us on 611 84 43 46.', req: 'Please fill in name, phone and, for delivery, your address.', all: 'All', off: 'Sold out', pay: 'Pay by cash or card on collection or delivery. Prices include IGIC (Canary tax).', promo: 'off orders from', items: 'items', loading: 'Loading the menu…', new: 'Place another order', top: 'Best seller', search: 'Search the menu…', ask: 'Ask us', alT: 'Allergens', alN: 'If you have any allergy or intolerance, tell us when you order and we will confirm the ingredients.', bebN: 'Drinks: ask us about brands and prices.' },
    fr: { pNext: 'Suivant', pBack: 'Retour', pOf: 'Étape {a} sur {b}', pS: { pedido: 'Votre commande', entrega: 'Livraison', datos: 'Vos coordonnées', dir: 'Adresse', hora: 'Heure et paiement', horaR: 'Heure', confirm: 'Confirmer' }, pH: { datos: 'Vos coordonnées', dir: 'Où vous livrer ?', hora: 'Quand et comment payez-vous ?', horaR: 'Pour quelle heure ?' }, pHs: { datos: 'Pour vous prévenir si besoin.', dir: 'Rue et numéro. Nous vérifions que vous êtes dans la zone de livraison.', hora: 'Choisissez l’heure et le mode de paiement.', horaR: 'Choisissez l’heure à laquelle vous passerez.' }, notaA: '✏️ Ajouter une note', notaC: '✏️ Modifier la note', notaT: 'Note pour', notaH: 'Par exemple : sans sauce, sans oignon, peu épicé…', notaCu: 'Pour combien des {n} ?', notaG: 'Enregistrer', notaQ: 'Supprimer la note', notaX: ['Sans sauce', 'Sans oignon', 'Sans tomate', 'Épicé', 'Sans salade'], howT: 'Comment le voulez-vous ?', howS: 'Choisissez une option pour continuer.', howD: 'Nous livrons chez vous', howP: 'Av. Obispo Pérez Cáceres, Güímar · sans frais de livraison', chg: 'Modifier', review: 'Vérifier ma commande', cfT: 'Tout est correct ?', cfS: 'Vérifiez votre commande avant de l’envoyer.', cfE: 'Livraison', cfP: 'Votre commande', cfPay: 'Paiement', cfN: 'Note', cfOk: '✅ Confirmer et envoyer', cfBack: 'Revenir et modifier', cfPick: 'Vous payez au retrait, en espèces ou par carte.', cfCash: 'Espèces · vous payez avec {c} (monnaie {v})', cfCard: 'Carte à la livraison', geoFound: 'Adresse trouvée : {d} ✓. Sinon, indiquez la rue et la ville ou touchez « Utiliser ma position ».', bebO: 'Autres boissons (demandez-nous) :', shipChg: 'La livraison à votre adresse coûte {e}. Vérifiez le total et appuyez de nouveau sur « Envoyer ».', shipD: 'Livraison (selon la distance)', cashQ: 'Avec combien allez-vous payer ? (pour la monnaie)', cashPh: 'Ex. : 20 €', cashReq: 'Indiquez avec combien vous paierez en espèces (égal ou supérieur au total).', payT: 'Moyen de paiement', payE: 'Espèces', payC: 'Carte', payReq: 'Indiquez si vous paierez en espèces ou par carte.', domH: 'Horaires de livraison : {h}. Pour l’instant, vous pouvez commander à emporter au restaurant.', domL: 'Horaires de livraison : {h}. Choisissez ci-dessous l’heure souhaitée.', optT: 'Choisissez vos options', reqd: 'Obligatoire', upto: 'Jusqu’à {n}', addO: 'Ajouter à la commande', optMiss: 'Choisissez une option dans « {g} ».', email: 'E-mail (facultatif) : nous vous prévenons quand nous acceptons votre commande et du temps d’attente. Si vous ne le voyez pas, regardez dans les spams', cdT: 'Votre commande sera prête dans', cdA: 'Heure approximative : {h}', cdD: 'Votre commande devrait être prête !', cdW: 'Quand nous l’accepterons, vous verrez le compte à rebours ici.', opts: 'avec options', geoCone: 'Désolés, nous ne livrons pas dans cette zone. Vous pouvez commander à emporter.', geoBtn: '📍 Utiliser ma position', geoOk: 'à {k} km du restaurant ✓', geoFar: 'Cette adresse est à {k} km et nous livrons jusqu’à {r} km. Vous pouvez commander à emporter.', geoNo: 'Adresse introuvable. Indiquez rue, numéro et quartier, ou touchez « Utiliser ma position ».', geoWait: 'Vérification de la distance…', geoDen: 'Impossible d’obtenir votre position. Activez la localisation du téléphone et autorisez le navigateur, ou commandez à emporter.', geoReq: 'Indiquez votre adresse (rue, numéro et quartier). Si vous voulez, touchez « Utiliser ma position » pour que le livreur vous trouve plus vite.', upTo: 'jusqu’à {r} km', add: 'Ajouter', cart: 'Votre commande', empty: 'Votre commande est vide. Ajoutez quelque chose de la carte.', sub: 'Sous-total', disc: 'Remise', ship: 'Livraison', bag: 'Sac', bagQ: 'Sac de transport', total: 'Total', totalS: 'Total hors IGIC (taxe)', totalR: 'Total IGIC compris (à payer)', go: 'Commander', send: 'Envoyer la commande', back: 'Continuer', pick: 'À emporter au restaurant', deliv: 'Livraison', name: 'Nom', tel: 'Téléphone', dir: 'Rue et numéro', bloque: 'Bâtiment / entrée', piso: 'Étage et porte', bloqueT: 'Bloque', pisoT: 'Piso', note: 'Notes pour la cuisine (facultatif)', when: 'Pour quand ?', asap: 'Dès que possible', min: 'Commande minimum en livraison :', closed: 'Nous ne prenons pas de commandes en ligne pour le moment. Appelez-nous au 611 84 43 46.', closedH: 'Nous sommes fermés en ce moment. Vous pouvez commander pendant nos horaires.', sending: 'Envoi…', okT: 'Commande reçue !', okP: 'Votre numéro de commande est', okN: 'Nous la préparons. Vous payez au retrait ou à la livraison. En cas de problème, nous vous appelons.', st: { nuevo: 'Reçue, en attente de confirmation', aceptado: 'Confirmée, en préparation', listo: 'Prête / en route', entregado: 'Livrée', cancelado: 'Annulée : appelez-nous si besoin' }, stT: 'État de la commande', err: 'La commande n’a pas pu être envoyée. Vérifiez votre connexion ou appelez le 611 84 43 46.', req: 'Indiquez nom, téléphone et, pour la livraison, l’adresse.', all: 'Tout', off: 'Épuisé', pay: 'Paiement en espèces ou par carte au retrait ou à la livraison. Prix IGIC (taxe des Canaries) inclus.', promo: 'de remise dès', items: 'articles', loading: 'Chargement de la carte…', new: 'Nouvelle commande', top: 'Le plus commandé', search: 'Rechercher…', ask: 'Demandez', alT: 'Allergènes', alN: 'En cas d’allergie ou d’intolérance, dites-le-nous en commandant et nous vous confirmerons les ingrédients.', bebN: 'Boissons : demandez-nous les marques et les prix.' },
    de: { pNext: 'Weiter', pBack: 'Zurück', pOf: 'Schritt {a} von {b}', pS: { pedido: 'Ihre Bestellung', entrega: 'Lieferart', datos: 'Ihre Daten', dir: 'Adresse', hora: 'Uhrzeit & Zahlung', horaR: 'Uhrzeit', confirm: 'Bestätigen' }, pH: { datos: 'Ihre Daten', dir: 'Wohin sollen wir liefern?', hora: 'Wann und wie zahlen Sie?', horaR: 'Für wann möchten Sie es?' }, pHs: { datos: 'Damit wir Sie bei Bedarf erreichen.', dir: 'Straße und Hausnummer. Wir prüfen, ob Sie im Liefergebiet sind.', hora: 'Wählen Sie Uhrzeit und Zahlungsart.', horaR: 'Wählen Sie, wann Sie es abholen.' }, notaA: '✏️ Notiz hinzufügen', notaC: '✏️ Notiz ändern', notaT: 'Notiz für', notaH: 'Zum Beispiel: ohne Soße, ohne Zwiebeln, wenig scharf…', notaCu: 'Für wie viele der {n}?', notaG: 'Notiz speichern', notaQ: 'Notiz entfernen', notaX: ['Ohne Soße', 'Ohne Zwiebeln', 'Ohne Tomate', 'Scharf', 'Ohne Salat'], howT: 'Wie möchtest du es?', howS: 'Wähle eine Option, um fortzufahren.', howD: 'Wir bringen es zu dir', howP: 'Av. Obispo Pérez Cáceres, Güímar · ohne Liefergebühr', chg: 'Ändern', review: 'Bestellung prüfen', cfT: 'Ist alles richtig?', cfS: 'Prüfe deine Bestellung vor dem Absenden.', cfE: 'Lieferung', cfP: 'Deine Bestellung', cfPay: 'Zahlung', cfN: 'Notiz', cfOk: '✅ Bestätigen und senden', cfBack: 'Zurück und ändern', cfPick: 'Du zahlst bei Abholung, bar oder mit Karte.', cfCash: 'Bar · du zahlst mit {c} (Wechselgeld {v})', cfCard: 'Karte bei Lieferung', geoFound: 'Adresse gefunden: {d} ✓. Falls nicht, Straße und Ort angeben oder „Meinen Standort verwenden“ tippen.', bebO: 'Weitere Getränke (fragen Sie uns):', shipChg: 'Die Lieferung an Ihre Adresse kostet {e}. Prüfen Sie den Gesamtbetrag und tippen Sie erneut auf „Senden“.', shipD: 'Lieferung (je nach Entfernung)', cashQ: 'Mit wie viel Bargeld zahlen Sie? (für das Wechselgeld)', cashPh: 'z. B. 20 €', cashReq: 'Bitte geben Sie an, mit wie viel Bargeld Sie zahlen (gleich oder mehr als der Gesamtbetrag).', payT: 'Zahlungsart', payE: 'Bar', payC: 'Karte', payReq: 'Bitte wählen Sie, ob Sie bar oder mit Karte zahlen.', domH: 'Lieferzeiten: {h}. Jetzt können Sie zum Abholen im Lokal bestellen.', domL: 'Lieferzeiten: {h}. Wählen Sie unten die gewünschte Uhrzeit.', optT: 'Optionen wählen', reqd: 'Pflicht', upto: 'Bis zu {n}', addO: 'Zur Bestellung', optMiss: 'Bitte eine Option bei „{g}“ wählen.', email: 'E-Mail (optional): Wir benachrichtigen Sie, wenn wir Ihre Bestellung annehmen und wie lange es dauert. Falls Sie sie nicht sehen, prüfen Sie den Spam-Ordner', cdT: 'Ihre Bestellung ist fertig in', cdA: 'Ungefähre Uhrzeit: {h}', cdD: 'Ihre Bestellung sollte jetzt fertig sein!', cdW: 'Sobald wir sie annehmen, sehen Sie hier den Countdown.', opts: 'mit Optionen', geoCone: 'Leider liefern wir nicht in dieses Gebiet. Sie können zum Abholen bestellen.', geoBtn: '📍 Meinen Standort verwenden', geoOk: '{k} km vom Lokal entfernt ✓', geoFar: 'Diese Adresse ist {k} km entfernt; wir liefern nur bis {r} km. Sie können zum Abholen bestellen.', geoNo: 'Adresse nicht gefunden. Bitte Straße, Nummer und Viertel angeben oder „Meinen Standort verwenden“ tippen.', geoWait: 'Entfernung wird geprüft…', geoDen: 'Standort konnte nicht ermittelt werden. Bitte Standort am Handy aktivieren und dem Browser erlauben, oder zum Abholen bestellen.', geoReq: 'Geben Sie Ihre Adresse ein (Straße, Nummer, Viertel). Wenn Sie möchten, tippen Sie „Meinen Standort verwenden“, damit der Fahrer Sie schneller findet.', upTo: 'bis {r} km', add: 'Hinzufügen', cart: 'Ihre Bestellung', empty: 'Ihre Bestellung ist leer. Fügen Sie etwas aus der Karte hinzu.', sub: 'Zwischensumme', disc: 'Rabatt', ship: 'Lieferung', bag: 'Tüte', bagQ: 'Tragetasche', total: 'Gesamt', totalS: 'Summe ohne IGIC (Steuer)', totalR: 'Gesamt inkl. IGIC (zu zahlen)', go: 'Bestellen', send: 'Bestellung senden', back: 'Weiter bestellen', pick: 'Im Lokal abholen', deliv: 'Lieferung', name: 'Name', tel: 'Telefon', dir: 'Straße und Hausnummer', bloque: 'Block / Eingang', piso: 'Stock und Tür', bloqueT: 'Bloque', pisoT: 'Piso', note: 'Hinweise für die Küche (optional)', when: 'Für wann?', asap: 'So schnell wie möglich', min: 'Mindestbestellwert Lieferung:', closed: 'Wir nehmen gerade keine Online-Bestellungen an. Rufen Sie uns an: 611 84 43 46.', closedH: 'Wir haben gerade geschlossen. Sie können während unserer Öffnungszeiten bestellen.', sending: 'Wird gesendet…', okT: 'Bestellung erhalten!', okP: 'Ihre Bestellnummer ist', okN: 'Wir bereiten sie zu. Sie bezahlen bei Abholung oder Lieferung. Bei Problemen rufen wir Sie an.', st: { nuevo: 'Erhalten, wartet auf Bestätigung', aceptado: 'Bestätigt, wird zubereitet', listo: 'Abholbereit / unterwegs', entregado: 'Geliefert', cancelado: 'Storniert: rufen Sie uns bei Fragen an' }, stT: 'Bestellstatus', err: 'Die Bestellung konnte nicht gesendet werden. Prüfen Sie Ihre Verbindung oder rufen Sie 611 84 43 46 an.', req: 'Bitte Name, Telefon und bei Lieferung die Adresse angeben.', all: 'Alles', off: 'Ausverkauft', pay: 'Zahlung bar oder mit Karte bei Abholung oder Lieferung. Preise inkl. IGIC (kanarische Steuer).', promo: 'Rabatt ab', items: 'Artikel', loading: 'Karte wird geladen…', new: 'Neue Bestellung', top: 'Bestseller', search: 'In der Karte suchen…', ask: 'Fragen', alT: 'Allergene', alN: 'Bei Allergien oder Unverträglichkeiten sagen Sie es uns bei der Bestellung, wir bestätigen Ihnen die Zutaten.', bebN: 'Getränke: fragen Sie uns nach Marken und Preisen.' }
  };
  function L() { return T[window.YRY_LANG || 'es'] || T.es; }
  function lang() { return window.YRY_LANG || 'es'; }
  function tx(o) { if (!o) return ''; if (typeof o === 'string') return o; return o[lang()] || o.es || ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var CON_CORREO = true; // el correo de aviso al cliente se activa cuando el local tenga cuenta de Gmail propia
  var BOLSA = true, CARTA = null, TIENDA = { abierto: true, domicilio: true, recoger: true, envio: 2.5, minimo: 10, descPct: 0, descMin: 0, radioKm: 0, bolsa: 0.1, igic: 7 }, POS = null, GEOMSG = '';
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (m, k) { return String(o[k]).replace('.', ','); }); }
  try { CARTA = JSON.parse(document.getElementById('carta-base').textContent); if ((CARTA.cambios || []).indexOf(COPAS_ID) < 0) copasNuevas(CARTA); if ((CARTA.cambios || []).indexOf(AJUSTE_ID) < 0) ajusteBebidas(CARTA); if ((CARTA.cambios || []).indexOf(SINPRECIO_ID) < 0) quitarSinPrecio(CARTA); } catch (e) { }
  /* Precios con IGIC incluido: en Gestión se ponen sin IGIC y la web los enseña con el IGIC sumado
     y redondeados hacia arriba a la décima (4,82 -> 4,90), igual que el folleto. */
  function pIgic(p, pct) { if (!(p > 0) || !(pct > 0)) return p; var x = Math.round(p * (100 + pct) * 10) / 1000; return Math.ceil(x * 10 - 1e-9) / 10; }
  function conIgic(C) {
    if (!C || !C.cats) return; var pct = +TIENDA.igic || 0;
    C.cats.forEach(function (c) { (c.items || []).forEach(function (it) { if (it.p0 == null) it.p0 = it.p; if (it.p0 == null) return; it.p = pIgic(it.p0, pct); }); });
    (C.grupos || []).forEach(function (g) { (g.ops || []).forEach(function (o) { if (o.p0 == null) o.p0 = +o.p || 0; o.p = pIgic(o.p0, pct); }); });
  }
  var EXBASE = null; try { EXBASE = JSON.parse(document.getElementById('extras-base').textContent); } catch (e) { }
  EXT.aplicar(CARTA, EXBASE); MIG.racion(CARTA); conIgic(CARTA);
  var OPT = null;
  var KEY = 'ds-carrito', cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { cart = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { } }
  var cat = '*', q = '', view = 'menu', tipo = 'recoger';
  function findItem(id) { if (!CARTA) return null; for (var i = 0; i < CARTA.cats.length; i++) { var it = CARTA.cats[i].items || []; for (var j = 0; j < it.length; j++) if (it[j].id === id) return it[j]; } return null; }
  /* Nota de cada producto: va en la clave del carrito («clave¦n:sin salsa»); misma pieza con nota distinta = línea aparte */
  var NSEP = '¦n:';
  function keyBase(k) { var i = k.indexOf(NSEP); return i < 0 ? k : k.slice(0, i); }
  function keyNota(k) { var i = k.indexOf(NSEP); if (i < 0) return ''; try { return decodeURIComponent(k.slice(i + NSEP.length)); } catch (e) { return ''; } }
  function lines() {
    var out = [], orden = [];
    for (var k in cart) { var b0 = keyBase(k); if (orden.indexOf(b0) < 0) orden.push(b0); var pk = EXT.parse(b0), it = findItem(pk.id); if (it && it.on !== false && cart[k] > 0) { var L2 = EXT.linea(CARTA, it, pk.ops); out.push({ key: k, id: pk.id, n: it.n, q: cart[k], p: L2.p, x: L2.x, nota: keyNota(k), o: orden.indexOf(b0) }); } }
    /* la misma pieza con y sin nota, juntas */
    return out.map(function (l, i) { l.i = i; return l; }).sort(function (a, b) { return a.o - b.o || (a.nota ? 1 : 0) - (b.nota ? 1 : 0) || a.i - b.i; });
  }
  function cuantos(id) { var n = 0; for (var k in cart) if (EXT.parse(keyBase(k)).id === id) n += cart[k]; return n; }
  function xtxt(x) { return x.map(function (e) { return tx(e.o ? e.o.n : e.n) + (e.p ? ' +' + eur2(e.p) : ''); }).join(', '); }
  /* Bolsa: obligatoria en todos los pedidos (recoger y a domicilio). Precio en Donde Sarah Gestión (0 = sin bolsa). */
  /* Envío según la distancia: dentro del círculo 1 (radio1Km) el precio normal; más lejos, envio2. Sin ubicación conocida, el de fuera */
  /* Precio del envío por círculos (km desde el local → precio). Fuera de los círculos, el precio general. Sin ubicación conocida, el más caro */
  function anillos() { var l = []; if (TIENDA.anillos && TIENDA.anillos.length) l = TIENDA.anillos.map(function (a) { return { km: +a.km || 0, e: +a.e || 0, p: a.p && a.p.length >= 3 ? a.p.map(function (q) { return { a: +q.a, o: +q.o }; }) : null }; }).filter(function (a) { return a.p || a.km > 0; }); else if (+TIENDA.radio1Km > 0 && TIENDA.envio2 != null) l = [{ km: +TIENDA.radio1Km, e: +TIENDA.envio || 0 }, { km: +TIENDA.radioKm > 0 ? +TIENDA.radioKm : 50, e: +TIENDA.envio2 }]; return l.sort(function (a, b) { return a.km - b.km; }); }
  function conZonas() { return anillos().some(function (a) { return a.p; }); }
  function preciosEnvio() { var A = anillos(), l = A.map(function (a) { return a.e; }); if (!l.length || (conZonas() && TIENDA.zona && TIENDA.zona.length >= 3) || (!conZonas() && (!(+TIENDA.radioKm > 0) || A[A.length - 1].km < +TIENDA.radioKm))) l.push(+TIENDA.envio || 0); return l; }
  function dosPrecios() { var l = preciosEnvio(); return Math.min.apply(null, l) !== Math.max.apply(null, l); }
  /* pos = {lat, lng, km}: con zonas dibujadas, la más barata que contenga al cliente; si no está en ninguna, el envío general */
  function envioPara(pos) {
    var l = anillos(); if (!dosPrecios()) return preciosEnvio()[0];
    if (!pos || pos.km == null) return Math.max.apply(null, preciosEnvio());
    if (pos.lat != null && TIENDA.zona && TIENDA.zona.length >= 3 && GEO.dentro(pos.lat, pos.lng, TIENDA.zona)) return +TIENDA.envio || 0;
    var m = null; l.forEach(function (a) { var d = a.p ? (pos.lat != null && GEO.dentro(pos.lat, pos.lng, a.p)) : pos.km <= a.km; if (d && (m === null || a.e < m)) m = a.e; });
    return m === null ? +TIENDA.envio || 0 : m;
  }
  function envioMin() { return Math.min.apply(null, preciosEnvio()); }
  /* Nombre claro en el ticket: «Pollo o ternera» + Dürüm + Ternera → «Dürüm de ternera»; «Menú dürüm o döner» + Döner + Pollo → «Menú döner de pollo» */
  function nombreLinea(l) {
    var es = function (e, pre) { return e.o && String(e.o.id || '').indexOf(pre) === 0; };
    var pan = l.x.filter(function (e) { return es(e, 'pan-'); })[0], carne = l.x.filter(function (e) { return es(e, 'carne-'); })[0];
    if (!pan) return { n: l.n, x: l.x };
    var base = pan.o.id === 'pan-durum' ? 'Dürüm' : 'Döner', nm = String(l.n || '');
    var menu = /^men[uú]/i.test(nm), queso = /con queso/i.test(nm);
    var core = nm.replace(/^men[uú]\s+d[uü]r[uü]m\s+o\s+d[oö]ner/i, '').replace(/^pollo o ternera/i, '').replace(/con queso/i, '').trim().toLowerCase();
    var partes = [base]; if (core) partes.push(core === 'falafel' ? 'de falafel' : core); if (carne) partes.push('de ' + String(carne.n || '').toLowerCase());
    var n = (menu ? 'Menú ' + partes.join(' ').charAt(0).toLowerCase() + partes.join(' ').slice(1) : partes.join(' ')) + (queso ? ' con queso' : '');
    return { n: n, x: l.x.filter(function (e) { return e !== pan && e !== carne; }) };
  }
  function precioBolsa() { return TIENDA.bolsa != null ? (+TIENDA.bolsa || 0) : 0.1; }
  function totals() {
    var ls = lines(), sub = 0, n = 0; ls.forEach(function (l) { sub += l.p * l.q; n += l.q; });
    sub = Math.round(sub * 100) / 100;
    var d = 0; /* sin descuento en Donde Sarah */
    var env = tipo === 'domicilio' ? envioPara(POS && POS.km != null ? POS : null) : 0;
    var bol = BOLSA && precioBolsa() > 0 ? precioBolsa() : 0;
    var tot = Math.round((sub - d + env + bol) * 100) / 100, pct = 0;
    /* Los precios ya llevan el IGIC incluido (conIgic): no se suma nada al final */
    var igic = Math.round(tot * pct) / 100;
    return { ls: ls, n: n, sub: sub, d: d, env: env, bol: bol, tot: tot, pct: pct, igic: igic, real: Math.round((tot + igic) * 100) / 100 };
  }
  /* Horario (hora de Canarias) */
  function canaryNow() { var s = new Date().toLocaleString('en-GB', { timeZone: 'Atlantic/Canary', hour12: false }); var m = s.match(/(\d+)\/(\d+)\/(\d+),?\s+(\d+):(\d+)/); var d = new Date(+m[3], +m[2] - 1, +m[1]); return { dow: d.getDay(), min: (+m[4]) * 60 + (+m[5]) }; }
  function enTramos(tr, min) { return (tr || '').split(',').some(function (r) { var m = r.trim().match(/(\d+):(\d+)-(\d+):(\d+)/); if (!m) return false; var a = +m[1] * 60 + +m[2], b = +m[3] * 60 + +m[4]; return min >= a && min <= b; }); }
  /* TEMPORAL: pedidos a cualquier hora durante 26 horas (hasta el 12/12/2026 a las 03:40, hora de Canarias); después vuelve el horario del local */
  var LIBRE_HASTA = Date.parse('2026-12-12T03:40:00Z');
  function libre() { return Date.now() < LIBRE_HASTA; }
  function enHorario() {
    if (libre()) return true;
    var h = TIENDA.horario; if (!h) return true;
    var n = canaryNow(); return enTramos(h[String(n.dow)], n.min);
  }
  /* Horario de reparto a domicilio (aparte del horario de la tienda; por ejemplo 19:00-23:00) */
  function domHoy() { var h = TIENDA.horarioDom; if (!h) return null; return (h[String(canaryNow().dow)] || '').trim(); }
  function domAhora() { if (libre()) return true; var d = domHoy(); return d === null || enTramos(d, canaryNow().min); }
  function domTxt() { var d = domHoy(); return d ? d.replace(/\s*-\s*/g, '–').replace(/\s*,\s*/g, ', ') : ''; }
  function domPosible() { return domAhora(); } /* a domicilio solo se puede pedir dentro del horario de reparto (no se encarga antes) */
  function abierto() { return TIENDA.abierto !== false && enHorario() && (tipo !== 'domicilio' || domPosible()); }
  var ALG = null; try { ALG = JSON.parse(document.getElementById('alg-base').textContent); } catch (e) { }
  var LI = { es: 0, en: 1, fr: 2, de: 3 };
  function alN(k) { return ALG ? ALG.n[k][LI[lang()] || 0] : k; }
  function alIc(k, s) { return '<svg class="alg" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" role="img" aria-label="' + esc(alN(k)) + '"><title>' + esc(alN(k)) + '</title><circle cx="12" cy="12" r="12" fill="' + ALG.color[k] + '"/>' + ALG.svg[k] + '</svg>'; }
  function als(it) { return ALG && it.al ? '<span class="algs">' + it.al.split('').map(function (k) { return alIc(k, 18); }).join('') + '</span>' : ''; }
  function leyenda() { return ALG ? '<div class="alg-ley"><b>' + L().alT + ':</b> ' + 'GLHPFS'.split('').map(function (k) { return '<span>' + alIc(k, 18) + esc(alN(k)) + '</span>'; }).join('') + '<p>' + L().alN + '</p></div>' : ''; }
  function nom(it) { return (it.nt && it.nt[lang()]) || it.n; }
  function render() {
    var t = L(); if (!CARTA) { box.innerHTML = '<p class="pd-load">' + t.loading + '</p>'; return; }
    if (view === 'ok') return renderOk();
    var chips = '<button type="button" class="chip" data-c="*" aria-pressed="' + (cat === '*') + '">' + t.all + '</button>' + CARTA.cats.map(function (c) { return '<button type="button" class="chip" data-c="' + esc(c.id) + '" aria-pressed="' + (cat === c.id) + '">' + esc(tx(c.n)) + '</button>'; }).join('');
    var ql = q.toLowerCase(), body = '';
    CARTA.cats.forEach(function (c) {
      if (cat !== '*' && cat !== c.id) return;
      var its = (c.items || []).filter(function (it) { return !ql || (it.n + ' ' + nom(it) + ' ' + tx(it.d)).toLowerCase().indexOf(ql) >= 0; });
      if (!its.length) return;
      var otras = '';
      if (c.id === 'bebidas') {
        /* Las bebidas con precio se piden como cualquier producto; las que no tienen precio salen como lista informativa */
        var sinP = its.filter(function (it) { return !(+it.p > 0); }); its = its.filter(function (it) { return +it.p > 0; });
        var lista = sinP.length ? '<p class="pd-bebn">' + (its.length ? t.bebO : t.bebN) + '</p><ul class="pd-beb">' + sinP.map(function (it) { return '<li>' + esc(nom(it)) + '</li>'; }).join('') + '</ul>' : '';
        if (!its.length) { body += '<h3 class="pd-cat" id="cat-bebidas">' + esc(tx(c.n)) + '</h3>' + lista; return; }
        otras = lista;
      }
      body += '<h3 class="pd-cat" id="cat-' + esc(c.id) + '">' + esc(tx(c.n)) + '</h3><div class="pd-grid">' + its.map(function (it) {
        var gs = EXT.de(CARTA, it), n = gs.length ? cuantos(it.id) : (cart[it.id] || 0), off = it.on === false;
        return '<article class="pd-it' + (off ? ' off' : '') + '">' + 
          '<div class="pd-b"><h4>' + esc(nom(it)) + (it.top ? ' <span class="pd-top">' + t.top + '</span>' : '') + '</h4>' + als(it) + (tx(it.d) ? '<p>' + esc(tx(it.d)) + '</p>' : '') +
          '<div class="pd-f"><b>' + eur2(it.p) + '</b>' + (off ? '<span class="pd-off">' + t.off + '</span>' : gs.length ? '<button type="button" class="pd-add" data-o="' + esc(it.id) + '">+ ' + t.add + (n ? ' <span class="pd-n">' + n + '</span>' : '') + '</button>' : (n ? '<span class="pd-q"><button type="button" data-m="' + esc(it.id) + '" aria-label="-">−</button><span>' + n + '</span><button type="button" data-a="' + esc(it.id) + '" aria-label="+">+</button></span>' : '<button type="button" class="pd-add" data-a="' + esc(it.id) + '">+ ' + t.add + '</button>')) + '</div></div></article>';
      }).join('') + '</div>' + otras;
    });
    var tt = totals();
    var closedMsg = TIENDA.abierto === false ? t.closed : (!enHorario() ? t.closedH : '');
    box.innerHTML = (closedMsg ? '<p class="pd-closed">' + closedMsg + '</p>' : '') + (TIENDA.aviso ? '<p class="pd-aviso">' + esc(TIENDA.aviso) + '</p>' : '') +
      '<div class="pd-tools"><div class="chips">' + chips + '</div><input class="cat-search" type="search" value="' + esc(q) + '" placeholder="' + t.search + '" aria-label="' + t.search + '"></div>' +
      '<div class="pd-menu">' + body + '</div>' + leyenda() +
      (tt.n ? '<button type="button" class="pd-bar" data-open="1"><span>' + tt.n + ' ' + t.items + '</span><b>' + t.go + ' · ' + eur2(tt.sub - tt.d) + '</b></button>' : '') +
      '<div class="pd-dr" ' + (view === 'cart' || view === 'confirm' ? '' : 'hidden') + ' role="dialog" aria-modal="true" aria-label="' + t.cart + '"><div class="pd-dr-in">' + (view === 'confirm' && PEND ? renderConfirm() : renderCart()) + '</div></div>' +
      (NOTA ? '<div class="pd-dr pd-opt pd-notad" role="dialog" aria-modal="true" aria-label="' + t.notaT + '"><div class="pd-dr-in">' + renderNota() + '</div></div>' : '') +
      (OPT ? '<div class="pd-dr pd-opt" role="dialog" aria-modal="true" aria-label="' + t.optT + '"><div class="pd-dr-in">' + renderOpt() + '</div></div>' : '');
    if (VER) [].forEach.call(box.querySelectorAll('.pd-add,.pd-q,.pd-bar,.pd-dr,.pd-closed'), function (el) { el.remove(); });
    FOTO.pintar(box);
  }
  function optPrecio() { var it = findItem(OPT.id); return EXT.linea(CARTA, it, optSel()).p; }
  function optSel() { var a = []; for (var g in OPT.sel) a = a.concat(OPT.sel[g]); return a; }
  function renderOpt() {
    var t = L(), it = findItem(OPT.id); if (!it) return '';
    var gs = EXT.de(CARTA, it);
    return '<button type="button" class="pd-x" data-oclose="1" aria-label="×">×</button><h3>' + esc(it.n) + '</h3>' + (tx(it.d) ? '<p class="pd-od">' + esc(tx(it.d)) + '</p>' : '') +
      gs.map(function (g) {
        var uno = g.max === 1, sel = OPT.sel[g.id] || [];
        return '<fieldset class="pd-og"><legend>' + esc(tx(g.n)) + (g.min > 0 ? ' <em>' + t.reqd + '</em>' : '') + (g.max > 1 ? ' <small>' + fmt(t.upto, { n: g.max }) + '</small>' : '') + '</legend>' +
          g.ops.map(function (o) { return '<label><input type="' + (uno ? 'radio' : 'checkbox') + '" name="og-' + esc(g.id) + '" data-g="' + esc(g.id) + '" value="' + esc(o.id) + '"' + (sel.indexOf(o.id) >= 0 ? ' checked' : '') + '><span>' + esc(tx(o.n)) + '</span>' + (o.p ? '<b>+' + eur2(o.p) + '</b>' : '') + '</label>'; }).join('') + '</fieldset>';
      }).join('') + '<p class="pd-err" role="alert" hidden></p><button type="button" class="btn btn-a pd-send" data-oadd="1">' + t.addO + ' · <span class="pd-op">' + eur2(optPrecio()) + '</span></button>';
  }
  function abrirOpt(id) {
    var it = findItem(id); if (!it) return; OPT = { id: id, sel: {} };
    EXT.de(CARTA, it).forEach(function (g) { OPT.sel[g.id] = g.min > 0 && g.max === 1 && g.ops[0] ? [g.ops[0].id] : []; });
    render(); document.body.classList.add('pd-lock');
  }
  var PASO = 'pedido';
  function pasos() { var p = ['pedido']; if (!soloUno()) p.push('entrega'); p.push('datos'); if (!eleccionHecha() || tipo === 'domicilio') p.push('dir'); p.push('hora', 'confirm'); return p; }
  function nomPaso(id) { var t = L(); return id === 'hora' && eleccionHecha() && tipo !== 'domicilio' ? t.pS.horaR : t.pS[id]; }
  function pasoHd(id) {
    var t = L(), ps = pasos(), i = ps.indexOf(id);
    return '<div class="pd-ph"><span>' + fmt(t.pOf, { a: i + 1, b: ps.length }) + ' · ' + nomPaso(id) + '</span><div class="pd-prog">' + ps.map(function (_, k) { return '<i' + (k <= i ? ' class="on"' : '') + '></i>'; }).join('') + '</div></div>';
  }
  function pasoNav(lbl, dis, sub) {
    var t = L(), i = pasos().indexOf(PASO);
    return '<div class="pd-nav">' + (i > 0 ? '<button type="button" class="pd-pb" data-paso="-1">' + t.pBack + '</button>' : '') + '<button type="' + (sub ? 'submit' : 'button') + '" class="btn btn-a pd-pn"' + (sub ? '' : ' data-paso="1"') + (dis ? ' disabled' : '') + '>' + lbl + '</button></div>';
  }
  function renderCart() {
    var t = L(), tt = totals();
    if (!tt.n) { PASO = 'pedido'; return '<button type="button" class="pd-x" data-close="1" aria-label="×">×</button><h3>' + t.cart + '</h3><p>' + t.empty + '</p>'; }
    var ps = pasos(); if (ps.indexOf(PASO) < 0 || PASO === 'confirm') PASO = PASO === 'dir' ? 'hora' : 'pedido';
    var minOk = tipo !== 'domicilio' || tt.sub >= (TIENDA.minimo || 0);
    var ls = tt.ls.map(function (l) { return '<li><span class="pd-q"><button type="button" data-m="' + esc(l.key) + '">−</button><span>' + l.q + '</span><button type="button" data-a="' + esc(l.key) + '">+</button></span><span class="pd-ln">' + esc(l.n) + (l.x.length ? '<small>' + esc(xtxt(l.x)) + '</small>' : '') + (l.nota ? '<span class="pd-nt">✏️ ' + esc(l.nota) + '</span>' : '') + '<button type="button" class="pd-nb" data-nota="' + esc(l.key) + '">' + (l.nota ? t.notaC : t.notaA) + '</button></span><b>' + eur2(l.p * l.q) + '</b></li>'; }).join('');
    var f = FORM || {}, dom = tipo === 'domicilio';
    var tot = '<dl class="pd-tt"><dt>' + t.sub + '</dt><dd>' + eur2(tt.sub) + '</dd>' + (tt.d ? '<dt>' + t.disc + ' ' + TIENDA.descPct + '%</dt><dd>−' + eur2(tt.d) + '</dd>' : '') + (tt.env ? '<dt>' + (dosPrecios() && !(POS && POS.km != null) ? t.shipD : t.ship) + '</dt><dd>' + eur2(tt.env) + '</dd>' : '') + (tt.bol ? '<dt>' + t.bag + '</dt><dd>' + eur2(tt.bol) + '</dd>' : '') + (tt.pct > 0 ? '<dt class="pd-T0">' + t.totalS + '</dt><dd class="pd-T0">' + eur2(tt.tot) + '</dd><dt>IGIC ' + pctS(tt.pct) + ' %</dt><dd>+' + eur2(tt.igic) + '</dd><dt class="pd-T">' + t.totalR + '</dt>' : '<dt class="pd-T">' + ({ es: 'Total (IGIC incluido)', en: 'Total (tax included)', fr: 'Total (TVA IGIC incluse)', de: 'Gesamt (inkl. IGIC)' }[lang()] || 'Total') + '</dt>') + '<dd class="pd-T">' + eur2(tt.real) + '</dd></dl>';
    var cerr = TIENDA.abierto === false || !enHorario() ? '<p class="pd-warn">' + (TIENDA.abierto === false ? t.closed : t.closedH) + '</p>' : '';
    var minW = !minOk ? '<p class="pd-warn">' + t.min + ' ' + eur2(TIENDA.minimo) + '</p>' : '';
    var h = '<button type="button" class="pd-x" data-close="1" aria-label="×">×</button>' + pasoHd(PASO);
    if (PASO === 'pedido') return h + '<h3>' + t.cart + '</h3><ul class="pd-ls">' + ls + '</ul>' + tot + (ELEGIDO ? minW : '') + cerr + pasoNav(t.pNext, false);
    if (PASO === 'entrega') return h + elegirTipo() + (ELEGIDO ? minW : '') + pasoNav(t.pNext, !ELEGIDO || !minOk);
    var hk = PASO === 'hora' && !dom ? 'horaR' : PASO, g = function (id, html) { return '<div class="pd-g"' + (PASO === id ? '' : ' hidden') + '>' + html + '</div>'; };
    return h + '<h3>' + t.pH[hk] + '</h3><p class="pd-nh">' + t.pHs[hk] + '</p>' +
      '<form class="pd-form" novalidate>' +
      g('datos', '<label>' + t.name + '<input name="nombre" maxlength="60" autocomplete="name" required value="' + esc(f.nombre || '') + '"></label>' +
        '<label>' + t.tel + '<input name="tel" type="tel" maxlength="20" autocomplete="tel" required value="' + esc(f.tel || '') + '"></label>' +
        (CON_CORREO ? '<label>' + t.email + '<input name="email" type="email" maxlength="100" autocomplete="email" value="' + esc(f.email || '') + '"></label>' : '')) +
      (dom ? g('dir', '<label>' + t.dir + '<input name="dir" maxlength="140" autocomplete="street-address" required value="' + esc(f.dir || '') + '"></label>' +
        '<div class="pd-2c"><label>' + t.bloque + '<input name="bloque" maxlength="25" autocomplete="address-line2" value="' + esc(f.bloque || '') + '"></label><label>' + t.piso + '<input name="piso" maxlength="25" autocomplete="address-line3" value="' + esc(f.piso || '') + '"></label></div>' + '<p class="pd-geo pd-geo-req"><button type="button" class="pd-gps' + (POS && POS.gps ? ' ok' : '') + '" data-gps="1">' + t.geoBtn + '</button> <span>' + esc(GEOMSG || t.geoReq) + '</span></p>') : '') +
      g('hora', (dom && domHoy() && !domAhora() && enHorario() ? '<p class="pd-warn">' + fmt(domPosible() ? t.domL : t.domH, { h: domTxt() }) + '</p>' : '') +
        (dom && !domPosible() ? '' : '<label>' + t.when + '<select name="hora">' + horas().map(function (x) { return '<option' + (f.hora === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label>') +
        (dom ? '<div class="pd-tipo pd-pago" role="radiogroup" aria-label="' + t.payT + '"><span class="pd-pago-t">' + t.payT + ' *</span><label><input type="radio" name="pago" value="efectivo"' + (f.pago === 'efectivo' ? ' checked' : '') + ' required> 💶 ' + t.payE + '</label><label><input type="radio" name="pago" value="tarjeta"' + (f.pago === 'tarjeta' ? ' checked' : '') + '> 💳 ' + t.payC + '</label></div>' + (f.pago === 'efectivo' ? '<label>' + t.cashQ + '<input name="cambio" inputmode="decimal" maxlength="7" autocomplete="off" required placeholder="' + t.cashPh + '" value="' + esc(f.cambio || '') + '"></label>' : '') : '') +
        '<label>' + t.note + '<textarea name="nota" maxlength="300" rows="2">' + esc(f.nota || '') + '</textarea></label>' + tot + minW + '<p class="pd-pay">' + t.pay + '</p>' + cerr) +
      '<p class="pd-err" role="alert" hidden></p>' +
      (PASO === 'hora' ? pasoNav(t.review, !minOk || !abierto(), true) : pasoNav(t.pNext, false, true)) + '</form>';
  }
  function irPaso(d) {
    var ps = pasos(), i = ps.indexOf(PASO), n = ps[Math.max(0, Math.min(ps.length - 2, i + d))];
    PASO = n; render(); var dr = box.querySelector('.pd-dr-in'); if (dr) dr.scrollTop = 0;
    var f0 = box.querySelector('.pd-form .pd-g:not([hidden]) input'); if (f0 && !f0.value) try { f0.focus({ preventScroll: true }); } catch (e) { }
  }
  function pasoErr(m) { var e = box.querySelector('.pd-err'); if (e) { e.textContent = m; e.hidden = false; } }
  function siguiente() {
    var t = L(); keepForm();
    if (PASO === 'datos' && (!(FORM.nombre || '').trim() || String(FORM.tel || '').replace(/\D/g, '').length < 6)) return pasoErr(t.req);
    if (PASO === 'dir') {
      var v = (FORM.dir || '').trim(); if (v.length < 5) return pasoErr(t.req);
      var ver = function () { if (!POS) return pasoErr(t.geoNo); var z = POS.manual ? 'ok' : GEO.zona(POS, TIENDA); if (z !== 'ok') return pasoErr(z === 'lejos' ? fmt(t.geoFar, { k: POS.km, r: TIENDA.radioKm }) : t.geoCone); irPaso(1); };
      if (!POS) { var b = box.querySelector('.pd-pn'); if (b) { b.disabled = true; b.textContent = t.geoWait; } geoDir(v).then(function () { render(); ver(); }); return; }
      return ver();
    }
    irPaso(1);
  }
  /* ---- Paso 1: ¿a domicilio o a recoger? ---- */
  var ELEGIDO = false;
  function soloUno() { return TIENDA.recoger === false || TIENDA.domicilio === false; }
  function eleccionHecha() { if (soloUno()) { tipo = TIENDA.domicilio === false ? 'recoger' : 'domicilio'; return true; } return ELEGIDO; }
  function elegirTipo() {
    var t = L(), pr = dosPrecios() ? eur2(envioMin()) + '–' + eur2(Math.max.apply(null, preciosEnvio())) : eur2(envioMin());
    return '<div class="pd-how"><h4>' + t.howT + '</h4><p>' + t.howS + '</p>' +
      '<button type="button" class="pd-op' + (ELEGIDO && tipo === 'domicilio' ? ' sel' : '') + '" data-tipo="domicilio"><span class="e">🛵</span><span><b>' + t.deliv + '</b><small>' + t.howD + ' · +' + pr + (domTxt() ? ' · ' + domTxt() : '') + '</small></span></button>' +
      '<button type="button" class="pd-op' + (ELEGIDO && tipo === 'recoger' ? ' sel' : '') + '" data-tipo="recoger"><span class="e">🛍️</span><span><b>' + t.pick + '</b><small>' + t.howP + '</small></span></button></div>';
  }
  /* ---- Nota de un producto ---- */
  var NOTA = null;
  function renderNota() {
    var t = L(), q = cart[NOTA.k] || 1, l = lines().filter(function (x) { return x.key === NOTA.k; })[0];
    return '<button type="button" class="pd-x" data-nclose="1" aria-label="×">×</button><h3>' + t.notaT + ' ' + esc(l ? nombreLinea(l).n : '') + '</h3><p class="pd-nh">' + t.notaH + '</p>' +
      '<textarea class="pd-ntxt" maxlength="80" rows="2">' + esc(NOTA.txt) + '</textarea>' +
      '<p class="pd-nchips">' + t.notaX.map(function (c, i) { return '<button type="button" data-nchip="' + i + '">' + esc(c) + '</button>'; }).join('') + '</p>' +
      (q > 1 ? '<p class="pd-ncu"><span>' + fmt(t.notaCu, { n: q }) + '</span><span class="pd-q"><button type="button" data-nm="-1">−</button><span>' + NOTA.n + '</span><button type="button" data-nm="1">+</button></span></p>' : '') +
      '<button type="button" class="btn btn-a pd-nsave" data-nsave="1">' + t.notaG + '</button>' +
      (keyNota(NOTA.k) ? '<button type="button" class="pd-back" data-nquit="1">' + t.notaQ + '</button>' : '');
  }
  function guardarNota(txt) {
    var k = NOTA.k, q = cart[k] || 0, n = Math.max(1, Math.min(q, NOTA.n)), base = keyBase(k);
    txt = String(txt || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    var nk = txt ? base + NSEP + encodeURIComponent(txt) : base;
    if (nk !== k && q) { cart[k] = q - n; if (cart[k] <= 0) delete cart[k]; cart[nk] = (cart[nk] || 0) + n; save(); }
    NOTA = null; render();
  }
  /* ---- Paso 3: confirmación antes de enviar ---- */
  var PEND = null;
  function renderConfirm() {
    var t = L(), d = PEND, notaDe = function (i) { return (i.x || []).filter(function (x) { return x.nt; }).map(function (x) { return x.n.replace(/^Nota:\s*/, ''); })[0]; };
    var its = d.items.map(function (i) { var nt = notaDe(i), ex = (i.x || []).filter(function (x) { return !x.nt; }); return '<div class="pd-cr"><span>' + i.q + ' × ' + esc(i.n) + (ex.length ? '<small>' + esc(ex.map(function (x) { return x.n; }).join(', ')) + '</small>' : '') + (nt ? '<span class="pd-nt">✏️ ' + esc(nt) + '</span>' : '') + '</span><b>' + eur2(i.p * i.q) + '</b></div>'; }).join('');
    var pago = d.tipo === 'domicilio' ? (d.pago === 'tarjeta' ? '💳 ' + t.cfCard : '💶 ' + fmt(t.cfCash, { c: eur2(d.cambio || d.total), v: eur2(Math.max(0, (d.cambio || d.total) - d.total)) })) : t.cfPick;
    return '<button type="button" class="pd-x" data-close="1" aria-label="×">×</button>' + pasoHd('confirm') + '<h3>' + t.cfT + '</h3><p class="pd-nh">' + t.cfS + '</p>' +
      '<div class="pd-cbox"><h4>' + t.cfE + '<button type="button" data-back="' + (soloUno() ? 'datos' : 'entrega') + '">' + t.chg + '</button></h4><p>' + (d.tipo === 'domicilio' ? '🛵 <b>' + t.deliv + '</b>' : '🛍️ <b>' + t.pick + '</b>') + ' · ' + esc(d.hora === 'Lo antes posible' ? t.asap : d.hora) + '</p>' + (d.dir ? '<p>' + esc(d.dir) + '</p>' : '') + '<p>' + esc(d.nombre) + ' · ' + esc(d.tel) + '</p>' + (d.email ? '<p>' + esc(d.email) + '</p>' : '') + '</div>' +
      '<div class="pd-cbox"><h4>' + t.cfP + '<button type="button" data-back="pedido">' + t.chg + '</button></h4>' + its + (d.envio ? '<div class="pd-cr pd-mu"><span>' + t.ship + '</span><b>' + eur2(d.envio) + '</b></div>' : '') + '<div class="pd-cr pd-ctot"><span>Total</span><b>' + eur2(d.total) + '</b></div></div>' +
      '<div class="pd-cbox"><h4>' + t.cfPay + '<button type="button" data-back="hora">' + t.chg + '</button></h4><p>' + pago + '</p></div>' +
      (d.nota ? '<div class="pd-cbox"><h4>' + t.cfN + '</h4><p>' + esc(d.nota) + '</p></div>' : '') +
      '<p class="pd-err" role="alert" hidden></p><button type="button" class="btn btn-a pd-send" data-confirm="1">' + t.cfOk + '</button><button type="button" class="pd-back" data-back="1">' + t.cfBack + '</button>';
  }
  function enviar() {
    var t = L(), d = PEND, err = box.querySelector('.pd-err'), b = box.querySelector('[data-confirm]');
    var id = FB.id(20); b.disabled = true; b.textContent = t.sending;
    /* Si el servidor aún no admite el campo «pago», se manda dentro de la nota para que no se pierda el pedido */
    var crear = function () { return FB.createWithTime('pedidos', id, d).catch(function (e) { var d2 = {}; if (!d.pago) throw e; Object.keys(d).forEach(function (k) { if (k !== 'pago' && k !== 'cambio') d2[k] = d[k]; }); d2.nota = ('[Pago: ' + d.pago + (d.cambio ? ', paga con ' + d.cambio.toFixed(2) + ' €' : '') + '] ' + (d.nota || '')).trim().slice(0, 300); return FB.createWithTime('pedidos', id, d2); }); };
    crear().then(function () {
      LAST = { id: id, codigo: d.codigo, estado: 'nuevo' }; try { localStorage.setItem('ds-ultimo', JSON.stringify(LAST)); } catch (e) { }
      cart = {}; save(); PEND = null; ELEGIDO = false; PASO = 'pedido'; view = 'ok'; render(); setTimeout(poll, 15000); box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }).catch(function () { err.textContent = t.err; err.hidden = false; b.disabled = false; b.textContent = t.cfOk; });
  }
  function horas() {
    var t = L(), n = canaryNow(), dom = tipo === 'domicilio' && domHoy() !== null, out = dom && !domAhora() ? [] : [t.asap], h = dom ? domHoy() : (TIENDA.horario || {})[String(n.dow)] || '';
    h.split(',').forEach(function (r) { var m = r.trim().match(/(\d+):(\d+)-(\d+):(\d+)/); if (!m) return; for (var x = +m[1] * 60 + +m[2]; x <= +m[3] * 60 + +m[4] - 15; x += 15) if (x > n.min + 25) out.push(String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0')); });
    return out;
  }
  var FORM = {};
  function keepForm() { var fm = box.querySelector('.pd-form'); if (!fm) return; ['nombre', 'tel', 'email', 'dir', 'bloque', 'piso', 'nota', 'hora'].forEach(function (k) { if (fm[k]) FORM[k] = fm[k].value; }); if (fm.pago) FORM.pago = fm.pago.value; if (fm.cambio) FORM.cambio = fm.cambio.value; try { localStorage.setItem('ds-datos', JSON.stringify({ nombre: FORM.nombre, tel: FORM.tel, email: FORM.email, dir: FORM.dir, bloque: FORM.bloque, piso: FORM.piso })); } catch (e) { } }
  try { var dd = JSON.parse(localStorage.getItem('ds-datos') || '{}'); FORM.nombre = dd.nombre; FORM.tel = dd.tel; FORM.email = dd.email; FORM.dir = dd.dir; FORM.bloque = dd.bloque; FORM.piso = dd.piso; } catch (e) { }
  var LAST = null;
  function renderOk() {
    var t = L();
    box.innerHTML = '<div class="pd-ok"><h3>' + t.okT + '</h3><p>' + t.okP + '</p><p class="pd-code">' + esc(LAST.codigo) + '</p><p>' + t.okN + '</p><p class="pd-st"><b>' + t.stT + ':</b> <span>' + (t.st[LAST.estado] || t.st.nuevo) + '</span></p>' + cuentaHtml() + '<button type="button" class="btn btn-o" data-new="1">' + t.new + '</button></div>';
  }
  function cuentaHtml() {
    var t = L();
    if (LAST.estado === 'nuevo' || !LAST.estado) return '<p class="pd-cd-w">' + t.cdW + '</p>';
    if (LAST.estado !== 'aceptado' || !LAST.listoA) return '';
    var fin = new Date(LAST.listoA), h = fin.toLocaleTimeString('es-ES', { timeZone: 'Atlantic/Canary', hour: '2-digit', minute: '2-digit' });
    return '<div class="pd-cd" data-fin="' + fin.getTime() + '"><span>' + t.cdT + '</span><b class="pd-cd-n">--:--</b><small>' + fmt(t.cdA, { h: h }) + '</small></div>';
  }
  function tictac() {
    var el = box.querySelector('.pd-cd'); if (el) { var ms = +el.dataset.fin - Date.now(), n = el.querySelector('.pd-cd-n');
      if (ms <= 0) { n.textContent = '0:00'; el.querySelector('span').textContent = L().cdD; }
      else { var m = Math.floor(ms / 60000), sg = Math.floor(ms % 60000 / 1000); n.textContent = m + ':' + String(sg).padStart(2, '0'); } }
  }
  setInterval(tictac, 1000);
  function poll() {
    if (view !== 'ok' || !LAST) return;
    FB.get('pedidos/' + LAST.id).then(function (d) { if (d.estado && (d.estado !== LAST.estado || d.listoA !== LAST.listoA)) { LAST.estado = d.estado; LAST.listoA = d.listoA; LAST.codigo = d.codigo || LAST.codigo; try { localStorage.setItem('ds-ultimo', JSON.stringify(LAST)); } catch (e) { } renderOk(); tictac(); } }).catch(function () { }).then(function () { if (view === 'ok' && LAST.estado !== 'entregado' && LAST.estado !== 'cancelado') setTimeout(poll, 10000); });
  }
  /* Busca en el mapa la dirección escrita a mano y comprueba si se reparte allí.
     Si no se encuentra: con zona o distancia limitada no se deja pedir a domicilio (POS queda vacío); sin límites, sale igual */
  function geoDir(v) {
    var t = L();
    return GEO.buscar(v).catch(function () { return null; }).then(function (g) {
      if (!g) { POS = GEO.limita(TIENDA) ? null : { manual: true }; GEOMSG = t.geoNo; return; }
      POS = g; var z = GEO.zona(g, TIENDA), d = String(g.txt || '').split(',').slice(0, 3).join(',');
      GEOMSG = z === 'lejos' ? fmt(t.geoFar, { k: g.km, r: TIENDA.radioKm }) : z === 'cono' ? t.geoCone : fmt(t.geoFound, { d: d });
    });
  }
  function send(fm) {
    var t = L(), tt = totals(), err = fm.querySelector('.pd-err');
    var d = { nombre: fm.nombre.value.trim(), tel: fm.tel.value.trim(), tipo: tipo, nota: (fm.nota.value || '').trim(), hora: fm.hora.value === t.asap ? 'Lo antes posible' : fm.hora.value };
    if (tipo === 'domicilio') { var bq = (fm.bloque && fm.bloque.value || '').trim(), ps = (fm.piso && fm.piso.value || '').trim(); d.dir = (fm.dir.value || '').trim(); if (d.dir.length >= 5) d.dir = [d.dir, bq ? t.bloqueT + ' ' + bq : '', ps ? t.pisoT + ' ' + ps : ''].filter(function (x) { return x; }).join(', ').slice(0, 200); }
    var em = (fm.email && fm.email.value || '').trim(); if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) d.email = em.slice(0, 100);
    if (!d.nombre || d.tel.replace(/\D/g, '').length < 6 || (tipo === 'domicilio' && (!d.dir || d.dir.length < 5))) { err.textContent = t.req; err.hidden = false; return; }
    if (tipo === 'domicilio') {
      d.pago = fm.pago ? fm.pago.value : ''; if (d.pago !== 'efectivo' && d.pago !== 'tarjeta') { err.textContent = t.payReq; err.hidden = false; return; }
      if (d.pago === 'efectivo') { var cv = parseFloat(String(fm.cambio && fm.cambio.value || '').replace(',', '.').replace(/[^0-9.]/g, '')); if (!(cv >= tt.real) || cv > 1000) { err.textContent = t.cashReq; err.hidden = false; if (fm.cambio) fm.cambio.focus(); return; } d.cambio = Math.round(cv * 100) / 100; }
    }
    if (tipo === 'domicilio') {
      /* Dirección escrita a mano: se busca en el mapa para comprobar la zona; si no se encuentra, el pedido sale igual con la dirección escrita */
      if (!POS) { var bs = fm.querySelector('.pd-send'); bs.disabled = true; bs.textContent = t.geoWait; geoDir((fm.dir.value || '').trim()).then(function () { if (!POS) { keepForm(); render(); var e1 = box.querySelector('.pd-err'); if (e1) { e1.textContent = t.geoNo; e1.hidden = false; } return; } var nt = totals(); if (nt.env !== tt.env) { keepForm(); render(); var e2 = box.querySelector('.pd-err'); if (e2) { e2.textContent = fmt(t.shipChg, { e: eur2(nt.env) }); e2.hidden = false; } return; } bs.disabled = false; bs.textContent = t.send + ' · ' + eur2(tt.real); send(fm); }); return; }
      var z = POS.manual ? 'ok' : GEO.zona(POS, TIENDA); if (z !== 'ok') { GEOMSG = z === 'lejos' ? fmt(t.geoFar, { k: POS.km, r: TIENDA.radioKm }) : t.geoCone; err.textContent = GEOMSG; err.hidden = false; return; }
    }
    if (tipo === 'domicilio' && POS && POS.lat != null) { d.lat = POS.lat; d.lng = POS.lng; d.km = POS.km; d.cono = GEO.cono(POS.lat, POS.lng); }
    d.items = tt.ls.map(function (l) { var nl = nombreLinea(l), o = { id: l.id, n: nl.n, q: l.q, p: l.p }; if (nl.x.length) o.x = nl.x.map(function (e) { return { n: e.n, p: e.p }; }); if (l.nota) (o.x = o.x || []).push({ n: 'Nota: ' + l.nota, p: 0, nt: 1 }); return o; });
    d.subtotal = tt.sub; d.descuento = tt.d; d.envio = tt.env;
    /* La bolsa va como una línea más del pedido (sale en la tablet, el ticket y el correo) */
    if (tt.bol) { d.items.push({ id: 'bolsa', n: 'Bolsa', q: 1, p: tt.bol }); d.subtotal = Math.round((tt.sub + tt.bol) * 100) / 100; } d.total = tt.real; d.estado = 'nuevo'; d.lang = lang();
    d.codigo = FB.id(4).toUpperCase().replace(/[^A-Z0-9]/g, 'X');
    PEND = d; view = 'confirm'; render(); var dr = box.querySelector('.pd-dr-in'); if (dr) dr.scrollTop = 0;
  }
  box.addEventListener('click', function (ev) {
    var el = ev.target.closest('button'); if (!el) return;
    if (el.dataset.tipo) { keepForm(); tipo = el.dataset.tipo; ELEGIDO = true; render(); return; }
    if (el.dataset.paso) { if (+el.dataset.paso < 0) { keepForm(); irPaso(-1); } else siguiente(); return; }
    if (el.dataset.tipoc) { keepForm(); ELEGIDO = false; render(); return; }
    if (el.dataset.nota) { keepForm(); var nk0 = el.dataset.nota; NOTA = { k: nk0, txt: keyNota(nk0), n: keyNota(nk0) ? cart[nk0] || 1 : 1 }; render(); var ta = box.querySelector('.pd-ntxt'); if (ta) ta.focus(); return; }
    if (el.dataset.nchip != null) { var ta2 = box.querySelector('.pd-ntxt'), es0 = T.es.notaX[+el.dataset.nchip]; NOTA.txt = ta2.value.trim() ? ta2.value.trim().replace(/[,.]$/, '') + ', ' + es0.toLowerCase() : es0; ta2.value = NOTA.txt; return; }
    if (el.dataset.nm) { NOTA.txt = box.querySelector('.pd-ntxt').value; NOTA.n = Math.max(1, Math.min(cart[NOTA.k] || 1, NOTA.n + +el.dataset.nm)); render(); return; }
    if (el.dataset.nsave) { guardarNota(box.querySelector('.pd-ntxt').value); return; }
    if (el.dataset.nquit) { NOTA.n = cart[NOTA.k] || 1; guardarNota(''); return; }
    if (el.dataset.nclose) { NOTA = null; render(); return; }
    if (el.dataset.confirm) { enviar(); return; }
    if (el.dataset.back) { view = 'cart'; if (el.dataset.back !== '1') PASO = el.dataset.back; render(); var dr0 = box.querySelector('.pd-dr-in'); if (dr0) dr0.scrollTop = 0; return; }
    if (el.dataset.c) { cat = el.dataset.c; render(); return; }
    if (el.dataset.o) { abrirOpt(el.dataset.o); return; }
    if (el.dataset.oclose) { OPT = null; render(); if (view !== 'cart') document.body.classList.remove('pd-lock'); return; }
    if (el.dataset.oadd) {
      var it2 = findItem(OPT.id), falta = EXT.de(CARTA, it2).filter(function (g) { return g.min > 0 && (OPT.sel[g.id] || []).length < g.min; })[0];
      if (falta) { var er = box.querySelector('.pd-opt .pd-err'); er.textContent = fmt(L().optMiss, { g: tx(falta.n) }); er.hidden = false; return; }
      var ks = EXT.key(OPT.id, optSel().sort()); cart[ks] = (cart[ks] || 0) + 1; save(); OPT = null; render(); document.body.classList.remove('pd-lock'); return;
    }
    if (el.dataset.a) { keepForm(); cart[el.dataset.a] = (cart[el.dataset.a] || 0) + 1; save(); render(); return; }
    if (el.dataset.m) { keepForm(); cart[el.dataset.m] = Math.max(0, (cart[el.dataset.m] || 0) - 1); if (!cart[el.dataset.m]) delete cart[el.dataset.m]; save(); render(); return; }
    if (el.dataset.gps) {
      var t = L(), sp = el.nextElementSibling; sp.textContent = t.geoWait; keepForm();
      GEO.gps().then(function (g) { POS = g; var z = GEO.zona(g, TIENDA); GEOMSG = z === 'lejos' ? fmt(t.geoFar, { k: g.km, r: TIENDA.radioKm }) : z === 'cono' ? t.geoCone : fmt(t.geoOk, { k: g.km }); render();
          return GEO.inversa(g.lat, g.lng).then(function (dir) { if (!dir || POS !== g) return; var inp = box.querySelector('.pd-form [name=dir]'); FORM.dir = dir; if (inp) { inp.value = FORM.dir; inp.focus(); try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) { } } keepForm(); }); })
        .catch(function () { GEOMSG = t.geoDen; render(); });
      return;
    }
    if (el.dataset.open) { view = 'cart'; render(); document.body.classList.add('pd-lock'); return; }
    if (el.dataset.close) { keepForm(); view = 'menu'; render(); document.body.classList.remove('pd-lock'); return; }
    if (el.dataset.new) { view = 'menu'; LAST = null; try { localStorage.removeItem('ds-ultimo'); } catch (e) { } render(); return; }
  });
  box.addEventListener('change', function (ev) {
    if (ev.target.name === 'tipo') { keepForm(); tipo = ev.target.value; render(); return; }
    if (ev.target.name === 'dir' && tipo === 'domicilio' && !POS && ev.target.value.trim().length >= 5) { var v = ev.target.value.trim(), gs = box.querySelector('.pd-geo span'); if (gs) gs.textContent = L().geoWait; geoDir(v).then(function () { var inp = box.querySelector('.pd-form [name=dir]'); if (!inp || inp.value.trim() !== v) return; var foco = document.activeElement && document.activeElement.name; keepForm(); render(); if (foco) { var f2 = box.querySelector('.pd-form [name=' + foco + ']'); if (f2) f2.focus(); } }); return; }
    if (ev.target.name === 'pago') { keepForm(); FORM.pago = ev.target.value; render(); var ci = box.querySelector('.pd-form [name=cambio]'); if (ci) ci.focus(); return; }
    var gid = ev.target.dataset && ev.target.dataset.g; if (gid && OPT) {
      var g = EXT.grupo(CARTA, gid), cur = OPT.sel[gid] || [], v = ev.target.value;
      if (g.max === 1) cur = ev.target.checked ? [v] : [];
      else if (ev.target.checked) { if (g.max > 1 && cur.length >= g.max) { ev.target.checked = false; return; } cur = cur.concat([v]); }
      else cur = cur.filter(function (x) { return x !== v; });
      OPT.sel[gid] = cur; var pp = box.querySelector('.pd-op'); if (pp) pp.textContent = eur2(optPrecio());
    }
  });
  box.addEventListener('input', function (ev) {
    if (ev.target.name === 'dir' && POS && !POS.gps) { POS = null; GEOMSG = ''; var gs = box.querySelector('.pd-geo span'); if (gs) gs.textContent = ''; } if (ev.target.classList.contains('cat-search')) { q = ev.target.value; var pos = ev.target.selectionStart; render(); var s = box.querySelector('.cat-search'); s.focus(); try { s.setSelectionRange(pos, pos); } catch (e) { } } });
  box.addEventListener('submit', function (ev) { ev.preventDefault(); keepForm(); if (PASO !== 'hora') { siguiente(); return; } send(ev.target); });
  box.addEventListener('click', function (ev) { if (ev.target.classList.contains('pd-opt')) { OPT = null; NOTA = null; render(); if (view !== 'cart') document.body.classList.remove('pd-lock'); return; } if (ev.target.classList.contains('pd-dr')) { keepForm(); view = 'menu'; render(); document.body.classList.remove('pd-lock'); } });
  document.addEventListener('yry-lang', function () { keepForm(); render(); });
  /* Textos de envío y descuento de la portada y de «Cómo funciona»: salen de lo que el dueño pone en la app */
  var TXT = {
    es: { envB: 'A domicilio: envío {e}', envG: 'Envío a domicilio gratis', envC: 'Envío {e}', envCG: 'Envío gratis', min: 'pedido mínimo {m}', descB: '{p} % de descuento desde {m}', descB0: '{p} % de descuento online', descT: '{p} % de descuento', descC: 'En todos los pedidos online desde {m}. Se aplica solo.', descC0: 'En todos los pedidos online. Se aplica solo.' },
    en: { envB: 'Delivery: {e}', envG: 'Free delivery', envC: 'Delivery {e}', envCG: 'Free delivery', min: 'minimum order {m}', descB: '{p}% off from {m}', descB0: '{p}% off online', descT: '{p}% off', descC: 'On every online order from {m}. Applied automatically.', descC0: 'On every online order. Applied automatically.' },
    fr: { envB: 'Livraison : {e}', envG: 'Livraison gratuite', envC: 'Livraison {e}', envCG: 'Livraison gratuite', min: 'minimum {m}', descB: '{p} % de remise dès {m}', descB0: '{p} % de remise en ligne', descT: '{p} % de remise', descC: 'Sur toutes les commandes en ligne dès {m}. Appliquée automatiquement.', descC0: 'Sur toutes les commandes en ligne. Appliquée automatiquement.' },
    de: { envB: 'Lieferung: {e}', envG: 'Kostenlose Lieferung', envC: 'Lieferung {e}', envCG: 'Kostenlose Lieferung', min: 'Mindestbestellwert {m}', descB: '{p} % Rabatt ab {m}', descB0: '{p} % Rabatt online', descT: '{p} % Rabatt', descC: 'Auf alle Online-Bestellungen ab {m}. Wird automatisch abgezogen.', descC0: 'Auf alle Online-Bestellungen. Wird automatisch abgezogen.' }
  };
  function eurS(n) { n = Math.round(+n * 100) / 100; return (n % 1 ? n.toFixed(2).replace('.', ',') : String(n)) + ' €'; }
  function pctS(n) { return String(Math.round(+n * 100) / 100).replace('.', ','); }
  function pintarTienda() {
    var T = TXT[lang()] || TXT.es, f = function (x, o) { return x.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); };
    var dom = TIENDA.domicilio !== false, env = envioMin(), min = +TIENDA.minimo || 0, dp = +TIENDA.descPct || 0, dm = +TIENDA.descMin || 0;
    var o = { e: (dosPrecios() ? ({ es: 'desde ', en: 'from ', fr: 'dès ', de: 'ab ' }[lang()] || 'desde ') : '') + eurS(env), m: eurS(min) };
    [].forEach.call(document.querySelectorAll('[data-tienda="envio"]'), function (el) {
      el.style.display = dom ? '' : 'none'; if (!dom) return;
      if (el.tagName === 'LI') { el.querySelector('.tt').textContent = env ? f(T.envB, o) : T.envG; return; }
      var p = el.querySelector('p'); if (p) p.textContent = (env ? f(T.envC, o) : T.envCG) + (min ? ' · ' + f(T.min, o) : '') + '.';
    });
    var od = { p: pctS(dp), m: eurS(dm) };
    [].forEach.call(document.querySelectorAll('[data-tienda="desc"]'), function (el) {
      el.style.display = dp > 0 ? '' : 'none'; if (!(dp > 0)) return;
      if (el.tagName === 'LI') { el.querySelector('.tt').textContent = f(dm ? T.descB : T.descB0, od); return; }
      var h = el.querySelector('h3'), p = el.querySelector('p'); if (h) h.textContent = f(T.descT, od); if (p) p.textContent = f(dm ? T.descC : T.descC0, od);
    });
  }
  document.addEventListener('yry-lang', function () { setTimeout(pintarTienda, 0); });

  if (!VER) try { var u = JSON.parse(localStorage.getItem('ds-ultimo') || 'null'); if (u && u.id) { LAST = u; view = 'ok'; setTimeout(poll, 500); } } catch (e) { }
  if (!VER) try { var qp = new URLSearchParams(location.search).get('pedido'); if (qp && /^[A-Za-z0-9]{10,30}$/.test(qp)) { LAST = { id: qp, codigo: '…', estado: 'nuevo' }; view = 'ok'; setTimeout(function () { poll(); var pe = document.getElementById('pedir'); if (pe) pe.scrollIntoView(); }, 300); } } catch (e) { }
  render();
  Promise.all([FB.get('config/carta').catch(function () { return null; }), FB.get('config/tienda').catch(function () { return null; })]).then(function (r) {
    if (r[1]) for (var k in r[1]) TIENDA[k] = r[1][k];
    TIENDA.descPct = 0; /* Donde Sarah no hace descuento online */
    if (r[0] && r[0].cats) {
      var C0 = r[0];
      if ((C0.cambios || []).indexOf(CARTA_NUEVA_ID) < 0) { try { C0 = cartaNueva(C0, JSON.parse(document.getElementById('carta-base').textContent)); } catch (e) { } }
      if ((C0.cambios || []).indexOf(BEBIDAS_ID) < 0) { try { C0 = bebidasNuevas(C0); } catch (e) { } }
      if ((C0.cambios || []).indexOf(COPAS_ID) < 0) { try { C0 = copasNuevas(C0); } catch (e) { } }
      if ((C0.cambios || []).indexOf(AJUSTE_ID) < 0) { try { C0 = ajusteBebidas(C0); } catch (e) { } }
      if ((C0.cambios || []).indexOf(SINPRECIO_ID) < 0) { try { C0 = quitarSinPrecio(C0); } catch (e) { } }
      CARTA = C0; EXT.aplicar(CARTA, EXBASE); MIG.racion(CARTA);
    }
    conIgic(CARTA);
    render(); pintarTienda();
  });
})();

/* Sección «Fotos» de la web: el dueño quita, añade y ordena las fotos desde la app de gestión (config/galeria). */
(function () {
  var box = document.querySelector('#fotos .gls'); if (!box || typeof FB === 'undefined' || typeof FOTO === 'undefined') return;
  var im0 = box.querySelector('img'), W = im0 ? im0.getAttribute('width') : 600, Hh = im0 ? im0.getAttribute('height') : 600, G = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tx(t) { if (!t) return ''; if (typeof t === 'string') return t; var l = window.YRY_LANG || 'es'; return t[l] || t.es || ''; }
  function pintar() {
    var sec = box.closest('section'); if (sec) sec.hidden = !G.length;
    box.innerHTML = G.map(function (f) {
      var t = tx(f.t), src = FOTO.es(f.img) ? 'data-foto="' + esc(f.img) + '" src="data:image/gif;base64,R0lGODlhAQABAAAAACw="' : 'src="' + esc(f.img) + '"';
      return '<figure class="gl"><img ' + src + ' alt="' + esc(t || 'Foto') + '" width="' + W + '" height="' + Hh + '" loading="lazy" decoding="async">' + (t ? '<figcaption>' + esc(t) + '</figcaption>' : '') + '</figure>';
    }).join('');
    FOTO.pintar(box);
  }
  FB.get('config/galeria').then(function (g) { if (g && Array.isArray(g.fotos)) { G = g.fotos; pintar(); } }).catch(function () { });
  document.addEventListener('yry-lang', function () { if (G) pintar(); });
})();
