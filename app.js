 
const LIVES = [
  ['death','Someone in the family has died','Pensions, insurance, a one-time grant'],
  ['farm','I farm, or my crop is damaged','Income support and crop insurance'],
  ['work','I need paid work','Guaranteed rural work'],
  ['biz','I want to start or grow a small business','Vendor, artisan and small loans'],
  ['study','Paying for college','Education loans with help on interest'],
  ['baby','We are expecting, or just had a baby','Money for the mother'],
  ['health','Someone needs hospital treatment','Free treatment up to ₹5 lakh'],
  ['old','Growing old, or caring for parents','Health cover and pension'],
  ['disability','Living with a disability','Pension and the disability ID'],
  ['home','We need a home or a gas connection','House help and LPG']
];
 
const {papers: PAPERS, schemes: SCHEMES, checked: CHECKED, name: NAME} = window.DATA;
 
const $ = id => document.getElementById(id);
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
let state = {life:null, area:'', gender:'', age:'', have:[], ans:{}, step:1};
const blank = () => ({life:null, area:'', gender:'', age:'', have:[], ans:{}, step:1});
 
// the answer that rules a scheme out, if the person gave one
const failed = c => (c.ask || []).find(q => state.ans[q.k] && state.ans[q.k] !== 'u' && state.ans[q.k] !== q.ok);
const missingOf = c => c.docs.filter(d => !state.have.includes(d));
const inFolder = () => SCHEMES.filter(c => c.s.includes(state.life) && !ruledOut(c) && !failed(c));
 
// why a scheme is ruled out by what the person told us, or '' if it isn't
function ruledOut(c){
  const a = state.age === '' ? null : +state.age;
  if (c.w && state.gender === 'm') return 'It is for women.';
  if (c.area && state.area && c.area !== state.area) return c.area === 'r' ? 'It is for people in villages.' : 'It is for people in towns and cities.';
  // in a death, the age typed may not be the claimant's, so age is always the user's own
  if (a !== null && c.min && a < c.min) return `It starts at age ${c.min}.` + (c.id === 'widow' ? ' Your state may have its own pension with other ages, so ask.' : '');
  if (a !== null && c.max && a > c.max) return `It is for ages up to ${c.max}.`;
  return '';
}
 
// the papers to fetch, prerequisites first, without repeats
function route(ids){
  const out = [], seen = new Set(state.have);
  const add = id => { if (seen.has(id)) return; seen.add(id); PAPERS[id].need.forEach(add); out.push(id); };
  ids.forEach(add);
  return out;
}
 
function questions(c){
  if (!c.ask) return '';
  return `<div class="quiz"><h4>Is this you?</h4>${c.ask.map(q => { const a = state.ans[q.k] || '';
    return `<div class="q"><p>${q.q}</p><div class="yn">${[['y','Yes'],['n','No'],['u','Not sure']].map(([v,t]) => `<button class="pill" data-q="${q.k}" data-v="${v}" data-c="${c.id}" aria-pressed="${a === v}">${t}</button>`).join('')}</div>${a === 'u' ? `<p class="tip"><b>How to find out:</b> ${q.how}</p>` : a && a !== q.ok ? `<p class="tip no">${q.no}</p>` : ''}</div>`; }).join('')}</div>`;
}
function card(c){
  const i = SCHEMES.indexOf(c), missing = missingOf(c), no = failed(c);
  const have = c.docs.filter(d => state.have.includes(d));
  return `<article class="file ${no ? 'x' : missing.length ? 'm' : ''}" id="c-${c.id}">
    <span class="tab">${no ? 'Probably not for you' : missing.length ? `${missing.length} paper${missing.length > 1 ? 's' : ''} to get` : 'Your papers are ready'}</span>
    <h3>${c.n}</h3><div class="official">${c.o}</div>
    <p class="get">${c.get}</p>
    ${questions(c)}
    ${have.length ? `<ul class="docs">${have.map(d => `<li>${PAPERS[d].n}</li>`).join('')}</ul>` : ''}
    ${route(missing).map(id => `<details class="getit" data-k="${c.id}-${id}"><summary><span>${PAPERS[id].n}${c.docs.includes(id) ? '' : ' (needed first)'}</span><em>How do I get this?</em></summary><p>${PAPERS[id].where} ${PAPERS[id].tip}</p><p>${PAPERS[id].src ? `<a href="${PAPERS[id].src}" target="_blank" rel="noopener">Official page</a>` : '<small class="official">General advice, not confirmed officially.</small>'}</p></details>`).join('')}
    ${c.official ? '' : '<p class="gap">These are the usual papers. We could not confirm an official list, so ask before you go.</p>'}
    <p><b>Where to apply:</b> ${c.apply}</p>
    ${c.must ? `<p class="must"><b>Don't miss:</b> ${c.must}</p>` : ''}
    <details data-k="${c.id}-rule"><summary>Read the full rule</summary><p>${c.check}</p></details>
    ${c.gap ? `<p class="gap">${c.gap}</p>` : ''}
    <div class="acts"><button class="btn" data-print="${i}">Print a slip</button><button class="btn line" data-copy="${i}">Copy my checklist</button><button class="btn line" data-say="${i}">Read aloud</button><a href="${c.url}" target="_blank" rel="noopener">Official website</a></div>
    <p class="src">Checked against: ${c.src.map((u,k) => `<a href="${u}" target="_blank" rel="noopener">${new URL(u).hostname.replace('www.','')}${c.src.length > 1 ? ' ('+(k+1)+')' : ''}</a>`).join('')}</p>
  </article>`;
}
 
// one thing to do now: apply if something is ready, otherwise fetch the paper that unblocks the most
function today(fit){
  if (!fit.length) return '';
  const sure = c => (c.ask || []).filter(q => state.ans[q.k] === q.ok).length - (c.ask || []).length;
  const ready = fit.filter(c => !missingOf(c).length).sort((a,b) => sure(b) - sure(a))[0];
  let title, text;
  if (ready && !sure(ready)){ title = `Go and ask about: ${ready.n}`; text = `Carry your papers. Where: ${ready.apply}`; }
  else if (ready){ title = `Check if this fits: ${ready.n}`; text = 'You have its papers. Answer its yes or no questions below, then go.'; }
  else {
    const first = firstPaper(fit);
    const id = first ? first[0] : route(missingOf([...fit].sort((a,b) => missingOf(a).length - missingOf(b).length)[0]))[0];
    title = `Get your ${PAPERS[id].n}`; text = `${PAPERS[id].where} ${PAPERS[id].tip}`;
  }
  const dates = fit.filter(c => c.must).map(c => `<li><b>${c.n}:</b> ${c.must}</li>`).join('');
  return `<aside class="first"><small>Your one thing to do now</small><h3>${title}</h3><p>${text}</p>${dates ? `<ul>${dates}</ul>` : ''}</aside>`;
}
 
function slip(c){
  const steps = route(missingOf(c));
  $('slip').innerHTML = `<h1>${c.n}</h1><p>${c.o}. ${c.get}</p>
    <h2>Carry these</h2><ul>${c.docs.map(d => `<li>${state.have.includes(d) ? '☑' : '☐'} ${PAPERS[d].n}</li>`).join('')}</ul>
    ${steps.length ? `<h2>Get these first, in order</h2><ol>${steps.map(d => `<li>${PAPERS[d].n}: ${PAPERS[d].where}</li>`).join('')}</ol>` : ''}
    <h2>Where to go</h2><p>${c.apply}</p>${c.must ? `<p><b>Don't miss:</b> ${c.must}</p>` : ''}
    <h2>Before you go</h2><p>${c.check}</p>
    <p><small>${c.url}<br>From ${NAME}, not a government site. Checked ${CHECKED}. Please confirm at the office.</small></p>`;
  window.print();
}
 
// the single paper that stands in the way of the most schemes in this folder
function firstPaper(fit){
  const count = {};
  fit.forEach(c => route(c.docs.filter(d => !state.have.includes(d))).forEach(d => count[d] = (count[d] || 0) + 1));
  // only papers you can apply for right away: everything they need is already ticked
  return Object.entries(count).filter(([id,n]) => n > 1 && PAPERS[id].need.every(x => state.have.includes(x))).sort((a,b) => b[1] - a[1])[0];
}
function folderText(){
  const fit = inFolder();
  const todo = route([...new Set(fit.flatMap(c => c.docs))]);
  return [NAME + ': what we can try for', ...fit.map(c => '• ' + c.n + ': ' + c.get), '',
    todo.length ? 'Papers to get, in order:\n' + todo.map((d,i) => `${i+1}. ${PAPERS[d].n}`).join('\n') : 'All papers ticked.', '',
    'Checked ' + CHECKED + '. Not a government site, so confirm at the office.'].join('\n');
}
 
function renderResults(){
  const open = [...document.querySelectorAll('#results details[open]')].map(d => d.dataset.k);
  const mine = SCHEMES.filter(c => c.s.includes(state.life));
  const fit = mine.filter(c => !ruledOut(c)), out = mine.filter(ruledOut);
  const missing = c => missingOf(c).length;
  const live = fit.filter(c => !failed(c));
  const ready = fit.filter(c => !missing(c)), need = fit.filter(missing).sort((a,b) => missing(a) - missing(b));
  let h = `<nav class="tally" aria-label="Summary"><a href="#ready">${ready.filter(c => !failed(c)).length} with papers ready</a><a class="m" href="#need">${need.filter(c => !failed(c)).length} to get papers for</a><button class="reset" data-reset="1">Start over</button></nav>`;
  h += today(live);
  if (fit.some(c => c.ask)) h += `<p class="hint">Answer the yes or no questions on each card and this list gets sharper.</p>`;
  if (fit.length) h += `<p class="share"><a class="btn line" href="https://wa.me/?text=${encodeURIComponent(folderText())}" target="_blank" rel="noopener">Send this list on WhatsApp</a></p>`;
  if (ready.length) h += `<h3 class="group" id="ready">You have the papers for these</h3>${ready.map(card).join('')}`;
  if (need.length) h += `<h3 class="group" id="need">Close, but get these papers first</h3>${need.map(card).join('')}`;
  if (!fit.length) h += `<p class="none">Nothing here matches what you told us. Try <a href="https://www.myscheme.gov.in/" target="_blank" rel="noopener">myScheme</a>, which covers far more, or ask at your Gram Panchayat or ward office.</p>`;
  if (out.length) h += `<details><summary>${out.length} we left out, and why</summary><ul>${out.map(c => `<li><b>${c.n}.</b> ${ruledOut(c)}</li>`).join('')}</ul></details>`;
  $('results').innerHTML = h;
  open.forEach(k => { const d = document.querySelector(`#results details[data-k="${k}"]`); if (d) d.open = true; });
}
 
const KEY = 'milega-folder';
function keep(){
  try { $('remember').checked ? localStorage.setItem(KEY, JSON.stringify(state)) : localStorage.removeItem(KEY); } catch {}
}
function render(){
  keep();
  $('lives').innerHTML = LIVES.map(([k,t,d]) => `<button class="life" data-life="${k}" aria-pressed="${state.life === k}"><b>${t}</b><span>${d}</span></button>`).join('');
  const pills = (key, opts) => opts.map(([v,t]) => `<button class="pill" data-set="${key}" data-v="${v}" aria-pressed="${state[key] === v}">${t}</button>`).join('');
  $('area').innerHTML = pills('area', [['r','Village'],['u','Town or city']]);
  $('gender').innerHTML = pills('gender', [['w','A woman'],['m','A man'],['x','Other']]);
  if (!state.life && state.step !== 4) state.step = 1;
  document.body.dataset.step = state.step;
  $('s2').hidden = $('s3').hidden = !state.life;
  document.querySelectorAll('.trail [data-step-to]').forEach(b => { b.disabled = !state.life && +b.dataset.stepTo > 1 && +b.dataset.stepTo < 4; b.setAttribute('aria-current', +b.dataset.stepTo === state.step ? 'step' : 'false'); });
  $('back').hidden = state.step === 1; $('brand').hidden = state.step !== 1;
  if (!state.life) return;
  const ids = [...new Set(SCHEMES.filter(c => c.s.includes(state.life)).flatMap(c => c.docs))];
  $('tray').innerHTML = ids.map(id => `<label class="paper ${state.have.includes(id) ? 'have' : ''}"><input type="checkbox" data-paper="${id}" ${state.have.includes(id) ? 'checked' : ''}><span>${PAPERS[id].n}${PAPERS[id].hint ? `<small>${PAPERS[id].hint}</small>` : ''}</span></label>`).join('');
  renderResults();
}
 
function plain(c){
  const miss = route(c.docs.filter(d => !state.have.includes(d)));
  return [c.n + ' (' + c.o + ')', c.get, 'Check first: ' + c.check, 'Papers: ' + c.docs.map(d => PAPERS[d].n).join(', '),
    miss.length ? 'Still to get, in order: ' + miss.map((d,i) => `${i+1}. ${PAPERS[d].n}: ${PAPERS[d].where}`).join(' ') : 'You ticked all the papers.',
    'Apply: ' + c.apply, c.url, 'From Milega, not a government site. Please confirm at the office.'].join('\n');
}
 
function go(step, push = true){
  hush(); if (step === 4 && state.step !== 4) state.from = state.step;
  state.step = state.life || step === 4 ? step : 1;
  smooth(render, () => scrollTo({top:0, behavior:'instant'}));
  if (push) try { history.pushState({step: state.step}, ''); } catch {}
}
addEventListener('popstate', e => go(e.state?.step || 1, false));
 
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.life){ state.life = d.life; go(2); }
  else if (d.stepTo) go(+d.stepTo);
  else if (b.id === 'back') go(state.step === 4 ? state.from || 1 : state.step - 1);
  else if (d.letter) letter(d.letter, b);
  else if (d.print) slip(SCHEMES[d.print]);
  else if (d.q){
    state.ans[d.q] = state.ans[d.q] === d.v ? '' : d.v;
    // keep the tapped button where it was on screen
    const sel = `[data-q="${d.q}"][data-v="${d.v}"][data-c="${d.c}"]`, y = b.getBoundingClientRect().top;
    keep(); renderResults();
    const n = document.querySelector(sel); if (n){ n.focus({preventScroll:true}); scrollBy({top: n.getBoundingClientRect().top - y, behavior:'instant'}); }
  }
  else if (d.set){ state[d.set] = state[d.set] === d.v ? '' : d.v; render(); }
  else if (d.copy){
    const done = t => { b.textContent = t; setTimeout(() => b.textContent = 'Copy my checklist', 2500); };
    try { navigator.clipboard.writeText(plain(SCHEMES[d.copy])).then(() => done('Copied'), () => done('Could not copy')); } catch { done('Could not copy'); }
  }
  else if (d.say) speak(SCHEMES[d.say], b);
  else if (d.reset){ state = blank(); $('age').value = ''; $('remember').checked = false; go(1); }
  else if (b.id === 'bigger'){ const on = document.body.classList.toggle('big'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Normal text' : 'Bigger text'; }
});
document.addEventListener('change', e => {
  const id = e.target.dataset.paper; if (!id) return;
  state.have = e.target.checked ? [...state.have, id] : state.have.filter(x => x !== id);
  e.target.closest('label').classList.toggle('have', e.target.checked);
  keep(); renderResults();
});
$('age').addEventListener('input', e => { state.age = e.target.value; keep(); if (state.life) renderResults(); });
$('remember').addEventListener('change', keep);
try {
  const old = JSON.parse(localStorage.getItem(KEY));
  if (old && Array.isArray(old.have)){ state = {...state, ...old, ans: old.ans || {}, step: 1, have: old.have.filter(x => PAPERS[x])}; $('age').value = state.age; $('remember').checked = true; }
} catch {}
 
const smooth = (change, after) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches){ change(); after?.(); return; }
  document.startViewTransition(change).updateCallbackDone.then(() => after?.());
};
 
/* ---------- turned away ---------- */
const field = (id, label) => `<label>${label}<input id="${id}" autocomplete="off"></label>`;
function drawStuck(){
  $('stuck').innerHTML = window.STUCK.map(s => `<details class="stuck" id="t-${s.id}"><summary>${s.say}${s.where ? `<span class="tag">${s.where}</span>` : ''}</summary>
    <ol>${s.steps.map(x => `<li>${x}</li>`).join('')}</ol>
    ${s.warn ? `<p class="must">${s.warn}</p>` : ''}
    ${s.letter ? `<h4>Write my appeal letter</h4><p class="official">What you type stays on this device and is not saved.</p><div class="letter">${field('l-name','Your name')}${field('l-office','Office you applied to')}${field('l-what','What you applied for')}${field('l-date','Date you applied')}${field('l-gsc','GSC or acknowledgement number')}${field('l-why','What happened, in one line')}</div><div class="acts"><button class="btn" data-letter="print">Print letter</button><button class="btn line" data-letter="copy">Copy letter</button></div>` : ''}
    <p class="src">${s.src.length ? 'Checked against: ' + s.src.map(([t,u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('') : 'General advice, not an official rule.'}</p></details>`).join('');
}
function letter(how, b){
  const v = id => $(id).value.trim() || '__________';
  const text = `To,\nThe Competent Officer (Sakala)\n${v('l-office')}\n\nSubject: Appeal about my application for ${v('l-what')}\n\nRespected Sir or Madam,\n\nI applied for ${v('l-what')} on ${v('l-date')}. My GSC or acknowledgement number is ${v('l-gsc')}.\n\nWhat happened: ${v('l-why')}\n\nI request you to look into this and direct that the service be provided. If it cannot be, please give me the reason in writing.\n\nThank you.\n\nName: ${v('l-name')}\nSignature:\nDate:\nPhone:`;
  if (how === 'print'){ $('slip').innerHTML = '<div class="lt"></div>'; $('slip').firstChild.textContent = text; window.print(); return; }
  const done = t => { b.textContent = t; setTimeout(() => b.textContent = 'Copy letter', 2500); };
  try { navigator.clipboard.writeText(text).then(() => done('Copied'), () => done('Could not copy')); } catch { done('Could not copy'); }
}
drawStuck();
 
/* ---------- voice ---------- */
let player = null, speaking = null;
function hush(){ player?.pause(); player = null; window.speechSynthesis?.cancel(); if (speaking) speaking.textContent = 'Read aloud'; speaking = null; }
function speak(c, b){
  const stop = speaking === b; hush(); if (stop) return;
  speaking = b; b.textContent = 'Stop reading';
  const done = () => { if (speaking === b) hush(); };
  const browser = () => {
    if (speaking !== b) return;
    if (!window.speechSynthesis){ b.textContent = 'No voice on this device'; return; }
    const u = new SpeechSynthesisUtterance(plain(c).replace(/https?:\S+/g,'').replace(/₹/g,'rupees '));
    u.lang = 'en-IN'; u.rate = .9; u.onend = done; speechSynthesis.speak(u);
  };
  player = new Audio(`audio/${c.id}.mp3`); player.onended = done;
  player.play().catch(browser);
}
 
/* ---------- chat: answers only from data.js, so it cannot invent a rule ---------- */
const WORDS = {
  death:'died death dead passed away expired widow husband wife father mother funeral vidhwa mrityu guzar',
  farm:'farm farmer farming crop kisan fasal agriculture land drought flood hail',
  work:'job work unemployed employment labour wage naukri kaam rozgar mgnrega nrega',
  biz:'business shop vendor stall loan artisan tailor carpenter potter dukaan dhandha startup mudra',
  study:'study student college education school fees degree padhai scholarship',
  baby:'pregnant pregnancy baby delivery maternity born child',
  health:'hospital treatment illness sick surgery medical health ayushman bimari ilaj',
  old:'old age elderly senior retired grandfather grandmother parents budhapa',
  disability:'disability disabled divyang handicap blind deaf wheelchair udid',
  home:'house home housing gas cylinder lpg cooking ghar makaan awas ujjwala'
};
const ALIAS = {
  aadhaar:'aadhaar aadhar adhar', mobile:'mobile number', bank:'bank account jan dhan passbook', ration:'ration', bpl:'bpl', income:'income certificate',
  death:'death certificate', age:'age proof', land:'land record rtc patta', pan:'pan', udid:'udid disability certificate', mcp:'mcp card', birth:'birth certificate', vend:'vending certificate'
};
const SAMPLES = ['My husband has died. What can I get?','My crop is damaged','How do I get an income certificate?','Health cover for my 72 year old father','I sell vegetables and need a loan','What papers do I need for a disability pension?'];
const norm = t => ' ' + t.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g,' ') + ' ';
// true if two words differ by one letter added, dropped, changed or swapped
function close(a, b){
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}
// typo forgiveness only for longer words, so "home" never turns into "some"
const has = (t, list) => list.split(' ').filter(w => t.includes(' ' + w + ' ') || t.includes(' ' + w + 's ') || (w.length > 4 && t.split(' ').some(q => q.length > 4 && close(q, w)))).length;
let lastScheme = null;
const NAMES = {family:'family benefit',widow:'widow pension',pmjjby:'jeevan jyoti pmjjby life insurance',pmsby:'suraksha bima pmsby accident',pmkisan:'pm kisan pmkisan',pmfby:'fasal bima pmfby crop insurance',gramg:'mgnrega nrega ram g',svanidhi:'svanidhi street vendor vegetables hawker',vishwakarma:'vishwakarma',mudra:'mudra',vidyalaxmi:'vidyalaxmi education loan',vayvandana:'vay vandana',pmjay:'pmjay ayushman',pmmvy:'pmmvy matru vandana',oldage:'old age pension',divyang:'disability pension divyang',ujjwala:'ujjwala gas lpg',pmayg:'awas gramin',pmayu:'awas urban'};
 
function reply(text){
  const t = norm(text);
  if (/suicid|kill myself|end my life|want to die|marna chah|jeena nahi|आत्महत्या/.test(t))
    return {text:'I am very sorry you are carrying this. Please talk to someone now. Tele-MANAS is a free government mental health line: call 14416. If you are in immediate danger, call 112, and ask someone near you to stay with you.', chips:[]};
  if (lastScheme && /^ (and )?(what|which|where|how)?\s*(are )?(the )?(papers?|documents?)( do i need| needed)? $/.test(t))
    return {text: `For ${lastScheme.n}: ${lastScheme.docs.map(d => PAPERS[d].n).join(', ')}.${lastScheme.official ? '' : ' These are the usual ones, so confirm at the office.'}`, links: lastScheme.src, chips: []};
  if (lastScheme && /^ (and )?(where|how) (do i|to|can i) apply $/.test(t))
    return {text: `For ${lastScheme.n}: ${lastScheme.apply}`, links: lastScheme.src, chips: []};
  // a question about getting one paper
  const paper = Object.entries(ALIAS).filter(([,a]) => a.split(' ').length && t.includes(' ' + a.split(' ')[0] + ' ') || t.includes(' ' + a + ' ')).map(([k]) => k);
  if (paper.length && /how|where|get|make|apply|kaise|kahan/.test(t) && !/pension|scheme|yojana|benefit/.test(t)){
    const id = paper.includes('death') && /certificate/.test(t) ? 'death' : paper.includes('income') ? 'income' : paper[0];
    const steps = [...new Set([...PAPERS[id].need, id])];
    return {text: PAPERS[id].n + '\n' + steps.map((d,i) => `${i+1}. ${PAPERS[d].n}: ${PAPERS[d].where} ${PAPERS[d].tip}${PAPERS[d].src ? '' : ' (General advice, not confirmed officially.)'}`).join('\n'), links: PAPERS[id].src ? [PAPERS[id].src] : [], chips: []};
  }
  let found = SCHEMES.filter(c => has(t, NAMES[c.id]) >= 2 || (NAMES[c.id].split(' ').length === 1 && has(t, NAMES[c.id])) || ['svanidhi','ujjwala','mudra','pmkisan'].includes(c.id) && has(t, NAMES[c.id]));
  if (/70|seventy|7[1-9] |8[0-9] |9[0-9] /.test(t) && has(t, WORDS.health + ' cover')) found = SCHEMES.filter(c => c.id === 'vayvandana');
  if (found.length === 1){
    const c = lastScheme = found[0];
    return {chips: [['See it in my folder', c.s[0]], ['Where do I apply?'], ['What papers?']], text: `${c.n} (${c.o})\n${c.get}\n\nCheck first: ${c.check}\n\nPapers${c.official ? '' : ' (usual ones, confirm at the office)'}: ${c.docs.map(d => PAPERS[d].n).join(', ')}.\nApply: ${c.apply}`, links: c.src};
  }
  const lives = Object.keys(WORDS).map(k => [k, has(t, WORDS[k])]).filter(x => x[1]).sort((a,b) => b[1] - a[1]);
  if (lives.length){
    const k = lives[0][0], list = SCHEMES.filter(c => c.s.includes(k));
    const sorry = k === 'death' ? 'I am sorry for your loss. ' : '';
    return {text: `${sorry}These may help:\n${list.map(c => `• ${c.n}: ${c.get}`).join('\n')}\n\nTick your papers to see what is missing.`, chips: [['Open my folder', k]]};
  }
  return {text:'I can only answer from the schemes listed here, and I could not match that. Try saying what happened, like "my father died" or "I need a house". For everything else, use myScheme or ask at your Gram Panchayat or ward office.', links:['https://www.myscheme.gov.in/'], chips:[]};
}
 
function say(text, cls){ const p = document.createElement('p'); p.className = 'msg ' + (cls || ''); p.textContent = text; $('log').append(p); return p; }
function chips(list){ if (!list.length) return; const d = document.createElement('div'); d.className = 'chips';
  list.forEach(([label, life]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.dataset[life ? 'go' : 'sample'] = life || label; d.append(b); }); $('log').append(d); }
// small talk and follow-ups first, then the normal search
function answer(text){
  const t = norm(text).trim();
  const make = (text, chips = []) => ({text, chips});
  if (/^(hi+|hello|hey|namaste|namaskara|good (morning|afternoon|evening))$/.test(t))
    return make('Namaste. Tell me what happened in your own words. For example, "my father died" or "my crop is damaged".', SAMPLES.slice(0,3).map(s => [s]));
  if (/^(thanks|thank you|thank u|dhanyavad|dhanyavada|ok thanks|okay thanks)$/.test(t))
    return make('You are welcome. Before you go to the office, take originals and one photocopy of each paper.');
  if (/^(help|what can you do|who are you|what is this)$/.test(t))
    return make('I can tell you which listed schemes fit what happened, which papers they ask for, and how to get a paper. I am not a government service and I cannot apply for you.', SAMPLES.slice(0,3).map(s => [s]));
  if (lastScheme && /^(am i eligible|can i get it|can i apply|who can get (it|this))$/.test(t))
    return {text: `I cannot decide that, the office does. Here is what to check for ${lastScheme.n}: ${lastScheme.check}`, links: lastScheme.src, chips: []};
  if (lastScheme && /^(how much|how much (money|will i get|is it)|what (is the amount|will i get))$/.test(t))
    return {text: `${lastScheme.n}: ${lastScheme.get}`, links: lastScheme.src, chips: []};
  return reply(text);
}
 
// a "Read aloud" button under any answer about one scheme
function listenButton(c){
  const d = document.createElement('div'); d.className = 'chips';
  const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Read aloud';
  b.onclick = () => speak(c, b);
  d.append(b); $('log').append(d);
}
 
function ask(text){
  text = text.trim(); if (!text) return;
  const mine = say(text, 'me'), r = answer(text), p = say(r.text);
  (r.links || []).forEach((u,k) => { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.textContent = `Source ${k+1}`; p.append(k ? ' · ' : '\n\n', a); });
  chips(r.chips);
  if (lastScheme && r.text.includes(lastScheme.n)) listenButton(lastScheme);
  $('log').scrollTop = mine.offsetTop - $('log').offsetTop - 8;
}
const openChat = on => { $('chat').hidden = !on; $('open').hidden = on;
  if (on && !$('log').children.length){ say('Tell me what happened, or try one of these. I answer only from the checked list on this page.'); chips(SAMPLES.map(s => [s])); }
  (on ? $('q') : $('open')).focus(); };
$('open').onclick = () => openChat(true);
$('close').onclick = () => openChat(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('chat').hidden) openChat(false); });
$('ask').addEventListener('submit', e => { e.preventDefault(); ask($('q').value); $('q').value = ''; });
$('log').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.sample) ask(b.dataset.sample);
  if (b.dataset.go){ state.life = b.dataset.go; openChat(false); go(2); }
});
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
if (Rec){
  const mic = $('mic'); mic.hidden = false; let rec = null;
  mic.onclick = () => {
    if (rec){ rec.stop(); return; }
    rec = new Rec(); rec.lang = 'en-IN';
    rec.onresult = e => ask(e.results[0][0].transcript);
    rec.onerror = () => say('The microphone is not available here. Please type your question.');
    rec.onend = () => { rec = null; mic.classList.remove('on'); mic.textContent = 'Speak'; };
    try { rec.start(); mic.classList.add('on'); mic.textContent = 'Stop'; say('Listening. Your browser may send the audio to its maker to turn it into text.'); } catch { rec = null; }
  };
}
 
// works without a signal after the first visit (only on a real https site)
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
 
document.querySelectorAll('.appname, header .name').forEach(e => e.textContent = NAME);
const checkedOn = new Date(CHECKED + 'T00:00:00');
$('checked').textContent = checkedOn.toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'});
if (Date.now() - checkedOn > 90 * 864e5){ $('stale').hidden = false; $('stale').textContent = 'These rules were last checked over three months ago. Confirm on the official site before acting.'; }
 
// keep what was tapped if a new version of the page loads
const start = d => { if (d && d.state){ state = {...blank(), ...d.state}; $('age').value = state.age; } render(); };
window.claude?.hot?.snapshot?.(() => ({state}));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
 // links that point inside the page just scroll there, without touching Back history
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  e.preventDefault();
  $(a.getAttribute('href').slice(1))?.scrollIntoView();
});