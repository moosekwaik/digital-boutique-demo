const items=[
 ['Silk scarf','Silk','Silk scarf with an orange border and a bridle print'],
 ['Leather accessory','Leather','Brown leather handbag with two handles and a gold padlock'],
 ['Eau de parfum','Fragrance','Perfume bottle and travel spray beside an orange gift box'],
 ['Porcelain object','Home','White porcelain box with a gold geometric pattern and matching lid']
,
 ['Silk necktie','Silk','Navy silk tie with small ivory motifs'],
 ['Ribbon scarf','Silk','An orange and pink silk ribbon knotted in a bow'],
 ['Garden square','Silk','Teal silk scarf with a horse framed by flowers'],
 ['Pocket square','Silk','Burgundy silk with a fine floral border'],
 ['Card holder','Leather','Forest green grained leather with stitched card slots'],
 ['Saddle belt','Leather','Tan leather belt with a rounded brass buckle'],
 ['Zip wallet','Leather','Burgundy leather wallet with a wraparound zip'],
 ['Evening shoulder bag','Leather','Black leather shoulder bag with a gold-tone clasp'],
 ['Jardin frais','Fragrance','Pale green cologne in a clear flacon with a silver cap'],
 ['Rose du matin','Fragrance','A round blush pink perfume bottle with a faceted stopper'],
 ['Ambre boisé','Fragrance','An amber fragrance in a cylindrical bottle with a black cap'],
 ['Bleu de nuit','Fragrance','Midnight blue perfume bottle with a silver cap'],
 ['Teacup and saucer','Home','Ivory porcelain with an orange rim'],
 ['Equestrian cushion','Home','An embroidered horse and rider on an orange cushion'],
 ['Botanical plate','Home','Blue leaves around a white porcelain plate'],
 ['Striped wool throw','Home','Oatmeal wool throw with brown stripes and fringed edges']
];
const paths={Home:'<path d="m3 11 9-8 9 8v10h-6v-7H9v7H3Z"/>',Explore:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',Stories:'<path d="M12 5C8 2 4 3 2 4v15c4-2 7-1 10 1 3-2 6-3 10-1V4c-3-1-7-2-10 1Zm0 0v15"/>','Digital Boutique':'<path d="M3 10v11h18V10M2 8l2-5h16l2 5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0ZM9 21v-7h6v7"/>',Services:'<path d="M4 12a8 8 0 0 1 16 0v5h-3v-6h3M4 11h3v6H4v-6Zm13 6c0 3-2 4-5 4h-2"/>',Account:'<circle cx="12" cy="7" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>'};
function icon(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`}
const heart='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path d="M12 20S3 14.8 3 8.5C3 3.5 9 2 12 7c3-5 9-3.5 9 1.5C21 14.8 12 20 12 20Z"/></svg>';
const heroArt=`<svg viewBox="0 0 900 430" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Original illustration of a patterned silk scarf in warm earth tones"><defs><pattern id="grain" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 1h9M1 0v9" stroke="#fff" opacity=".08" stroke-width=".5"/></pattern><linearGradient id="back" x2="1" y2="1"><stop stop-color="#d7b498"/><stop offset="1" stop-color="#a77958"/></linearGradient><linearGradient id="silk" x2="1" y2="1"><stop stop-color="#9f3d21"/><stop offset=".5" stop-color="#d77f47"/><stop offset="1" stop-color="#7e321e"/></linearGradient></defs><rect width="900" height="430" fill="url(#back)"/><path d="M0 345Q420 295 900 340V430H0Z" fill="#865e45" opacity=".25"/><path d="M0 0H900V430H0Z" fill="url(#grain)"/><g opacity=".76" transform="translate(116 242) rotate(-22)"><rect x="-78" y="-111" width="156" height="222" rx="4" fill="#704a35"/><rect x="-74" y="-109" width="148" height="211" rx="4" fill="#b56b3e" stroke="#f4d5a0" stroke-dasharray="2 3"/><path d="M-74-15H74" stroke="#77432b" stroke-width="3"/></g><g opacity=".8" transform="translate(782 213) rotate(14)"><ellipse rx="96" ry="129" fill="#e7d9b9" stroke="#9e6a3c" stroke-width="5"/><ellipse rx="77" ry="110" fill="none" stroke="#b48e56" stroke-width="2"/><ellipse rx="64" ry="94" fill="none" stroke="#b48e56" stroke-dasharray="3 5"/></g><g transform="translate(450 215) rotate(-13) scale(1.12)"><rect x="-150" y="-150" width="300" height="300" rx="2" fill="#65472e" opacity=".25" transform="translate(9 12)"/><rect x="-150" y="-150" width="300" height="300" fill="url(#silk)"/><rect x="-140" y="-140" width="280" height="280" fill="none" stroke="#f4d49d" stroke-width="3"/><rect x="-126" y="-126" width="252" height="252" fill="#e8c69a" stroke="#492e24" stroke-width="3"/><rect x="-116" y="-116" width="232" height="232" fill="#9b492e" stroke="#f4d49d" stroke-width="2"/><path d="M0-105 105 0 0 105-105 0Z" fill="#e4b87b" stroke="#f3dbad" stroke-width="4"/><circle r="73" fill="#713f30" stroke="#f4d49d" stroke-width="2"/><circle r="56" fill="none" stroke="#e4b87b" stroke-width="12" stroke-dasharray="4 5"/><circle r="37" fill="#d08a4c" stroke="#f3dbad" stroke-width="3"/><path d="M0-32 8-8 32 0 8 8 0 32-8 8-32 0-8-8Z" fill="#f0d6a4"/>${[0,90,180,270].map(a=>`<g transform="rotate(${a})"><path d="M-108-108Q-70-112-43-87Q-79-57-108-43Z" fill="none" stroke="#e9bf82" stroke-width="3"/><circle cx="-87" cy="-87" r="12" fill="none" stroke="#f4d49d" stroke-width="2"/><path d="M-140-140 140-140" stroke="#f4d49d" stroke-width="7" stroke-dasharray="3 9"/></g>`).join('')}<rect x="-150" y="-150" width="300" height="300" fill="url(#grain)"/></g></svg>`;
let page='Home',saved=new Set(),filter='',notice='',order='Delivered',category='All',selected=0,bag=new Map();const prices=[660,520,155,210,260,220,590,175,430,880,1150,3450,135,160,195,150,290,780,240,1650];const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});const $=id=>document.getElementById(id);const demoPassword='DemoOnly2026!';
let profiles=new Map([['guest@example.com',{first:'Camille',last:'Demo',email:'guest@example.com'}]]),session=null,accountDestination='Account';
const routeNames={Home:'home',Explore:'explore',Stories:'stories','Digital Boutique':'digital-boutique',Articles:'articles',SilkStory:'silk-story',CraftStory:'craft-story',CareStory:'care-story',Services:'services',Account:'account',Login:'login',Signup:'sign-up',Wishlist:'wishlist',Orders:'orders',Appointment:'appointment',Repairs:'repair-status',RepairIntake:'submit-repair',Care:'care',Specialist:'specialist-chat',Bag:'bag',Product:'product',Recovery:'forgot-password'};
const protectedPages=['Account','Wishlist','Orders','Repairs','RepairIntake'];
function resolvePage(p){if(protectedPages.includes(p)&&!session){accountDestination=p;return 'Login'}return p}
function go(p){serviceNote="";cancelId=0;if(p!=="Appointment")resetPlan();page=resolvePage(p);notice='';const hash='#'+routeNames[page];if(location.hash!==hash)history.pushState(null,'',hash);render();window.scrollTo(0,0)}
function routeFromURL(){resetPlan();const next=location.hash==='#preferences'?'Account':Object.keys(routeNames).find(k=>routeNames[k]===location.hash.slice(1))||'Home';page=resolvePage(next);if(page!==next)history.replaceState(null,'','#'+routeNames[page]);notice='';render();window.scrollTo(0,0)}
window.addEventListener('popstate',routeFromURL);
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function authError(message){$('auth-error').textContent=message;$('auth-error').hidden=false;$('auth-error').focus()}
function togglePassword(){const field=$('auth-password'),btn=$('password-toggle');field.type=field.type==='password'?'text':'password';btn.textContent=field.type==='password'?'Show':'Hide';btn.setAttribute('aria-pressed',String(field.type==='text'))}
function demoFill(){if(page==='Signup'){$('first-name').value='Alex';$('last-name').value='Demo';$('auth-email').value='alex@example.com'}else{$('auth-email').value='guest@example.com'}$('auth-password').value=demoPassword;if($('auth-confirm'))$('auth-confirm').value=demoPassword;$('auth-error').hidden=true}
function authSubmit(event,register){event.preventDefault();const email=$('auth-email').value.trim().toLowerCase(),password=$('auth-password').value;if(!/^[a-z0-9._%+-]+@example\.com$/i.test(email))return authError('For this demonstration, use a fictional email ending in @example.com.');if(password!==demoPassword)return authError('Use the demonstration password shown below. Real passwords are not accepted.');if(register){const first=$('first-name').value.trim(),last=$('last-name').value.trim();if(!first||!last)return authError('Enter a fictional first and last name.');if($('auth-confirm').value!==password)return authError('The demonstration passwords do not match.');if(profiles.has(email))return authError('This demo profile already exists. Please sign in instead.');profiles.set(email,{first,last,email})}else if(!profiles.has(email))return authError('No demo account found. Create one first, or use the sample account.');session=profiles.get(email);serviceLogin();const target=accountDestination;accountDestination='Account';go(target);msg(register?'Your demonstration account has been created.':'You are signed in to the demonstration account.')}
function signOut(){session=null;conversation=[];resetPlan();saveServices();accountDestination='Account';go('Login');msg('You have signed out of the demo.')}
function authPage(register){return `<div class="auth-heading"><span class="tag">YOUR PERSONAL SPACE</span><h2>${register?'Create your account':'Welcome to My Hermès'}</h2><p>${register?'Begin a more personal digital boutique experience.':'Discover a more personal way to experience the Maison.'}</p></div><div class="auth-demo-note"><strong>Internship demo · Not a real sign-in</strong><span>Use fictional details only. No real credentials or personal information. Nothing is sent or saved to a server.</span></div><div class="auth-layout"><div class="auth-main"><h3>${register?'Your information':'Sign in'}</h3><form onsubmit="authSubmit(event,${register})" autocomplete="off"><div id="auth-error" class="auth-error" role="alert" tabindex="-1" hidden></div>${register?`<div class="name-row"><div><label for="first-name">First name</label><input id="first-name" placeholder="Alex" maxlength="40" required autocomplete="off"></div><div><label for="last-name">Last name</label><input id="last-name" placeholder="Demo" maxlength="40" required autocomplete="off"></div></div>`:''}<label for="auth-email">Email address</label><input id="auth-email" type="email" inputmode="email" placeholder="name@example.com" required maxlength="100" autocomplete="off"><label for="auth-password">Demo password</label><div class="password-field"><input id="auth-password" type="password" required autocomplete="off" placeholder="Demo password" aria-describedby="demo-hint"><button type="button" id="password-toggle" onclick="togglePassword()" aria-pressed="false">Show</button></div>${register?`<label for="auth-confirm">Confirm demo password</label><input id="auth-confirm" type="password" required autocomplete="off">`:''}<button class="primary auth-primary" type="submit">${register?'Create my demo account':'Sign in'}</button><div class="demo-hint" id="demo-hint"><span>Sample password: <code>${demoPassword}</code></span><button type="button" class="text-link" onclick="demoFill()">Fill demo details</button></div></form>${register?'':`<button class="text-link auth-forgot" onclick="go('Recovery')">Forgot your password?</button>`}</div><aside class="auth-aside"><div class="auth-mark" aria-hidden="true">${icon('Account')}</div><span class="eyebrow">THE MAISON, CLOSER TO YOU</span><h3>${register?'Already have an account?':'New to My Hermès?'}</h3><p>${register?'Return to your personal space and continue exploring.':'Create your personal space to save your favorite objects, explore your orders and discover boutique services.'}</p><button onclick="go('${register?'Login':'Signup'}')">${register?'Sign in':'Create an account'}</button><p class="note">Use fictional details only. Demo profiles stay in this tab until you close it or reset the demo.</p></aside></div><button class="back auth-back" onclick="go('Home')">← Continue exploring as a guest</button>`}
function openMenu(){$('menu-links').innerHTML=['Home','Explore','Stories','Digital Boutique','Services','Account','Bag'].map(p=>`<button class="line" onclick="$('menu').close();go('${p}')">${p==='Bag'?'Shopping bag':p} <span>›</span></button>`).join('');$('menu').showModal()}function choose(c){category=c;filter='';go('Explore')}function view(i){selected=i;go('Product')}function add(i){bag.set(i,(bag.get(i)||0)+1);go('Bag');msg('Object added to your demo bag.')}function remove(i){if(bag.get(i)>1)bag.set(i,bag.get(i)-1);else bag.delete(i);render()}function artwork(i){return `<div class="art"><img src="./assets/product-${i}.webp?v=20" alt="${items[i][2]}" width="309" height="${i===0||i>=4?309:351}"></div>`}function categories(){return `<div class="category-row" aria-label="Collections">${['All','Silk','Leather','Fragrance','Home'].map(c=>`<button class="${category===c?'active':''}" aria-pressed="${category===c}" onclick="choose('${c}')">${c==='All'?'All collections':c}</button>`).join('')}</div>`}function msg(t){notice=t;render()}function toggle(i){saved.has(i)?saved.delete(i):saved.add(i);render()}function cards(list){return '<div class="grid">'+list.map(i=>`<article class="tile"><button class="product-open" onclick="view(${i})" aria-label="View ${items[i][0]}">${artwork(i)}<h3>${items[i][0]}</h3><span class="note">${money(prices[i])} · Sample price</span></button><button class="heart ${saved.has(i)?'saved':''}" aria-label="${saved.has(i)?'Remove from':'Add to'} wishlist: ${items[i][0]}" aria-pressed="${saved.has(i)}" onclick="toggle(${i})">${heart.replace('stroke="currentColor"',`stroke="currentColor" fill="${saved.has(i)?'currentColor':'none'}"`)}</button></article>`).join('')+'</div>'}const historySource='https://www.hermes.com/us/en/content/235056-six-generations-of-artisans/';
const financeSource='https://finance.hermes.com/en/strategy/';
const repairSource='https://www.hermes.com/us/en/content/278343-maintenance-repair/';
function historyStory(){return `<div class="story-heading"><span class="tag">THE WORLD OF HERMÈS · HERITAGE</span><h2>From a Parisian workshop to a world of craftsmanship</h2><p>Discover the origins of the Maison and the spirit that connects its past to its future.</p><span class="story-meta">HERITAGE JOURNAL · 3 MIN READ</span></div><div class="history-cover"><div class="history-year">1837<span>PARIS</span></div><div class="history-art" aria-hidden="true"><svg viewBox="0 0 300 180" fill="none" stroke="currentColor" stroke-width="2"><path d="M38 153h224M59 153V65l91-42 91 42v88M48 68l102-49 102 49M78 80h144M91 153v-46q0-16 17-16t17 16v46M175 153v-46q0-16 17-16t17 16v46M138 153v-47h24v47M139 55h22v17h-22z"/><path d="M55 160h190M66 168h168" opacity=".5"/></svg></div></div><article class="story-body"><p class="story-lead">Before Hermès became known for its silk, leather and fashion, its story began with the horse. In 1837, Thierry Hermès established a workshop in Paris, making harnesses for horse-drawn travel. Precision and durability mattered as much as elegance. His work earned recognition at the 1867 Universal Exhibition.</p><h3>A new address, a new chapter</h3><p>In 1880, his son Charles-Émile relocated the business to 24 rue du Faubourg Saint-Honoré, where clients could commission saddles and harnesses. The address became a lasting symbol of the Maison.</p><h3>Adapting to a changing world</h3><p>As motor vehicles transformed everyday travel, Émile Hermès broadened the House's creations. In 1922, he secured exclusive rights to develop a fastener now familiar as the zipper. New categories followed, including clothing and jewelry. The first silk scarf appeared in 1937, bringing another form of artistic expression to the Maison.</p><h3>Milestones through time</h3><div class="story-timeline">${[['1837','Thierry Hermès establishes his Paris workshop.'],['1867','International recognition for his craft.'],['1880','The move to Faubourg Saint-Honoré.'],['1922','A new chapter in practical innovation.'],['1937','The first Hermès silk scarf.']].map(([year,detail])=>`<div><strong>${year}</strong><span>${detail}</span></div>`).join('')}</div><h3>Heritage for the next generation</h3><p>The intersection of creativity and skilled making remains central to the House. Hermès describes its strategy in terms of creation, craftsmanship and selective distribution. Its emphasis on objects that can endure and be repaired offers a link between generations.</p><p>For this digital boutique concept, that history is an invitation to explore more than products: to understand the people, ideas and techniques behind them.</p><div class="story-sources"><span class="eyebrow">Further reading · official sources</span><a href="${historySource}" target="_blank" rel="noopener noreferrer">Six generations of artisans ↗</a><a href="${financeSource}" target="_blank" rel="noopener noreferrer">The Hermès strategy ↗</a></div><div class="story-end"><span class="eyebrow">CONTINUE THE JOURNEY</span><h3>Every object has a story.</h3><button class="primary" onclick="go('Articles')">View more articles</button></div></article>`}
const storyData={
SilkStory:{tag:'Creativity',title:'Silk, a canvas for imagination',intro:'The story of the carré begins in 1937.',art:0,paragraphs:[['A new medium','Hermès introduced its first silk scarf in 1937. Its design, Jeu des omnibus et dames blanches, began a tradition of illustrated silk that extended the creative vocabulary of the House.'],['An object of expression','The scarf makes art part of everyday dress. Its designs offer an opportunity to discover the imagination behind the Maison and to develop a personal connection with an object.']],source:historySource,label:'Six generations of artisans'},
CraftStory:{tag:'Savoir-faire',title:'The art of making',intro:'The people and skills behind enduring objects.',art:1,paragraphs:[['Craft at the heart','Hermès identifies craftsmanship as a foundation of its strategy. Knowledge of materials, specialist techniques and the transmission of skills between craftspeople help preserve the character of its creations.'],['Tradition and imagination','Rather than treating heritage as something fixed, the House combines established know-how with creative experimentation. This is a useful lens for understanding how a centuries-old business can evolve.']],source:financeSource,label:'The Hermès strategy'},
CareStory:{tag:'Care & repair',title:'Objects for a lifetime',intro:'Discover the value of caring for treasured pieces.',art:3,paragraphs:[['Care beyond the purchase','Hermès offers maintenance and restoration across categories including leather, watches, jewelry, accessories and objects for the home. Specialists assess requests according to the object and the work needed.'],['Passing objects on','Maintenance can extend the useful life of a cherished object. The idea of preserving something for another generation is a meaningful part of the digital boutique experience.']],source:repairSource,label:'Maintenance & repair'}
};
function articleLibrary(){return `<button class="back" onclick="go('Stories')">← Back to our history</button><div class="story-heading"><span class="tag">THE HERITAGE JOURNAL</span><h2>Discover more stories</h2><p>Explore the creativity, craftsmanship and care behind the Maison.</p></div><div class="story-grid">${Object.entries(storyData).map(([key,d])=>`<article class="story-card"><button onclick="go('${key}')" aria-label="Read ${d.title}">${artwork(d.art)}<div class="story-card-copy"><span class="eyebrow">${d.tag} · 2 MIN READ</span><h3>${d.title}</h3><p>${d.intro}</p><span class="story-read">Read article →</span></div></button></article>`).join('')}</div>`}
function readStory(key){const d=storyData[key];return `<button class="back" onclick="go('Articles')">← All articles</button><div class="story-heading"><span class="tag">${d.tag} · HERITAGE JOURNAL</span><h2>${d.title}</h2><p>${d.intro}</p></div><div class="story-detail-art">${artwork(d.art)}</div><article class="story-body">${d.paragraphs.map(([h,p])=>`<h3>${h}</h3><p>${p}</p>`).join('')}<div class="story-sources"><span class="eyebrow">Official source</span><a href="${d.source}" target="_blank" rel="noopener noreferrer">${d.label} ↗</a></div>${key==='CareStory'?`<button class="line" onclick="go('Care')">Explore product care →</button>`:''}<div class="story-end"><button class="primary" onclick="go('Articles')">View more articles</button></div></article>`}
function toggleCampaign(){const v=$('campaign-film');if(!v)return;if(v.paused)v.play().catch(()=>{});else v.pause()}
function initCampaign(){const v=$('campaign-film'),b=$('campaign-toggle');if(!v||!b)return;function update(){b.innerHTML=v.paused?'▷ <span>Play</span>':'Ⅱ <span>Pause</span>';b.setAttribute('aria-label',v.paused?'Play product film':'Pause product film')}v.addEventListener('play',update);v.addEventListener('pause',update);v.addEventListener('error',()=>{b.hidden=true});update()}const advisors=[['10:00 AM','Camille Laurent',false],['11:00 AM','Julien Moreau',true],['12:30 PM','Sophie Bernard',false],['2:00 PM','Élodie Martin',true],['3:30 PM','Alexandre Dubois',false],['4:30 PM','Camille Laurent',false]];
let appointmentBoutique='Madison Avenue, New York',appointmentDate='',chosenSlot=-1,bookings=[],careCategory='Leather',conversation=[];
// v2.4 — local demonstration. No credentials, messages or customer records are sent.
const boutiques=['Madison Avenue, New York','Paris, Faubourg Saint-Honoré'];
const repairCatalog=[
 ['Leather','Leather handbag',1,'Restitch the handle','Reinforcing the handle seam with matching thread.'],
 ['Leather','Zip wallet',10,'Replace the zipper','Fitting the replacement zipper and securing its ends.'],
 ['Leather','Saddle belt',9,'Adjust the buckle','Refitting the buckle and checking its alignment.'],
 ['Silk','Silk scarf',0,'Restore the rolled hem','Rolling and stitching the loose edge by hand.'],
 ['Silk','Silk necktie',4,'Repair a loose seam','Closing the back seam and reshaping the tie.'],
 ['Porcelain','Porcelain box',3,'Fit a replacement lid','Matching the lid to the base and checking the fit.'],
 ['Watches','Wristwatch',null,'Replace worn strap','Fitting a new strap and checking the spring bars.'],
 ['Jewelry','Bracelet',null,'Repair the clasp','Adjusting the fastening and checking its tension.'],
 ['Other','Personal accessory',null,'Restore the finish','Restoring the worn surface with the selected finish.']
];
const repairSteps=['Received','Assessment','In repair','Quality check','Returning to boutique','Ready for pickup','Collected'];
const demoStepMs=20000,storageKey='maison-services-demo-v24';
let repairs=[],nextServiceId=1001,editVisit=0,pickupId=0,cancelId=0,serviceNote='',repairTimer,selectedRepair=0,storageOK=true;
function saveServices(){
 try{sessionStorage.setItem(storageKey,JSON.stringify({bookings,repairs,nextServiceId,people:[...profiles.values()],active:session?.email}))}catch{storageOK=false}
}
function restoreServices(){
 try{
 const data=JSON.parse(sessionStorage.getItem(storageKey)||'null');if(!data)return;
 const valid=x=>Number.isSafeInteger(x.id)&&x.id>0&&boutiques.includes(x.boutique)&&typeof x.owner==='string';
 if(!Number.isSafeInteger(data.nextServiceId)||!data.repairs.every(r=>valid(r)&&Number.isInteger(r.kind)&&repairCatalog[r.kind]&&Number.isFinite(r.started))||!data.bookings.every(b=>valid(b)&&Number.isInteger(b.slot)&&advisors[b.slot]&&/^\d{4}-\d\d-\d\d$/.test(b.date)))return;
 for(const p of data.people)if(typeof p.email==='string'&&p.email.endsWith('@example.com'))profiles.set(p.email,p);
 session=profiles.get(data.active)||null;repairs=data.repairs;bookings=data.bookings;nextServiceId=data.nextServiceId;
 }catch{storageOK=false}
}
restoreServices();
function ownerKey(){return session?.email||''}
function myVisits(){return bookings.filter(b=>b.owner===ownerKey()).sort((a,b)=>a.date.localeCompare(b.date)||a.slot-b.slot)}
function myRepairs(){return session?repairs.filter(r=>r.owner===session.email):[]}
function myRepair(id){return myRepairs().find(r=>r.id===id)}
function pickupFor(r){return myVisits().find(b=>b.repair===r.id)}
function repairStage(r){return r.collected?6:Math.max(0,Math.min(5,Math.floor((Date.now()-r.started)/demoStepMs)))}
function resetPlan(){editVisit=pickupId=cancelId=0;chosenSlot=-1;appointmentDate='';appointmentBoutique=boutiques[0];serviceNote=''}
function serviceLogin(){
 for(const b of bookings)if(!b.owner)b.owner=session.email;
 resetPlan();saveServices()
}
function serviceMessage(t){serviceNote=t;notice='';render();window.scrollTo(0,0)}
function serviceBanner(){return serviceNote?`<p class="svc-notice" role="status">${serviceNote}</p>`:''}
function demoInfo(){return `<div class="service-demo">Demo only · Fictional staff and simulated visits. ${storageOK?'Saved in this tab until you close it or reset the demo.':'Changes will be lost on reload.'}</div>`}
function storeOptions(current){return boutiques.map(b=>`<option ${b===current?'selected':''}>${b}</option>`).join('')}
function localClock(store){
 const zone=store===boutiques[1]?'Europe/Paris':'America/New_York';
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:zone}).formatToParts(new Date()).map(v=>[v.type,v.value]));
 return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute
}
function localToday(){return localClock(appointmentBoutique).slice(0,10)}
function pastSlot(i,date=appointmentDate,store=appointmentBoutique){return !!date&&date+'T'+['10:00','11:00','12:30','14:00','15:30','16:30'][i]<=localClock(store)}
function booked(i){return advisors[i][2]||bookings.some(b=>b.id!==editVisit&&b.boutique===appointmentBoutique&&b.date===appointmentDate&&b.slot===i)}
function setAppointment(field,value){
 if(field==='date')appointmentDate=value;
 else if(!pickupId&&boutiques.includes(value))appointmentBoutique=value;
 chosenSlot=-1;notice=serviceNote='';render()
}
function pickSlot(i){if(appointmentDate&&!pastSlot(i)&&!booked(i)){chosenSlot=i;notice='';render()}}
function visitWhen(b){return new Date(b.date+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'})+' · '+advisors[b.slot][0]}
function visitCard(b){
 const r=myRepair(b.repair),expired=pastSlot(b.slot,b.date,b.boutique);
 return `<article class="svc-book"><div class="svc-kicker">${r?'Pickup · '+repairCatalog[r.kind][1]+' · R'+r.id:'Boutique appointment'}${expired?' · Past time':''}</div>
 <h3>${visitWhen(b)}</h3><div>${b.boutique} · ${advisors[b.slot][1]}</div>
 ${cancelId===b.id?`<div class="svc-notice" role="alert">Cancel this appointment?${r?' Your item will remain ready at the boutique.':''}<div class="svc-actions"><button onclick="cancelVisit(${b.id})">Yes, cancel</button><button onclick="cancelId=0;render()">Keep appointment</button></div></div>`:
 `<div class="svc-actions"><button onclick="editAppointment(${b.id})">Reschedule</button><button onclick="serviceNote='';cancelId=${b.id};render()">Cancel appointment</button>${r&&page==='Repairs'?`<button onclick="collectItem(${r.id})">Simulate pickup</button>`:''}</div>`}</article>`
}
function editAppointment(id){
 const b=myVisits().find(x=>x.id===id);if(!b)return;
 resetPlan();editVisit=id;pickupId=b.repair;appointmentBoutique=b.boutique;go('Appointment')
}
function cancelVisit(id){
 const b=myVisits().find(x=>x.id===id);if(!b||cancelId!==id)return;
 bookings=bookings.filter(x=>x!==b);resetPlan();saveServices();
 serviceMessage(b.repair?'Pickup cancelled. Your item is still ready. You can book another visit under Repair status.':'Appointment cancelled. Your time slot has been released.')
}
function planPickup(id){
 const r=myRepair(id);if(!r||repairStage(r)!==5||pickupFor(r))return;
 resetPlan();pickupId=id;appointmentBoutique=r.boutique;go('Appointment')
}
function confirmAppointment(){
 const old=myVisits().find(b=>b.id===editVisit),r=myRepair(pickupId);
 if((editVisit&&!old)||(pickupId&&(!r||repairStage(r)!==5||appointmentBoutique!==r.boutique||myVisits().some(b=>b.repair===pickupId&&b.id!==editVisit))))return;
 if(!appointmentDate||chosenSlot<0||booked(chosenSlot)||pastSlot(chosenSlot))return serviceMessage('Choose an available time in the future.');
 if(old&&old.date===appointmentDate&&old.boutique===appointmentBoutique&&old.slot===chosenSlot)return serviceMessage('Choose a different date or time to reschedule.');
 const b={id:editVisit||nextServiceId++,owner:ownerKey(),date:appointmentDate,boutique:appointmentBoutique,slot:chosenSlot,repair:pickupId};
 if(old)Object.assign(old,b);else bookings.push(b);
 resetPlan();saveServices();if(r)go('Repairs');
 serviceMessage((r?'Pickup':'Appointment')+(old?' rescheduled':' confirmed')+' for '+visitWhen(b)+'.')
}
function appointmentPage(){
 const old=myVisits().find(b=>b.id===editVisit),r=myRepair(pickupId);
 return `<button class="back" onclick="go('${r?'Repairs':'Services'}')">← ${r?'Repair status':'Customer services'}</button>
 ${serviceBanner()}<div class="service-title"><span class="tag">A personal boutique experience</span><h2>${old?'Reschedule your visit':r?'Schedule pickup':'Request a boutique appointment'}</h2>
 ${r?`<p>${repairCatalog[r.kind][1]} · Repair R${r.id}<br>Collect at ${r.boutique}</p>`:''}</div>${demoInfo()}
 ${old?`<div class="svc-book">Current reservation: <strong>${visitWhen(old)}</strong><br>${old.boutique} · ${advisors[old.slot][1]}<p>Your original time stays reserved until you confirm the change.</p></div>`:!r?myVisits().map(visitCard).join(''):''}
 ${old||r?`<button class="line" onclick="resetPlan();go('${r?'Repairs':'Appointment'}')">${old?'Keep original appointment':'Book later'} →</button>`:''}
 <div class="panel"><h3>1. Plan your visit</h3><label for="boutique">Boutique</label><select id="boutique" ${r?'disabled':''} onchange="setAppointment('boutique',this.value)">${storeOptions(appointmentBoutique)}</select>
 <label for="date">${old?'New date':'Preferred date'}</label><input id="date" type="date" min="${localToday()}" value="${escapeHTML(appointmentDate)}" onchange="setAppointment('date',this.value)"></div>
 <div class="slot-heading"><h3>2. Choose an advisor and time</h3><p class="note">Boutique local time · 30-minute appointments</p></div>
 ${!appointmentDate?'<p>Select a date to enable appointment times.</p>':appointmentDate<localToday()?'<p role="alert">Choose today or a future date.</p>':advisors.every((_,i)=>pastSlot(i)||booked(i))?'<p>No times left. Choose another day.</p>':''}
 <div class="slot-grid">${advisors.map(([time,name],i)=>{
 const status=pastSlot(i)?'Past':booked(i)?'Booked':chosenSlot===i?'Selected':'Available',taken=status==='Past'||status==='Booked';
 return `<button class="slot ${taken?'taken':chosenSlot===i?'chosen':''}" ${taken||!appointmentDate?'disabled':''} aria-pressed="${chosenSlot===i}" onclick="pickSlot(${i})"><span class="slot-status">${status}</span><strong>${time}</strong><span>${name}</span><small>Boutique advisor</small></button>`}).join('')}</div>
 <button class="primary" onclick="confirmAppointment()" ${chosenSlot<0?'disabled':''}>${old?'Confirm new time':r?'Confirm pickup':'Confirm demo appointment'}</button>`
}
function beginRepair(){
 selectedRepair=Math.max(0,repairCatalog.findIndex(x=>x[0]===careCategory));go('RepairIntake')
}
function repairIntake(){
 return `<button class="back" onclick="go('Care')">← Care &amp; repair</button><div class="service-title"><span class="tag">Boutique handover</span><h2>Submit an item for repair</h2><p>Simulate leaving your item with Charlotte Leclerc at a boutique.</p></div>
 ${demoInfo()}<form class="panel" onsubmit="event.preventDefault();submitRepair()">
 <label for="svc-object">Item and repair</label><select id="svc-object">${repairCatalog.map((v,i)=>`<option value="${i}" ${selectedRepair===i?'selected':''}>${v[1]} · ${v[3]}</option>`).join('')}</select>
 <label for="svc-store">Drop-off and pickup boutique</label><select id="svc-store">${storeOptions(boutiques[0])}</select>
 <p class="note">Your item will return to this boutique. Follow updates in Account → Repair status.</p>
 <button class="primary" type="submit">Confirm demo handover</button></form>`
}
function submitRepair(){
 const kind=Number($('svc-object').value),boutique=$('svc-store').value;
 if(!session||!repairCatalog[kind]||!boutiques.includes(boutique)||page!=='RepairIntake')return;
 repairs.unshift({id:nextServiceId++,kind,boutique,owner:ownerKey(),started:Date.now()});saveServices();go('Repairs');serviceMessage('Item received. Track the handover and each stage below.')
}
function advanceRepair(id){
 const r=myRepair(id);if(!r||repairStage(r)>=5)return;
 r.started=Date.now()-(repairStage(r)+1)*demoStepMs;saveServices();serviceNote='';render()
}
function collectItem(id){
 const r=myRepair(id);if(!r||repairStage(r)!==5||!pickupFor(r))return;
 bookings=bookings.filter(b=>b.repair!==id);r.collected=true;saveServices();serviceMessage('Pickup complete. This repair is now in your history.')
}
function repairCard(r){
 const stage=repairStage(r),[cat,item,pic,job,work]=repairCatalog[r.kind],b=pickupFor(r);
 const workshop=r.boutique===boutiques[0]?'New York workshop':'Paris workshop';
 const steps=[
 ['Charlotte Leclerc',r.boutique,'Recording the condition of your item and preparing it for the workshop.'],
 ['Luc Bernard',workshop,'Examining the item and confirming the work needed.'],
 ['Inès Martin',workshop,work],
 ['Julien Petit',workshop,'Checking the finished repair against the original request.'],
 ['Noémie Roy','In transit to '+r.boutique,'The workshop has released your item for return to the boutique.'],
 ['Charlotte Leclerc',r.boutique,b?'Your item is set aside for your appointment.':'Your repair is complete. Schedule a visit to collect your item.'],
 ['You',r.boutique,'Collection complete.']
 ];
 const [person,place,action]=steps[stage];
 return `<article class="repair-sheet">
 <div class="repair-head">${pic!==null?`<img src="./assets/product-${pic}.webp" alt="">`:`<div class="person-avatar">${item[0]}</div>`}<div><div class="svc-kicker">R${r.id} · ${cat}</div><h3>${item}</h3>${job}</div></div>
 <div class="repair-current ${stage===5?'ready':''}"><strong>${repairSteps[stage]}</strong><p>${action}</p>
 <dl><dt>${stage===6?'Collected by':'With'}</dt><dd>${person}</dd><dt>${stage===6?'Collected at':'Location'}</dt><dd>${place}</dd></dl></div>
 ${stage===5?(b?visitCard(b):`<button class="primary" onclick="planPickup(${r.id})">Schedule pickup</button>`):''}
 <details ${stage<5?'open':''}><summary>Repair timeline</summary>
 <ol class="repair-path">${repairSteps.map((name,i)=>`<li class="${i<stage?'complete':i===stage?'current':''}" ${i===stage?'aria-current="step"':''}><span aria-hidden="true">${i<stage?'✓':i+1}</span><div>${name}${i<=stage?`<small>${steps[i][0]} · ${steps[i][1]}</small>`:''}</div></li>`).join('')}</ol></details>
 ${stage<5?`<button class="svc-advance" onclick="advanceRepair(${r.id})">Advance demo to: ${repairSteps[stage]} →</button>`:''}</article>`
}
function repairPage(){
 const list=myRepairs().sort((a,b)=>Number(a.collected||false)-Number(b.collected||false));
 return `<button class="back" onclick="go('Account')">← My account</button>${serviceBanner()}<div class="service-title"><span class="tag">Care &amp; repair</span><h2>Repair status</h2></div>
 ${demoInfo()}${list.some(r=>repairStage(r)<5)?'<p class="note">Demo progress moves every 20 seconds. You can also advance each stage below.</p>':''}
 ${list.length?list.map(repairCard).join(''):'<div class="panel"><h3>No repairs yet</h3><p>After a boutique handover, you’ll see who has your item, where it is and when it’s ready to collect.</p></div>'}
 <button class="line" onclick="beginRepair()">Submit ${list.length?'another':'an'} item for repair →</button>`
}
function serviceLinks(){
 const current=myRepairs().filter(r=>repairStage(r)<6),ready=current.filter(r=>repairStage(r)===5&&!pickupFor(r)),scheduled=current.filter(r=>pickupFor(r));
 const badge=ready.length?ready.length+' ready for pickup':scheduled.length?'Pickup scheduled':current.length?current.length+' in progress':'';
 return `<button class="line" onclick="go('Repairs')">Repair status ${badge?`<span class="slot-status">${badge}</span>`:''} →</button>
 ${ready.map(r=>`<aside class="svc-ready" role="status"><div class="svc-kicker">Ready for pickup · R${r.id}</div><h3>${repairCatalog[r.kind][1]}</h3><div>${r.boutique}</div><button class="primary" onclick="planPickup(${r.id})">Schedule pickup</button></aside>`).join('')}
 <button class="line" onclick="go('Appointment')">My appointments (${myVisits().length}) →</button>`
}
function watchRepairs(){
 clearTimeout(repairTimer);
 if(!session||!['Account','Repairs'].includes(page))return;
 const active=myRepairs().filter(r=>repairStage(r)<5);
 if(!active.length)return;
 const wait=Math.min(...active.map(r=>r.started+(repairStage(r)+1)*demoStepMs-Date.now()));
 repairTimer=setTimeout(()=>{serviceNote='';render()},Math.max(50,wait+30))
}
function carePage(){return `<button class="back" onclick="go('Services')">← Customer services</button><div class="service-title"><span class="tag">SAVOIR-FAIRE AT YOUR SERVICE</span><h2>Care &amp; repair</h2><p>Give treasured objects the attention they deserve. Explore care options and speak with a specialist.</p></div><div class="panel"><h3>How may we assist?</h3><label for="care-category">Object category</label><select id="care-category" onchange="careCategory=this.value">${['Leather','Silk','Porcelain','Watches','Jewelry','Other'].map(x=>`<option ${careCategory===x?'selected':''}>${x}</option>`).join('')}</select><div class="service-person"><div class="person-avatar">CL</div><div><strong>Charlotte Leclerc</strong><p>Care &amp; repair specialist · Fictional advisor</p><span class="slot-status">Available in demo</span></div></div><button class="primary" onclick="startChat()">Request specialist assistance</button><p class="note">Simulated conversation only. Please do not share personal details, order numbers or photographs.</p></div><button class="line" onclick="beginRepair()">Submit an item for repair →</button><button class="line" onclick="go('Repairs')">Repair status →</button>`}
function startChat(){consultation=newConsultation();conversation=[{who:'advisor',text:'Bonjour, I’m Charlotte, your fictional care specialist. I see you selected '+careCategory.toLowerCase()+'. How may I assist with your object today?'}];go('Specialist')}
function chatPage(){if(!conversation.length){consultation=newConsultation();conversation=[{who:'advisor',text:'Bonjour, I’m Charlotte, your fictional care specialist. How may I assist you today?'}];}return `<button class="back" onclick="go('Care')">← Care &amp; repair</button><div class="service-title"><span class="tag">PERSONAL ASSISTANCE</span><h2>Specialist consultation</h2></div><div class="chat"><div class="chat-header"><div class="person-avatar">CL</div><div><strong>Charlotte Leclerc</strong><div class="note">Care &amp; repair · Simulated advisor</div></div><span class="slot-status">Demo online</span></div><div class="service-demo">Automated sample replies, not a real Hermès employee. Do not enter private information.</div><div id="chat-log" class="chat-log" role="log" aria-live="polite">${chatMessages()}</div><div class="quick-replies">${['My item is damaged','How does repair work?','Can I visit a boutique?'].map(t=>`<button onclick="sendChat('${t}')">${t}</button>`).join('')}</div><form class="chat-form" onsubmit="event.preventDefault();sendChat(document.getElementById('chat-input').value)"><label class="visually-hidden" for="chat-input">Message</label><input id="chat-input" maxlength="400" placeholder="Type a demo message…" required autocomplete="off"><button type="submit">Send</button></form></div><button class="line" onclick="go('Appointment')">Arrange a boutique visit →</button><button class="line" onclick="beginRepair()">Submit an item for repair →</button>`}
function chatMessages(){return `${conversation.map(m=>`<div class="bubble ${m.who==='customer'?'customer':'advisor'}"><small>${m.who==='customer'?'You':'Charlotte · Demo'}</small><div>${escapeHTML(m.text)}</div></div>`).join('')}${consultation.pending?'<div class="bubble advisor"><small>Charlotte · Demo</small>Charlotte is typing…</div>':''}`}
// The simulation lives only for the current consultation.
function newConsultation(){
 return {item:'',issue:'',next:'',counts:{},pending:0}
}
let consultation=newConsultation();
function specialistReply(message,s=consultation){
 const t=message.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9éè]+/g,' ').trim();
 const pick=(key,...options)=>{
   const i=s.counts[key]||0;s.counts[key]=i+1;return options[i%options.length]
 };
 const previous=s.next;
 s.next='';
 const ask=(next,line)=>{s.next=next;return line};
 const things=[
  [/\b(watch|timepiece)\b/,'watch'],[/\b(scarf|carré|shawl|twilly)\b/,'scarf'],
  [/\b(bag|handbag|purse|birkin|kelly|tote|satchel)\b/,'bag'],
  [/\b(wallet|card holder|cardholder)\b/,'wallet'],[/\b(belt|strap)\b/,'belt'],
  [/\b(cup|teacup|plate|saucer|vase|porcelain)\b/,'porcelain piece'],
  [/\b(bracelet|necklace|ring|earring|jewelry|jewellery)\b/,'jewelry'],
  [/\b(shoes?|sandals?|boots?)\b/,'footwear'],[/\bsilk\b/,'silk piece'],[/\bleather\b/,'leather piece']
 ];
 const found=things.find(([r])=>r.test(t))?.[1];
 if(found && !(s.item && /^(belt|leather piece|silk piece)$/.test(found) && !/\bbelt\b/.test(t))){
   if(s.item!==found)s.issue='';
   s.item=found;
 }
 const item=s.item||({Leather:'leather piece',Silk:'silk piece',Porcelain:'porcelain piece',Watches:'watch',Jewelry:'jewelry'}[careCategory]||'item');
 const hello=/\b(hi+|hey+|hello+|bonjour|good morning|good afternoon|good evening|hiya)\b/.test(t);
 const how=/\b(how (are|r) (you|u)|how are things|hows it going|how do you do|how is your day|hows your day)\b/.test(t);
 const yes=/^(yes|yeah|yep|sure|please|ok|okay|absolutely|i would|lets do it|that would be great)\b/.test(t);
 const no=/^(no|nope|not now|not yet|no thanks|maybe later)\b/.test(t);
 const issues=[
  [/\b(scratch\w*|scuff\w*|scrape\w*)\b/,'scratch','Where is the mark, and does it look like a surface scuff or a deeper cut?'],
  [/\b(wet|rain|water|soaked|spill\w*)\b/,'moisture','Is it still damp, or are you seeing a mark after it dried?'],
  [/\b(stain\w*|spot|ink|dirty|marks?|discolor\w*)\b/,'mark','Do you know what left the mark and when it happened?'],
  [/\b(zip|zipper|zips)\b/,'zipper','Does the slider stick, or do the teeth separate after you close it?'],
  [/\b(stitch\w*|thread\w*|seam\w*)\b/,'stitching','Is it just a loose thread, or has the seam started to open?'],
  [/\b(handle\w*|straps?)\b/,'handle or strap','Is the wear on the strap itself or where it attaches?'],
  [/\b(lock|clasp|buckle|hardware)\b/,'hardware','Does it still fasten securely, or is the problem with the finish?'],
  [/\b(crack\w*|chip\w*)\b/,'crack or chip','Where is the damage? If a piece has come loose, keep it for the assessment.'],
  [/\b(tear|torn|rip|ripped|hole|snag\w*|fray\w*)\b/,'tear','Is the damage along an edge or in the middle of the material?'],
  [/\b(battery|stopped|ticking|losing time)\b/,'movement','Has it stopped completely or does it still run intermittently?'],
  [/\b(damaged?|broke|broken|worn|peeling|faded)\b/,'damage','What do you notice most: a change in appearance or a part that no longer works?']
 ];
 const issue=issues.find(([r])=>r.test(t));
 if(issue)s.issue=issue[1];
 const focus=s.issue?'the '+s.issue+' on your '+item:'your '+item;
 const book=()=>pick('book','Tap “Arrange a boutique visit” below. Choose a boutique and date, then select an available advisor and time. The booking is simulated.','You can preview a visit using “Arrange a boutique visit” below. Booked times are grayed out. No real reservation will be made.','The appointment planner below shows sample openings by advisor. Select a time to see a demo confirmation.');
 const offer=()=>'Would you like to see how to arrange a boutique visit?';
 function answer(){
   if(/\b(real person|human|bot|robot|who are you|your name|real advisor|real specialist|real employee|are you real|ai)\b/.test(t))return 'I’m Charlotte, a simulated care advisor. I can walk you through a sample consultation, but I can’t connect you to a live employee.';
   if(/\b(how much|price|pricing|cost\w*|estimate|quote|expensive|charge|free|fee)\b/.test(t)){
     const line=pick('cost','The cost depends on the work and parts needed. A specialist would need to examine '+focus+' before quoting a price.','I can’t give a reliable figure from a description alone. You could ask for an itemized estimate for your '+item+' before deciding.','For your '+item+', I’d ask which repairs are essential and which are optional. This demo can’t issue a quote.');
     return line+(/how long|time frame|turnaround/.test(t)?' The same assessment would help establish a timeframe.':'');
   }
   if(/\b(how long|how soon|timeframe|time frame|turnaround|wait time|how many (days|weeks)|when will|duration|urgent|rush)\b/.test(t))return pick('timing','Timing depends on the assessment and whether parts are needed for your '+item+'. If you have a particular date in mind, mention it at your visit.','I can’t promise a completion date here. Ask the advisor when to expect the assessment and how long the work itself might take.','For your '+item+', I’d ask about parts availability first. That can affect the repair timeline.');
   if(/\b(receipt|proof of purchase|bring|documents)\b/.test(t))return 'Bring your '+item+' and any detached parts. If you have a receipt, keep it handy and check with the boutique about documentation. No need to share it here.';
   if(/\b(warranty|guarantee|covered)\b/.test(t))return 'I can’t verify coverage in this demo. A boutique advisor could review the condition and any purchase documentation with you.';
   if(/\b(status|tracking|track|update on)\b/.test(t))return 'I can’t look up a real repair here. Please contact the boutique handling it directly and keep your reference number out of this chat.';
   if(/\b(send in|mail|ship|shipping|courier)\b/.test(t))return 'Before sending your '+item+', contact the boutique to confirm whether it accepts shipments and how to arrange one.';
   if(/\b(photo|picture|upload|image)\b/.test(t))return 'This demo only accepts text. You can describe what you see without sending a picture or personal details.';
   if(/\b(appointment|schedule|book|visit|boutique|available times|come in|in person)\b/.test(t)||yes&&previous==='visit')return book();
   if(/\b(how (does|do|would|can|is).*?(repair|fix)|repair process|steps|what happens|next step|how does it work|how it works)\b/.test(t)||yes&&previous==='steps')
    return pick('process','First, an advisor would look at '+focus+'. You could then discuss what can be repaired, the estimate and timing before deciding whether to proceed. '+offer(),'For your '+item+', the first step is an in-person assessment. Ask what the work would change and what signs of wear might remain.','Think of the assessment as a chance to compare options. You can ask about the proposed work, price and timing before making a decision.');
   if(issue && s.issue==='damage' && !s.counts['initial:'+item]){
     s.counts['initial:'+item]=1;
     const question=({'watch':'Is it keeping time, or is the damage on the case or strap?','scarf':'Do you see a stain, a snag or a problem with the rolled edge?','silk piece':'Is there a mark on the fabric or a pulled thread?','porcelain piece':'Is there a chip on the edge or a crack in the body?','jewelry':'Is the clasp loose, or have you noticed a change in the finish?','bag':'Is the damage on the leather, the handles or the hardware?','leather piece':'Is it a surface mark, loose stitching or a problem with the hardware?'})[item];
     if(question)return ask('detail','I’m sorry to hear that. '+question);
   }
   if(issue) return ask('detail',pick('damage:'+s.issue,'I’m sorry to hear about your '+item+'. '+issue[2],'For '+focus+', it would help to know when you first noticed it. Has it changed since then?','A closer look at '+focus+' would help clarify the options. '+offer()));
   if(/\b(store|storage|storing)\b/.test(t)&&!/\b(the|a|your|nearest) store\b/.test(t))return 'Are you putting your '+item+' away for a season or just between uses? The material and how long it will be stored both matter.';
   if(/\bstore\b/.test(t))return book();
   if(/\b(clean\w*|wash\w*|care|maintain|polish|conditioner)\b/.test(t))return pick('care','For your '+item+', I’d check the care instructions before using any products. Is this routine care or is there a particular mark?','The finish matters when caring for your '+item+'. Do you know the material, or would you prefer to have it identified in person?');
   if(/\b(repair\w*|fix\w*|restore|restoration)\b/.test(t))return s.issue?'A specialist would need to inspect '+focus+' to tell whether a repair is possible. '+offer():ask('detail','What would you like repaired on your '+item+'? A short description is enough.');
   if(no&&previous==='visit')return 'Of course. We can stay here. Is there anything else you’d like to know about your '+item+'?';
   if(/\b(bye|goodbye|au revoir|thats all|have a nice day)\b/.test(t))return 'Thank you for stopping by. Have a lovely day!';
   if(/^(im |i am |doing |pretty )?(great|fine|good|well|wonderful|alright|not bad) (thanks|thank you)/.test(t))return 'I’m happy to hear that! How can I help today?';
   if(!how && /\b(thank\w*|merci|appreciate it)\b/.test(t)){s.next=previous;return pick('thanks','You’re very welcome!','My pleasure. Is there anything else I can help with?','I’m glad I could help.');}
   if(how||hello){s.next=previous;return how?pick('how','I’m very well, thank you for asking! How are you today?','Doing well, thank you! What can I help you with today?','Very well, thanks. I hope your day is going well too.'):pick('hello','Hello! What can I help you with today?','Bonjour! How are you today?','Hi there! Is there something you’d like to ask about your '+item+'?');}
   if(/^(im |i am |doing |pretty )?(great|fine|good|well|wonderful|alright|not bad)\b/.test(t))return 'Glad to hear it! What brings you to Care & Repair today?';
   if(previous==='detail'&&s.issue)return ask('steps','That helps. I’d point out '+focus+' during an assessment so the advisor can see exactly what you mean. Would you like me to explain the repair process?');
   if(found)return ask('detail','Of course. What have you noticed about your '+item+'?');
   if(yes||no)return 'All right. What else would you like to know about your '+item+'?';
   return pick('other','I’m not sure I understood. Are you asking about everyday care or a repair?','Could you put that another way? You can describe what changed on your '+item+' in a few words.','I can help with care, repair estimates or planning a visit. Which would be most useful?');
 }
 const reply=answer();
 if(reply.endsWith(offer()))s.next='visit';
 return (hello&&!how&&!/^(Hello|Hi there|Bonjour)/.test(reply)?'Hello! ':'')+reply;
}
function sendChat(text){
 text=String(text).trim().slice(0,400);
 if(!text||consultation.pending)return;
 const state=consultation,thread=conversation,reply=specialistReply(text);
 const input=$('chat-input');
 input.value='';
 thread.push({who:'customer',text});
 state.pending=1;
 function refresh(){
  if(page!=='Specialist'||state!==consultation||thread!==conversation)return;
  const log=$('chat-log');
  log.innerHTML=chatMessages();
  log.scrollTop=log.scrollHeight;
  document.querySelectorAll('.quick-replies button,.chat-form button').forEach(b=>b.disabled=!!state.pending);
 }
 refresh();
 setTimeout(()=>{
  state.pending=0;
  thread.push({who:'advisor',text:reply});
  refresh();
 },Math.min(1550,550+reply.length*5));
}
// Madison Avenue guided visit. Equirectangular reconstructions are separate from source photos.
let stopMadison=()=>{};
const madisonRooms=[
 ['Entrance','The brick façades and street entrance on Madison Avenue'],
 ['Silk gallery','A curved staircase beside a gallery of silk scarves'],
 ['The salon','Blush seating beneath a wide arch and a round mirror'],
 ['Upper gallery','A mosaic floor between curved showcases and a staircase']
];
function madisonPage(){
 return `<section class="maison" id="maison" aria-label="Digital Boutique">
 <div class="m-title"><div><span>NEW YORK · DIGITAL BOUTIQUE</span><h1>Maison Madison</h1></div>
 <button data-tour="toggle" hidden>Original photo</button></div>
 <div id="m-stage" tabindex="0" aria-label="Boutique viewer" aria-describedby="m-tip">
 <div id="m-view"><canvas hidden></canvas><img id="m-photo" draggable="false" alt=""></div>
 <div class="m-label" aria-live="polite"></div>
 <button data-tour="expand" aria-label="Expand tour"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg></button>
 <button data-tour="enter">Enter boutique <span>→</span></button>
 <div id="m-tools"><button data-tour="less" aria-label="Zoom out">−</button><button data-tour="reset">Reset</button><button data-tour="more" aria-label="Zoom in">+</button></div>
 <button data-tour="prev" aria-label="Previous stop">‹</button><button data-tour="next" aria-label="Next stop">›</button>
 </div>
 <div id="m-tip"></div>
 <div class="m-stops">${madisonRooms.map(([name],i)=>`<button data-tour="${i}"><img src="./assets/madison-${i}.webp" alt=""><span>${name}</span></button>`).join('')}</div>
 <p class="m-info">The 360° views are AI interpretations of the photographs, not a recorded walkthrough or an exact floor plan.</p>
 </section>`
}
function sphereRenderer(canvas){
 const gl=canvas.getContext('webgl',{antialias:false,alpha:false});
 if(!gl)throw Error('Use cylindrical viewer');
 const program=gl.createProgram();
 function shader(type,source){
  const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  gl.attachShader(program,sh);gl.deleteShader(sh);
 }
 shader(gl.VERTEX_SHADER,'attribute vec2 p; varying highp vec2 uv; void main(){uv=p; gl_Position=vec4(p,0.,1.);}');
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 varying highp vec2 uv;
 uniform sampler2D photo;
 uniform vec4 view;
 void main(){
  vec3 ray=normalize(vec3(uv.x*view.x,uv.y*view.y,1.));
  float c=cos(view.w),s=sin(view.w);
  vec3 r=vec3(ray.x,ray.y*c+ray.z*s,ray.z*c-ray.y*s);
  float u=fract(.5+(atan(r.x,r.z)+view.z)/6.2831853);
  float v=.5-asin(clamp(r.y,-1.,1.))/3.14159265;
  gl_FragColor=texture2D(photo,vec2(u,v));
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Link failed');
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const p=gl.getAttribLocation(program,'p'),v=gl.getUniformLocation(program,'view');
 gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 return {load(img){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)},
 draw(w,h,yaw,pitch,zoom){
  const scale=Math.min(devicePixelRatio||1,1.6,1800/Math.max(w,h));
  const W=Math.round(w*scale),H=Math.round(h*scale);
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  gl.viewport(0,0,W,H);
  const f=.76/zoom*Math.min(1,1.95*h/w);
  gl.uniform4f(v,f*w/h,f,yaw,pitch);gl.drawArrays(gl.TRIANGLES,0,3)
 },dispose(){gl.getExtension('WEBGL_lose_context')?.loseContext()}};
}
function startMadison(){
 const root=$('maison'),stage=$('m-stage'),surface=$('m-view'),photo=$('m-photo'),canvas=root.querySelector('canvas');
 const button=k=>root.querySelector('[data-tour="'+k+'"]'),tip=$('m-tip');
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 let index=0,flat=true,yaw=0,pitch=0,zoom=1,engine,frame=0,version=0,ready=false,expanded=false;
 const fingers=new Map();
 function draw(){
  frame=0;if(flat||!ready)return;
  const w=surface.clientWidth,h=surface.clientHeight;if(!w||!h)return;
  if(engine)engine.draw(w,h,yaw,pitch,zoom);
  else{
   const size=Math.max(1.8*h,1.1*w)*zoom;
   surface.style.backgroundSize=2*size+'px '+size+'px';
   surface.style.backgroundPosition=(w/2-size-yaw*size/Math.PI)+'px '+clamp((h-size)/2+pitch*size/Math.PI,h-size,0)+'px';
  }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 function adjust(x,y,z){yaw=(yaw+x)%(2*Math.PI);pitch=clamp(pitch+y,-1.4,1.4);zoom=clamp(zoom*z,.72,2.4);queue()}
 function reset(){yaw=0;pitch=index?-.065:.125;zoom=1;queue()}
 function show(i,original=false){
  const current=++version;fingers.clear();index=(i+4)%4;flat=original;ready=false;reset();
  const [name,alt]=madisonRooms[index];
  photo.src='./assets/madison-'+index+'.webp';photo.alt=alt;photo.hidden=false;canvas.hidden=true;
  surface.style.backgroundImage='none';surface.classList.toggle('look',!flat);
  button('enter').hidden=!!index||!flat;button('toggle').hidden=false;
  button('toggle').textContent=flat?'View 360°':'Original photo';
  $('m-tools').hidden=flat;
  root.querySelector('.m-label').textContent=name+' · '+(flat?'Photograph':'AI 360°');
  madisonRooms.forEach((_,j)=>button(j).setAttribute('aria-pressed',String(j===index)));
  tip.textContent=!index&&flat?'Enter the boutique or select a room below.':flat?'Original photograph · Select View 360° to look around.':'Opening the room…';
  if(flat)return;
  const panorama=new Image();
  panorama.onload=()=>{
   if(current!==version)return;
   try{if(engine===undefined)engine=sphereRenderer(canvas);if(engine)engine.load(panorama)}catch(e){engine?.dispose();engine=null}
   if(engine)canvas.hidden=false;
   else surface.style.backgroundImage='url("'+panorama.src+'")';
   photo.hidden=true;ready=true;draw();
   tip.textContent='Drag to look around · Pinch or use + and − to zoom';
  };
  panorama.onerror=()=>{if(current===version){show(index,true);tip.textContent='Panorama unavailable. Select View 360° to retry.'}};
  panorama.src='./assets/room-'+index+'.webp';
 }
 function expand(){
  expanded=!expanded;root.classList.toggle('immersive',expanded);document.body.classList.toggle('maison-open',expanded);
  const b=button('expand');b.setAttribute('aria-label',expanded?'Close expanded view':'Expand tour');
  b.innerHTML=expanded?'×':expandIcon;queue();b.focus({preventScroll:true})
 }
 const expandIcon=button('expand').innerHTML;
 root.onclick=e=>{
  const b=e.target.closest('[data-tour]');if(!b)return;
  const k=b.dataset.tour;
  if(k==='expand')expand();
  else if(k==='reset')reset();
  else if(k==='more'||k==='less')adjust(0,0,k==='more'?1.2:1/1.2);
  else if(k==='toggle')show(index,!flat);
  else {show(k==='prev'?index-1:k==='next'||k==='enter'?index+1:Number(k));stage.focus({preventScroll:true})}
 };
 function key(e){
  if(e.key==='Escape'&&expanded){expand();return}
  if(expanded&&e.key==='Tab'){
   const list=[...root.querySelectorAll('button,[tabindex]')].filter(b=>b.getClientRects().length);
   if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}
   else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}
  }
  if(!root.contains(document.activeElement)||flat)return;
  const move={ArrowLeft:[-.17,0,1],ArrowRight:[.17,0,1],ArrowUp:[0,.14,1],ArrowDown:[0,-.14,1],'+':[0,0,1.2],'-':[0,0,1/1.2]}[e.key];
  if(Array.isArray(move)){e.preventDefault();adjust(...move)}
 }
 surface.onpointerdown=e=>{
  if(flat||e.button!==0)return;
  surface.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);stage.focus({preventScroll:true})
 };
 surface.onpointermove=e=>{
  const prev=fingers.get(e.pointerId);if(!prev)return;
  const x=e.clientX,y=e.clientY;fingers.set(e.pointerId,[x,y]);
  if(fingers.size===1){
   const k=1.5/Math.max(surface.clientHeight,surface.clientWidth/1.95)/zoom;
   adjust((prev[0]-x)*k,(y-prev[1])*k,1)
  }else if(fingers.size===2){
   const [u,v]=[...fingers].find(([id])=>id!==e.pointerId)[1];
   adjust(0,0,Math.hypot(x-u,y-v)/Math.max(1,Math.hypot(prev[0]-u,prev[1]-v)))
  }
 };
 surface.onpointerup=surface.onpointercancel=surface.onlostpointercapture=e=>fingers.delete(e.pointerId);
 canvas.onwebglcontextlost=e=>{e.preventDefault();engine=null;if(root.isConnected&&!flat)show(index)};
 const observer=new ResizeObserver(queue);observer.observe(surface);
 document.addEventListener('keydown',key);
 stopMadison=()=>{version++;canvas.onwebglcontextlost=null;observer.disconnect();cancelAnimationFrame(frame);engine?.dispose();document.removeEventListener('keydown',key);document.body.classList.remove('maison-open');stopMadison=()=>{}};
 show(0,true)
}
function render(){stopMadison();watchRepairs();let c='';if(page==='Home')c=`<div class="visit">
<div class="visit-entry">
<img src="./assets/visit-0.webp" alt="The illuminated Hermès storefront with orange window displays" width="582" height="343">
<div><h2>Inside the boutique</h2><button class="text-link" onclick="choose('All')">Explore all collections</button></div>
</div>
<div class="visit-rooms">
<img src="./assets/visit-1.webp" alt="Scarves and silk displays in the pale blue salon" width="494" height="619">
<img src="./assets/visit-2.webp" alt="The main gallery with curved wood cabinets and glass display cases" width="528" height="378">
<img src="./assets/visit-3.webp" alt="A private seating area with armchairs and a curved sofa" width="515" height="388">
</div>
<details class="visit-film" ontoggle="if(!this.open)$('campaign-film').pause()"><summary>A study in craft · View the film</summary><div class="campaign"><video id="campaign-film" muted playsinline loop preload="metadata" poster="./assets/campaign-poster.jpg?v=21" aria-label="Silent close-up of a taupe leather handbag with gold hardware and a winged horse charm"><source src="./assets/campaign.mp4?v=21" type="video/mp4"></video><div class="campaign-label">A STUDY IN CRAFT <span>·</span> CONCEPT FILM</div><button type="button" class="campaign-control" id="campaign-toggle" onclick="toggleCampaign()" aria-label="Play product film">▷ <span>Play</span></button></div></details></div><div class="home-service"><div><span class="eyebrow">The Maison</span><h3>Behind every object</h3><p>Discover the gestures and materials that bring an object to life.</p><button class="text-link" onclick="go('Stories')">Explore savoir-faire</button></div><div><span class="eyebrow">At your service</span><h3>A more personal experience</h3><p>Find a boutique, arrange a visit or discover care and repair.</p><button class="text-link" onclick="go('Services')">Discover our services</button></div></div>`;if(page==='Explore')c=`<span class="tag">THE DIGITAL BOUTIQUE</span><h2>Find your inspiration</h2><input id="search" aria-label="Search collections" placeholder="Search collections" value="${filter.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}" oninput="filter=this.value;document.getElementById('results').innerHTML=results()">${categories()}<div id="results">${results()}</div>`;if(page==='Stories')c=historyStory();if(page==='Articles')c=articleLibrary();if(storyData[page])c=readStory(page);if(page==='Services')c=`<h2 class="service-heading">At your service</h2>
<div class="service-gallery">
  <button type="button" onclick="go('Appointment')"><img src="./assets/boutique.webp" alt=""><span>Request a boutique appointment</span></button>
  <button type="button" onclick="go('Care')"><img src="./assets/repair.webp" alt=""><span>Care and repair</span></button>
</div>`;if(page==='Login'||page==='Signup')c=authPage(page==='Signup');if(page==='Recovery')c=`<div class="auth-heading"><span class="tag">MY HERMÈS · DEMO</span><h2>Reset your password</h2><p>This prototype does not send password reset emails. Use the sample password <strong>${demoPassword}</strong> to sign in, or create a temporary demo account.</p><button class="primary" onclick="go('Login')">Back to sign in</button></div>`;if(page==='Account'&&session)c=`<div class="account-welcome"><span class="tag">YOUR PERSONAL SPACE</span><h2>Welcome, ${escapeHTML(session.first)}</h2><p>${escapeHTML(session.email)} · Demonstration account</p></div><div class="account-links"><button class="line" onclick="go('Wishlist')">My wishlist (${saved.size}) →</button><button class="line" onclick="go('Orders')">My orders & returns →</button>${serviceLinks()}<button class="line" onclick="go('Services')">Boutique services →</button><button class="line" onclick="signOut()">Sign out →</button></div><button class="reset" onclick="resetDemo()">Reset demo</button>`;if(page==='Wishlist')c=`<h2>My wishlist</h2>${saved.size?cards([...saved]):'<p>Save an object from the boutique to begin.</p>'}<button class="line" onclick="go('Explore')">Explore collections</button>`;if(page==='Orders')c=`<h2>Orders & returns</h2><div class="panel"><span class="tag">SAMPLE ORDER · H-1024</span><h3>Silk scarf</h3><p>Status: ${order}</p><button onclick="order='Return requested';msg('Demo return request recorded.')" ${order!=='Delivered'?'disabled':''}>Request a return</button></div>`;if(page==='Repairs')c=repairPage();if(page==='RepairIntake')c=repairIntake();if(page==='Appointment')c=appointmentPage();if(page==='Care')c=carePage();if(page==='Specialist')c=chatPage();if(page==='Product')c=`<button class="back" onclick="go('Explore')">← Back to collections</button><div class="detail">${artwork(selected)}<div><span class="tag">${items[selected][1]} · Concept object</span><h2>${items[selected][0]}</h2><p class="price">${money(prices[selected])}</p><p>Discover an illustrative object inspired by the Maison’s attention to material, color and detail. Sample product and price only.</p><button class="primary" onclick="add(${selected})">Add to bag</button><button class="line" onclick="toggle(${selected})">${saved.has(selected)?'Remove from wishlist':'Save to wishlist'} <span>${saved.has(selected)?'♥':'♡'}</span></button><p class="note">This is a demonstration. No purchase or payment is possible.</p></div></div>`;if(page==='Bag')c=`<h2>Shopping bag</h2>${bag.size?[...bag].map(([i,q])=>`<div class="bag-row">${artwork(i)}<div><h3>${items[i][0]}</h3><span class="note">${money(prices[i])} · Quantity ${q}</span></div><button onclick="remove(${i})">Remove one</button></div>`).join('')+`<div class="panel"><h3>Estimated total ${money([...bag].reduce((n,[i,q])=>n+prices[i]*q,0))}</h3><p class="note">Sample prices only. No payment or checkout is available.</p></div>`:'<p>Your bag is empty.</p>'}<button class="primary" onclick="choose('All')">Continue exploring</button>`;$('bag-count').textContent=[...bag.values()].reduce((a,b)=>a+b,0);$('bag-count').hidden=!bag.size;$('content').className=page==='Home'?'home':'';if(page==='Digital Boutique')c=madisonPage();else if(page!=='Home')c=`<div class="screen ${['Services','Explore','Wishlist','Product','Stories','Articles','SilkStory','CraftStory','CareStory','Login','Signup'].includes(page)?'wide':''}">${c}</div>`;$('content').innerHTML=c+(notice?`<div class="toast" role="status">${notice}</div>`:'')+'<p class="note disclaimer">Unofficial internship concept. Illustrative products and simulated services; no live Hermès systems or transactions.</p>';if(page==='Home')initCampaign();if(page==='Digital Boutique')startMadison();$('nav').innerHTML=['Home','Explore','Stories','Digital Boutique','Services','Account'].map((p,i)=>`<button class="${(page===p||p==='Stories'&&['Articles','SilkStory','CraftStory','CareStory'].includes(page)||p==='Account'&&['Repairs','RepairIntake','Wishlist','Orders','Login','Signup','Recovery'].includes(page)||p==='Services'&&['Appointment','Care','Specialist'].includes(page))?'active':''}" ${page===p?'aria-current="page"':''} onclick="go('${p}')">${icon(p)}<span>${p}</span></button>`).join('')}function resetDemo(){repairs=[];nextServiceId=1001;resetPlan();appointmentBoutique='Madison Avenue, New York';appointmentDate='';chosenSlot=-1;bookings=[];careCategory='Leather';conversation=[];session=null;profiles=new Map([['guest@example.com',{first:'Camille',last:'Demo',email:'guest@example.com'}]]);accountDestination='Account';saved.clear();bag.clear();category='All';filter='';order='Delivered';saveServices();go('Home')}function results(){let list=items.map((_,i)=>i).filter(i=>(category==='All'||items[i][1]===category)&&items[i].join(' ').toLowerCase().includes(filter.toLowerCase()));return list.length?'<p class="collection-count" role="status">'+list.length+(list.length===1?' object':' objects')+'</p>'+cards(list):'<p>No matching objects.</p>'}routeFromURL();
