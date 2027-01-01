const $=s=>document.querySelector(s), side=$('aside'), article=$('article'), q=$('#q'), sort=$('#sort')
const families={RH:'Riemann hypothesis',BSD:'Birch and Swinnerton-Dyer',Shtukas:'Absolute shtukas'}
const data=corpus.items.map((e,i)=>{
 const [id,title,cue,reading,prior,question,answer]=notes[i]
 return {...e,id,title,cue,reading,prior,question,answer,num:String(i+1).padStart(2,'0'),search:[...notes[i],families[e.family],e.family,e.path,e.code,e.label].join(' ').toLowerCase()}
})
let family='All'
const html=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const current=()=>data.find(d=>d.id===location.hash.slice(1))||data[0]
function browse(){
 const term=q.value.trim().toLowerCase().split(/\s+/)
 let rows=data.filter(d=>(family==='All'||family===d.family)&&term.every(t=>d.search.includes(t))&&(sort.selectedIndex!==2||!d.hits))
 if(sort.selectedIndex===1)rows.sort((a,b)=>a.hits-b.hits)
 $('#count').textContent=rows.length+' of '+data.length
 $('#list').innerHTML=rows.map(d=>`<a href="#${d.id}" aria-current="${d===current()}"><small>${d.num} &nbsp; / &nbsp; ${d.family}</small>${d.title}</a>`).join('')||'<p>No matching strategies.</p><button id="reset">Clear filters</button>'
 if(!rows.length)$('#reset').onclick=()=>{q.value='';sort.selectedIndex=0;$('.filters button').click()}
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',family===b.textContent))
 return rows
}
for(const k of ['All',...Object.keys(families)]){
 const b=document.createElement('button');b.textContent=k;b.onclick=()=>{family=k;browse()};$('.filters').append(b)
}
q.oninput=sort.onchange=browse
q.onkeydown=e=>{if(e.key==='Enter')$('#list a')?.click()}
$('#mobile').onclick=()=>{side.classList.toggle('open');if(side.classList.contains('open'))q.focus()}
$('#list').onclick=e=>{if(e.target.closest('a')){side.classList.remove('open');window.scrollTo(0,0)}}
function unionBound(u, exponent){
 const denominator=u**exponent
 const tests=u*u
 // Always round the percentage up: 33.33% is not an upper bound for 1/3.
 const percent=Math.ceil(10000*tests/denominator)/100
 const reason=exponent===2
  ? 'The extra checks cancel the gain in precision. A 100% ceiling does not mean failure is certain.'
  : 'One factor of U survives in the denominator. Doubling U halves the ceiling.'
 return `<b>${tests} checks × 1/${denominator} each</b>
 <p>Chance of at least one failure ≤ ${percent}%</p>
 <div style="background:#598678;border-radius:6px"><div style="height:12px;border-radius:6px;background:#ffd398;width:${percent}%"></div></div>
 <p>${reason} No independence assumption is needed.</p>`
}
function demo(id){
 let exponent=3
 const controls={
 walls:['Move the test point',0,100,41,x=>{
 let hits=0
 const bars=Array.from({length:7},(_,i)=>{
 const l=i*14,r=l+16,on=x>=l&&x<=r;hits+=+on
 return `<rect x="${l*5+10}" y="${i*16+4}" width="80" height="11" rx="4" fill="${on?'#ffcb84':'#75b89d'}"/>`
 }).join('')
 return `<svg role="img" aria-label="Intervals intersected by a moving test point" viewBox="0 0 520 120">${bars}<path d="M${10+x*5} 0v120" stroke="white" stroke-width="2"/></svg><b>${hits} exception${hits===1?'':'s'} · ${7-hits} safe</b>`
 }],
 loop:['Copies to subtract',0,6,1,n=>`<b>(3, −5, 2) − ${n}(1, −1, 0)</b><p>Result &nbsp; (${3-n}, ${n-5}, 2) &nbsp; · &nbsp; Total 0</p><b>${n===3?'Defect cleared. The total survived.':'First coordinate still '+(3-n)}</b>`],
 shifts:['Scale U',1,100,10,u=>unionBound(u,exponent)],
 cap:['Choose gain target R',1,14,4,r=>`<b>${r} ≤ gain ≤ 7</b><p>${r>7?'Impossible. Both bounds cannot hold.':'Still compatible. Can you force a contradiction?'}</p>Fixed cost C = 3 &nbsp; · &nbsp; Ceiling B = 2C + 1</p>`],
 rose:['Offset d',-4,4,2,d=>`<b>Limit A = ${10+2*d} &nbsp; · &nbsp; Limit B = 10</b><p>${d?'Incompatible limits. Make them agree.':'The calibration forces a zero offset.'}</p>`],
 sites:['Choose a setting',1,3,1,n=>`<b>A ${n<=2?'✓':'×'} &nbsp; B ${n>=2?'✓':'×'}</b><p>${n===2?'One witness works for both.':'Only one requirement holds here.'}</p>`],
 lanes:['Lane count',1,10,4,n=>[3,8,5].map(v=>`<div>Module ≥ ${v} &nbsp; ${n>=v?'✓ ready':'waiting'}</div>`).join('')+`<b>${n>=8?'Ready to assemble':'Find a shared width'}</b>`],
 log:['Choose x',1,5,3,x=>`<b>g(x) = x − 2 &nbsp; · &nbsp; exp(g) ≈ ${Math.exp(x-2).toFixed(3)}</b><p>${x>2?'Inside the original domain':'Inside the extension'} · still positive</p>`],
 span:['Weight a, with b fixed at 2',-5,5,1,a=>`<b>${a}(1,0,1) + 2(0,1,1)</b><p>Image &nbsp; (${a}, 2, ${a+2}) &nbsp; · &nbsp; z = x + y</p>`]
 }
 const [label,min,max,val,draw]=controls[id]
 $('#lab').innerHTML=`<div id="visual"></div><label class="controls" style="margin-top:18px" for="slider">${label}<output id="val"></output></label><input type="range" id="slider" min="${min}" max="${max}" value="${val}">`
 const s=$('#slider')
 s.oninput=()=>{$('#visual').innerHTML=draw(+s.value);$('#val').textContent=s.value}
 if(id==='shifts'){
  $('#lab').insertAdjacentHTML('afterbegin', `<label for="rate">Failure bound per check </label>
   <select id="rate" style="background:#faf9f4;color:#133e34">
    <option value="3">1/U³</option><option value="2">1/U²</option>
   </select>`)
  $('#visual').setAttribute('aria-live','polite')
  $('#rate').onchange=e=>{exponent=Number(e.target.value);s.oninput()}
 }
 s.oninput()
}
function show(){
 const d=current()
 document.title=d.title+' · Heuristica'
 article.innerHTML=`<div class="tag">${d.num} / ${families[d.family]} <button id="next">Next →</button></div>
 <h1>${d.title}</h1><p class="lead">${d.cue}</p>
 <figure><small>Try it · simplified example</small><p>${d.question}</p><div id="lab"></div><details><summary>See the reasoning</summary><p>${d.answer}</p></details></figure>
 <h3>Inside the proof</h3><p>${d.reading}</p><a href="${d.url}" target="_blank" rel="noopener"><code>${d.label}</code> ↗</a>
 <details><summary>Inspect Lean · lines ${d.start}–${d.end}</summary><pre>${d.code.split('\n').map((l,i)=>'<i>'+(d.start+i)+'</i>'+html(l)).join('\n')}</pre><code class="dim">${d.repo} / ${d.path} · ${d.sha.slice(0,8)}</code></details>
 <section><h3>What might be new?</h3><p>${d.prior}</p>
 <b>${d.hits} / ${corpus.count.toLocaleString('en-US')} older files matched</b><p class="dim">Mathlib v4.19.0 · <code>${d.keys.join('</code> and <code>')}</code> within 19 lines. This counts spellings. Historical novelty remains open.</p>
 ${d.samples.map((s,i)=>`<a href="${s}">Match ${i+1} ↗</a> &nbsp;`).join('')}</section>`
 demo(d.id)
 $('#next').onclick=()=>{let rows=browse();if(rows.length<2)rows=data;location.hash=rows[(rows.indexOf(d)+1)%rows.length].id}
 browse();window.scrollTo(0,0)
}
window.onhashchange=show
show()
