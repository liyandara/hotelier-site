const parts=[
['Community','waiter','Opening soon','Ask, share and find a mentor in your own department.',['Questions by department','Mentors from senior managers','A route from hotel school to first job'],'Join free','#join'],
['News','lobby','Open now','Hotel news and events, chosen for people who work in the trade.',['Openings and people','Rules and standards','Trade shows and round tables'],'Read the news','#news'],
['Learning','kitchen','In preparation','Short courses and workshops, prepared at hotelier.edu.lk.',['Kitchen, service, rooms and leadership','Certificate of attendance first','Recognised awards are the next goal'],'Join free','#join'],
['Jobs','linen','Opening soon','Hotel jobs through Stratagem Careers. Job seekers never pay.',['Sri Lanka first','Your CV is shared only when you agree','Internships and first jobs'],'See hotel jobs','#jobs'],
['Hotel services','table','Available through Stratagem','Stratagem helps a hotel open, run and improve.',['Pre-opening, HR, funding and franchising','Supplies through Stratagem Trading','Mystery shopping and quality audits'],'Email us','mailto:info@hotelier.lk?subject=Hotel%20enquiry'],
['Partners','flame','Register interest now','Suppliers, schools, travel companies and associations meet hotels here.',['Supplier directory','Student placements','Shared events'],'Register interest','#join']];
const stories=[
['Sri Lanka passes 2.3 million visitors in 2026','218,178 people arrived between 1 and 24 December.','Newswire, 24 December 2026','https://www.newswire.lk/2026/12/24/sri-lanka-tourist-arrivals-surpass-2-3-million-in-2026/'],
['Sri Lanka acts against illegal foreign tourism businesses','Tourist Police, Immigration and the tourism authority will inspect together.','Newswire, 22 December 2026','https://www.newswire.lk/2026/12/22/sri-lanka-launches-crackdown-on-foreigners-illegally-operating-tourism-businesses/'],
['Maldives arrivals drop 10 percent in December','113,000 visitors by 19 December, against 126,000 a year earlier.','The Edition, 22 December 2026','https://edition.mv/business/56783'],
['Tourism levy income up almost 50 percent','Rs. 3.87 billion in 11 months, against Rs. 2.58 billion in all of 2025.','Newswire, 14 December 2026','https://www.newswire.lk/2026/12/14/tourism-levy-collections-surge-by-nearly-50-in-first-11-months-of-2026/']];
const $=i=>document.getElementById(i);
$('stories').innerHTML=stories.map(([t,d,s,u])=>`<li><a href="${u}"><h3>${t}</h3>${d}<small>${s}</small></a></li>`).join('');
const pos=parts.map((_,i)=>{const a=(i*60-90)*Math.PI/180;return[50+36*Math.cos(a),50+36*Math.sin(a)]});
$('wheel').insertAdjacentHTML('beforeend',parts.map((p,i)=>`<button type="button" style="left:${pos[i][0]}%;top:${pos[i][1]}%"><img src="/assets/${p[1]}.jpg" alt=""><span>${p[0]}</span></button>`).join(''));
const bs=[...$('wheel').querySelectorAll('button')];
const show=i=>{const[t,,s,d,l,b,u]=parts[i];bs.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));$('part').innerHTML=`<h3>${t}</h3><span class="state">${s}</span><p>${d}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="${u}">${b}</a>`};
bs.forEach((e,i)=>e.onclick=()=>show(i));show(0);
for(const a of document.querySelectorAll('[data-part]'))a.addEventListener('click',()=>show(parts.findIndex(p=>p[0]===a.dataset.part)));
$('part').addEventListener('click',e=>{if(e.target.textContent==='Register interest')$('ro').value='Supplier'});
$('f').onsubmit=e=>{
  e.preventDefault();
  const body=`Name: ${$('nm').value}\nI am a: ${$('ro').value}\nCountry: ${$('co').value}\n\nPlease add me to the first members' list.`;
  location.href=`mailto:info@hotelier.lk?subject=${encodeURIComponent('Join Hotelier Global')}&body=${encodeURIComponent(body)}`;
  $('msg').textContent='Your email app should now be open. Press send there to join. If nothing opened, write to info@hotelier.lk.';
};
