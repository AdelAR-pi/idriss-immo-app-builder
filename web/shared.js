(function(){
const CFG=window.IDRISS_CONFIG||{};
const configured=!!(CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY&&window.supabase);
const sb=configured?window.supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY):null;

const T={
fr:{app:"Idriss Immo",home:"Accueil",search:"Recherche",about:"À propos",
 hero:"Votre chez-vous partout en Algérie",heroS:"Des annonces vérifiées, un contact direct sur WhatsApp.",
 latest:"Dernières annonces vérifiées",seeAll:"Toutes les annonces",
 emptyT:"Les premières annonces arrivent bientôt",emptyS:"Écrivez-nous sur WhatsApp pour être prévenu dès qu’un bien correspond à votre recherche.",
 noMatch:"Aucune annonce ne correspond à votre recherche.",loadErr:"Impossible de charger les annonces. Vérifiez votre connexion et réessayez.",
 noConfig:"Configuration manquante : renseignez web/config.js.",
 q:"Quartier, ville, mot-clé",rent:"Location",sale:"Vente",all:"Tous",city:"Ville",allCities:"Toutes les villes",rooms:"Pièces",anyRooms:"Peu importe",maxPrice:"Prix maximum (DA)",
 results:"annonce(s)",ver:"Vérifié",pend:"En vérification",month:"mois",m2:"m²",
 trust:"Indice de confiance",docs:["Acte de propriété","Livret foncier","Visite sur place"],
 videoT:"Visite en vidéo",descT:"Description",wa:"Écrire sur WhatsApp",
 waMsg:"Bonjour, je suis intéressé par cette annonce : ",back:"← Retour",close:"Fermer",
 aboutT:"À propos d’Idriss Immo",aboutP:"Annonces immobilières en Algérie, vérifiées une par une : acte de propriété, livret foncier et visite sur place avant le badge « Vérifié ».",
 contact:"Nous contacter",privacy:"Politique de confidentialité",langT:"Choisissez votre langue",other:"العربية",
 foot:"Idriss Immo"},
ar:{app:"إدريس عقار",home:"الرئيسية",search:"بحث",about:"من نحن",
 hero:"بيتك في كل أنحاء الجزائر",heroS:"إعلانات موثّقة وتواصل مباشر عبر واتساب.",
 latest:"أحدث الإعلانات الموثّقة",seeAll:"كل الإعلانات",
 emptyT:"أولى الإعلانات قريبا",emptyS:"راسلنا على واتساب لنخبرك فور توفر عقار يناسب بحثك.",
 noMatch:"لا توجد إعلانات تطابق بحثك.",loadErr:"تعذّر تحميل الإعلانات. تحقق من الاتصال وأعد المحاولة.",
 noConfig:"الإعداد ناقص: املأ الملف web/config.js.",
 q:"حي، مدينة، كلمة",rent:"كراء",sale:"بيع",all:"الكل",city:"المدينة",allCities:"كل المدن",rooms:"الغرف",anyRooms:"لا يهم",maxPrice:"أقصى سعر (دج)",
 results:"إعلان",ver:"موثّق",pend:"قيد التحقق",month:"شهر",m2:"م²",
 trust:"مؤشر الثقة",docs:["عقد الملكية","الدفتر العقاري","معاينة ميدانية"],
 videoT:"جولة بالفيديو",descT:"الوصف",wa:"راسلنا على واتساب",
 waMsg:"مرحبا، أنا مهتم بهذا الإعلان: ",back:"رجوع →",close:"إغلاق",
 aboutT:"عن إدريس عقار",aboutP:"إعلانات عقارية في الجزائر موثّقة واحدا واحدا: عقد الملكية والدفتر العقاري ومعاينة ميدانية قبل منح شارة «موثّق».",
 contact:"تواصل معنا",privacy:"سياسة الخصوصية",langT:"اختر لغتك",other:"Français",
 foot:"إدريس عقار"}
};
function getLang(){try{const l=localStorage.getItem("lang");return l==="fr"||l==="ar"?l:null}catch(e){return null}}
function setLang(l){try{localStorage.setItem("lang",l)}catch(e){}}
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Number(n).toLocaleString("fr-FR");
const verified=l=>!!(l.doc_deed&&l.doc_land_book&&l.doc_visit);
const pick=(l,f,lg)=>(lg==="ar"?(l[f+"_ar"]||l[f+"_fr"]):(l[f+"_fr"]||l[f+"_ar"]))||"";
const cityOf=(l,lg)=>lg==="ar"?(l.city_ar||l.city):l.city;
const placeOf=(l,lg)=>{const n=pick(l,"neighborhood",lg),c=cityOf(l,lg);return n?n+(lg==="ar"?"، ":", ")+c:c};
function titleOf(l,lg){const t=pick(l,"title",lg);if(t)return t;const p=[];if(l.rooms)p.push("F"+l.rooms);if(l.surface_m2)p.push(l.surface_m2+" "+T[lg].m2);return p.join(" · ")}
function priceOf(l,lg){return fmt(l.price_da)+" DA"+(l.deal==="rent"?" / "+T[lg].month:"")}
function normWa(n){let d=String(n||"").replace(/\D/g,"");if(d.startsWith("00"))d=d.slice(2);if(d.startsWith("0"))d="213"+d.slice(1);return d}
function waLink(l,lg){const num=normWa((l&&l.whatsapp)||CFG.WHATSAPP);if(!num)return "";const txt=l?T[lg].waMsg+titleOf(l,lg)+" ("+priceOf(l,lg)+")":"";return "https://wa.me/"+num+(txt?"?text="+encodeURIComponent(txt):"")}
function videoHtml(url){
 if(!url)return "";
 const y=url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
 if(y)return '<iframe src="https://www.youtube-nocookie.com/embed/'+y[1]+'" title="Video" allowfullscreen loading="lazy" style="width:100%;aspect-ratio:16/9;border:0;border-radius:14px"></iframe>';
 if(/^https:\/\//.test(url))return '<video controls playsinline preload="metadata" src="'+esc(url)+'" style="width:100%;max-height:420px;border-radius:14px;background:#000"></video>';
 return "";
}
function card(l,lg){
 const t=T[lg],v=verified(l),img=(l.photos||[])[0];
 return '<button class="card" data-a="open" data-v="'+esc(l.id)+'"><div class="ph"'+(img?' style="background:url(\''+esc(img)+'\') center/cover"':"")+'><span class="badge '+(v?"":"p")+'">'+(v?t.ver:t.pend)+'</span></div><div class="cb"><div class="price">'+esc(priceOf(l,lg))+'</div><div class="t">'+esc(titleOf(l,lg))+'</div><div class="m">'+esc(placeOf(l,lg))+'</div></div></button>';
}
function detail(l,lg){
 const t=T[lg],n=[l.doc_deed,l.doc_land_book,l.doc_visit].filter(Boolean).length,v=n===3,ph=l.photos||[],desc=pick(l,"description",lg),wa=waLink(l,lg);
 return (ph.length?'<div class="photos'+(ph.length===1?" one":"")+'">'+ph.map((u,i)=>'<img src="'+esc(u)+'" alt="" data-a="gal" data-v="'+i+'">').join("")+"</div>":'<div class="ph" style="border-radius:16px;height:180px"></div>')+
 '<span class="badge '+(v?"":"p")+'" style="position:static;display:inline-block">'+(v?t.ver:t.pend)+'</span>'+
 '<div class="price" style="font-size:26px;margin-top:10px">'+esc(priceOf(l,lg))+'</div>'+
 '<h1 style="font-size:20px;line-height:26px;margin:2px 0 2px">'+esc(titleOf(l,lg))+'</h1><div class="mute" style="margin-bottom:12px">'+esc(placeOf(l,lg))+'</div>'+
 '<div class="tiles" style="margin-bottom:12px">'+(l.rooms?'<div class="tile">'+t.rooms+'<b>F'+esc(l.rooms)+'</b></div>':"")+(l.surface_m2?'<div class="tile">'+t.m2+'<b>'+esc(l.surface_m2)+'</b></div>':"")+'</div>'+
 (desc?'<div class="box"><b>'+t.descT+'</b><p style="margin:8px 0 0;white-space:pre-line;line-height:1.6">'+esc(desc)+"</p></div>":"")+
 '<div class="box"><b>'+t.trust+" "+n+'/3</b><div class="bar"><i style="width:'+(n/3*100)+'%"></i></div><ul>'+t.docs.map((x,i)=>'<li><span class="'+([l.doc_deed,l.doc_land_book,l.doc_visit][i]?"ok":"no")+'">'+([l.doc_deed,l.doc_land_book,l.doc_visit][i]?"✓":"…")+"</span>"+x+"</li>").join("")+"</ul></div>"+
 (l.video_url&&videoHtml(l.video_url)?'<div class="box"><b>'+t.videoT+'</b><div style="margin-top:10px">'+videoHtml(l.video_url)+"</div></div>":"")+
 (wa?'<a class="btn" href="'+esc(wa)+'" target="_blank" rel="noopener">'+t.wa+"</a>":"");
}
async function loadPublished(){
 if(!configured)return{rows:[],error:null,missing:true};
 const r=await sb.from("listings").select("*").eq("status","published").order("created_at",{ascending:false});
 return{rows:r.data||[],error:r.error,missing:false};
}
window.IDRISS={CFG,configured,sb,T,getLang,setLang,esc,fmt,verified,pick,cityOf,placeOf,titleOf,priceOf,normWa,waLink,videoHtml,card,detail,loadPublished};
})();
