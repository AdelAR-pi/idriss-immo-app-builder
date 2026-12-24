
(function(){
var I=window.IDRISS||{},WA=I.normWa?I.normWa((I.CFG||{}).WHATSAPP||"213540594408"):"213540594408";
var S={mw:"all",sort:"new",lang:"fr",deal:"all",kind:"all",w:"all",ver:false,unit:"da",tab:"explorer",fav:[],state:"loading"};
try{var sv=localStorage.getItem("idriss2");if(sv){var o=JSON.parse(sv);["lang","unit","fav"].forEach(function(k){if(o[k]!=null)S[k]=o[k]})}else{var ol=localStorage.getItem("lang");if(ol==="fr"||ol==="ar")S.lang=ol}}catch(e){}
if(!Array.isArray(S.fav))S.fav=[];S.fav=S.fav.filter(function(x){return typeof x==="string"});
function save(){try{localStorage.setItem("idriss2",JSON.stringify({lang:S.lang,unit:S.unit,fav:S.fav}));localStorage.setItem("lang",S.lang)}catch(e){}}

var W={},GM={};GEO.c.forEach(function(c){W[c.k]={fr:c.n,ar:c.a};GM[c.k]=c});
var MAJOR=["alger-centre","bab-el-oued","hydra","kouba","el-harrach","bab-ezzouar","bordj-el-kiffan","dar-el-beida","el-biar","bir-mourad-rais","hussein-dey","cheraga","draria","rouiba","zeralda","staoueli"];
var T={
fr:{h:"Chaque bien, papiers vérifiés.",p:"Appartements, villas, terrains et locaux à Alger. Acte, livret foncier et visite contrôlés avant publication.",
 where:"Commune",alg:"Alger",dealL:"Transaction",all:"Tout Alger",type:"Type",sale:"Vente",rent:"Location",any:"Tout",go:"Rechercher",
 cats:{all:"Tout",appart:"Appartements",villa:"Villas",terrain:"Terrains",local:"Locaux"},
 n1:"bien",nN:"biens",ver:"Vérifiés uniquement",nav:["Explorer","Carte","Favoris","Estimer"],
 saleK:"À vendre",rentK:"À louer",per:"/ mois",pcs:"Pièces",surf:"Surface",floor:"Étage",land:"Terrain",
 ctrl:"Contrôles Idriss",deed:"Acte de propriété",land_book:"Livret foncier",visit:"Visite sur place par Idriss",pend:"en cours",ok:"vérifié",
 desc:"Description",plan:"Plan",facade:"Façade",sit:"Situation",market:"Prix au m² dans le quartier",
 mkt:function(p,a){var d=Math.round((p/a-1)*100);return d===0?"Dans la moyenne du quartier.":(d<0?Math.abs(d)+" % sous la moyenne du quartier.":d+" % au-dessus de la moyenne du quartier.")},
 mktS:"Moyenne indicative du quartier — données d'exemple.",wa:"WhatsApp",waMsg:function(l,n){return "Bonjour Idriss, je suis intéressé par le bien n° "+l.ref+" ("+n+")."},
 mapH:"Carte des communes d'Alger",mapN:"Glissez pour vous déplacer, + / − pour zoomer. Touchez une commune pour filtrer.",reset:"Réinitialiser",noList:"aucun bien pour l'instant",
 favH:"Mes favoris",favE:"Aucun favori",favET:"Touchez le cœur sur un bien pour le retrouver ici.",
 empty:"Aucun bien trouvé",emptyT:"Essayez une autre commune ou retirez un filtre.",
 estH:"Estimez votre bien",estP:"Une fourchette indicative selon la commune, la surface et l'état.",
 eW:"Commune",eS:"Surface (m²)",eR:"Pièces",eC:"État",eCs:["À rénover","Bon état","Neuf / refait"],eRes:"Estimation indicative",eNote:"Estimation d'exemple (maquette) : une vraie estimation demande une visite.",
 eCta:"Faire estimer par Idriss",unit:"DA",unitM:"Millions",unitT:"Afficher en DA ou en millions (centimes)",
 sample:"Annonce d'exemple",rooms:"pièces",verB:"Vérifié",featT:"Annonces en vedette",featB:"En vedette",ctrlN:"contrôles",back:"Retour",sNew:"Plus récents",sAsc:"Prix croissant",sDesc:"Prix décroissant",sSurf:"Surface",tour360:"Visite 360°",tourNote:"Visite d'exemple générée par ordinateur : vos vraies photos 360° la remplaceront.",tourHint:"Glissez pour regarder autour de vous",tourGo:"Lancer la visite",tourSub:"Visitez à distance, pièce par pièce.",sc:{salon:"Salon",chambre:"Chambre",cuisine:"Cuisine",jardin:"Jardin",boutique:"Boutique",reserve:"Réserve",terrain:"Terrain"},
 rL:{salon:"Salon",ch:"Chambre",cuis:"Cuisine",sdb:"SdB",bout:"Boutique",res:"Réserve",lot:"Parcelle"},mon:"mois"},
ar:{h:"كل عقار، أوراقه مُتحقَّق منها.",p:"شقق، فيلات، أراضٍ ومحلات في الجزائر العاصمة. نراجع العقد والدفتر العقاري ونعاين العقار قبل النشر.",
 where:"البلدية",alg:"الجزائر",dealL:"المعاملة",all:"كل الجزائر العاصمة",type:"النوع",sale:"بيع",rent:"كراء",any:"الكل",go:"بحث",
 cats:{all:"الكل",appart:"شقق",villa:"فيلات",terrain:"أراضٍ",local:"محلات"},
 n1:"عقار",nN:"عقارات",ver:"المتحقَّق منها فقط",nav:["استكشاف","الخريطة","المفضلة","تقدير"],
 saleK:"للبيع",rentK:"للكراء",per:"/ شهر",pcs:"غرف",surf:"المساحة",floor:"الطابق",land:"الأرض",
 ctrl:"فحوصات إدريس",deed:"عقد الملكية",land_book:"الدفتر العقاري",visit:"معاينة ميدانية من إدريس",pend:"قيد التنفيذ",ok:"متحقَّق",
 desc:"الوصف",plan:"المخطط",facade:"الواجهة",sit:"الموقع",market:"سعر المتر المربع في الحي",
 mkt:function(p,a){var d=Math.round((p/a-1)*100);return d===0?"ضمن متوسط الحي.":(d<0?"أقل من متوسط الحي بـ "+Math.abs(d)+"٪.":"أعلى من متوسط الحي بـ "+d+"٪.")},
 mktS:"متوسط تقريبي للحي — بيانات تجريبية.",wa:"واتساب",waMsg:function(l,n){return "السلام عليكم إدريس، أنا مهتم بالعقار رقم "+l.ref+" ("+n+")."},
 mapH:"خريطة بلديات الجزائر العاصمة",mapN:"اسحب للتنقل واستعمل + / − للتكبير. المس بلدية للتصفية.",reset:"إعادة الضبط",noList:"لا توجد عقارات حالياً",
 favH:"مفضلتي",favE:"لا توجد مفضلة",favET:"اضغط على القلب في أي عقار لتجده هنا.",
 empty:"لم يتم العثور على عقارات",emptyT:"جرّب بلدية أخرى أو ألغِ أحد المرشحات.",
 estH:"قدّر قيمة عقارك",estP:"مجال تقريبي حسب البلدية والمساحة والحالة.",
 eW:"البلدية",eS:"المساحة (م²)",eR:"الغرف",eC:"الحالة",eCs:["يحتاج تجديداً","حالة جيدة","جديد / مجدّد"],eRes:"تقدير تقريبي",eNote:"تقدير تجريبي (نموذج): التقدير الحقيقي يتطلب معاينة.",
 eCta:"اطلب تقدير إدريس",unit:"دج",unitM:"مليون",unitT:"عرض الأسعار بالدينار أو بالمليون (السنتيم)",
 sample:"إعلان تجريبي",rooms:"غرف",verB:"متحقَّق",featT:"إعلانات مميّزة",featB:"مميّز",ctrlN:"فحوصات",back:"رجوع",sNew:"الأحدث",sAsc:"السعر تصاعدياً",sDesc:"السعر تنازلياً",sSurf:"المساحة",tour360:"جولة 360°",tourNote:"جولة تجريبية مولَّدة بالحاسوب: ستحلّ محلّها صور 360° الحقيقية.",tourHint:"اسحب للنظر حولك",tourGo:"ابدأ الجولة",tourSub:"زر العقار عن بُعد، غرفة بغرفة.",sc:{salon:"الصالون",chambre:"الغرفة",cuisine:"المطبخ",jardin:"الحديقة",boutique:"المحل",reserve:"المخزن",terrain:"الأرض"},
 rL:{salon:"صالون",ch:"غرفة",cuis:"مطبخ",sdb:"حمّام",bout:"محل",res:"مخزن",lot:"قطعة"},mon:"شهر"}
};

var $=function(i){return document.getElementById(i)};
var D=[];
T.fr.none="Les premières annonces arrivent bientôt";T.fr.noneT="Écrivez-nous sur WhatsApp pour être prévenu dès qu'un bien correspond à votre recherche.";
T.fr.err="Impossible de charger les annonces";T.fr.errT="Vérifiez votre connexion puis réessayez.";T.fr.retry="Réessayer";T.fr.priv="Politique de confidentialité";
T.fr.vid="Visite en vidéo";T.fr.foot="Idriss Immo · annonces immobilières à Alger";T.fr.tourErr="Impossible de charger cette photo 360°.";T.fr.loading="Chargement…";
T.fr.k1={appart:"Appartement",villa:"Villa",terrain:"Terrain",local:"Local"};T.ar.k1={appart:"شقة",villa:"فيلا",terrain:"أرض",local:"محل"};
T.fr.m2="m²";T.ar.m2="م²";
T.ar.none="أولى الإعلانات قريباً";T.ar.noneT="راسلنا على واتساب لنخبرك فور توفر عقار يناسب بحثك.";
T.ar.err="تعذّر تحميل الإعلانات";T.ar.errT="تحقق من الاتصال ثم أعد المحاولة.";T.ar.retry="إعادة المحاولة";T.ar.priv="سياسة الخصوصية";
T.ar.vid="جولة بالفيديو";T.ar.foot="إدريس عقار · إعلانات عقارية في الجزائر العاصمة";T.ar.tourErr="تعذّر تحميل صورة 360° هذه.";T.ar.loading="جارٍ التحميل…";
function hashT(id){var h=0,i;id=String(id);for(i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))>>>0;return h%4}
function mapRow(r){
  var ph=(r.photos||[]).filter(Boolean),pn=Array.isArray(r.panos)?r.panos.filter(function(p){return p&&p.url}):[];
  var cm=r.commune&&W[r.commune]?r.commune:null;
  var df=r.description_fr||r.description_ar||"",da=r.description_ar||r.description_fr||"";
  var tf=r.title_fr||r.title_ar||"",ta=r.title_ar||r.title_fr||"";
  var hf=r.neighborhood_fr||r.neighborhood_ar||"",ha=r.neighborhood_ar||r.neighborhood_fr||"";
  return {id:String(r.id),ref:String(r.ref||"").padStart(4,"0"),deal:r.deal==="sale"?"sale":"rent",w:cm,
    hood:{fr:hf,ar:ha},city:{fr:r.city||"",ar:r.city_ar||r.city||""},title:{fr:tf,ar:ta},d:{fr:df,ar:da},
    rooms:r.rooms,m2:r.surface_m2,floor:r.floor||"",price:Number(r.price_da),kind:["appart","villa","terrain","local"].indexOf(r.kind)>-1?r.kind:"appart",
    t:hashT(r.id),docs:[!!r.doc_deed,!!r.doc_land_book,!!r.doc_visit],photos:ph,panos:pn,video:r.video_url||"",wa:r.whatsapp||"",at:r.created_at||"",feat:!!r.featured};
}
function byNew(a,b){return a.at<b.at?1:a.at>b.at?-1:0}
function sep(){return S.lang==="ar"?"، ":", "}
function locOf(l){return l.w?wn(l.w)+sep()+t().alg:(l.city[S.lang]||t().alg)}
function addrOf(l){var h=l.hood[S.lang];return h?h+sep()+locOf(l):locOf(l)}
function labelOf(l){return l.title[S.lang]||l.hood[S.lang]||locOf(l)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function t(){return T[S.lang]}
function nb(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,"\u202F")}
function dec(x){var s=(Math.round(x*10)/10).toString();return S.lang==="fr"?s.replace(".",","):s}
function money(da){ /* 1 million (centimes) = 10 000 DA */
  var T_=t();
  if(S.unit==="da")return nb(da)+" "+T_.unit;
  var m=da/10000;return (m>=100?nb(m):dec(m))+" "+T_.unitM;
}
function priceHtml(l){var T_=t();return money(l.price)+(l.deal==="rent"?' <small>'+T_.per+'</small>':'')}
function wn(c){return c&&W[c]?W[c][S.lang]:""}
function waLink(l){var n=(I.normWa&&l.wa?I.normWa(l.wa):"")||WA;return "https://wa.me/"+n+"?text="+encodeURIComponent(t().waMsg(l,labelOf(l)))}

/* ---------- dessins ---------- */
var IC={appart:'<rect x="6" y="4" width="16" height="22" rx="1"/><path d="M10 9h3M17 9h3M10 14h3M17 14h3M10 19h3M17 19h3M12 26v-3h4v3"/>',
 villa:'<path d="M3 15L14 5l11 10M6 13v12h16V13M12 25v-7h4v7"/>',terrain:'<path d="M2 22c5-7 8-3 12-8s8-2 12-5M2 27c6-4 12-1 24-5"/><path d="M5 18l3-8 6 2" opacity=".6"/>',
 local:'<path d="M4 11l2-6h16l2 6M4 11h20M5 11v14h18V11M9 25v-8h5v8M17 15h4v5h-4z"/>',all:'<rect x="4" y="4" width="8" height="8"/><rect x="16" y="4" width="8" height="8"/><rect x="4" y="16" width="8" height="8"/><rect x="16" y="16" width="8" height="8"/>'};
function icon(k){return '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'}
var _gid=0;
function art(l){
  var g="g"+(++_gid),k=l.t%4,
  sk=[["#C9DDF0","#F5F1E8"],["#D4E3EF","#F8F3EA"],["#C4D9EC","#F1EEE6"],["#D0E0EC","#F6F0E6"]][k],
  wl=[["#F7F3EA","#DDD5C3"],["#F2E9D6","#D8CAAE"],["#F4F2ED","#D3CFC4"],["#F0E7DA","#D5C4AD"]][k],
  s='<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+
  '<linearGradient id="'+g+'s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+sk[0]+'"/><stop offset="1" stop-color="'+sk[1]+'"/></linearGradient>'+
  '<linearGradient id="'+g+'w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+wl[0]+'"/><stop offset="1" stop-color="'+wl[1]+'"/></linearGradient>'+
  '<linearGradient id="'+g+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F5C7A"/><stop offset="1" stop-color="#9DB8CF"/></linearGradient>'+
  '<linearGradient id="'+g+'d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFC8B8"/><stop offset="1" stop-color="#B9B2A2"/></linearGradient>'+
  '<linearGradient id="'+g+'r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C47A5A"/><stop offset="1" stop-color="#A25A3F"/></linearGradient>'+
  '<linearGradient id="'+g+'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9BD8C"/><stop offset="1" stop-color="#A89C6A"/></linearGradient>'+
  '</defs><rect width="400" height="300" fill="url(#'+g+'s)"/>'+
  '<path d="M0 214C60 188 120 204 190 192S320 176 400 196V300H0Z" fill="#B3C4BC" opacity=".5"/>',i,j;
  function tree(x,y,r,c){return '<rect x="'+(x-2)+'" y="'+y+'" width="4" height="'+(r*.9)+'" fill="#6B5A45"/><ellipse cx="'+x+'" cy="'+(y-r*.1)+'" rx="'+r+'" ry="'+(r*1.05)+'" fill="'+(c||"#5E7D55")+'"/><ellipse cx="'+(x-r*.3)+'" cy="'+(y-r*.35)+'" rx="'+(r*.55)+'" ry="'+(r*.6)+'" fill="#7C9A6E" opacity=".7"/>'}
  if(l.kind==="terrain"){
    s+='<path d="M0 190L70 150L130 182L210 136L290 184L350 160L400 178V230H0Z" fill="#8FA1B5" opacity=".75"/><path d="M0 206L90 176L180 200L270 170L400 204V240H0Z" fill="#7F9A78" opacity=".8"/>'+
    '<path d="M0 226C100 214 260 222 400 212V300H0Z" fill="url(#'+g+'f)"/>'+
    '<path d="M60 262L112 232L318 240L346 272Z" fill="#fff" fill-opacity=".14" stroke="#F5CE3A" stroke-width="2.4" stroke-dasharray="9 6"/>';
    [[60,262],[112,232],[318,240],[346,272]].forEach(function(p){s+='<rect x="'+(p[0]-1.5)+'" y="'+(p[1]-18)+'" width="3" height="18" fill="#E8EDF2"/><rect x="'+(p[0]-1.5)+'" y="'+(p[1]-18)+'" width="3" height="5" fill="#D2452E"/>'});
    s+=tree(368,222,16,"#6C8B5F")+'<rect x="196" y="214" width="3" height="40" fill="#5A4A3C"/><rect x="172" y="206" width="52" height="26" rx="2" fill="#fff" stroke="#1D5BA6" stroke-width="2.4"/><rect x="180" y="214" width="36" height="3" fill="#1D5BA6"/><rect x="180" y="221" width="26" height="3" fill="#1D5BA6" opacity=".6"/>';
  }else if(l.kind==="local"){
    s+='<rect y="248" width="400" height="52" fill="url(#'+g+'d)"/><rect x="60" y="116" width="280" height="134" fill="url(#'+g+'w)"/><rect x="52" y="108" width="296" height="10" fill="#C9C1AE"/>'+
    '<rect x="76" y="126" width="248" height="28" fill="#1D5BA6"/><rect x="92" y="134" width="90" height="5" fill="#fff" opacity=".9"/><rect x="92" y="143" width="56" height="3" fill="#fff" opacity=".6"/>'+
    '<rect x="76" y="168" width="172" height="80" fill="url(#'+g+'g)"/><path d="M162 168V248M76 208H248" stroke="#EDEAE2" stroke-width="2.4"/>'+
    '<rect x="264" y="168" width="60" height="80" fill="url(#'+g+'g)"/><rect x="264" y="168" width="60" height="80" fill="none" stroke="#EDEAE2" stroke-width="2.4"/><rect x="270" y="208" width="4" height="14" fill="#C9C1AE"/>';
    for(i=0;i<8;i++)s+='<path d="M'+(70+i*32)+' 156h32l-4 10h-24z" fill="'+(i%2?"#fff":"#1D5BA6")+'"/>';
    s+=tree(36,236,16)+tree(372,238,18);
  }else if(l.kind==="villa"){
    s+='<rect y="248" width="400" height="52" fill="url(#'+g+'d)"/>'+
    '<path d="M84 176L146 122H262L322 176Z" fill="url(#'+g+'r)"/><path d="M146 122H262L268 130H140Z" fill="#8F4C34" opacity=".5"/><rect x="238" y="104" width="16" height="22" fill="#D8CDBA"/>'+
    '<rect x="96" y="174" width="216" height="76" fill="url(#'+g+'w)"/>'+
    '<rect x="112" y="192" width="40" height="30" fill="url(#'+g+'g)"/><rect x="112" y="192" width="40" height="30" fill="none" stroke="#F4F1E9" stroke-width="2.4"/><path d="M132 192V222" stroke="#F4F1E9" stroke-width="2"/>'+
    '<path d="M178 250V208a14 14 0 0 1 28 0V250Z" fill="#1D4F8E"/><circle cx="200" cy="230" r="1.8" fill="#E8D9A6"/>'+
    '<rect x="232" y="198" width="66" height="52" fill="#E6E1D4"/><g stroke="#C9C2B0" stroke-width="1.5"><path d="M232 207h66M232 216h66M232 225h66M232 234h66M232 243h66"/></g>'+
    '<rect x="70" y="236" width="260" height="14" fill="#E9E3D4"/><rect x="70" y="236" width="260" height="2.5" fill="#CFC8B6"/>'+tree(48,226,20,"#6F8A62")+tree(356,230,22,"#5E7D55");
  }else{
    var f=l.rooms>=4?6:5,top=250-f*30,x0=96,w=176;
    s+='<rect y="248" width="400" height="52" fill="url(#'+g+'d)"/><path d="M272 '+top+'L322 '+(top+12)+'V254L272 250Z" fill="'+wl[1]+'"/><path d="M272 '+top+'L322 '+(top+12)+'V'+(top+16)+'L272 '+(top+4)+'Z" fill="#000" opacity=".06"/>'+
    '<rect x="'+x0+'" y="'+top+'" width="'+w+'" height="'+(250-top)+'" fill="url(#'+g+'w)"/><rect x="'+(x0-4)+'" y="'+(top-7)+'" width="'+(w+8)+'" height="8" fill="#CFC7B4"/>';
    for(i=0;i<f-2;i++){
      for(j=0;j<4;j++){var wx=x0+14+j*40,wy=top+14+i*30;
        s+='<rect x="'+wx+'" y="'+wy+'" width="26" height="18" fill="url(#'+g+'g)"/><rect x="'+wx+'" y="'+wy+'" width="26" height="18" fill="none" stroke="#F6F3EC" stroke-width="2"/><path d="M'+(wx+13)+' '+wy+'v18" stroke="#F6F3EC" stroke-width="1.6"/>';
        if(i%2===1)s+='<rect x="'+(wx-4)+'" y="'+(wy+18)+'" width="34" height="3.5" fill="#F6F3EC"/><path d="M'+(wx-3)+' '+(wy+18)+'v-6M'+(wx+29)+' '+(wy+18)+'v-6" stroke="#9AA5AE" stroke-width="1"/>';
      }
    }
    for(j=0;j<4;j++)s+='<path d="M'+(x0+100)+' 250" />';
    s+='<path d="M'+(x0+w/2-14)+' 250V'+(250-34)+'a14 14 0 0 1 28 0V250Z" fill="#1D4F8E"/><rect x="'+(x0+w/2-26)+'" y="'+(250-48)+'" width="52" height="4" fill="#CFC7B4"/>'+
    tree(56,232,22,"#6A8A5E")+tree(360,236,20,"#5E7D55");
  }
  return s+'</svg>';
}
function khatam(c){return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" fill="'+(c||"currentColor")+'"/><rect x="4" y="4" width="16" height="16" fill="'+(c||"currentColor")+'" transform="rotate(45 12 12)"/><path d="M9 12.4l2.2 2.2L15.4 9.6" fill="none" stroke="var(--on-green)" stroke-width="2"/></svg>'}
function heartSvg(){return '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>'}
function isVer(l){return l.docs[0]&&l.docs[1]&&l.docs[2]}
function isFav(id){return S.fav.indexOf(String(id))>-1}

/* ---------- cartes ---------- */
function photoOrArt(l){return l.photos[0]?'<img src="'+esc(l.photos[0])+'" alt="" loading="lazy" decoding="async">':art(l)}
function card(l){
  var T_=t(),pt=[];
  if(l.kind!=="terrain"&&l.kind!=="local"&&l.rooms)pt.push('<b>'+l.rooms+'</b> '+T_.rooms);
  if(l.m2)pt.push('<b>'+l.m2+'</b> '+T_.m2);
  if(l.kind==="local")pt.push(T_.cats.local);
  if(l.kind!=="terrain"&&l.floor)pt.push(T_.floor+' <b>'+esc(l.floor)+'</b>');
  var sp=pt.join('<i></i>');
  var ti=l.title[S.lang];
  return '<div class="card" data-open="'+esc(l.id)+'" role="link" tabindex="0"><div class="ph">'+photoOrArt(l)+
   '<span class="stat"><i class="dot '+l.deal+'"></i>'+(l.deal==="sale"?T_.saleK:T_.rentK)+'</span>'+
   '<button class="heart" data-fav="'+esc(l.id)+'" aria-pressed="'+isFav(l.id)+'" aria-label="Favori">'+heartSvg()+'</button>'+
   (isVer(l)?'<span class="vbadge">'+khatam("var(--green)")+T_.verB+'</span>':'')+(l.panos.length?'<span class="t360">360°</span>':'')+(l.feat?'<span class="fbadge">★ '+T_.featB+'</span>':'')+
  '</div><div class="cb"><div class="pr">'+priceHtml(l)+'</div>'+(ti?'<div class="hd">'+esc(ti)+'</div>':'')+'<div class="sp">'+sp+'</div><div class="ad">'+esc(addrOf(l))+'</div><div class="rf">N° '+esc(l.ref)+'</div></div></div>';
}
function filtered(){return pool().filter(function(l){return S.w==="all"||l.w===S.w}).sort(function(a,b){return S.sort==="asc"?a.price-b.price:S.sort==="desc"?b.price-a.price:S.sort==="surf"?b.m2-a.m2:byNew(a,b)})}
function cnt(n){return n+" "+(n>1?t().nN:t().n1)}
function emptyS(a,b){return '<div class="emptyS"><b>'+a+'</b>'+b+'</div>'}

/* ---------- rendu des sections ---------- */
function renderStatic(){
  var T_=t();
  document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="ar"?"rtl":"ltr";
  var LB=$("launch");
  if(I.CFG&&I.CFG.LAUNCH_BANNER){
    LB.innerHTML=S.lang==="ar"
      ?'<b>الموقع قيد الإطلاق</b> — سيتم نشر أولى الإعلانات قريبًا. <a target="_blank" rel="noopener" href="https://wa.me/'+WA+'">تواصل معنا عبر واتساب</a>'
      :'<b>Site en cours de lancement</b> — les premières annonces seront disponibles très bientôt. <a target="_blank" rel="noopener" href="https://wa.me/'+WA+'">Écrivez-nous sur WhatsApp</a>';
    LB.hidden=false;
  }else LB.hidden=true;
  
  $("langBtn").textContent=S.lang==="ar"?"Français":"العربية";
  $("unitBtn").textContent=S.unit==="da"?T_.unit:T_.unitM;$("unitBtn").title=T_.unitT;$("unitBtn").setAttribute("aria-pressed",S.unit!=="da");
  $("footTxt").textContent=T_.foot;$("footPriv").textContent=T_.priv;$("heroH").textContent=T_.h;$("heroP").textContent=T_.p;$("verTxt").textContent=T_.ver;
  var wopts='<option value="all">'+T_.all+'</option>'+Object.keys(W).sort(function(a,b){return W[a].fr.localeCompare(W[b].fr)}).map(function(c){return '<option value="'+c+'"'+(S.w===c?" selected":"")+'>'+wn(c)+'</option>'}).join("");
  $("search").innerHTML='<div class="fld"><label for="selW">'+T_.where+'</label><select id="selW">'+wopts+'</select></div>'+
   '<div class="fld"><label>'+T_.dealL+'</label><div class="seg" id="seg">'+["all","sale","rent"].map(function(k){return '<button data-deal="'+k+'" aria-pressed="'+(S.deal===k)+'">'+(k==="all"?T_.any:T_[k])+'</button>'}).join("")+'</div></div>'+
   '<div class="fld"><label for="selK">'+T_.type+'</label><select id="selK">'+Object.keys(T_.cats).map(function(k){return '<option value="'+k+'"'+(S.kind===k?" selected":"")+'>'+T_.cats[k]+'</option>'}).join("")+'</select></div>'+
   '<button class="go" id="goBtn">'+T_.go+'</button>';
  $("selW").value=S.w;
  $("nav").firstElementChild.innerHTML=["explorer","carte","favoris"].map(function(k,i){
    var ic=['<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>','<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>','<path d="M12 20s-8-5-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z"/>','<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2"/>'][i];
    return '<a href="#'+k+'" '+(S.tab===k?'aria-current="page"':'')+'><span style="position:relative"><svg viewBox="0 0 24 24">'+ic+'</svg>'+(k==="favoris"&&S.fav.length?'<span class="n">'+S.fav.length+'</span>':'')+'</span>'+T_.nav[i]+'</a>';
  }).join("");
}
function renderCats(){
  var T_=t();
  $("cats").innerHTML=Object.keys(T_.cats).map(function(k){return '<button class="cat" data-kind="'+k+'" aria-pressed="'+(S.kind===k)+'">'+T_.cats[k]+'</button>'}).join("");
  $("verChk").setAttribute("aria-pressed",S.ver);
  $("sortSel").innerHTML=[["new",T_.sNew],["asc",T_.sAsc],["desc",T_.sDesc],["surf",T_.sSurf]].map(function(o){return '<option value="'+o[0]+'"'+(S.sort===o[0]?" selected":"")+'>'+o[1]+'</option>'}).join("");
}
function stateBox(){
  var T_=t();
  if(S.state==="loading")return '<div class="emptyS"><b>…</b>'+T_.loading+'</div>';
  if(S.state==="err")return emptyS(T_.err,T_.errT+'<br><button class="lnk" data-retry="1">'+T_.retry+'</button>');
  if(!D.length)return emptyS(T_.none,T_.noneT+'<br><a class="btnw" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent(S.lang==="ar"?"السلام عليكم إدريس، أريد أن أُخبَر بأحدث العقارات.":"Bonjour Idriss, prévenez-moi dès qu'un bien correspond à ma recherche.")+'">'+T_.wa+'</a>');
  return "";
}
function renderGrid(){
  var L=filtered(),T_=t(),sb=stateBox();
  $("count").innerHTML=sb?"":cnt(L.length)+(S.w!=="all"?' <button class="fchip" data-wclear="1">'+esc(wn(S.w))+' ✕</button>':"");
  var F=sb?[]:D.filter(function(l){return l.feat}).sort(byNew).slice(0,8);
  $("featBox").hidden=!F.length;
  $("featBox").innerHTML=F.length?'<h2 class="fh">★ '+T_.featT+'</h2><div class="frow">'+F.map(card).join("")+'</div>':"";
  $("grid").innerHTML=sb||(L.length?L.map(card).join(""):emptyS(T_.empty,T_.emptyT));
}
function renderMap(){
  var T_=t(),L=pool().filter(function(l){return S.mw==="all"||l.w===S.mw}).sort(byNew),h=$("cHead"),sb=stateBox();
  if(h)h.innerHTML=sb?'':'<b>'+cnt(L.length)+'</b>'+(S.mw!=="all"?' · '+esc(wn(S.mw))+' <button class="lnk" data-wreset="1">✕ '+T_.reset+'</button>':'');
  $("mapGrid").innerHTML=sb||(L.length?L.map(card).join(""):emptyS(T_.empty,T_.emptyT));
  drawMap("bigMap",{sf:"mw"});
}
function renderSide(){var T_=t();$("sideH").textContent=T_.mapH;$("sideN").textContent=T_.mapN;drawMap("sideMap",{dots:1})}
function renderFav(){
  var T_=t(),L=D.filter(function(l){return isFav(l.id)}),sb=S.state==="loading"?stateBox():"";
  $("favH").textContent=T_.favH;$("favC").textContent=sb?"":cnt(L.length);
  $("favGrid").innerHTML=sb||(L.length?L.map(card).join(""):emptyS(T_.favE,T_.favET));
}

/* ---------- fiche ---------- */
function openPage(id){
  var l=D.filter(function(x){return x.id===id})[0];
  if(!l){if(S.state!=="loading"){location.replace("#explorer")}return}
  var T_=t(),nm=labelOf(l);
  var ck=["deed","land_book","visit"].map(function(k,i){var on=l.docs[i];
    return '<li class="'+(on?"":"off")+'">'+(on?'<span class="k" style="color:var(--green)">'+khatam()+'</span>':'<span class="k no"></span>')+'<span>'+T_[k]+' — <b style="font-weight:600">'+(on?T_.ok:T_.pend)+'</b></span></li>'}).join("");
  var fa=[];
  if(l.kind==="appart"&&l.rooms)fa.push([T_.pcs,"F"+l.rooms]);
  if(l.kind==="villa"&&l.rooms)fa.push([T_.pcs,String(l.rooms)]);
  if(l.m2)fa.push([T_.surf,l.m2+" "+T_.m2]);
  if(l.floor&&l.kind!=="terrain")fa.push([T_.floor,esc(l.floor)]);
  fa.push([T_.type,T_.k1[l.kind]]);fa.push([T_.dealL,l.deal==="sale"?T_.sale:T_.rent]);
  var facts=fa.slice(0,3).map(function(f){return '<div>'+f[0]+'<b'+(String(f[1]).length>7?' style="font-size:17px"':'')+'>'+f[1]+'</b></div>'}).join("");
  var sl=l.photos.map(function(u,i){return '<div class="sl pic t'+l.t+'"><img src="'+esc(u)+'" alt="" '+(i?'loading="lazy" ':'')+'decoding="async"></div>'});
  if(!sl.length)sl.push('<div class="sl t'+l.t+'">'+art(l)+'<span class="lab">'+T_.facade+'</span></div>');
  if(l.w&&GM[l.w])sl.push('<div class="sl msl"><div class="mapbox" id="miniMap"></div><span class="lab">'+T_.sit+'</span></div>');
  var tourCard=l.panos.length?'<button class="tcard" data-tour="'+esc(l.id)+'"><span><b>'+T_.tour360+'</b><small>'+l.panos.map(function(p,i){return esc(p.label||("360° "+(i+1)))}).join(" · ")+'</small></span><span class="go2">'+T_.tourGo+'</span></button>':"";
  var tourBtn=l.panos.length?'<button class="tourbtn" data-tour="'+esc(l.id)+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M3 12c0 4 4 7 9 7M21 12c0-4-4-7-9-7"/></svg>'+T_.tour360+'</button>':"";
  var vid=l.video&&I.videoHtml?I.videoHtml(l.video):"";
  $("page").innerHTML='<div class="pin"><div class="gal"><div class="pbar"><button class="rb back" id="pBack" aria-label="'+T_.back+'"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>'+
   '<button class="rb" data-fav="'+esc(l.id)+'" aria-pressed="'+isFav(l.id)+'" aria-label="Favori">'+heartSvg()+'</button></div>'+
   '<div class="slides" id="slides">'+sl.join("")+'</div>'+(sl.length>1?'<div class="dots" id="dots">'+sl.map(function(_,i){return '<i'+(i?'':' class="on"')+'></i>'}).join("")+'</div>':'')+tourBtn+'</div>'+
   '<div class="pb"><h1>'+esc(nm)+'</h1><div class="loc"><span>'+esc(addrOf(l))+' · '+(l.deal==="sale"?T_.saleK:T_.rentK)+' · N° '+esc(l.ref)+'</span></div>'+
   '<div class="pprice">'+priceHtml(l)+'</div><div class="facts">'+facts+'</div>'+tourCard+
   '<div class="sec"><h3>'+T_.ctrl+'</h3><ul class="chk">'+ck+'</ul></div>'+
   (l.d[S.lang]?'<div class="sec"><h3>'+T_.desc+'</h3><p style="white-space:pre-line">'+esc(l.d[S.lang])+'</p></div>':'')+
   (vid?'<div class="sec"><h3>'+T_.vid+'</h3><div class="vid">'+vid+'</div></div>':'')+'</div></div>';
  $("cta").firstElementChild.innerHTML='<div class="pp">'+priceHtml(l)+'<small>'+esc(addrOf(l))+'</small></div><a class="btnw" target="_blank" rel="noopener" href="'+waLink(l)+'">'+T_.wa+'</a>';
  $("page").classList.add("show");$("cta").classList.add("show");$("page").scrollTop=0;
  var mm=$("miniMap");if(mm)drawMap("miniMap",{only:l,static:true});
  var sld=$("slides");sld.addEventListener("scroll",function(){var i=Math.round(Math.abs(sld.scrollLeft)/sld.clientWidth);document.querySelectorAll("#dots i").forEach(function(d,k){d.classList.toggle("on",k===i)})});
}
function closePage(){$("page").classList.remove("show");$("cta").classList.remove("show")}

/* ---------- visite 360 (photos équirectangulaires envoyées depuis l'admin) ---------- */
var PI_=Math.PI,TV=null,TCache={};
function loadThree(ok,ko){
  if(window.THREE)return ok();
  var sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  sc.onload=ok;sc.onerror=ko;document.head.appendChild(sc);
}
function closeTour(){
  if(TV){cancelAnimationFrame(TV.raf);try{TV.r.dispose()}catch(e){}window.removeEventListener("resize",TV.rs);TV=null}
  var b=$("tour");b.hidden=true;b.innerHTML="";
}
function openTour(id){
  var l=D.filter(function(x){return x.id===id})[0];if(!l||!l.panos.length)return;
  var T_=t(),list=l.panos,box=$("tour");
  box.hidden=false;
  box.innerHTML='<div class="tv" id="tv"></div><div class="tbar"><button class="rb" id="tClose" aria-label="'+T_.back+'"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div><div class="tt">'+esc(labelOf(l))+' · '+T_.tour360+'</div></div></div>'+
   '<div class="thint" id="tHint">'+T_.tourHint+'</div><div class="tzoom"><button id="zIn" aria-label="+">+</button><button id="zOut" aria-label="−">−</button></div>'+
   '<div class="tscn" id="tscn">'+(list.length>1?list.map(function(p,i){return '<button data-sc="'+i+'" class="'+(i?"":"on")+'">'+esc(p.label||("360° "+(i+1)))+'</button>'}).join(""):"")+'</div><div class="tload" id="tLoad">…</div>';
  $("tClose").onclick=closeTour;
  var tv=$("tv");
  loadThree(function(){
    var r;try{r=new THREE.WebGLRenderer({antialias:true})}catch(e){tv.innerHTML='<div class="tfail">WebGL indisponible sur cet appareil.</div>';return}
    r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(tv.clientWidth,tv.clientHeight);tv.appendChild(r.domElement);
    var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(75,tv.clientWidth/tv.clientHeight,1,1100);
    var geo=new THREE.SphereGeometry(500,60,40);geo.scale(-1,1,1);
    var tex=new THREE.Texture();tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;
    var mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex}));sc.add(mesh);
    var st={r:r,lon:0,lat:0,fov:75,auto:true,raf:0,drag:null};
    TV=st;
    function show(i){
      var u=list[i].url,ld=$("tLoad");if(!ld)return;ld.style.display="block";ld.textContent="…";
      function put(img){if(!TV||TV!==st)return;tex.image=img;tex.needsUpdate=true;ld.style.display="none"}
      if(TCache[u])return put(TCache[u]);
      var img=new Image();img.crossOrigin="anonymous";
      img.onload=function(){TCache[u]=img;put(img)};
      img.onerror=function(){ld.textContent=T_.tourErr};
      img.src=u;
    }
    show(0);
    function loop(){
      st.raf=requestAnimationFrame(loop);
      if(st.auto)st.lon+=.06;
      st.lat=Math.max(-80,Math.min(80,st.lat));
      var ph=(90-st.lat)*PI_/180,th=st.lon*PI_/180;
      cam.fov=st.fov;cam.updateProjectionMatrix();
      cam.lookAt(500*Math.sin(ph)*Math.cos(th),500*Math.cos(ph),500*Math.sin(ph)*Math.sin(th));
      r.render(sc,cam);
    }
    loop();
    st.rs=function(){r.setSize(tv.clientWidth,tv.clientHeight);cam.aspect=tv.clientWidth/tv.clientHeight;cam.updateProjectionMatrix()};
    window.addEventListener("resize",st.rs);
    tv.addEventListener("pointerdown",function(e){st.drag={x:e.clientX,y:e.clientY};st.auto=false;$("tHint").style.opacity=0;try{tv.setPointerCapture(e.pointerId)}catch(x){}});
    tv.addEventListener("pointermove",function(e){if(!st.drag)return;var k=.12*st.fov/75;st.lon-=(e.clientX-st.drag.x)*k;st.lat+=(e.clientY-st.drag.y)*k;st.drag={x:e.clientX,y:e.clientY}});
    tv.addEventListener("pointerup",function(){st.drag=null});
    tv.addEventListener("pointercancel",function(){st.drag=null});
    tv.addEventListener("wheel",function(e){e.preventDefault();st.fov=Math.max(35,Math.min(100,st.fov+e.deltaY*.05))},{passive:false});
    $("zIn").onclick=function(){st.fov=Math.max(35,st.fov-8)};$("zOut").onclick=function(){st.fov=Math.min(100,st.fov+8)};
    $("tscn").addEventListener("click",function(e){var b=e.target.closest("[data-sc]");if(!b)return;document.querySelectorAll("#tscn button").forEach(function(x){x.classList.toggle("on",x===b)});show(+b.dataset.sc)});
  },function(){tv.innerHTML='<div class="tfail">3D indisponible.</div>'});
}

/* ---------- vraie carte d'Alger (communes, données geoBoundaries ADM3 simplifiées) ---------- */
var MV={};
function pool(){return D.filter(function(l){return (S.deal==="all"||l.deal===S.deal)&&(S.kind==="all"||l.kind===S.kind)&&(!S.ver||isVer(l))})}
function pinTxt(l){
  if(l.deal==="sale"){var m=Math.round(l.price/1e5)/10,s=String(m);if(S.lang==="fr")s=s.replace(".",",");return s+" M"}
  return Math.round(l.price/1000)+" k";
}
function drawMap(id,o){
  var box=$(id);if(!box)return;
  var cw=box.clientWidth,ch=box.clientHeight;if(!cw||!ch)return;
  o=o||{};var by={};(o.only?[o.only]:pool()).forEach(function(l){if(l.w)(by[l.w]=by[l.w]||[]).push(l)});
  if(o.static)delete MV[id];var ctr=GM["alger-centre"],v=MV[id];
  if(!v&&o.only&&o.only.w&&GM[o.only.w]){var cm=GM[o.only.w],w1=230;v=MV[id]={w:w1,h:w1*ch/cw,x:cm.x-w1/2,y:cm.y-w1*ch/cw/2}}
  if(!v){var xs=[],ys=[];GEO.c.forEach(function(c){if(by[c.k]){xs.push(c.x);ys.push(c.y)}});
    if(!xs.length){xs=[0,GEO.w];ys=[0,GEO.h]}
    var x0=Math.min.apply(0,xs)-70,x1=Math.max.apply(0,xs)+70,y0=Math.min.apply(0,ys)-60,y1=Math.max.apply(0,ys)+50,bw=x1-x0,bh=y1-y0,w0=Math.max(bw,bh*cw/ch,260);
    v=MV[id]={w:w0,h:w0*ch/cw,x:(x0+x1)/2-w0/2,y:(y0+y1)/2-w0*ch/cw/2}}
  var mx=v.x+v.w/2,my=v.y+v.h/2;v.cw=cw;v.h=v.w*ch/cw;v.x=mx-v.w/2;v.y=my-v.h/2;
  var s='<svg viewBox="'+v.x+' '+v.y+' '+v.w+' '+v.h+'" role="img" aria-label="'+esc(t().mapH)+'"><rect x="-3000" y="-3000" width="7000" height="7000" fill="var(--sea)"/>';
  GEO.c.forEach(function(c,i){var n=by[c.k]?by[c.k].length:0;if(!c.d)return;
    s+='<path class="cm'+(n?" has":"")+(!o.static&&S[o.sf||"w"]===c.k?" sel":"")+(o.only&&o.only.w===c.k?" sel":"")+'"'+(o.static?"":' data-cm="'+i+'"')+' d="'+c.d+'"><title>'+esc(S.lang==="ar"?c.a:c.n)+'</title></path>'});
  s+='<g data-p="1" data-x="'+(ctr.x-10)+'" data-y="'+(ctr.y-150)+'"><text class="sea" text-anchor="middle">'+(S.lang==="ar"?"البحر الأبيض المتوسط":"Mer Méditerranée")+'</text></g>';
  GEO.c.forEach(function(c){if(o.static&&(!o.only||c.k!==o.only.w))return;var nm=S.lang==="ar"?c.a:c.n;
    s+='<g data-p="1" data-x="'+c.x+'" data-y="'+c.y+'" class="lbg'+((by[c.k]||MAJOR.indexOf(c.k)>-1)?"":" x")+'"><text class="lb" y="15" text-anchor="middle">'+esc(nm)+'</text></g>'});
  GEO.c.forEach(function(c){(by[c.k]||[]).forEach(function(l,j){
    var tx=pinTxt(l),col=l.deal==="sale"?"#1B57A6":"#1E9E6A";
    if(o.dots){s+='<g class="pin" '+(o.static?"":'data-open="'+l.id+'" ')+'data-p="1" data-x="'+c.x+'" data-y="'+c.y+'"><circle cx="'+(j*9)+'" cy="0" r="5.5" fill="'+col+'" stroke="#fff" stroke-width="2"/></g>';return}
    var w=tx.length*7.4+16;
    s+='<g class="pin" '+(o.static?"":'data-open="'+l.id+'" ')+'data-p="1" data-x="'+c.x+'" data-y="'+c.y+'"><g transform="translate(0 '+(-j*26)+')"><rect x="'+(-w/2)+'" y="-28" width="'+w+'" height="22" rx="11" fill="'+col+'" stroke="#fff" stroke-width="2"/><path d="M-5 -7L0 -1L5 -7Z" fill="'+col+'"/><text y="-13" dy=".36em" text-anchor="middle">'+tx+'</text></g></g>';
  })});
  s+='</svg>'+(o.static?'':'<div class="mz"><button data-mz="in" aria-label="+">+</button><button data-mz="out" aria-label="−">−</button><button data-mz="reset" aria-label="Reset"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></button></div><div class="minfo" id="'+id+'I"></div>');
  box.innerHTML=s;
  var svg=box.firstChild;if(o.static){apply();return}
  function apply(){svg.setAttribute("viewBox",v.x+" "+v.y+" "+v.w+" "+v.h);var sc=v.w/v.cw;
    svg.querySelectorAll("[data-p]").forEach(function(g){g.setAttribute("transform","translate("+g.dataset.x+" "+g.dataset.y+") scale("+sc+")")});
    svg.classList.toggle("hz",v.w<300)}
  function zoom(f,px,py){var nw=Math.max(110,Math.min(1100,v.w*f));f=nw/v.w;if(px==null){px=v.x+v.w/2;py=v.y+v.h/2}
    v.x=px-(px-v.x)*f;v.y=py-(py-v.y)*f;v.w=nw;v.h*=f;apply()}
  v.api={zoom:zoom,reset:function(){delete MV[id];drawMap(id,o)}};
  var ptr={},drag=null,pinch=0,moved=false;
  function toVB(e){var r=svg.getBoundingClientRect();return [v.x+(e.clientX-r.left)/r.width*v.w,v.y+(e.clientY-r.top)/r.height*v.h]}
  svg.addEventListener("wheel",function(e){e.preventDefault();var p=toVB(e);zoom(e.deltaY>0?1.18:.85,p[0],p[1])},{passive:false});
  svg.addEventListener("pointerdown",function(e){ptr[e.pointerId]={x:e.clientX,y:e.clientY};moved=false;
    var k=Object.keys(ptr);if(k.length===1)drag={x:e.clientX,y:e.clientY};else if(k.length===2){var a=ptr[k[0]],b=ptr[k[1]];pinch=Math.hypot(a.x-b.x,a.y-b.y)}});
  function mv(e){if(!ptr[e.pointerId])return;ptr[e.pointerId]={x:e.clientX,y:e.clientY};var k=Object.keys(ptr),r=svg.getBoundingClientRect();
    if(k.length===2){var a=ptr[k[0]],b=ptr[k[1]],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch){var p=toVB({clientX:(a.x+b.x)/2,clientY:(a.y+b.y)/2});zoom(pinch/d,p[0],p[1])}pinch=d;moved=true;return}
    if(drag){var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;if(moved){v.x-=dx/r.width*v.w;v.y-=dy/r.height*v.h;apply()}drag={x:e.clientX,y:e.clientY}}}
  function up(e){if(!ptr[e.pointerId])return;delete ptr[e.pointerId];drag=null;pinch=0;
    if(moved&&!Object.keys(ptr).length){svg.addEventListener("click",function(ev){ev.stopPropagation();ev.preventDefault()},{capture:true,once:true});setTimeout(function(){moved=false},0)}}
  window.addEventListener("pointermove",mv);window.addEventListener("pointerup",up);window.addEventListener("pointercancel",up);
  apply();
}
function mapPick(i,id){
  var c=GEO.c[i],T_=t(),n=pool().filter(function(l){return l.w===c.k}).length,nm=S.lang==="ar"?c.a:c.n;
  if(c.k&&n){if(id==="bigMap"){S.mw=S.mw===c.k?"all":c.k;renderMap()}else{S.w=S.w===c.k?"all":c.k;save();renderStatic();renderGrid();renderSide()}return}
  var box=$(id+"I");if(box){box.innerHTML='<b>'+esc(nm)+'</b> · '+T_.noList;box.style.display="block";clearTimeout(box._t);box._t=setTimeout(function(){box.style.display="none"},2600)}
}

/* ---------- routage par hash ---------- */
var TABS=["explorer","carte","favoris"],lastTab="explorer";
function route(){
  var h=(location.hash||"#explorer").slice(1),m=/^bien-([0-9a-fA-F-]{8,})$/.exec(h);
  if(m){S.cur=m[1];renderStatic();openPage(S.cur);return}
  closePage();
  if(TABS.indexOf(h)<0)h="explorer";
  S.tab=h;lastTab=h;
  TABS.forEach(function(k){$(k).hidden=k!==h});
  $("heroBox").hidden=h!=="explorer";
  renderAll();window.scrollTo(0,0);
}
function renderAll(){renderStatic();renderCats();renderGrid();renderMap();renderSide();renderFav();if(S.cur&&$("page").classList.contains("show"))openPage(S.cur)}

/* ---------- événements ---------- */
document.addEventListener("click",function(e){
  var b;
  if((b=e.target.closest("[data-mz]"))){var bx=b.closest(".mapbox"),vv=MV[bx.id];if(vv&&vv.api){if(b.dataset.mz==="reset")vv.api.reset();else vv.api.zoom(b.dataset.mz==="in"?.65:1.5)}return}
  if((b=e.target.closest("[data-cm]"))){mapPick(+b.dataset.cm,b.closest(".mapbox").id);return}
  if(e.target.closest("[data-wreset]")){S.mw="all";renderMap();return}
  if(e.target.closest("[data-wclear]")){S.w="all";save();renderStatic();renderGrid();renderSide();return}
  if((b=e.target.closest("[data-tour]"))){e.stopPropagation();openTour(b.dataset.tour);return}
  if((b=e.target.closest("[data-fav]"))){e.stopPropagation();var id=String(b.dataset.fav),i=S.fav.indexOf(id);if(i>-1)S.fav.splice(i,1);else S.fav.push(id);save();var cur=S.cur;renderAll();return}
  if(e.target.closest("[data-retry]")){load();return}
  if(e.target.closest("#pBack")){location.hash="#"+lastTab;return}
  if((b=e.target.closest("[data-open]"))){location.hash="#bien-"+b.dataset.open;return}
  if((b=e.target.closest("[data-kind]"))){S.kind=b.dataset.kind;renderStatic();renderCats();renderGrid();save();return}
  if((b=e.target.closest("[data-deal]"))){S.deal=b.dataset.deal;renderStatic();renderGrid();save();return}
  if((b=e.target.closest("[data-w]"))){S.w=S.w===b.dataset.w?"all":b.dataset.w;renderStatic();renderGrid();renderMap();renderSide();save();return}
  if(e.target.closest("#verChk")){S.ver=!S.ver;renderCats();renderGrid();save();return}
  if(e.target.closest("#goBtn")){var g=$("grid");g.scrollIntoView({behavior:"smooth",block:"start"});return}
  if(e.target.closest("#langBtn")){S.lang=S.lang==="fr"?"ar":"fr";save();renderAll();return}
  if(e.target.closest("#unitBtn")){S.unit=S.unit==="da"?"m":"da";save();renderAll();return}
});
document.addEventListener("change",function(e){
  var id=e.target.id;
  if(id==="sortSel"){S.sort=e.target.value;renderGrid()}
  else if(id==="selW"){S.w=e.target.value;renderGrid();renderMap();renderSide();save()}
  else if(id==="selK"){S.kind=e.target.value;renderCats();renderGrid();save()}
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("tour").hidden)closeTour();if((e.key==="Enter")&&e.target.dataset&&e.target.dataset.open)location.hash="#bien-"+e.target.dataset.open});
window.addEventListener("hashchange",route);var _rt;window.addEventListener("resize",function(){clearTimeout(_rt);_rt=setTimeout(function(){renderMap();renderSide()},120)});

function load(){
  S.state="loading";renderAll();
  if(!I.loadPublished||!I.configured){S.state="err";renderAll();return}
  I.loadPublished().then(function(r){
    if(r.error){S.state="err"}else{D=(r.rows||[]).map(mapRow);S.state="ok"}
    route();
  },function(){S.state="err";route()});
}
route();load();
})();
