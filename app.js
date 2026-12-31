'use strict';
{
/* ---------- utilidades ---------- */
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P = {
 casa:'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', lista:'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01', tablero:'M4 4h4v16H4zM10 4h4v11h-4zM16 4h4v7h-4z',
 carpeta:'M3 6a1 1 0 0 1 1-1h5l2 3h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z', foco:'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z', mas:'M12 5v14M5 12h14', buscar:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
 estrella:'M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z', ok:'M5 12l5 5L19 7', x:'M6 6l12 12M18 6L6 18', lapiz:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', bote:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
 fecha:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', tag:'M3 4h8l10 10-7 7L3 11zM7.500 8.500h.01', meta:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12h.01', maletin:'M3 8h18v12H3zM9 8V4h6v4M3 13h18', corazon:'M12 20C5 15 3 12 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 12 19 15 12 20z',
 libro:'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14', cartera:'M4 6h14v3M4 6v13h16V9H4M16 14h.01', gente:'M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 20c0-4 2-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6', avion:'M3 13l18-9-6 17-4-7zM11 14l10-10', hoja:'M5 19C4 9 10 4 20 4c0 10-5 16-13 14M5 20c2-6 5-9 10-11',
 carro:'M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01', llave:'M15 4a5 5 0 0 0-5 7l-7 7 3 3 7-7a5 5 0 0 0 7-6l-3 3-3-3 3-3a5 5 0 0 0-2-1z', musica:'M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z', baja:'M12 4v11M7 11l5 5 5-5M4 20h16', sube:'M12 16V5M7 9l5-5 5 5M4 20h16', flecha:'M19 12H5M11 6l-6 6 6 6', pasos:'M4 7l2 2 3-4M4 17l2 2 3-4M13 7h7M13 17h7', pin:'M9 3h6l-1 7 4 4H6l4-4zM12 14v7'};
for (const k in P) P[k] = P[k].replace(/(\.\d)00/g, '$1');
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || P.tag}"/></svg>`;
const BLUES = ['#3a3a3a','#6b6b69','#8a5a00','#2f5a45','#7a2f1a','#41586e','#a3441f','#7d7468'];
const CICONS = ['casa','maletin','corazon','libro','cartera','gente','avion','hoja','carro','llave','musica','foco','meta','tag'];
const PRI = {3:'Pisco',2:'Bebida'};
const BASECOLS = [{id:'algun',n:'Algún día'},{id:'porhacer',n:'Por hacer'},{id:'marcha',n:'En marcha'}];
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
const pad = n => String(n).padStart(2,'0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate());
const plus = n => { const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+n); return iso(d); };
const dayDiff = s => { const [y,m,d] = s.split('-').map(Number); const t = new Date(); return Math.round((Date.UTC(y,m-1,d) - Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5); };
const fdate = s => { const n = dayDiff(s), [y,m,d] = s.split('-').map(Number), D = new Date(y,m-1,d);
 const f = D.toLocaleDateString('es',{weekday:n>0&&n<8?'long':undefined,day:'numeric',month:'short',year:y!==new Date().getFullYear()&&Math.abs(n)>60?'numeric':undefined});
 return n===0?'Hoy':n===1?'Mañana':n===-1?'Era para ayer':n<0?'Era para el '+f:f; };
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cnt = (n,a,b) => n + ' ' + (n===1?a:b);

/* ---------- datos: un documento por elemento, en el espacio privado de cada persona ---------- */
let base = new Map(), S = new Map(), col = null, ready = false, live = false, offline = false;
const Q = new Map(), fly = new Map(), failed = new Set();
const merge = (a,b) => !a ? b : b.op!=='update' ? b : a.op==='delete' ? a : {op:a.op, data:{...a.data,...b.data}};
const lay = (m,id,j) => { if (j.op==='delete') m.delete(id); else if (j.op==='set') m.set(id,j.data); else if (m.has(id)) m.set(id,{...m.get(id),...j.data}); };
const rebuild = () => { S = new Map(base); for (const [id,j] of fly) lay(S,id,j); for (const [id,j] of Q) lay(S,id,j); };
const send = (id,j) => { const r = col.doc(id); return j.op==='delete' ? r.delete() : j.op==='set' ? r.set(j.data) : r.update(j.data); };
const wait = ms => new Promise(r => setTimeout(r,ms));
async function pump(id) {
 if (!col || fly.has(id)) return;
 const j = Q.get(id); if (!j) return;
 Q.delete(id); fly.set(id,j);
 let good = false;
 try { await send(id,j); good = true; } catch (e) {
  try {
   if (e?.code==='invalid_argument' && j.op==='update' && S.has(id)) { await send(id,{op:'set',data:S.get(id)}); good = true; }
   else if (e?.code==='unavailable' || e?.code==='resource_exhausted') { await wait(1200 + Math.random()*1200); await send(id,j); good = true; }
  } catch {}
 }
 fly.delete(id);
 if (good) { lay(base,id,j); failed.delete(id); rebuild(); note(); pump(id); }
 else { const later = Q.get(id); Q.set(id, later ? merge(j,later) : j); failed.add(id); rebuild(); note(); }
}
/* cambios agrupados, con deshacer: {id,set} | {id,patch} | {id,del:1} */
function tx(list, msg) {
 const inv = list.map(c => { const b = S.get(c.id);
  return c.set ? (b ? {id:c.id,set:b} : {id:c.id,del:1}) : c.del ? {id:c.id,set:b} : {id:c.id,patch:Object.fromEntries(Object.keys(c.patch).map(k => [k, b?.[k] ?? null]))}; }).filter(c => c.set || c.del || c.patch).reverse();
 for (const c of list) {
  if (!c.set && !S.has(c.id)) continue;
  const j = c.set ? {op:'set',data:c.set} : c.del ? {op:'delete'} : {op:'update',data:c.patch};
  Q.set(c.id, merge(Q.get(c.id), j)); lay(S,c.id,j);
 }
 for (const c of list) pump(c.id);
 render();
 if (msg) toast(msg, 'Deshacer', () => tx(inv));
}
function note(extra) {
 const n = $('note'); let h = '';
 if (offline) h = '<span>Aquí no puedo guardar tus cambios. Puedes probar la app, pero lo que escribas se perderá al cerrarla.</span>';
 else if (failed.size) h = `<span>${cnt(failed.size,'cambio sin guardar','cambios sin guardar')}. Mantén esta página abierta.</span><button data-a="retry">Reintentar</button>`;
 else if (extra) h = `<span>${extra}</span>`;
 n.innerHTML = h; n.hidden = !h;
}
/* Fuera de Claude (web propia, pantalla de inicio) los datos viven en este dispositivo */
const LOCAL = !window.claude?.use, KEY = 'piscolab-datos';
function localCol() {
 const read = () => JSON.parse(localStorage.getItem(KEY) || '{}');
 const write = f => { const m = read(); f(m); try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { throw {code:'quota_exceeded'}; } };
 read(); localStorage.setItem(KEY+'-ok','1');
 return {
  doc: id => ({set: async d => write(m => { m[id] = d; }), update: async d => write(m => { if (!m[id]) throw {code:'invalid_argument'}; m[id] = {...m[id],...d}; }), delete: async () => write(m => { delete m[id]; })}),
  onSnapshot: next => { const fire = () => next({docs:Object.entries(read()).map(([id,d]) => ({id,data:() => d})),metadata:{fromCache:false}}); fire(); addEventListener('storage', e => { if (e.key===KEY) fire(); }); }
 };
}
async function connect() {
 const slow = setTimeout(() => note('Está tardando más de lo normal en llegar a tus datos guardados. Sigo intentándolo.'), 10000);
 let db = null, id = null;
 if (LOCAL) { try { col = localCol(); navigator.storage?.persist?.().catch(() => {}); } catch {} }
 else try { const [d,u] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); db = d; id = u ? await u.id() : null; } catch {}
 if (!col && (!db || !id)) { clearTimeout(slow); offline = true; ready = live = true; note(); render(); return; }
 col ||= db.collection('data/users/' + id);
 for (const k of [...Q.keys()]) pump(k);
 col.onSnapshot(s => {
  base = new Map(s.docs.map(d => [d.id, d.data()]));
  if (!s.metadata.fromCache) { live = true; clearTimeout(slow); note(); }
  if (live || base.size) ready = true;
  rebuild(); render(true);
 }, () => { clearTimeout(slow); ready = true; note('Se perdió la conexión con tus datos guardados. Vuelve a abrir la página para seguir.'); render(true); });
}

/* ---------- consultas ---------- */
const all = k => [...S].filter(([,d]) => d.kind===k).map(([id,d]) => ({...d,id}));
const byO = (a,b) => (b.o||0)-(a.o||0);
const cols = () => S.get('config')?.cols?.length ? S.get('config').cols : BASECOLS;
const stOf = i => i.st==='hecho' ? 'hecho' : cols().some(c => c.id===i.st) ? i.st : (cols().find(c => c.id==='porhacer') || cols()[0]).id;
const items = () => all('item').sort(byO);
const cats = () => all('cat').sort((a,b) => (a.o||0)-(b.o||0));
const projs = () => all('proj').sort(byO);
const catOf = i => S.get(i.cat)?.kind==='cat' ? S.get(i.cat) : null;
const projOf = i => S.get(i.proj)?.kind==='proj' ? S.get(i.proj) : null;
const isDone = i => i.st==='hecho';
const inProj = p => { const kids = p.tipo==='objetivo' ? projs().filter(x => x.goal===p.id).map(x => x.id) : []; return items().filter(i => i.proj===p.id || kids.includes(i.proj)); };
const prog = p => { const l = inProj(p), d = l.filter(isDone).length; return {n:l.length,d,p:p.estado==='listo'?100:l.length?Math.round(d/l.length*100):0}; };

/* ---------- estado de la vista ---------- */
const VIEWS = {inicio:['Inicio','casa'],tareas:['Tareas','lista'],tablero:['Tablero','tablero'],proyectos:['Proyectos','carpeta'],ideas:['Ideas','foco']};
let V = 'inicio', PID = null, q = '', nth = 0, more = 15;
const F = {cat:'',pri:'',done:false,lby:'estado',bby:'estado',tipo:'proyecto'};
try { Object.assign(F, JSON.parse(localStorage.getItem('piscolab-vista') || '{}')); } catch {}
if (F.pri==='1') F.pri = '2';
const saveF = () => { try { localStorage.setItem('piscolab-vista', JSON.stringify(F)); } catch {} };
const tp = i => i.pri===3 ? 3 : 2;
const pass = i => (!F.cat || (F.cat==='-' ? !catOf(i) : i.cat===F.cat)) && (!F.pri || String(tp(i))===F.pri) && hit(i);
const hit = i => !q || plain([i.t,i.n,...(i.steps||[]).map(s => s.t),catOf(i)?.t,projOf(i)?.t].join(' ')).includes(plain(q));
function route() {
 const h = location.hash.slice(1);
 if (h.startsWith('p-')) { V = 'proyectos'; PID = h.slice(2); } else { V = VIEWS[h] ? h : 'inicio'; PID = null; }
 render(); scrollTo(0,0);
}
const go = h => { if (location.hash.slice(1)===h) route(); else location.hash = h; };

/* ---------- piezas ---------- */
const tile = c => `<i class="tile" style="--c:${BLUES[c.c]||BLUES[7]}">${ic(c.i)}</i>`;
function meta(i, skip={}) {
 const c = catOf(i), p = projOf(i), s = i.steps || []; let h = '';
 if (tp(i)===3) h += '<span class="imp">Pisco</span>';
 if (i.date && !isDone(i)) h += `<span>${ic('fecha')}${fdate(i.date)}</span>`;
 if (s.length) h += `<span>${ic('pasos')}${s.filter(x => x.d).length} de ${s.length}</span>`;
 if (p && !skip.proj) h += `<span>${ic(p.tipo==='objetivo'?'meta':'carpeta')}${esc(p.t)}</span>`;
 if (c && !skip.cat) h += `<span>${tile(c)}${esc(c.t)}</span>`;
 return h && `<span class="meta">${h}</span>`;
}
const check = i => `<button class="ck" data-a="done" aria-pressed="${isDone(i)}" aria-label="${isDone(i)?'Volver a abrir':'Marcar como hecha'}: ${esc(i.t)}"><i>${ic('ok')}</i></button>`;
const row = (i,skip) => `<li class="row${isDone(i)?' done':''}" data-id="${esc(i.id)}">${check(i)}<button class="tt" data-a="open"><b>${esc(i.t)}</b>${meta(i,skip)}</button><button class="ic star" data-a="focus" aria-pressed="${!!i.focus}" aria-label="${i.focus?'Quitar del foco':'Poner en foco'}: ${esc(i.t)}">${ic('estrella')}</button></li>`;
const pcard = p => { const g = prog(p), next = inProj(p).find(i => !isDone(i));
 return `<button class="proj" data-a="proj" data-id="${esc(p.id)}"><span class="tank">${pglass(p)}</span><span><strong>${esc(p.t)}</strong><em>${p.estado==='pausa'?'En pausa, sin prisa':p.estado==='listo'?'Completado':next?'Sigue: '+esc(next.t):g.n?'Todo hecho':'Sin pasos todavía'}</em>${p.date?`<em>${fdate(p.date)}</em>`:''}<span class="n">${g.p}%<small>${g.n?`${g.d} de ${g.n}`:''}</small></span></span></button>`; };
/* El vaso: pisco abajo, bebida encima, hielos flotando */
let gid = 0;
const LV = 212, BOT = 262;
function levels(p,b,h,fill) { const H = LV*fill, hp = p+b ? H*p/(p+b) : 0, top = BOT-H, n = Math.min(h,6), rows = Math.ceil(n/3), y0 = Math.min(top+14, 242-(rows-1)*38);
 return {hp,H,top,cubes:Array.from({length:6},(_,k) => k<n ? [[64,100,136][k%3]+(k>2?5:0), y0+(k/3|0)*38, [-12,9,-5,14,-8,11][k]] : null)}; }
function glass(p,b,h,fill,live) { const L = levels(p,b,h,fill), c = 'g'+(++gid), box = (k,y,hh,f) => `<rect class="liq ${k}" x="20" width="160" y="${y}" height="${hh}" fill="${f}" style="y:${y}px;height:${hh}px"/>`;
 return `<svg viewBox="0 0 200 276" role="img" aria-label="Vaso con ${p} de pisco, ${b} de bebida y ${h} hielos"><clipPath id="${c}"><path d="M28 14h144l-15 238q-1 10-11 10H54q-10 0-11-10z"/></clipPath>
 <path d="M28 14h144l-15 238q-1 10-11 10H54q-10 0-11-10z" fill="#fff" opacity=".1"/><g clip-path="url(#${c})">${box('lb',L.top,L.H-L.hp,'#7a3018')}${box('lp',BOT-L.hp,L.hp,'#f5c02b')}
 ${L.cubes.map((q,k) => q||live ? `<g class="cube" style="transform:translate(${q?q[0]:[64,100,136][k%3]}px,${q?q[1]:-60}px)"><g transform="rotate(${[-12,9,-5,14,-8,11][k]})"><rect x="-17" y="-17" width="34" height="34" rx="7" fill="#fff" opacity=".78"/><path d="M-10-10h13M-10-10v9" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></g></g>` : '').join('')}
 ${live ? [70,96,122,140].map((x,k) => `<circle class="bub" cx="${x}" cy="${BOT-12-k*9}" r="${2+k%2}" fill="#fff" style="animation-delay:${-k*.8}s" ${L.H<70?'opacity="0" visibility="hidden"':''}/>`).join('') : ''}
 <path d="M42 26h12l13 224H57z" fill="#fff" opacity=".2"/></g><path d="M28 14h144l-15 240q-1 12-13 12H56q-12 0-13-12z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
 ${fill>=1?'<g transform="translate(168 18)"><circle r="23" fill="#f5c02b"/><circle r="18" fill="#fff3bf"/><path d="M0-17V17M-15-8.5L15 8.5M-15 8.5L15-8.5" stroke="#f5c02b" stroke-width="3"/></g>':''}</svg>`; }
const CAP = 6;
function mix() { const last = Math.max(0,...all('vaso').map(v => v.at||0)), dn = items().filter(i => isDone(i) && i.doneAt>last), p = dn.filter(i => tp(i)===3).length;
 return {p,b:dn.length-p,h:[...S.values()].filter(d => (d.kind==='idea'||d.ice) && d.at>last).length}; }
const taste = ({p,b,h}) => { const n = p+b, r = p/n;
 if (n>=CAP) return r>.7 ? '¡Llena! Salió cabezona, pero salió.' : r<.2 ? '¡Llena! Suavecita y sin culpa.' : '¡Llena y en su punto!';
 if (!n) return h>1 ? 'Mucho hielo y poco copete. ¿Pasas una idea a tarea?' : h ? 'Ya hay hielo. Falta echarle algo.' : 'Vaso limpio. Completa una tarea y empieza a servirse.';
 if (n<2) return p ? 'Buen chorro de pisco para partir.' : 'Va partiendo suavecita.';
 return r>.7 ? 'Te está quedando cabezona. Échale algo chill.' : r<.2 ? 'Está suavecita. ¿Le ponemos un chorrito de pisco?' : 'Va quedando en su punto.'; };
let pouredKey = '';
function pour() { const m = mix(), n = m.p+m.b, full = n>=CAP, f = Math.min(1,n/CAP), v = $('vaso'), k = [m.p,m.b,m.h].join();
 $('mix').innerHTML = `<strong>${taste(m)}</strong><ul><li><i style="--c:#f5c02b"></i>Pisco ${m.p}</li><li><i style="--c:#a34526"></i>Bebida ${m.b}</li><li><i style="--c:#fff"></i>Hielos ${m.h}</li></ul>${full?'<button class="btn gold" data-a="salud">¡Salud! Servir otra</button>':''}`;
 if (k===pouredKey) return;
 const old = v.firstElementChild; pouredKey = k;
 const t = document.createElement('div'); t.innerHTML = glass(m.p,m.b,m.h,f,true); const nw = t.firstElementChild;
 if (old && ready) { const pick = e => [...e.querySelectorAll('.liq,.cube')], a = pick(old), b = pick(nw), goal = b.map(e => e.getAttribute('style')); b.forEach((e,i) => e.setAttribute('style',a[i].getAttribute('style'))); v.replaceChildren(nw); nw.getBoundingClientRect(); b.forEach((e,i) => e.setAttribute('style',goal[i])); }
 else v.replaceChildren(nw); }
const pglass = p => { const l = inProj(p), d = l.filter(isDone), x = d.filter(i => tp(i)===3).length; return p.estado==='listo' && !d.length ? glass(1,2,3,1) : glass(x,d.length-x,l.length?2:0,p.estado==='listo'?1:l.length?d.length/l.length:0); };
const empty = (t,s,b='') => `<div class="empty"><b>${t}</b>${s}${b?'<br>'+b:''}</div>`;

/* ---------- vistas ---------- */
const START = [['Casa','casa',2],['Trabajo','maletin',0],['Salud','corazon',4],['Finanzas','cartera',6],['Familia y amigos','gente',5],['Aprender','libro',3],['Viajes','avion',1],['Proyectos propios','hoja',7]];
const views = {
 inicio() {
  const its = items(), open = its.filter(i => !isDone(i)), foc = open.filter(i => i.focus);
  const ps = projs().filter(p => (p.estado||'activo')==='activo'), ids = all('idea').sort(byO);
  if (!its.length && !ps.length && !ids.length && !cats().length) return `<div class="hi"><div><h2>Empecemos por tus categorías</h2><p class="hint" style="font-size:16px;margin-top:6px">Elige las que te sirvan. Luego puedes cambiarles el nombre, el icono y el tono, o borrarlas.</p></div>
   <div class="pick">${START.map(([t,i,c],n) => `<label><input type="checkbox" id="w${n}" ${n<4?'checked':''}>${tile({i,c})}${t}</label>`).join('')}</div>
   <div class="acts"><button class="btn" data-a="start">Crear mi espacio</button><button class="btn sub" data-a="demo">Ver con ejemplos</button></div></div>`;
  const soon = open.filter(i => i.date && dayDiff(i.date)<=14).sort((a,b) => a.date<b.date?-1:1).slice(0,6);
  const pool = open.filter(i => !i.focus && stOf(i)!=='algun').sort((a,b) => (b.pri||2)-(a.pri||2) || (a.date||'9')<(b.date||'9')?-1:1);
  const s = pool.length ? pool[nth % pool.length] : null;
  const wk = its.filter(i => isDone(i) && i.doneAt > Date.now()-7*864e5).sort((a,b) => b.doneAt-a.doneAt);
  const bar_ = all('vaso').sort((a,b) => b.at-a.at);
  const demo = [...S.values()].some(d => d.ex);
  return `${demo?`<div class="empty" style="margin-bottom:24px"><b>Estás viendo contenido de ejemplo</b>Pruébalo todo. Cuando quieras empezar con lo tuyo, quítalo de una vez.<br><button class="btn" data-a="undemo">Quitar ejemplos</button></div>`:''}
  <div class="home">
   <section><header><h2>En foco</h2></header>${foc.length?`<ul>${foc.map(i => row(i)).join('')}</ul>`:empty('Nada en foco, y está bien','Toca la estrella de cualquier tarea para traerla aquí. Con dos o tres suele bastar.')}</section>
   ${s?`<section class="sug" data-id="${esc(s.id)}"><h3>¿Sin saber por dónde empezar?</h3><strong>${esc(s.t)}</strong><div><button class="btn" data-a="focus">Poner en foco</button>${pool.length>1?'<button class="btn txt" data-a="other">Sugerir otra</button>':''}</div></section>`:`<section class="sug"><h3>Barra tranquila</h3><strong>No hay nada esperando por ti.</strong></section>`}
   <section><header><h2>Fechas cercanas</h2></header>${soon.length?`<ul>${soon.map(i => row(i) + (dayDiff(i.date)<0?`<li data-id="${esc(i.id)}" class="undate"><button class="btn txt" data-a="nodate">Quitar la fecha</button></li>`:'')).join('')}</ul>`:empty('Sin fechas a la vista','Las fechas son opcionales. Ponlas solo donde ayuden.')}</section>
   <section><header><h2>Proyectos activos</h2><button class="btn txt" data-a="nav" data-h="proyectos">Ver todos</button></header>${ps.length?`<div class="mini">${ps.slice(0,3).map(pcard).join('')}</div>`:empty('Aún no hay proyectos','Agrupa varias tareas y mira cómo avanza.','<button class="btn sub" data-a="newproj">Crear proyecto</button>')}</section>
   ${bar_.length?`<section><header><h2><span>Tu barra<small style="font:500 15px var(--text);margin-left:6px">${cnt(bar_.length,'piscola servida','piscolas servidas')}</small></span></h2></header><div class="shelf">${bar_.slice(0,12).map(v => `<div class="shot">${glass(v.p,v.b,v.h,1)}<span>${new Date(v.at).toLocaleDateString('es',{day:'numeric',month:'short'})}</span></div>`).join('')}</div></section>`:''}
   ${wk.length?`<section><header><h2>Hecho en los últimos siete días</h2></header><ul>${wk.slice(0,5).map(i => row(i)).join('')}</ul></section>`:''}
   ${ids.length?`<section><header><h2>Ideas recientes</h2><button class="btn txt" data-a="nav" data-h="ideas">Ver todas</button></header>${ids.slice(0,2).map(idea).join('')}</section>`:''}
  </div>`;
 },
 tareas() {
  const L = items().filter(pass), g = groups(F.lby), done = L.filter(isDone).sort((a,b) => (b.doneAt||0)-(a.doneAt||0));
  const secs = g.filter(x => x.key!=='hecho').map(x => ({...x,l:L.filter(i => !isDone(i) && x.has(i))})).filter(x => x.l.length);
  const oi = q ? all('idea').filter(hit) : [], op = q ? projs().filter(p => plain(p.t+' '+(p.n||'')).includes(plain(q))) : [];
  return `<div class="vh"><div><h1>Tareas</h1><p>${q?`Resultados para “${esc(q)}”`:'Todo lo que tienes entre manos, agrupado como prefieras.'}</p></div></div>${bar('lby',true)}
  ${secs.map(x => `<section class="sec"><header><h2>${x.icon||''}<span>${esc(x.name)}<small>${x.l.length}</small></span></h2></header><ul>${x.l.map(i => row(i,F.lby==='categoria'?{cat:1}:F.lby==='proyecto'?{proj:1}:{})).join('')}</ul></section>`).join('')
   || empty(q||F.cat||F.pri?'Nada con estos filtros':'No hay tareas pendientes', q||F.cat||F.pri?'Prueba a quitar alguno.':'Apunta algo cuando te venga a la cabeza.', q||F.cat||F.pri?'<button class="btn sub" data-a="clear">Quitar filtros</button>':'<button class="btn" data-a="new">Nueva tarea</button>')}
  ${op.length?`<section class="sec"><header><h2>Proyectos y objetivos</h2></header><div class="projs">${op.map(pcard).join('')}</div></section>`:''}
  ${oi.length?`<section class="sec"><header><h2>Ideas</h2></header><div class="wall">${oi.map(idea).join('')}</div></section>`:''}
  ${done.length&&(F.done||q)?`<section class="sec"><header><h2><span>Hecho<small>${done.length}</small></span></h2></header><ul>${done.slice(0,more).map(i => row(i)).join('')}</ul>${done.length>more?'<button class="btn txt" data-a="more">Mostrar más</button>':''}</section>`:''}`;
 },
 tablero() {
  const L = items().filter(pass), g = groups(F.bby), st = F.bby==='estado';
  const body = g.map((x,n) => {
   let l = L.filter(i => x.has(i) && (st || F.done || !isDone(i))); const total = l.length;
   if (x.key==='hecho') l = l.sort((a,b) => (b.doneAt||0)-(a.doneAt||0)).slice(0,more);
   const d = !st ? 0 : x.key==='hecho' ? 3 : n===0 && g.length>2 ? 0 : n===g.length-2 ? 2 : 1;
   const [b,f] = [['#f1f1ef','#141414'],['#dededb','#141414'],['#4a4a48','#fff'],['#111','#fff']][d];
   return `<section class="col" data-k="${esc(x.key)}" style="--b:${b};--f:${f}" aria-label="${esc(x.name)}"><header>${x.icon||''}<h3>${esc(x.name)}<small>${total}</small></h3>${st&&x.key!=='hecho'?`<button class="ic" data-a="col" data-k="${esc(x.key)}" aria-label="Editar columna ${esc(x.name)}">${ic('lapiz')}</button>`:''}</header>
   <ul>${l.map(i => `<li class="card${isDone(i)?' done':''}" data-id="${esc(i.id)}">${check(i)}<button class="tt" data-a="open"><b>${esc(i.t)}</b>${meta(i,F.bby==='categoria'?{cat:1}:F.bby==='proyecto'?{proj:1}:{})}</button></li>`).join('')||`<li class="quiet">${x.key==='hecho'?'Lo que termines se queda aquí.':'Arrastra algo aquí o escríbelo abajo.'}</li>`}</ul>
   ${total>l.length?'<button class="btn txt" style="color:inherit" data-a="more">Mostrar más</button>':''}
   ${x.key==='hecho'?'':`<form class="add" data-k="${esc(x.key)}"><input id="add-${esc(x.key)}" placeholder="Añadir tarea" aria-label="Añadir tarea en ${esc(x.name)}" autocomplete="off" maxlength="300"></form>`}</section>`;
  }).join('');
  return `<div class="vh"><div><h1>Tablero</h1><p>Arrastra las tarjetas a tu ritmo. En el móvil, mantén pulsada una para moverla.</p></div></div>${bar('bby',!st)}<div class="board" id="board">${body}${st?`<button class="newcol" data-a="col">${ic('mas')}Nueva columna</button>`:''}</div>`;
 },
 proyectos() {
  if (PID) { const d = S.get(PID); if (d?.kind==='proj') return pdetail({...d,id:PID}); }
  const o = F.tipo==='objetivo', L = projs().filter(p => (p.tipo||'proyecto')===F.tipo && (!q || plain(p.t+' '+(p.n||'')).includes(plain(q))));
  const sec = (t,e) => { const l = L.filter(p => (p.estado||'activo')===e); return l.length ? `<section class="sec"><header><h2>${t}</h2></header><div class="projs">${l.map(pcard).join('')}</div></section>` : ''; };
  return `<div class="vh"><div><h1>Proyectos y objetivos</h1><p>${o?'Hacia dónde quieres ir. Se llenan con sus tareas y con los proyectos que les conectes.':'Cada proyecto es un vaso que se sirve solo a medida que completas sus tareas.'}</p></div><button class="btn" data-a="newproj">${ic('mas')}${o?'Nuevo objetivo':'Nuevo proyecto'}</button></div>
  <div class="bar"><span class="seg">${[['proyecto','Proyectos'],['objetivo','Objetivos']].map(([k,t]) => `<label><input type="radio" name="tipo" id="tp-${k}" data-c="tipo" value="${k}" ${F.tipo===k?'checked':''}>${t}</label>`).join('')}</span></div>
  ${sec('Activos','activo')+sec('En pausa','pausa')+sec('Completados','listo') || empty(q?'Nada coincide con la búsqueda':o?'Aún no hay objetivos':'Aún no hay proyectos', o?'Escribe algo que te gustaría lograr, sin plazo si no quieres.':'Reúne aquí las tareas que van hacia un mismo sitio.')}`;
 },
 ideas() {
  const L = all('idea').filter(pass).sort((a,b) => (b.pin?1:0)-(a.pin?1:0) || byO(a,b));
  return `<div class="vh"><div><h1>Ideas</h1><p>Cada una es un hielo para tu vaso, sin decidir nada. Si una crece, conviértela en tarea o proyecto.</p></div></div>
  <form class="ideaform" id="ideaform"><input id="ideat" placeholder="Suelta una idea" aria-label="Nueva idea" autocomplete="off" maxlength="300"><button class="btn">Guardar</button></form>
  ${L.length?`<div class="wall">${L.map(idea).join('')}</div>`:empty(q||F.cat||F.pri?'Ninguna idea con estos filtros':'Todavía no hay ideas','Las que guardes aparecerán aquí.', q||F.cat||F.pri?'<button class="btn sub" data-a="clear">Quitar filtros</button>':'')}`;
 }
};
const SHADE = ['#f1f1ef','#e6e6e4','#ececea','#f5f5f3'];
function idea(i) {
 const n = [...i.id].reduce((a,c) => a + c.charCodeAt(0),0) % 4;
 return `<article class="idea${i.pin?' pin':''}" style="--b:${SHADE[n]}" data-id="${esc(i.id)}"><h3>${esc(i.t)}</h3>${i.n?`<p>${esc(i.n)}</p>`:''}${catOf(i)?`<span class="meta" style="color:inherit"><span>${tile(catOf(i))}${esc(catOf(i).t)}</span></span>`:''}
 <div class="acts"><button class="btn txt" data-a="open">Editar</button><button class="btn txt" data-a="totask">A tarea</button><button class="btn txt" data-a="toproj">A proyecto</button><button class="ic" data-a="pin" aria-pressed="${!!i.pin}" aria-label="${i.pin?'Desfijar':'Fijar arriba'}: ${esc(i.t)}">${ic('pin')}</button></div></article>`;
}
function pdetail(p) {
 const g = prog(p), own = items().filter(i => i.proj===p.id), kids = projs().filter(x => x.goal===p.id), goal = S.get(p.goal), c = catOf(p);
 const op = own.filter(i => !isDone(i)), dn = own.filter(isDone);
 return `<button class="btn txt" data-a="nav" data-h="proyectos" style="margin:-8px 0 10px -10px">${ic('flecha')}Proyectos y objetivos</button>
 <div class="pd"><div class="tank">${pglass(p)}</div><div><h1>${esc(p.t)}</h1>
  <p><b>${g.p}%</b>${g.n?`, ${g.d} de ${cnt(g.n,'tarea hecha','tareas hechas')}`:', aún sin tareas'}</p>${p.n?`<p>${esc(p.n)}</p>`:''}
  <span class="meta">${p.estado==='pausa'?'<span class="low">En pausa</span>':p.estado==='listo'?'<span class="imp">Completado</span>':''}${p.date?`<span>${ic('fecha')}${fdate(p.date)}</span>`:''}${goal?.kind==='proj'?`<span>${ic('meta')}${esc(goal.t)}</span>`:''}${c?`<span>${tile(c)}${esc(c.t)}</span>`:''}</span>
  <div class="acts" data-id="${esc(p.id)}"><button class="btn" data-a="editproj">Editar</button><button class="btn sub" data-a="pstate" data-e="${p.estado==='listo'?'activo':'listo'}">${p.estado==='listo'?'Reabrir':'Marcar completado'}</button>${p.estado==='listo'?'':`<button class="btn txt" data-a="pstate" data-e="${p.estado==='pausa'?'activo':'pausa'}">${p.estado==='pausa'?'Retomar':'Poner en pausa'}</button>`}</div></div></div>
 <section class="sec"><header><h2>Tareas</h2></header><form class="ideaform" data-p="${esc(p.id)}" id="ptf"><input id="ptt" placeholder="Añadir una tarea a ${esc(p.t)}" aria-label="Añadir tarea" autocomplete="off" maxlength="300"><button class="btn">Añadir</button></form>
 ${op.length?`<ul>${op.map(i => row(i,{proj:1})).join('')}</ul>`:`<p class="hint" style="font-size:16px">${dn.length?'Todo lo de aquí está hecho.':'Empieza por un paso pequeño.'}</p>`}</section>
 ${kids.length?`<section class="sec"><header><h2>Proyectos conectados</h2></header><div class="projs">${kids.map(pcard).join('')}</div></section>`:''}
 ${dn.length?`<section class="sec"><header><h2><span>Hecho<small>${dn.length}</small></span></h2></header><ul>${dn.map(i => row(i,{proj:1})).join('')}</ul></section>`:''}`;
}
function groups(by) {
 if (by==='categoria') return [...cats().map(c => ({key:c.id,name:c.t,icon:tile(c),has:i => i.cat===c.id,patch:{cat:c.id}})),{key:'-',name:'Sin categoría',has:i => !catOf(i),patch:{cat:null}}];
 if (by==='prioridad') return [3,2].map(n => ({key:String(n),name:n===3?'Pisco: lo importante':'Bebida: lo chill',has:i => tp(i)===n,patch:{pri:n}}));
 if (by==='proyecto') return [...projs().filter(p => p.estado!=='listo').map(p => ({key:p.id,name:p.t,has:i => i.proj===p.id,patch:{proj:p.id}})),{key:'-',name:'Sin proyecto',has:i => !projOf(i) || projOf(i).estado==='listo',patch:{proj:null}}];
 if (by==='fecha') { const d = i => i.date ? dayDiff(i.date) : null;
  return [{key:'a',name:'Para retomar cuando quieras',has:i => d(i)!==null&&d(i)<0},{key:'b',name:'Hoy',has:i => d(i)===0},{key:'c',name:'Próximos siete días',has:i => d(i)>0&&d(i)<=7},{key:'d',name:'Más adelante',has:i => d(i)>7},{key:'e',name:'Sin fecha',has:i => d(i)===null}]; }
 return [...cols().map(c => ({key:c.id,name:c.n,has:i => stOf(i)===c.id,patch:{st:c.id,doneAt:null}})),{key:'hecho',name:'Hecho',has:isDone,patch:{st:'hecho'}}];
}
const opt = (v,t,s) => `<option value="${esc(v)}" ${String(v)===String(s??'')?'selected':''}>${esc(t)}</option>`;
function bar(k,showDone) {
 return `<div class="bar"><label>Agrupar <select id="f-by" data-c="${k}">${[['estado','Estado'],['categoria','Categoría'],['prioridad','Tipo'],['proyecto','Proyecto'],...(k==='lby'?[['fecha','Fecha']]:[])].map(([v,t]) => opt(v,t,F[k])).join('')}</select></label>
 <label>Categoría <select id="f-cat" data-c="cat">${opt('','Todas',F.cat)+cats().map(c => opt(c.id,c.t,F.cat)).join('')+opt('-','Sin categoría',F.cat)}</select></label>
 <label>Tipo <select id="f-pri" data-c="pri">${opt('','Todas',F.pri)+[3,2].map(n => opt(n,PRI[n],F.pri)).join('')}</select></label>
 ${showDone?`<label class="chk"><input type="checkbox" id="f-done" data-c="done" ${F.done?'checked':''}>Mostrar hechas</label>`:''}</div>`;
}

/* ---------- pintar ---------- */
let D = null, dirty = false, composing = false;
const typing = () => { const a = document.activeElement; return a && $('main').contains(a) && a.matches('input:not([type=checkbox],[type=radio])') && (a.value || composing); };
function render(remote) {
 if (D?.on || (remote && typing())) { dirty = true; return; }
 dirty = false;
 if (F.cat && F.cat!=='-' && ready && live && S.get(F.cat)?.kind!=='cat') F.cat = '';
 document.body.dataset.v = V; $('hero').hidden = V!=='inicio';
 $('nav').innerHTML = Object.entries(VIEWS).map(([k,[t,i]]) => `<a href="#${k}" ${k===V?'aria-current="page"':''}>${ic(i)}${t}</a>`).join('');
 const open = items().filter(i => !isDone(i));
 $('cats').innerHTML = cats().map(c => `<button data-a="fcat" data-k="${esc(c.id)}" aria-pressed="${F.cat===c.id}">${tile(c)}<b>${esc(c.t)}</b><small>${open.filter(i => i.cat===c.id).length||''}</small></button>`).join('') || `<button data-a="cats">${ic('mas')}<b>Crear categoría</b></button>`;
 if (V==='inicio') pour();
 const h = new Date().getHours(), nf = open.filter(i => i.focus).length;
 $('greet').textContent = (h<6||h>=20?'Buenas noches':h<13?'Buenos días':'Buenas tardes') + ', Joaquin';
 if (ready) $('sub').textContent = nf ? `Tienes ${cnt(nf,'cosa','cosas')} en foco. Lo demás puede esperar.` : open.length ? 'Nada en foco ahora mismo. Elige algo solo si te apetece.' : 'Suelta aquí lo que tengas en la cabeza y ordénalo después.';
 const m = $('main'), a = document.activeElement, keep = {}, bd = $('board')?.scrollLeft;
 let sel = null, pos = null;
 if (a && m.contains(a)) { sel = a.id ? '#'+CSS.escape(a.id) : a.dataset.a && a.closest('[data-id]') ? `[data-id="${CSS.escape(a.closest('[data-id]').dataset.id)}"] [data-a="${a.dataset.a}"]` : null; try { pos = a.selectionStart; } catch {} }
 m.querySelectorAll('input[id]').forEach(e => { if (!e.dataset.c) keep[e.id] = e.type==='checkbox' ? e.checked : e.value; });
 m.innerHTML = ready ? views[V]() : '<p class="hint" style="font-size:16px">Abriendo la barra…</p>';
 for (const k in keep) { const e = $(k); if (e && m.contains(e)) { if (e.type==='checkbox') e.checked = keep[k]; else e.value = keep[k]; } }
 if (bd && $('board')) $('board').scrollLeft = bd;
 if (sel) { const e = m.querySelector(sel); if (e) { e.focus({preventScroll:true}); if (pos!=null) try { e.setSelectionRange(pos,pos); } catch {} } }
}
$('main').addEventListener('focusout', () => setTimeout(() => dirty && render(true)));
$('main').addEventListener('compositionstart', () => composing = true);
$('main').addEventListener('compositionend', () => composing = false);
let tt;
function toast(msg, act, fn) {
 const t = $('toast'); clearTimeout(t._t); t.innerHTML = `<span>${esc(msg)}</span>`;
 if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = () => { t.hidden = true; fn(); }; t.append(b); }
 ($('dlg').open ? $('dlg') : document.body).append(t); t.hidden = false; t._t = setTimeout(() => t.hidden = true, 7000);
}

/* ---------- crear ---------- */
function parse(txt) {
 const o = {t:txt.trim()};
 o.t = o.t.replace(/(^|\s)#([\p{L}\p{N}_-]+)/gu, (m,s,w) => { const c = cats().find(c => plain(c.t).replace(/\s+/g,'').startsWith(plain(w))); if (!c || o.cat) return m; o.cat = c.id; return s; });
 if (/(^|\s)!(?=\s|$)/.test(o.t)) { o.pri = 3; o.t = o.t.replace(/(^|\s)!(?=\s|$)/,'$1'); }
 o.t = o.t.replace(/\s+/g,' ').trim() || txt.trim();
 return o;
}
const blank = (kind='item') => ({kind,t:'',n:'',cat:null,pri:2,st:(cols().find(c => c.id==='porhacer')||cols()[0]).id,date:null,proj:null,steps:[],focus:false,o:Date.now(),at:Date.now()});
const add = (txt,extra={},kind='item') => { if (!txt.trim()) return; const d = {...blank(kind),...extra,...parse(txt)}; tx([{id:uid(kind==='idea'?'i':'t'),set:d}], kind==='idea'?'Un hielo más al vaso':'Tarea guardada'); };
document.addEventListener('submit', e => {
 e.preventDefault(); const f = e.target;
 const take = i => { const v = $(i).value; $(i).value = ''; return v; };
 if (f.id==='cap') { const k = f.elements.ck.value; add(take('capt'),k==='pisco'?{pri:3}:{},k==='idea'?'idea':'item'); }
 else if (f.id==='ideaform') add(take('ideat'),F.cat&&F.cat!=='-'?{cat:F.cat}:{},'idea');
 else if (f.id==='ptf') add(take('ptt'),{proj:f.dataset.p,cat:S.get(f.dataset.p)?.cat||null});
 else if (f.classList.contains('add')) { const g = groups(F.bby).find(x => x.key===f.dataset.k), i = f.querySelector('input'), v = i.value; i.value = ''; if (g) add(v,{...(F.cat&&F.cat!=='-'?{cat:F.cat}:{}),...(F.pri?{pri:+F.pri}:{}),...g.patch}); }
 else if (f.id==='ef') saveEd();
 else if (f.id==='pf') saveProj();
 else if (f.id==='cf') saveCol();
});

/* ---------- panel de edición ---------- */
const dlg = $('dlg'); let E = null; // {tipo, id, d (borrador), was}
const seg = (name,opts,v) => `<span class="seg">${opts.map(([k,t]) => `<label><input type="radio" name="${name}" id="${name}-${k}" value="${k}" ${String(k)===String(v)?'checked':''}>${t}</label>`).join('')}</span>`;
const head = t => `<div class="dh"><h2>${t}</h2><button type="button" class="ic" data-a="close" aria-label="Cerrar">${ic('x')}</button></div>`;
const catSel = (id,v) => `<select id="${id}">${opt('','Sin categoría',v)+cats().map(c => opt(c.id,c.t,v)).join('')}</select>`;
function show(html) { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
function openEd(d,id,was) {
 E = {tipo:'item',id,d:structuredClone(d)}; 
 show(`<form id="ef">${head(id?(d.kind==='idea'?'Editar idea':'Editar tarea'):'Añadir')}<div class="db">
 <div>${seg('e-k',[['item','Tarea'],['idea','Idea']],d.kind)}</div>
 <label class="fld"><span>Título</span><textarea id="e-t" rows="2" maxlength="300" required>${esc(d.t)}</textarea></label>
 <label class="fld"><span>Notas</span><textarea id="e-n" rows="3" maxlength="8000" placeholder="Detalles, enlaces, lo que quieras recordar">${esc(d.n)}</textarea></label>
 <label class="fld"><span>Categoría</span>${catSel('e-c',d.cat)}</label>
 <div id="e-task" style="display:grid;gap:18px">
 <fieldset class="fld"><legend>Qué le echa al vaso</legend><div>${seg('e-p',[[2,'Bebida: chill'],[3,'Pisco: importante']],tp(d))}</div></fieldset>
 <div class="two"><label class="fld"><span>Estado</span><select id="e-s">${[...cols(),{id:'hecho',n:'Hecho'}].map(c => opt(c.id,c.n,stOf(d))).join('')}</select></label>
 <label class="fld"><span>Proyecto u objetivo</span><select id="e-j">${opt('','Ninguno',d.proj)+projs().filter(p => p.estado!=='listo'||p.id===d.proj).map(p => opt(p.id,p.t,d.proj)).join('')}</select></label></div>
 <div class="fld"><label class="fld"><span>Fecha, si hace falta</span><input type="date" id="e-d" value="${esc(d.date)}"></label><div class="fast">${[['Hoy',0],['Mañana',1],['En una semana',7]].map(([t,n]) => `<button type="button" data-a="day" data-d="${plus(n)}">${t}</button>`).join('')}<button type="button" data-a="day" data-d="">Sin fecha</button></div></div>
 <div class="fld"><span>Pasos pequeños</span><div id="steps"></div><div><button type="button" class="btn sub" data-a="step">${ic('mas')}Añadir paso</button></div></div>
 </div></div><div class="df">${id?`<button type="button" class="btn txt" data-a="del">${ic('bote')}Eliminar</button>`:'<span></span>'}<button class="btn">Guardar</button></div></form>`);
 steps(); kindUI(); E.was = was || JSON.stringify(readEd());
 if (!id) $('e-t').focus();
}
const kindUI = () => { $('e-task').hidden = $('ef').elements['e-k'].value==='idea'; };
function steps() { $('steps').innerHTML = E.d.steps.map((s,n) => `<div class="step"><input type="checkbox" id="s-d${n}" ${s.d?'checked':''} aria-label="Paso hecho"><input id="s-t${n}" value="${esc(s.t)}" maxlength="300" aria-label="Paso ${n+1}"><button type="button" class="ic" data-a="nostep" data-n="${n}" aria-label="Quitar paso ${n+1}">${ic('x')}</button></div>`).join(''); }
const readSteps = () => E.d.steps = E.d.steps.map((s,n) => ({t:$('s-t'+n).value,d:$('s-d'+n).checked}));
function readEd() {
 const f = $('ef').elements; readSteps();
 return {kind:f['e-k'].value,t:$('e-t').value.replace(/\s+/g,' ').trim(),n:$('e-n').value.trim(),cat:$('e-c').value||null,pri:+f['e-p'].value,st:$('e-s').value,date:$('e-d').value||null,proj:$('e-j').value||null,steps:E.d.steps.filter(s => s.t.trim())};
}
function saveEd() {
 const v = readEd(), id = E.id; if (!v.t) { $('e-t').focus(); return; }
 const old = id ? S.get(id) : null;
 if (old?.kind==='idea' && v.kind==='item') v.ice = true;
 if (v.kind==='idea') { v.focus = false; if (v.st==='hecho') v.st = blank().st; }
 v.doneAt = v.st==='hecho' ? old?.doneAt || Date.now() : null;
 if (v.st==='hecho') { v.focus = false; v.prev = old && old.st!=='hecho' ? old.st : old?.prev || null; }
 shut(); tx([old ? {id,patch:v} : {id:id||uid('t'),set:{...E0(),...v}}], old?'Cambios guardados':v.kind==='idea'?'Un hielo más al vaso':'Tarea guardada');
}
const E0 = () => blank();
function openProj(d,id,was) {
 E = {tipo:'proj',id,d:structuredClone(d)};
 show(`<form id="pf">${head(id?'Editar':'Nuevo '+(d.tipo||'proyecto'))}<div class="db"><div>${seg('p-k',[['proyecto','Proyecto'],['objetivo','Objetivo']],d.tipo||'proyecto')}</div>
 <label class="fld"><span>Nombre</span><input id="p-t" maxlength="200" required value="${esc(d.t)}"></label>
 <label class="fld"><span>Para qué lo haces</span><textarea id="p-n" rows="4" maxlength="8000">${esc(d.n)}</textarea></label>
 <div class="two"><label class="fld"><span>Categoría</span>${catSel('p-c',d.cat)}</label><label class="fld"><span>Fecha, si hace falta</span><input type="date" id="p-d" value="${esc(d.date)}"></label></div>
 <label class="fld" id="p-gl"><span>Contribuye al objetivo</span><select id="p-g">${opt('','Ninguno',d.goal)+projs().filter(p => p.tipo==='objetivo'&&p.id!==id).map(p => opt(p.id,p.t,d.goal)).join('')}</select></label>
 <fieldset class="fld"><legend>Estado</legend><div>${seg('p-e',[['activo','Activo'],['pausa','En pausa'],['listo','Completado']],d.estado||'activo')}</div></fieldset>
 </div><div class="df">${id?`<button type="button" class="btn txt" data-a="del">${ic('bote')}Eliminar</button>`:'<span></span>'}<button class="btn">Guardar</button></div></form>`);
 projUI(); E.was = was || JSON.stringify(readProj()); if (!id) $('p-t').focus();
}
const projUI = () => { $('p-gl').hidden = $('pf').elements['p-k'].value==='objetivo'; };
function readProj() { const f = $('pf').elements, tipo = f['p-k'].value; return {tipo,t:$('p-t').value.trim(),n:$('p-n').value.trim(),cat:$('p-c').value||null,date:$('p-d').value||null,goal:tipo==='objetivo'?null:$('p-g').value||null,estado:f['p-e'].value}; }
function saveProj() {
 const v = readProj(), {id,from} = {id:E.id,from:E.d.from}; if (!v.t) { $('p-t').focus(); return; }
 const nid = id || uid('p'); F.tipo = v.tipo; saveF(); shut();
 tx([id ? {id,patch:v} : {id:nid,set:{kind:'proj',o:Date.now(),at:from&&S.get(from)?.at||Date.now(),...(from?{ice:true}:{}),...v}}, ...(from?[{id:from,del:1}]:[])], id?'Cambios guardados':v.tipo==='objetivo'?'Objetivo creado':'Proyecto creado');
 if (!id) go('p-'+nid);
}
function openCol(k) {
 const c = cols().find(c => c.id===k); E = {tipo:'col',id:k||null,d:{}};
 show(`<form id="cf">${head(c?'Editar columna':'Nueva columna')}<div class="db"><label class="fld"><span>Nombre</span><input id="c-t" maxlength="60" required value="${esc(c?.n)}"></label>
 ${c&&cols().length>1?`<div class="acts"><button type="button" class="btn sub" data-a="colmove" data-n="-1">Mover a la izquierda</button><button type="button" class="btn sub" data-a="colmove" data-n="1">Mover a la derecha</button></div><p class="hint">Si la eliminas, sus tareas pasan a otra columna. No se borra ninguna.</p>`:''}</div>
 <div class="df">${c&&cols().length>1?`<button type="button" class="btn txt" data-a="del">${ic('bote')}Eliminar columna</button>`:'<span></span>'}<button class="btn">Guardar</button></div></form>`);
 $('c-t').focus();
}
const setCols = (l,msg,more=[]) => { const c = S.get('config'); tx([c ? {id:'config',patch:{cols:l}} : {id:'config',set:{kind:'config',cols:l}},...more],msg); };
function saveCol() { const n = $('c-t').value.trim(), k = E.id; if (!n) return; shut(); setCols(k ? cols().map(c => c.id===k?{...c,n}:c) : [...cols(),{id:uid('c'),n}], k?'Columna guardada':'Columna creada'); }
let openCat = null;
function catsUI() {
 E = {tipo:'cats'}; const y = dlg.scrollTop, l = cats();
 show(`<div class="dl">${head('Categorías')}<div class="db"><div>${l.map(c => `<div class="cat" data-id="${esc(c.id)}"><div><button type="button" data-a="catopen" aria-expanded="${openCat===c.id}" aria-label="Cambiar icono y tono de ${esc(c.t)}">${tile(c)}</button><input id="cn-${esc(c.id)}" data-c="catname" value="${esc(c.t)}" maxlength="60" aria-label="Nombre de la categoría"><button type="button" class="ic" data-a="catdel" aria-label="Eliminar ${esc(c.t)}">${ic('bote')}</button></div>
 ${openCat===c.id?`<div class="opts">${BLUES.map((b,n) => `<button type="button" class="sw" style="--c:${b}" data-a="catset" data-f="c" data-v="${n}" aria-pressed="${c.c===n}" aria-label="Tono ${n+1}"></button>`).join('')}</div><div class="opts">${CICONS.map(i => `<button type="button" data-a="catset" data-f="i" data-v="${i}" aria-pressed="${c.i===i}" aria-label="Icono ${i}">${ic(i)}</button>`).join('')}</div>`:''}</div>`).join('') || '<p class="hint" style="font-size:16px">Crea la primera: casa, estudios, salud, lo que tenga sentido para ti.</p>'}</div>
 <div><button type="button" class="btn" data-a="catnew">${ic('mas')}Nueva categoría</button></div>
 <div class="fld" style="margin-top:14px"><span>Tus datos</span><p class="hint">${LOCAL?'Se guardan solos en este dispositivo y no salen de él. Descarga una copia de vez en cuando, o para pasarlos a otro.':'Se guardan solos en tu espacio privado. Puedes llevarte una copia o recuperarla.'}</p><div class="acts">${dl?'<button type="button" class="btn sub" data-a="export">Descargar copia</button>':'<button type="button" class="btn sub" data-a="copy">Copiar mis datos</button>'}<button type="button" class="btn txt" data-a="import">Recuperar copia</button></div></div></div></div>`);
 dlg.scrollTop = y;
}
function shut() { E = null; dlg.close(); document.body.append($('toast')); }
function closeDlg() {
 const e = E;
 if (e?.tipo==='item'||e?.tipo==='proj') { const v = e.tipo==='item'?readEd():readProj(), now = JSON.stringify(v), d = {...e.d,...v}; shut(); if (now!==e.was) toast('Cambios descartados','Recuperar',() => (e.tipo==='item'?openEd:openProj)(d,e.id,e.was)); }
 else shut();
}
dlg.addEventListener('cancel', e => { if (e.target!==dlg) return; e.preventDefault(); closeDlg(); });
dlg.addEventListener('mousedown', e => { if (e.target===dlg && e.clientX < dlg.getBoundingClientRect().left) closeDlg(); });
dlg.addEventListener('close', () => { E = null; });

/* ---------- acciones ---------- */
let dl = null;
const dump = () => JSON.stringify({app:'piscolab',v:1,docs:Object.fromEntries(S)},null,1);
const idOf = el => el.closest('[data-id]')?.dataset.id;
const act = {
 nav: el => go(el.dataset.h), new: () => openEd({...blank(V==='ideas'?'idea':'item'),cat:F.cat&&F.cat!=='-'&&V!=='inicio'?F.cat:null,proj:V==='proyectos'&&PID||null}),
 open: el => { const d = S.get(idOf(el)); if (d) openEd({...blank(),...d,steps:d.steps||[]},idOf(el)); },
 done: el => { const id = idOf(el), d = S.get(id); if (!d) return;
  if (isDone(d)) return tx([{id,patch:{st:d.prev||blank().st,doneAt:null}}],'De vuelta en tu lista');
  el.closest('[data-id]').classList.add('bye'); el.disabled = true;
  setTimeout(() => tx([{id,patch:{st:'hecho',prev:d.st||null,doneAt:Date.now(),focus:false}}],tp(d)===3?'¡Chorro de pisco al vaso!':'Bebida al vaso. Bien ahí.'),340); },
 focus: el => { const id = idOf(el), d = S.get(id); if (d) tx([{id,patch:{focus:!d.focus,...(!d.focus&&isDone(d)?{st:d.prev||blank().st,doneAt:null}:{})}}], d.focus?'Fuera del foco':'En foco'); },
 salud: () => { const m = mix(); if (m.p+m.b<CAP) return; tx([{id:uid('v'),set:{kind:'vaso',...m,at:Date.now(),...([...S.values()].some(d => d.ex)?{ex:true}:{})}}],'¡Salud, Joaquin! Quedó en tu barra.'); },
 nodate: el => tx([{id:idOf(el),patch:{date:null}}],'Fecha quitada'),
 other: () => { nth++; render(); }, more: () => { more += 30; render(); },
 clear: () => { F.cat = F.pri = ''; q = $('q').value = ''; saveF(); render(); },
 fcat: el => { F.cat = F.cat===el.dataset.k ? '' : el.dataset.k; saveF(); if (F.cat && (V==='inicio'||V==='proyectos')) go('tareas'); else render(); },
 proj: el => go('p-'+el.dataset.id), newproj: () => openProj({tipo:V==='proyectos'?F.tipo:'proyecto',t:'',n:'',estado:'activo'}),
 editproj: el => { const id = idOf(el); openProj(S.get(id),id); },
 pstate: el => tx([{id:idOf(el),patch:{estado:el.dataset.e}}],{listo:'¡Salud! Completado.',pausa:'En pausa. Aquí te espera.',activo:'Activo de nuevo'}[el.dataset.e]),
 pin: el => { const id = idOf(el); tx([{id,patch:{pin:!S.get(id).pin}}]); },
 totask: el => tx([{id:idOf(el),patch:{kind:'item',ice:true,st:blank().st,pri:2,o:Date.now()}}],'Ahora es una tarea'),
 toproj: el => { const id = idOf(el), d = S.get(id); openProj({tipo:'proyecto',t:d.t,n:d.n,cat:d.cat,estado:'activo',from:id}); },
 close: closeDlg,
 day: el => { $('e-d').value = el.dataset.d; },
 step: () => { readSteps(); E.d.steps.push({t:'',d:false}); steps(); $('s-t'+(E.d.steps.length-1)).focus(); },
 nostep: el => { readSteps(); E.d.steps.splice(+el.dataset.n,1); steps(); },
 del: () => { const {id,tipo} = E; shut();
  if (tipo==='col') { const l = cols().filter(c => c.id!==id), to = (l.find(c => c.id==='porhacer')||l[0]).id; return setCols(l,'Columna eliminada. Sus tareas siguen contigo.',items().filter(i => i.st===id).map(i => ({id:i.id,patch:{st:to}}))); }
  if (tipo==='proj') { go('proyectos'); return tx([{id,del:1}],'Eliminado. Sus tareas siguen en tu lista.'); }
  tx([{id,del:1}], 'Eliminada'); },
 col: el => openCol(el.dataset.k),
 colmove: el => { const l = [...cols()], a = l.findIndex(c => c.id===E.id), b = a + +el.dataset.n; if (b<0||b>=l.length) return; [l[a],l[b]] = [l[b],l[a]]; shut(); setCols(l,'Columna movida'); },
 cats: () => { openCat = null; catsUI(); },
 catnew: () => { const id = uid('k'), n = cats().length; tx([{id,set:{kind:'cat',t:'Nueva categoría',c:n%BLUES.length,i:CICONS[n%CICONS.length],o:Date.now()}}]); openCat = id; catsUI(); const f = $('cn-'+id); f.focus(); f.select(); },
 catopen: el => { const id = idOf(el); openCat = openCat===id ? null : id; catsUI(); },
 catset: el => { const v = el.dataset.v; tx([{id:idOf(el),patch:{[el.dataset.f]:el.dataset.f==='c'?+v:v}}]); catsUI(); },
 catdel: el => { const id = idOf(el); tx([{id,del:1}],'Categoría eliminada. Sus tareas siguen contigo.'); catsUI(); },
 retry: () => { const l = [...failed]; failed.clear(); note(); l.forEach(pump); },
 start: () => { const l = START.filter((_,n) => $('w'+n).checked); if (!l.length) return act.cats(); tx(l.map(([t,i,c],n) => ({id:uid('k'+n),set:{kind:'cat',t,i,c,o:n}})),'Tu espacio está listo'); },
 demo, undemo: () => tx([...S].filter(([,d]) => d.ex).map(([id]) => ({id,del:1})),'Ejemplos quitados'),
 export: async () => { try { await dl.save({filename:`piscolab-${iso(new Date())}.json`,data:dump()}); } catch { toast('No se guardó la copia'); } },
 copy: () => navigator.clipboard.writeText(dump()).then(() => toast('Datos copiados. Pégalos en un archivo .json.'), () => toast('El navegador no permitió copiar')),
 import: () => $('imp').click()
};
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || skipClick) return; act[el.dataset.a]?.(el); });
document.addEventListener('change', e => { const el = e.target, c = el.dataset.c;
 if (el.name==='e-k') return kindUI(); if (el.name==='p-k') return projUI();
 if (c==='catname') { const id = idOf(el), t = el.value.trim(); if (t) tx([{id,patch:{t}}]); else el.value = S.get(id)?.t || ''; return; }
 if (c) { F[c] = el.type==='checkbox' ? el.checked : el.value; saveF(); render(); } });
$('q').addEventListener('input', () => { q = $('q').value.trim(); if (q && (V==='inicio'||PID)) go('tareas'); else render(); });
$('imp').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return;
 try { const j = JSON.parse(await f.text()); if (!['piscolab','marea'].includes(j.app)) throw 0;
  const l = Object.entries(j.docs).filter(([k,d]) => /^[\w-]{1,80}$/.test(k) && d && typeof d.kind==='string').map(([id,set]) => ({id,set})); shut(); tx(l,`Copia recuperada: ${cnt(l.length,'elemento','elementos')}`); }
 catch { toast('Ese archivo no es una copia de PiscoLab'); } });
document.addEventListener('keydown', e => {
 if (dlg.open) return; const inField = e.target.matches('input,textarea,select');
 if (!inField && !e.ctrlKey && !e.metaKey && !e.altKey) { if (e.key==='n') { e.preventDefault(); act.new(); } if (e.key==='/') { e.preventDefault(); $('q').focus(); } }
 const c = e.altKey && /^Arrow(Left|Right)$/.test(e.key) && e.target.closest('.card');
 if (c) { e.preventDefault(); const g = groups(F.bby), n = g.findIndex(x => x.key===c.closest('.col').dataset.k) + (e.key==='ArrowRight'?1:-1); if (g[n]) drop(c.dataset.id,g[n]); }
});

/* ---------- arrastrar tarjetas (ratón, lápiz y dedo) ---------- */
let skipClick = false;
function drop(id,g,o) { const d = S.get(id); if (!d) return render(); const p = {...g.patch}; if (o!=null) p.o = o;
 if (p.st==='hecho') { if (isDone(d)) delete p.st; else Object.assign(p,{prev:d.st||null,doneAt:Date.now(),focus:false}); }
 const moved = Object.keys(g.patch).some(k => k!=='doneAt' && (d[k]??null)!==g.patch[k]); tx([{id,patch:p}], moved?`Movida a ${g.name}`:null); }
document.addEventListener('pointerdown', e => { const c = e.target.closest('.card'); if (!c || e.button || e.target.closest('.ck')) return;
 D = {c,x:e.clientX,y:e.clientY,on:false,touch:e.pointerType==='touch',pid:e.pointerId}; if (D.touch) D.t = setTimeout(() => lift(),280); });
function lift() { if (!D) return; const r = D.c.getBoundingClientRect(); D.on = true; D.dx = D.x-r.left; D.dy = D.y-r.top; D.g = D.c.cloneNode(true); D.g.classList.add('ghost'); D.g.style.width = r.width+'px'; document.body.append(D.g); D.c.classList.add('src'); document.body.classList.add('drag'); follow(); navigator.vibrate?.(12); D.r = requestAnimationFrame(edge); }
const follow = () => { D.g.style.left = D.x-D.dx+'px'; D.g.style.top = D.y-D.dy+'px'; };
function edge() { if (!D?.on) return; const b = $('board'); if (b) { const r = b.getBoundingClientRect(); if (D.x > r.right-50) b.scrollLeft += 9; else if (D.x < r.left+50) b.scrollLeft -= 9; } if (D.y > innerHeight-90) scrollBy(0,8); else if (D.y < 60) scrollBy(0,-8); D.r = requestAnimationFrame(edge); }
document.addEventListener('pointermove', e => { if (!D || e.pointerId!==D.pid) return; const far = Math.hypot(e.clientX-D.x,e.clientY-D.y);
 if (!D.on) { if (D.touch) { if (far>9) { clearTimeout(D.t); D = null; } return; } if (far<6) return; lift(); }
 D.x = e.clientX; D.y = e.clientY; follow();
 const col = document.elementFromPoint(D.x,D.y)?.closest('.col'); if (!col) return;
 const ul = col.querySelector('ul'), next = [...ul.querySelectorAll('.card:not(.src)')].find(k => { const r = k.getBoundingClientRect(); return D.y < r.top+r.height/2; });
 if (next) { if (D.c.nextElementSibling!==next) ul.insertBefore(D.c,next); } else if (ul.lastElementChild!==D.c) ul.append(D.c); });
function land(ok) { if (!D) return; clearTimeout(D.t); const d = D; D = null; if (!d.on) return; cancelAnimationFrame(d.r); d.g.remove(); d.c.classList.remove('src'); document.body.classList.remove('drag');
 skipClick = true; setTimeout(() => skipClick = false, 60);
 if (!ok) return render();
 const near = s => { let n = d.c[s]; while (n && !n.classList.contains('card')) n = n[s]; return n && S.get(n.dataset.id)?.o; };
 const a = near('previousElementSibling'), b = near('nextElementSibling'), o = a!=null&&b!=null ? (a+b)/2 : a!=null ? a-1000 : b!=null ? b+1000 : Date.now();
 const g = groups(F.bby).find(x => x.key===d.c.closest('.col').dataset.k); g ? drop(d.c.dataset.id,g,o) : render(); }
document.addEventListener('pointerup', () => land(true)); document.addEventListener('pointercancel', () => land(false));
document.addEventListener('touchmove', e => { if (D?.on) e.preventDefault(); },{passive:false});
document.addEventListener('contextmenu', e => { if (D?.touch) e.preventDefault(); });

/* ---------- ejemplos (solo si los pides) ---------- */
function demo() {
 const l = [], t0 = Date.now(), k = {}, put = (id,d) => l.push({id,set:{...d,ex:true}});
 [['casa','Casa','casa',2],['trab','Trabajo','maletin',0],['salud','Salud','corazon',4],['fin','Finanzas','cartera',6],['viaje','Viajes','avion',1]].forEach(([a,t,i,c],n) => put(k[a] = 'ex-k'+n,{kind:'cat',t,i,c,o:n}));
 const pr = (id,t,n,x={}) => put(id,{kind:'proj',tipo:'proyecto',estado:'activo',t,n,cat:null,date:null,goal:null,o:t0-l.length,at:t0,...x});
 pr('ex-o1','Sentirme con más energía','Dormir mejor, moverme más y cocinar en casa. Sin contar nada.',{tipo:'objetivo',cat:k.salud});
 pr('ex-p1','Rincón de trabajo en casa','Un sitio cómodo y con luz para concentrarme.',{cat:k.casa});
 pr('ex-p2','Escapada a la costa','Tres o cuatro días, sin itinerario cerrado.',{cat:k.viaje,date:plus(45)});
 pr('ex-p3','Caminar por el barrio','Encontrar rutas que me gusten.',{cat:k.salud,goal:'ex-o1'});
 const it = (t,x={}) => put('ex-t'+l.length,{...blank(),t,o:t0-l.length*1000,at:t0,...x}), ago = n => ({st:'hecho',doneAt:t0-n*864e5+36e5});
 it('Elegir lámpara para el escritorio',{cat:k.casa,proj:'ex-p1',focus:true,st:'marcha',steps:[{t:'Medir la mesa',d:true},{t:'Comparar dos modelos',d:false},{t:'Pedirla',d:false}]});
 it('Enviar el resumen de la reunión',{cat:k.trab,pri:3,focus:true,date:plus(1)});
 it('Pedir hora para la revisión dental',{cat:k.salud,pri:3,date:plus(5)});
 it('Ordenar los cables',{cat:k.casa,proj:'ex-p1',pri:2});
 it('Mirar alojamientos con vistas al mar',{cat:k.viaje,proj:'ex-p2',st:'marcha'});
 it('Hacer lista de lo que quiero ver',{cat:k.viaje,proj:'ex-p2',st:'algun',pri:2});
 it('Renovar el seguro del hogar',{cat:k.fin,date:plus(12)});
 it('Probar la ruta del parque',{cat:k.salud,proj:'ex-p3'});
 it('Aprender a hacer pan',{st:'algun',pri:2,cat:k.casa});
 it('Revisar suscripciones que ya no uso',{cat:k.fin,date:plus(-3)});
 it('Vaciar el cajón del escritorio',{cat:k.casa,proj:'ex-p1',...ago(1)}); it('Elegir dónde va la mesa',{cat:k.casa,proj:'ex-p1',...ago(3)}); it('Primera caminata de media hora',{cat:k.salud,proj:'ex-p3',...ago(2)});
 const idn = (t,n,x={}) => put('ex-i'+l.length,{...blank('idea'),t,n,o:t0-l.length*1000,...x});
 idn('Cena temática una vez al mes','Cada persona trae un plato de un país distinto.',{pin:true}); idn('Un cuaderno solo para recetas de la familia','Pedir a cada uno su favorita.',{cat:k.casa}); idn('Mañanas sin pantalla','Probar una semana y ver qué tal.',{cat:k.salud}); idn('Podcast corto sobre el barrio','');
 put('ex-v1',{kind:'vaso',p:2,b:4,h:3,at:t0-5*864e5}); put('ex-v2',{kind:'vaso',p:4,b:2,h:1,at:t0-9*864e5});
 it('Pagar la cuenta de la luz',{cat:k.fin,pri:3,...ago(1)});
 tx(l,'Ejemplos listos para probar');
}

/* ---------- arranque ---------- */
$('find').insertAdjacentHTML('afterbegin',ic('buscar')); $('newb').innerHTML = ic('mas')+'<span>Nueva</span>'; $('newb').setAttribute('aria-label','Nueva tarea o idea'); $('tagb').innerHTML = ic('tag'); $('catedit').innerHTML = ic('lapiz');
$('foot').innerHTML = `<button data-a="cats">${ic('baja')}Copia de tus datos</button>`;
addEventListener('hashchange',route);
document.addEventListener('visibilitychange', () => { if (!document.hidden) render(true); });
const hot = window.claude?.hot;
function boot(s={}) {
 if (s.q) { q = s.q; $('q').value = q; } if (s.cap) $('capt').value = s.cap;
 for (const [id,j] of s.Q||[]) Q.set(id,j);
 rebuild(); route(); connect();
 if (s.E) (s.E.tipo==='item'?openEd:openProj)(s.E.d,s.E.id,s.E.was);
}
hot?.snapshot?.(() => ({q,cap:$('capt').value,Q:[...fly,...Q],E:E&&(E.tipo==='item'||E.tipo==='proj')?{tipo:E.tipo,id:E.id,was:E.was,d:{...E.d,...(E.tipo==='item'?readEd():readProj())}}:null}));
if (hot?.ready) hot.ready(d => boot(d||{})); else boot(hot?.data||{});
if (LOCAL) {
 dl = {save: async ({filename,data}) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data],{type:'application/json'})); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href),60000); }};
 if (location.protocol==='https:' || location.hostname==='localhost') navigator.serviceWorker?.register('sw.js').catch(() => {});
}
window.claude?.use?.('downloads')?.then?.(d => { dl = d; }, () => {});
}
