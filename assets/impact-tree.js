/* SIRAI / Impact tree. The count represents reported beneficiaries, never visits. */
(()=>{'use strict';
const root=document.querySelector('[data-sirai-impact-tree]');if(!root)return;
const reportedBeneficiaries=16;
const copy={
en:{kicker:'SIRAI / OUR IMPACT',title:'Growing together. <em>Creating real impact.</em>',lead:'Every person who tells us a SIRAI tool made a difference helps this tree grow.',countLabel:'PEOPLE WHO REPORTED BENEFITING',countNote:'Sixteen people have reported benefiting from SIRAI tools.',treeCaption:'Sixteen people have helped this tree take root.',key:'One illuminated leaf = one reported positive experience',aria:'A tree with sixteen illuminated leaves, representing sixteen people who reported benefiting from SIRAI tools.'},
ar:{kicker:'SIRAI / أثرنا',title:'ننمو معًا. <em>ونصنع أثرًا حقيقيًا.</em>',lead:'كل شخص يخبرنا أن إحدى أدوات SIRAI أفادته يساهم في نمو هذه الشجرة.',countLabel:'أشخاص أفادوا باستعمال الأدوات',countNote:'أفاد ستة عشر شخصًا باستفادتهم من أدوات SIRAI.',treeCaption:'ساهم ستة عشر شخصًا في ترسيخ جذور هذه الشجرة.',key:'كل ورقة مضيئة تمثل تجربة إيجابية أُبلغنا بها',aria:'شجرة بست عشرة ورقة مضيئة تمثل أشخاصًا أفادوا باستفادتهم من أدوات SIRAI.'},
fr:{kicker:'SIRAI / NOTRE IMPACT',title:'Grandir ensemble. <em>Créer un impact réel.</em>',lead:'Chaque personne qui nous dit qu’un outil SIRAI lui a été utile contribue à faire grandir cet arbre.',countLabel:'PERSONNES AYANT SIGNALÉ UN BÉNÉFICE',countNote:'Seize personnes ont déclaré avoir bénéficié des outils SIRAI.',treeCaption:'Seize personnes ont aidé cet arbre à prendre racine.',key:'Une feuille illuminée = un retour positif signalé',aria:'Un arbre avec seize feuilles illuminées, représentant les personnes ayant signalé un bénéfice des outils SIRAI.'},
de:{kicker:'SIRAI / UNSERE WIRKUNG',title:'Gemeinsam wachsen. <em>Wirkung entfalten.</em>',lead:'Jede Person, die uns mitteilt, dass ein SIRAI-Tool hilfreich war, lässt diesen Baum wachsen.',countLabel:'PERSONEN MIT GEMELDETEM NUTZEN',countNote:'Sechzehn Personen haben von den SIRAI-Tools profitiert.',treeCaption:'Sechzehn Menschen haben diesem Baum geholfen, Wurzeln zu schlagen.',key:'Ein leuchtendes Blatt = eine gemeldete positive Erfahrung',aria:'Ein Baum mit sechzehn leuchtenden Blättern für Menschen, die von SIRAI-Tools berichtet haben.'}
};
const extraLeaves=[
'M151 281 C128 264 132 245 155 247 C171 268 165 282 151 281Z',
'M370 277 C348 260 354 241 377 243 C392 264 385 278 370 277Z',
'M195 178 C178 162 182 144 203 143 C216 162 210 177 195 178Z',
'M370 250 C354 233 360 216 381 218 C393 237 386 251 370 250Z',
'M174 302 C151 291 151 270 175 264 C194 281 191 297 174 302Z',
'M344 294 C325 278 331 258 355 260 C369 280 361 294 344 294Z',
'M223 127 C204 112 208 92 231 91 C246 112 240 126 223 127Z',
'M352 215 C334 197 340 178 363 180 C377 201 370 215 352 215Z',
'M133 203 C112 186 116 166 139 165 C154 186 149 201 133 203Z',
'M291 226 C275 208 282 189 305 192 C318 212 310 226 291 226Z',
'M260 145 C241 128 247 109 270 112 C283 132 277 146 260 145Z'
];
function ensureLeaves(){
 const group=root.querySelector('.sirai-tree-leaves');
 if(!group)return;
 let leaves=[...group.querySelectorAll('.sirai-tree-leaf')];
 // Add spare leaf shapes if we need more than are in the markup
 let i=0;
 while(leaves.length<reportedBeneficiaries && i<extraLeaves.length){
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('class','sirai-tree-leaf');
  path.setAttribute('d',extraLeaves[i++]);
  path.setAttribute('fill','url(#sirai-tree-glow)');
  group.appendChild(path);
  leaves.push(path);
 }
 leaves.forEach((leaf,idx)=>{
  if(idx<reportedBeneficiaries)leaf.classList.add('is-lit');
  else leaf.classList.remove('is-lit');
 });
}
function render(){const lang=(document.documentElement.lang||'en').toLowerCase().split('-')[0],t=copy[lang]||copy.en;
root.querySelectorAll('[data-impact]').forEach(el=>{const k=el.dataset.impact;if(t[k]!==undefined)el.innerHTML=t[k]});
const number=root.querySelector('#sirai-impact-number');if(number){number.textContent=String(reportedBeneficiaries).padStart(2,'0');number.setAttribute('aria-label',reportedBeneficiaries+' people reported benefiting')}
const desc=root.querySelector('#sirai-tree-svg-desc');if(desc)desc.textContent=t.aria;
ensureLeaves();
}
render();document.querySelectorAll('[data-lang-select]').forEach(el=>el.addEventListener('change',()=>setTimeout(render,0)));
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
