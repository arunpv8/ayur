/* v29: രോഗം തിരിച്ചുള്ള മരുന്ന് പഠനം (31 Dec 2026, പ്രാഥമികം).
   A = ആ യോഗത്തിന് മനുഷ്യരിൽ പഠനം · B = പ്രധാന ചേരുവയ്ക്ക് മനുഷ്യരിൽ പഠനം · C = lab/animal / ദുർബലം · D = ഗ്രന്ഥം / ഉപയോഗപരിചയം
   item: 'name|company|grade|note' */
(function(){
const S=(t,rg,items,note,bk)=>({t,rg:rg.split(' '),m:items.map(x=>x.split('|')),note,bk:bk||''});
window.STUDY=[
S('Allergic rhinitis / തുമ്മൽ','pratishyaya',['Bresol|Himalaya|B|തുളസി, വാശ, മഞ്ഞൾ. ആദ്യ പരിഗണന','Koldoff|AVN|D|rhinitis, sinusitis','Alleril|Trio|D|ചൊറിച്ചിൽ കൂടെയുണ്ടെങ്കിൽ','Septilin|Himalaya|C|ആവർത്തിക്കുന്ന അണുബാധ'],''),
S('Knee osteoarthritis','sandhivata',['Dazzle BS|Vasu|B|Boswellia 400 mg + Curcuma. ആദ്യ പരിഗണന','Inflamin|Trio|B|ശല്ലകി + നിർഗുണ്ടി','Rumalaya forte|Himalaya|B|Boswellia + ഗുഗ്ഗുലു','Zeotone Plus|AVN|C|ഗുഗ്ഗുലു പ്രധാനം','Yogaraja Gulgulu|AVN|D|ശാസ്ത്രീയ യോഗം'],'ഒരേ Boswellia / ഗുഗ്ഗുലു ഉള്ള രണ്ടെണ്ണം ഒരുമിച്ച് എഴുതരുത്.','BCF Tablet|Bellan;Rumallen Tablet|Bellan;Vatantak|Kashmir'),
S('Acidity / GERD','amlapitta',['Alsarex|Charak|B|സൂതശേഖരം ഉണ്ട്; ദീർഘകാലം വേണ്ട','Pulcerid|AVN|D|gastritis, GERD','Himcocid-SF|Himalaya|C|പെട്ടെന്നുള്ള ആശ്വാസം','Tricid|Trio|D|hyperacidity'],'യഷ്ടി കൂടുതലായാൽ BP, നീര്, potassium ശ്രദ്ധിക്കുക.','Aciden Syrup|Bellan;Ulsacid Tablet|Kashmir;Ulsacid Syrup|Kashmir'),
S('മലബന്ധം','vibandha',['Dipya Ayurvedic Gut Cleanser|Charak|B|isabgol + ത്രിഫല','Vasulax|Vasu|B|senna; കുറച്ച് ദിവസത്തേക്ക്','Herbolax|Himalaya|C|ഹരീതകി, ത്രിവൃത്','Triphala|Himalaya|C|മൃദുവായത്'],'ഗർഭം, തടസ്സലക്ഷണം: stimulant ഒഴിവാക്കുക.','Isolax|Bellan;Virecha|Kashmir'),
S('Type 2 diabetes (സഹായകം)','prameha',['Hyponidd-DM|Charak|B|ഗുഡ്മാർ, മഞ്ഞൾ, നെല്ലി','Amritamehari|Kottakkal|D|അമൃത്, നെല്ലി, മഞ്ഞൾ'],'Modern മരുന്ന് നിർത്തരുത്; sugar കുറഞ്ഞുപോകുന്നത് ശ്രദ്ധിക്കുക.','Diallen|Bellan;Madhumerin|Kashmir;Dicure|Kashmir'),
S('Fatty liver / കരൾ','kamala',['Liv.52 DS|Himalaya|A|ദുർബലമായ A: 47 പേരുടെ pilot RCT','Livojith|AVP|C|കടുകരോഹിണി, പിപ്പലി','Livomyn Tablet|Charak|C|കിരിയാത്ത്, കീഴാർനെല്ലി'],'ഭാരം കുറയ്ക്കലാണ് പ്രധാനം.','Belalive Syrup|Bellan;Hepta-10|Kashmir'),
S('ചുമ','kasa',['Koflet-EX|Himalaya|C|കഫമുള്ള ചുമ','Kofol|Charak|C|SF പ്രമേഹത്തിൽ','Cofavin-DM|AVN|C|വാശ, യഷ്ടി','Haleezy|Charak|C|wheeze ഉണ്ടെങ്കിൽ'],'2-3 ആഴ്ചയിൽ കൂടുതൽ ചുമ: TB ഒഴിവാക്കണം.','Belcof|Bellan;Cosin-X|Kashmir'),
S('ഉറക്കക്കുറവ് / ഉത്കണ്ഠ','anidra chittodvega',['Zzowin|Charak|B|melatonin + തഗരം','Ashwagandha|Himalaya|B|ഉത്കണ്ഠ, ഉറക്കം','Sumenta|Charak|C|തഗരം, ബ്രഹ്മി, അശ്വഗന്ധ'],'അശ്വഗന്ധ: ഗർഭം, കരൾരോഗം, thyroid മരുന്ന് — ജാഗ്രത.','Belart Syrup|Bellan;Braino Forte|Kashmir'),
S('വൃക്കയിലെ കല്ല്','ashmari',['Calcury|Charak|D|പാഷാണഭേദം, വരുണം','Ural|Vasu|D|syrup-ൽ ക്ഷാരം','Diuraven DS|AVN|D|മൂത്രരോഗങ്ങൾ'],'6 mm-ൽ വലിയ കല്ല്, പനി, തടസ്സം: urologist.','Uralen Syrup|Bellan;Urotone|Bellan'),
S('Dysmenorrhea','kashtartava',['Regulet|Trio|D|ഗർഭമില്ലെന്ന് ഉറപ്പാക്കുക','Endotone|Charak|D|endometriosis സംശയം','Kulathadi|Kottakkal|D|amenorrhea, PCOD'],'ഏറ്റവും നല്ല തെളിവ് ശുണ്ഠിക്ക്: ആദ്യ 3-4 ദിവസം 750-2000 mg പൊടി.','Gauriton|Bellan;Femomyn|Kashmir'),
S('നടുവേദന / sciatica','katigraha gridhrasi',['Lumbaton Plus|AVN|C|spondylosis, sciatica','Sahacharabaladi|Kottakkal|D|disc, sciatica','Lumbajith Capsule|AVP|D|ബല, ദശമൂലം','Yogaraja Gulgulu|AVN|D|ശാസ്ത്രീയ യോഗം'],'കാലിൽ ബലക്കുറവ്, മൂത്രം/മലം നിയന്ത്രണം പോകൽ: ഉടൻ refer.'),
S('Rheumatoid arthritis','amavata',['Arthoven|AVN|D|അമൃത്, കോകിലാക്ഷം','Rhukot Tablet|Kottakkal|D|ബല, ഗുഡൂചി','Khudaharam|Kottakkal|D|ശാസ്ത്രീയം'],'സഹായകം മാത്രം; നേരത്തേ DMARD വേണം.'),
S('Gout / uric acid','vatarakta',['Arthoven|AVN|C|കോകിലാക്ഷം, അമൃത്','Rumalaya|Himalaya|D|മുരിങ്ങ, അമൃത്','Gokshuradi Gulgulu|AVN|D|composition pack നോക്കുക'],'urate-lowering മരുന്നിന് പകരമല്ല.'),
S('Urticaria','sheetapitta',['Alleril|Trio|D|urticaria, allergy','Dermaclin|Arya Aushadhi|D|ഗുഗ്ഗുലു, ഗന്ധകരസായനം'],'Antihistamine ആണ് ആദ്യ നിര. ചുണ്ട്/തൊണ്ട വീക്കം: അടിയന്തരം.','Bellarin|Bellan;Dermacid Tablet|Kashmir'),
S('Fungal infection','dadru',['Gandhaka tailam|Kottakkal|D|പുറമേ','Kimsukapatradi|Kottakkal|D|പുറമേ','Cutis Dusting|Vasu|D|ഈർപ്പമുള്ള ഭാഗങ്ങൾ'],'സ്ഥിരീകരിച്ച tinea-യിൽ antifungal വേണം.'),
S('Migraine / തലവേദന','shirashoola',['Cephagraine|Charak|D|sinus തലവേദനയിലും','Migrakot Tablet|Kottakkal|D|പത്ഥ്യാദി'],'പെട്ടെന്നുള്ള അതിശക്തമായ തലവേദന: refer.'),
S('അർശസ്','arsha',['Pilex|Himalaya|C|വേപ്പ്, ഹരീതകി','Pilief|Charak|D|ഖദിരം, ചിത്രകം','Styplon|Himalaya|D|രക്തസ്രാവം ഉള്ളപ്പോൾ','Triphala Gulgulu|AVN|D|ശാസ്ത്രീയ യോഗം'],'40-ന് മേൽ പുതിയ രക്തസ്രാവം: colonoscopy പരിഗണിക്കുക.','Pilagon Capsule|Bellan;Pilend|Kashmir;Pilease|Kashmir'),
S('UTI','mutrakrichra',['Renalka|Himalaya|D|സഹായകം','Diuraven DS|AVN|D|സഹായകം'],'ബാക്ടീരിയൽ UTI-യിൽ antibiotic വേണം; urine culture അഭികാമ്യം.','Uralen Syrup|Bellan'),
S('PCOS','pcos',['Hyponidd|Charak|C|വിജയസാർ, നെല്ലി','Kulathadi|Kottakkal|D|amenorrhea','Kanchanara Gulgulu|AVN|D|composition pack നോക്കുക','Gynaven|AVN|D|ആർത്തവ ക്രമക്കേട്'],'ഭാരം, sugar, ഗർഭസാധ്യത വിലയിരുത്തുക.','Gauri Capsule|Bellan'),
S('Cholesterol','sthaulya',['Guggul|Himalaya|B|ഗുഗ്ഗുലു','Lasuna|Himalaya|B|രക്തം നേർപ്പിക്കുന്ന മരുന്നിനൊപ്പം ജാഗ്രത','Abana|Himalaya|C|അർജുനം, ഗുഗ്ഗുലു','Lo-medus|AVN|D|label നോക്കുക'],'മിതമായ ഫലം; high risk-ൽ statin-ന് പകരമല്ല.','Liposet|Kashmir'),
S('Osteoporosis / osteopenia','asthikshaya',['Calskel Nutra|Charak|B|ചങ്ങലംപരണ്ട, calcium, D3','Reosto|Himalaya|C|അർജുനം, ഗുഗ്ഗുലു','Mustadi marma|Kottakkal|D|ഒടിവ്, ചതവ് ഉണ്ടെങ്കിൽ'],'Vitamin D3 60,000 IU: കുറവുള്ളവരിൽ സാധാരണ ആഴ്ചയിൽ ഒന്ന് × 8 ആഴ്ച, പിന്നെ മാസത്തിൽ ഒന്ന്. ദിവസവും അരുത്. വൃക്കരോഗം, കല്ല്, ഉയർന്ന calcium: ശ്രദ്ധ. ചങ്ങലംപരണ്ട bone density കൂട്ടിയതായി തെളിവില്ല; സ്ഥിരീകരിച്ച osteoporosis / ഒടിവിൽ bisphosphonate പോലുള്ള ചികിത്സ വേണം.','Asthisandh|Kashmir;Bonsil|Bellan'),
S('Hypothyroidism','galaganda',['Kanchanara|Kottakkal|D|സഹായകം','Thyrojith|AVP|D|സഹായകം','Thyromin|Trio|D|സഹായകം'],'Thyroxine-ന് പകരമല്ല; TSH നോക്കി തുടരുക.','Metarize|Kashmir'),
S('Hypertension','raktachapa',['Sarpagandhadi|Kottakkal|C|സർപ്പഗന്ധ','Serpina|Himalaya|C|സർപ്പഗന്ധ','H.T.Kot|Kottakkal|D|ജടാമാംസി, സർപ്പഗന്ധ'],'സർപ്പഗന്ധ depression ഉണ്ടാക്കാം; മറ്റ് BP മരുന്നിനൊപ്പം BP കൂടുതൽ താഴാം. നിലവിലെ BP മരുന്ന് നിർത്തരുത്.'),
S('ആസ്ത്മ','shwasa',['Bresol|Himalaya|C|അലർജി കൂടെയുള്ളപ്പോൾ','Haleezy|Charak|C|വാശ, കണ്ടകാരി','Asmagon|AVN|D|ഇടവേളകളിൽ','Vasakadyarishtam|Kottakkal|D|പ്രമേഹം, കുട്ടികൾ: ശ്രദ്ധ'],'Inhaler നിർത്തരുത്.','Swasanivarna|Bellan'),
S('ഗ്യാസ് / ദഹനക്കുറവ് / IBS','adhmana agnimandya grahani',['Gasex|Himalaya|C|ശുണ്ഠി, ത്രിഫല','Ojus|Charak|D|gas, bloating','Dipya IBS|Charak|D|ബില്വം, മുസ്ത','Diarex|Himalaya|D|വയറിളക്കമുള്ള IBS'],'ഭാരം കുറയൽ, രക്തം, 50-ന് ശേഷം പുതിയ ലക്ഷണം: പരിശോധിക്കുക.','Gasollen Syrup|Bellan;Ayunzyme Tablet|Kashmir'),
S('കഴുത്തുവേദന / frozen shoulder','manyagraha avabahuka',['Cervijith Capsule|AVP|D|ഗുഗ്ഗുലു, രാസ്ന','Rheumaheal|AVP|D|തൈലങ്ങൾ ചേർന്നത്'],'വ്യായാമമാണ് പ്രധാനം.'),
S('Eczema / psoriasis','vicharchika ekakushtha',['Takzema|Charak|D|eczema','Imupsora Tablet|Charak|D|psoriasis','Psorakot Tablet|Kottakkal|D|രണ്ടിലും','Ayyappala|Kottakkal|D|പുറമേ; psoriasis, താരൻ'],'ദിവസവും moisturiser.','Psorvin Capsule|Bellan;Psorvin Oil|Bellan'),
S('മുഖക്കുരു','yuvanapidaka',['Talekt|Himalaya|C|വേപ്പ്, മഞ്ഞൾ','Purim|Himalaya|C|വേപ്പ്, മഞ്ഞൾ','Acnovin|Vasu|D|composition ഉറപ്പാക്കുക'],'കുഴിയും പാടും വീഴുന്നെങ്കിൽ dermatologist.'),
S('മുടികൊഴിച്ചിൽ','khalitya',['Trichup Tablet|Vasu|D|ഭൃംഗരാജം, യഷ്ടി','Hairzone|Himalaya|D|പുറമേ','Kuntalakanti|Kottakkal|D|പുറമേ'],'ആദ്യം Hb, ferritin, TSH നോക്കുക.','Keshraj Capsule|Bellan'),
S('വിളർച്ച','pandu',['Haemokot|Kottakkal|D|നെല്ലിക്ക അടങ്ങിയത്','Lohasinduram|Kottakkal|D|ഇരുമ്പ് ഭസ്മം; ഗുണനിലവാരം ശ്രദ്ധിക്കുക','Xerfer|AVN|D|മണ്ഡൂരം'],'Iron deficiency-യിൽ oral iron ആണ് ആദ്യ ചികിത്സ; കാരണം കണ്ടെത്തുക.')
];
/* അപകടസാധ്യതയുള്ള ചേരുവകൾ — സ്വയം നിർദ്ദേശത്തിൽ വരില്ല */
const RISK=[[/mardasing|litharge|murdar/i,'Mardasingi (lead oxide) — ഉപയോഗിക്കരുതെന്ന് ശുപാർശ'],
 [/sarpag[au]nd|rau[wv]olfia|serpentina|serpina/i,'സർപ്പഗന്ധ — depression, BP കൂടുതൽ താഴൽ'],
 [/colchic|suranj/i,'Colchicum (സുരഞ്ജൻ) — സുരക്ഷാ പരിധി കുറവ്; വൃക്ക/കരൾ രോഗം, മരുന്ന് interaction'],
 [/datura|dhatt?oora/i,'ഉമ്മം (Datura)'],
 [/hingul|cinnabar|rasa ?sind[ou]|ras ?sind|suvarna ?vang|arogyava?r?dh|samir ?pa?n+ag|ekang ?v[ie]e?r|va[ta]+ ?vid[hw]w?ans|pushpadhanv?a|\bparad\b|mercury/i,'രസൗഷധം (പാരദം / ലോഹം ഉണ്ടാകാം) — batch test report ഉറപ്പാക്കുക']];
window.riskOf=r=>{const t=r[1]+' '+(r[6]||'');return RISK.filter(x=>x[0].test(t)).map(x=>x[1])};
const nz=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
window.stFind=(name,co)=>{const A=cmAll(),n=nz(name),c=nz(co);let best=-1,len=1e9;A.forEach((r,i)=>{if(!nz(r[0]).startsWith(c))return;const k=nz(r[1]),p=k.indexOf(n);if(p<0)return;const L=k.length+p*100+(/tab|cap|vati|gulika/i.test(r[2])?0:.5);if(L<len){len=L;best=i}});return best};
window.studyHTML=rg=>{const E=STUDY.filter(e=>e.rg.includes(rg));if(!E.length||!window.MEDDB)return '';
 const btn=(name,co,g,note)=>{const i=stFind(name,co),r=i<0?null:cmAll()[i],w=r?riskOf(r):[],gr=g?`<span class="gr ${g==='A'?'':g==='B'?'B':'C'}"${g==='D'?' style="background:#e8e8e8;color:#333"':''}>${g}</span>`:'';
  return `<button type="button" class="qrxb"${r?` data-cmi="${i}"`:''}>${gr}<b>${w.length?'⚠ ':''}${esc(r?r[1]:name)}</b> <span>${esc(co)}${r?' · '+esc(r[2]):''}</span>${note?`<small>${esc(note)}</small>`:''}</button>`};
 return E.map(e=>`<details class="qrx" open><summary class="qrxh">📊 പഠനം: ${esc(e.t)}</summary>${e.m.map(x=>btn(x[0],x[1],x[2],x[3])).join('')}${e.bk?`<div class="qrxs">Bellan / Kashmir (ഗ്രേഡ് D)</div>`+e.bk.split(';').map(x=>{const p=x.split('|');return btn(p[0],p[1],'D','')}).join(''):''}${e.note?`<div class="muted" style="font-size:12px;margin-top:4px">⚠ ${esc(e.note)}</div>`:''}<div class="muted" style="font-size:11px">ഗ്രേഡ് A–D: A = ആ യോഗത്തിന് മനുഷ്യരിൽ പഠനം · B = ചേരുവയ്ക്ക് പഠനം · C = ദുർബലം · D = ഗ്രന്ഥം/പരിചയം. പ്രാഥമികം.</div></details>`).join('')};
})();
