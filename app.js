const $=s=>document.querySelector(s), github='https://github.com/daivashaladhepale'

const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const art=[seq(9,i=>'<path d="M'+(85+i*17)+' 105 l55 -65 35 25 -55 65Z" opacity="'+(.25+i*.09)+'"/>'),seq(4,i=>'<path transform="translate(0 '+i*14+')" d="M28 64 H95l15 -15 13 25 24 -48 22 62 15 -35 15 11H332" opacity="'+(1-i*.19)+'"/>'),seq(5,i=>'<g transform="translate('+(122+i*9)+' '+(48-i*6)+') skewY(12)"><rect y="-20" width="83" height="99" rx="5" fill="#132b47"/><path d="M14 0h32M14 19h55M14 31h55M14 43h43M14 55h48"/></g>')]
art.push(
 seq(6,i=>`<rect x="${130+i*6}" y="30" width="100" height="100" rx="23" transform="rotate(${i*9} 180 80)" opacity=".65"/>`)+'<path d="M162 78l14 14 26-30" stroke-width="4"/>',
 seq(35,i=>{const h=6+Math.abs(Math.sin(i*.44))*Math.sin(i*Math.PI/35)*90;return `<path d="M${61+i*7} ${80-h/2}v${h}" stroke-width="3"/>`}),
 seq(9,i=>`<ellipse cx="180" cy="80" rx="86" ry="30" transform="rotate(${20*i} 180 80)" opacity=".65"/>`),
 '<path d="M75 80h65l12-30 20 65 18-83 17 62 9-14h69" stroke-width="3"/>'+seq(4,i=>`<circle cx="180" cy="80" r="${36+i*10}" opacity=".36"/>`),
 seq(7,i=>`<path d="M78 ${29+i*17} C170 ${29+i*17},190 ${131-i*17},282 ${131-i*17}"/><circle cx="78" cy="${29+i*17}" r="3"/>`)
)
function repoLink(i){
 const url = repos[i] ? github + "/" + repos[i] : github
 return `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="GitHub for ${projects[i][0]}">${repos[i] ? "GitHub" : "GitHub profile"}</a>`
}
$('.grid').innerHTML=projects.map(([title,stack,summary],i)=>`
 <article>
 <svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${art[i]}</svg>
 <small>${stack}</small><h3>${title}</h3><p>${summary}</p>
 <div class="row links"><button onclick="showCase(${i})" aria-label="Read case study for ${title}">Read case study</button>${repoLink(i)}</div>
 </article>`).join('')
function showCase(i){
 const [title,stack,summary,question,work,result]=projects[i]
 $('dialog div').innerHTML=`<small>${stack}</small><h3 id="caseTitle">${title}</h3><p>${question}</p><b>What I built</b><p>${work}</p><b>In practice</b><p>${result}</p>${repoLink(i)}`
 $('dialog').showModal()
 $('dialog').scrollTop=0
}
function rows(id,data){$(id).innerHTML+=data.map(([a,b,c])=>`<div class=item><small>${a}</small><div><h3>${b}</h3><p>${c}</p></div></div>`).join('')}
rows('#experience',jobs);rows('#skills',skills)
const qa=[
[/location|based|relocat|where.*(live|work|stay|located|available|move)|cities|city|hyderabad|pune|bangalore|bengaluru|mumbai|chennai|andhra/,'I am based in Hyderabad and open to working anywhere (ready to relocate). My top choices are Hyderabad, Pune and Bangalore, in that order. I am also open to Mumbai, Chennai and Andhra Pradesh.'],
[/availab|join|notice/,'I am available to join immediately.'],[/certif|credential/,skills[1][1]+' · July 2026'],[/monitor|observ|trac|grafana|latency|jaeger/,projects[1][4]],[/cloud|onix|sow|gemini|adk|vertex|proposal/,jobs[0][2]],[/rlhf|ppo|grpo|compute|evaluation|impact|sutherland/,jobs[1][2]],[/tun|llm|model|peft|nemo/,projects[0][4]],[/educat|degree|college|cgpa/,skills[2].slice(1).join(' · ')],[/hackathon|award/,skills[3].slice(1).join(' · ')],[/experience|years|background/,'I worked at Sutherland Global from July 2024 to July 2026, first as an AI intern and then as an AI/ML engineer. I then worked at Onix until October 2026.'],[/project|built|agent|work/,projects.map(p=>p[0]).join(' · ')],[/skill|stack|python|technolog|framework/,skills[0].slice(1).join('. ')],[/contact|email|reach/,$('footer a').textContent]]
$('form').onsubmit=e=>{e.preventDefault();$('#answer').textContent=qa.find(([re])=>re.test($('input').value.toLowerCase()))?.[1]||'I couldn’t match that question. Try a project name or email me below.'}
for(let q of ['Which locations do you prefer?', 'When can you join?','How do you fine-tune models?','What is your experience?']){let b=document.createElement('button');b.textContent=q;b.onclick=()=>{$('input').value=q;$('form').requestSubmit()};$('#ask .row').append(b)}




$('#skills').innerHTML='<h2>Technical skills<i>.</i></h2>'
rows('#skills',[skills[0],['Model training','NVIDIA NeMo, PEFT, LoRA and QLoRA','LLM fine-tuning and reinforcement learning from human feedback using PPO and GRPO.']])
for(const [id,title,data] of [['certifications','Certifications',certs],['education','Education',education],['awards','Awards',awards]]){
$('#ask').insertAdjacentHTML('beforebegin','<section id="'+id+'"><h2>'+title+'<i>.</i></h2></section>')
rows('#'+id,data)
}
qa.unshift([/certif|credential|badge/,certs.map(a=>a.slice(1).join(' ').trim()).join(' · ')],[/educat|degree|diploma|school|ssc|college|cgpa/,education.map(a=>a.join(' · ')).join('. ')],[/award|medal|hackathon|clash/,awards.map(a=>a[0]+' — '+a[1]).join('. ')])
for(let q of ['Which certifications do you have?','What awards have you won?']){const b=document.createElement('button');b.textContent=q;b.onclick=()=>{$('input').value=q;$('form').requestSubmit()};$('#ask .row').append(b)}
for(let a of document.querySelectorAll('a[href^=https]')){a.target='_blank';a.rel='noopener noreferrer'}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
if(!motion.matches){
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:580,easing:'ease-out'});observer.unobserve(target)}}))
document.querySelectorAll('.item,article,h2').forEach(e=>observer.observe(e))
document.querySelectorAll('article').forEach(el=>{
el.onpointermove=e=>{if(e.pointerType!=='mouse')return
const r=el.getBoundingClientRect()
el.style.transform='perspective(850px) rotateY('+((e.clientX-r.left)/r.width-.5)*16+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*16+'deg)'}
el.onpointerleave=()=>el.style.transform=''
})
}

qa.unshift(...[/healthcare|fine.tun/,/observab|tracing/,/statement of work|sow/,/gxp|compliance/,/policy saathi|insurance|paperwork/,/rasoi|recipe|cooking/,/health prediction/,/\brag\b|bm25|hybrid retrieval/].map((re,i)=>[re,projects[i][4]+' '+projects[i][5]]))
