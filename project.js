'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
let rule=0,study=1;
const data=[
 [18.27,14.08,22.46,'All opening records','A story with three opening records contributes three times. Each pair of those records shares a topic.'],
 [9.19,4.55,13.83,'50 ms pairing','Pairs of compatible records within 50 ms count once. This tests sensitivity to possible duplicate logging.'],
 [6.99,2.31,11.68,'Once per article per day','Each article contributes once per reader per day, however often it appears in the log.']
];
function choose(i){rule=i;all('.plotrow').forEach((el,n)=>el.setAttribute('aria-pressed',n===i));$('#explain').textContent=data[i][4]}
function plot(){
 $('#plot').replaceChildren();
 data.forEach(([m,a,b,e],i)=>{
 const btn=document.createElement('button');btn.className='plotrow';
 btn.innerHTML='<span class="label"><span>'+e+'</span><b>'+m.toFixed(2)+'　['+a.toFixed(2)+', '+b.toFixed(2)+']</b></span><span class="barline"><span class="ci"></span></span>';
 const ci=btn.querySelector('.ci');ci.style.left=a*4+'%';ci.style.width=(b-a)*4+'%';btn.onclick=()=>choose(i);$('#plot').append(btn)
 });choose(rule)
}

function simulate(){
 const n=+$('#reps').value;$('#count').textContent=n;
 $('#example-note').textContent=n===1?'Both counts give the same gap, −16.67 percentage points.':n===2?'The recorded gap is now zero. The distinct articles still cover a broader mix than the recommendations.':'With repeated records of A, the gap is positive. Counting each article once still gives −16.67 points.';
 const aa=n*(n-1)/2, total=(n+2)*(n+1)/2;
 $('#pairgrid').innerHTML='<i class="aa"></i>'.repeat(aa)+'<i class="ab"></i>'.repeat(n)+'<i></i>'.repeat(n+1);
 $('#pairlegend').innerHTML='<b>'+(aa+n)+' of '+total+' pairs share a topic</b><br>'+aa+' same article · '+n+' different articles on sports · '+(n+1)+' mixed topics';
 const items=[['Newsroom','ABDC'],['All records','A'.repeat(n)+'BC'],['Distinct articles','ABC']];
 $('#simulation').innerHTML='<div class="fine">'+'A, B, D (sports) &nbsp; · &nbsp; C (science)'+'</div>'+items.map(([name,v],i)=>{
 const total=v.length*(v.length-1)/2,same=total-(v.length-1),p=same/total,pp=100*(p-.5);
 return '<div class="sim"><small><b>'+name+'</b><span>'+same+' / '+total+' = '+(100*p).toFixed(2)+'%</span></small><div class="tiles">'+Array.from(v,c=>'<span class="'+(c==='C'?'science':'sport')+'">'+c+'</span>').join('')+'<strong>'+(i===0?'Reference':((pp>0?'+':'')+pp.toFixed(2)+' pp'))+'</strong></div></div>'
 }).join('')
}
$('#reps').oninput=simulate;
function studyView(i){
 study=i;all('[data-set]').forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
 const hdr=['Dataset','Readers',i?'User-days':'Eligible impressions',...(i?['All records','Once per article','Reduction']:['Gap [95% interval]'])];
 const rows=[
 [['PENS','200,816','217,614 / 500,000','+7.91 [7.76, 8.06]'],['EB-NeRD Small','751','1,402 / 477,534','+3.79 [0.54, 7.04]']],
 [['Insightea','237','717','18.27','6.99','11.27'],['PENS','201,426','217,612','7.908','7.906','0.002'],['EB-NeRD Small','16,194','86,129','5.829','5.465','0.364']],
 [['PENS','2,690','2,696','7.447','7.310','0.138'],['EB-NeRD Small','16,156','85,897','5.802','5.438','0.364']]
 ][i];
 const msg=[
 'We compared distinct clicked articles with all candidates in the same list. Each eligible list had clicks on at least two different articles. Only 0.29% of EB-NeRD Small impressions qualified, compared with 43.52% in PENS.',
 'How often did two records from the same day refer to the same article? The mean probability was 14.71% in Insightea, below 0.01% in PENS and 0.49% in EB-NeRD Small.',
 'Could the daily gaps look stable simply because only one list was recorded? Among days with multiple lists, repeated article IDs appeared in the clicks on 26 of 2,696 PENS days and 5,973 of 85,897 EB-NeRD Small days. This restriction changes the sample.'
 ][i];
 $('#outside').innerHTML='<p>'+msg+'</p><div class="scroll" tabindex="0"><table><thead><tr>'+hdr.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((a,j)=>'<td data-column="'+hdr[j]+'">'+a+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="fine">'+(i?'Percentage points. Reductions use unrounded estimates. PENS and EB-NeRD Small pool candidates across the day’s lists. Insightea uses personal newsroom recommendations.':'Percentage points, with simultaneous 95% intervals.')+'</p>';
}
all('[data-set]').forEach(b=>b.onclick=()=>studyView(+b.dataset.set));
function render(){plot();simulate();studyView(study)}
function toggle(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'));document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
all('a').forEach(a=>a.addEventListener('click',()=>toggle(false)));
function highlight(){let sid=all('main section').filter(s=>s.getBoundingClientRect().top<=125).pop()?.id||'overview';if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)sid='datasets';all('nav a').forEach(a=>{a.classList.toggle('current',a.hash==='#'+sid);if(a.hash==='#'+sid)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',highlight,{passive:true});
// A sign-transition diagram built only from four group counts.
// Spacing follows the layout, without any reader-level measurements.
function drawFlows(){
 const groups = [
   ['positive',106, 18, 154, 18,167],
   ['negative',55,195,312,217,312],
   ['zero',1,168,168,180,180],
   ['reverse',75,83,166,195,281]
 ];
 const node=(tag,attrs,parent)=>{
   const child=document.createElementNS('http://www.w3.org/2000/svg',tag);
   for(const [k,v] of Object.entries(attrs)) child.setAttribute(k,v);
   parent.append(child);
   return child;
 };
 for(const [key,count,a,b,c,d] of groups){
   const g=node('g',{class:'bundle '+key},$('#flows'));
   for(let i=0;i<count;i++){
     const t=(i+.5)/count;
     // Give each bundle a soft edge and a small spread at both ends.
     const wave=Math.sin(i*9.17)*Math.sin(i*1.763);
     const u=t+Math.sin(t*Math.PI)*wave*.105;
     const v=t+Math.sin(t*Math.PI)*Math.cos(i*7.12)*.12;
     const left=(a+(b-a)*u).toFixed(2), right=(c+(d-c)*v).toFixed(2);
     const bend=10*Math.sin(i*2.4);
     const x=(221+bend).toFixed(1),y=(344+bend).toFixed(1);
     node('path',{d:'M79 '+left+' C'+x+' '+left+' '+y+' '+right+' 485 '+right},g);
     node('circle',{cx:79,cy:left,r:2.25},g);
     node('circle',{cx:485,cy:right,r:2.25},g);
   }
 }
}
drawFlows();
const notes={
 reverse:'75 readers crossed the line. Openings went from more concentrated than recommendations to less concentrated.',
 positive:'106 readers stayed above the line. Their openings were more concentrated than recommendations under both rules.',
 negative:'55 readers stayed below the line. Their openings were less concentrated than recommendations under both rules.',
 all:'Of 237 readers, 75 changed sides and 161 stayed on the same side. One reader’s gap fell to zero.'
};
const paired=$('#paired'), cycle=$('#cycle'), annotation=$('#annotation');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const groups=['reverse','positive','negative'];

let running=!motion.matches, visible=false, timer=0;
function trace(group){
 paired.dataset.focus=group;
 all('.trace button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.focus===group));
 // Pause live announcements during autoplay.
 annotation.setAttribute('aria-live',running?'off':'polite');
 const text=notes[group];
 if(annotation.textContent!==text) annotation.textContent=text;
}
function schedule(){
 clearTimeout(timer);
 if(!running||document.hidden||!visible)return;
 timer=setTimeout(()=>{
   trace(groups[(groups.indexOf(paired.dataset.focus)+1)%groups.length]);
   schedule();
 },1300)
}
function setPlayback(on,group=paired.dataset.focus){
 running=on;
 const title=(running?'Pause':'Start')+' automatic highlighting';
 cycle.classList.toggle('paused',!running);
 cycle.setAttribute('aria-label',title);cycle.title=title;
 trace(group); schedule();
}
cycle.onclick=()=>setPlayback(!running);
$('#threads').onclick=()=>setPlayback(false);
all('.trace button').forEach(b=>b.onclick=()=>setPlayback(false,b.dataset.focus));
document.addEventListener('visibilitychange',schedule);
motion.addEventListener('change',e=>{if(e.matches)setPlayback(false)});
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting&&entry.intersectionRatio>=.4;
 schedule();
},{threshold:[0,.4]}).observe(paired);
setPlayback(running);
render();highlight();
