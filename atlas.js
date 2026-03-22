// ═══════════════════════════════════════════════════════
//  AYYO ATLAS — JS
//  Cursor · DB · Render · Map · Yatra · Modal · Surprise
// ═══════════════════════════════════════════════════════

// ── CURSOR ──
(function(){
  const c=document.getElementById('cur'),r=document.getElementById('curR');
  if(!c)return;
  if('ontouchstart'in window||navigator.maxTouchPoints>0){c.style.display='none';if(r)r.style.display='none';document.body.style.cursor='auto';return;}
  let tx=0,ty=0,cx=0,cy=0;
  document.addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;c.style.transform=`translate(${tx}px,${ty}px) translate(-50%,-50%)`;});
  (function a(){cx+=(tx-cx)*.1;cy+=(ty-cy)*.1;r.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;requestAnimationFrame(a);})();
  document.addEventListener('mousedown',()=>c.classList.add('big'));
  document.addEventListener('mouseup',()=>c.classList.remove('big'));
})();

// ── TOAST ──
function toast(icon,msg,col='var(--gold)'){
  const wrap=document.getElementById('toaster');
  const el=document.createElement('div');el.className='toast';
  el.innerHTML=`<i class="${icon}" style="color:${col}"></i> ${msg}`;
  wrap.appendChild(el);
  setTimeout(()=>{el.style.animation='toastOut .3s forwards';setTimeout(()=>el.remove(),300);},3200);
}

// ═══════════════════════════════════════════════════════
//  DATABASE
// ═══════════════════════════════════════════════════════
const SOUTH=['Telangana','Andhra Pradesh','Tamil Nadu','Kerala','Karnataka'];
const COASTAL=['Kerala','Goa','Andhra Pradesh','West Bengal','Odisha','Assam'];
const NORTH=['Punjab','Uttar Pradesh','Rajasthan','Himachal Pradesh','Jammu & Kashmir','Madhya Pradesh','Bihar'];

const db={
  "Telangana":{desc:"A rich tapestry of Nizami royal courts and robust Telugu spice.",lore:"Hyderabad's biryani is cooked dum style — sealed under dough, creating a royal pressure chamber of flavour inside the pot.",
    dishes:[
      {name:"Hyderabadi Dum Biryani",desc:"Slow-cooked basmati and meat sealed under dough, infused with saffron, kewra, and whole spices.",spice:3,veg:false,img:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=400",lore:"The dum technique was introduced by Nizam Asaf Jah I's royal chefs in the early 18th century. It is now Hyderabad's greatest cultural export.",vlogs:[{title:"The Best Biryani Hunt in Hyderabad",author:"@iamvarunraju",url:"https://www.instagram.com/reel/DT7-JL5kxSJ/",thumb:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=400"}],places:[{id:"ts1",name:"Cafe Bahar",loc:"Basheer Bagh, Hyderabad",lat:17.394,lng:78.4845},{id:"ts2",name:"Bawarchi",loc:"RTC X Roads, Hyderabad",lat:17.4275,lng:78.4425},{id:"ts3",name:"Shadab Hotel",loc:"High Court Rd, Hyderabad",lat:17.3817,lng:78.4646}]},
      {name:"Gongura Mutton",desc:"Fierce mutton slow-cooked with tart sorrel leaves — Andhra's most beloved and fiery combination.",spice:5,veg:false,img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400",lore:"Gongura (sorrel) is called the Green Gold of Andhra. Its electric sourness cuts through the richest mutton fat.",vlogs:[{title:"Gongura Mutton — The Pride of Telangana",author:"@SpiceSeeker",url:"https://www.youtube.com/results?search_query=gongura+mutton",thumb:"https://images.unsplash.com/photo-1589302168068-964664d93cb0?q=80&w=400"}],places:[{id:"ts4",name:"Spicy Venue",loc:"Jubilee Hills, Hyderabad",lat:17.4325,lng:78.407}]},
      {name:"Sakinalu",desc:"Sesame-studded rice flour spirals, deep-fried to golden. A beloved Sankranti festival snack.",spice:1,veg:true,img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400",lore:"Sakinalu are hand-drawn spirals made on Makar Sankranti morning — a tradition passed from grandmother to granddaughter.",vlogs:[{title:"Making Traditional Sakinalu",author:"@TelanganaTaste",url:"https://www.youtube.com/results?search_query=sakinalu+recipe",thumb:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400"}],places:[{id:"ts5",name:"Chutneys",loc:"Jubilee Hills, Hyderabad",lat:17.434,lng:78.406}]}
    ]},
  "Andhra Pradesh":{desc:"The undisputed capital of fierce heat — Guntur chilli, coastal seafood, and fiery rice thalis.",lore:"Andhra uses Guntur Sannam chillies — among the world's hottest varieties — grown in the Krishna-Godavari delta.",
    dishes:[
      {name:"Nellore Chepala Pulusu",desc:"Tangy, deeply-spiced fish curry from Nellore in a tamarind-chilli broth.",spice:4,veg:false,img:"https://images.unsplash.com/photo-1618449622950-8919630c7e2b?q=80&w=400",lore:"Nellore fish curry is served in earthen pots that lend a unique mineral flavour. The coastal fish is never substituted.",vlogs:[{title:"Authentic Nellore Fish Curry",author:"@CoastalEats",url:"https://www.youtube.com/results?search_query=nellore+chepala+pulusu",thumb:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400"}],places:[{id:"ap1",name:"Kritunga Restaurant",loc:"Visakhapatnam",lat:17.7148,lng:83.3246},{id:"ap2",name:"Hotel Dwaraka",loc:"Nellore",lat:14.4426,lng:79.9865}]},
      {name:"Pesarattu",desc:"Crispy green moong dal crepes — Andhra's answer to the dosa. Served at dawn with ginger chutney.",spice:2,veg:true,img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400",lore:"The MLA Pesarattu served at Andhra's state assembly canteen became so legendary it put the dish on the national map.",vlogs:[{title:"Andhra Breakfast Deep Dive",author:"@TeluguFood",url:"https://www.youtube.com/results?search_query=pesarattu+andhra",thumb:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400"}],places:[{id:"ap3",name:"Hotel Minerva",loc:"Vijayawada",lat:16.5062,lng:80.648}]}
    ]},
  "Tamil Nadu":{desc:"The ancient heartland of Dravidian cuisine, Chettinad fire, and banana-leaf sadhyas.",lore:"A traditional Tamil sadhya can carry up to 64 different preparations on a single banana leaf — all served simultaneously.",
    dishes:[
      {name:"Chettinad Chicken",desc:"A ferocious complex of 18 roasted spices unique to the Chettinad trading community.",spice:5,veg:false,img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400",lore:"Chettinad masala uses spices sourced from Southeast Asia by merchant families who traded across the Bay of Bengal for centuries.",vlogs:[{title:"Making Authentic Chettinad Masala",author:"@HeritageEats",url:"https://www.youtube.com/results?search_query=chettinad+chicken",thumb:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400"}],places:[{id:"tn1",name:"Ponnusamy Hotel",loc:"Egmore, Chennai",lat:13.0827,lng:80.2707},{id:"tn2",name:"Anjappar",loc:"T Nagar, Chennai",lat:13.0418,lng:80.2341}]},
      {name:"Kuzhi Paniyaram",desc:"Pillowy dumplings from fermented idli batter cooked in cast-iron moulds. Crispy outside, cloud-soft inside.",spice:2,veg:true,img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400",lore:"The kuzhi (pit) pan is made of iron or brass and old Tamil families pass them down as heirlooms for generations.",vlogs:[{title:"Grandma's Kuzhi Paniyaram",author:"@KaiyendiBhavan",url:"https://www.youtube.com/results?search_query=kuzhi+paniyaram",thumb:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400"}],places:[{id:"tn3",name:"Murugan Idli Shop",loc:"Madurai",lat:9.9252,lng:78.1198}]}
    ]},
  "Kerala":{desc:"The Malabar spice coast — coconut oil, curry leaves, and fishermen's stews that started empires.",lore:"Kerala's Malabar coast was the original spice route that drew Vasco da Gama across the Indian Ocean in 1498.",
    dishes:[
      {name:"Karimeen Pollichathu",desc:"Pearl spot fish marinated in red masala, wrapped in banana leaf, grilled over coals. A toddy shop legend.",spice:3,veg:false,img:"https://images.unsplash.com/photo-1618449622950-8919630c7e2b?q=80&w=400",lore:"Karimeen is found only in Kerala's backwaters and is the official state fish. No substitute exists.",vlogs:[{title:"Backwater Toddy Shop Food",author:"@KeralaFoodie",url:"https://www.youtube.com/results?search_query=karimeen+pollichathu",thumb:"https://images.unsplash.com/photo-1618449622950-8919630c7e2b?q=80&w=400"}],places:[{id:"kl1",name:"Paragon Restaurant",loc:"Kozhikode",lat:11.2588,lng:75.7804},{id:"kl2",name:"Fusion Bay",loc:"Alleppey",lat:9.4981,lng:76.3388}]},
      {name:"Appam & Ishtu",desc:"Lacy fermented rice hoppers with a gentle coconut milk stew. Kerala at its most delicate.",spice:1,veg:true,img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400",lore:"Appam's lacy edges come from rice and coconut fermentation alone — no yeast, no shortcuts. Just time.",vlogs:[{title:"Perfect Appam at Home",author:"@MalayalamKitchen",url:"https://www.youtube.com/results?search_query=appam+kerala",thumb:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400"}],places:[{id:"kl3",name:"Villa Maya",loc:"Thiruvananthapuram",lat:8.5241,lng:76.9366}]}
    ]},
  "Karnataka":{desc:"Ancient Udupi temple cuisine, royal Mysore flavours, and the wild spice of Coorg.",lore:"Udupi cuisine was invented by the 13th-century philosopher Madhvacharya. Entirely vegetarian, it shaped dosa culture worldwide.",
    dishes:[
      {name:"Bisi Bele Bath",desc:"Steaming one-pot rice, lentils, and vegetables in a tamarind-spice broth, crowned with ghee.",spice:3,veg:true,img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400",lore:"Bisi Bele Bath is said to have originated in the Mysore Palace kitchens of the 17th-century Wadiyar kings.",vlogs:[{title:"Best Bisi Bele Bath in Bengaluru",author:"@OotaAytha",url:"https://www.youtube.com/results?search_query=bisi+bele+bath",thumb:"https://images.unsplash.com/photo-1589302168068-964664d93cb0?q=80&w=400"}],places:[{id:"ka1",name:"MTR (Mavalli Tiffin Rooms)",loc:"Lalbagh, Bangalore",lat:12.951,lng:77.5932}]},
      {name:"Coorg Pandi Curry",desc:"Kodava pork curry with kachampuli — a sour, smoky fruit vinegar found only in Coorg's rainforest.",spice:4,veg:false,img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400",lore:"Kachampuli comes from a wild Coorg fruit. It cannot be replaced by any vinegar on earth.",vlogs:[{title:"Coorg: India's Hidden Food Paradise",author:"@WildKitchenIndia",url:"https://www.youtube.com/results?search_query=coorg+pandi+curry",thumb:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400"}],places:[{id:"ka2",name:"Coorg Cuisine",loc:"Madikeri, Coorg",lat:12.4244,lng:75.7382}]}
    ]},
  "Maharashtra":{desc:"Mill-worker street food, Konkani coconut curries, and Bombay's legendary Irani café culture.",lore:"Vada Pav was invented in 1966 outside Dadar station — designed as cheap, filling lunch for textile mill workers.",dishes:[{name:"Vada Pav",desc:"Spiced potato dumpling in a soft bun smothered in chutneys. Mumbai's soul food.",spice:4,veg:true,img:"https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=400",lore:"Over 4 lakh vada pavs are consumed daily in Mumbai alone. It is the undisputed street food king of India.",vlogs:[{title:"Mumbai's Best Vada Pav Stall",author:"@StreetFoodIndia",url:"https://www.youtube.com/results?search_query=mumbai+vada+pav",thumb:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400"}],places:[{id:"mh1",name:"Ashok Vada Pav",loc:"Dadar, Mumbai",lat:19.0196,lng:72.8428}]}]},
  "Goa":{desc:"Portuguese history meets Konkan spice under salt air and palm trees.",lore:"Goan toddy vinegar is fermented from coconut palm sap — entirely unlike any European vinegar, impossible to replicate.",dishes:[{name:"Goan Fish Curry",desc:"Kokum-infused coconut gravy with ladyfish or kingfish. Bright, tangy, irreplaceable.",spice:3,veg:false,img:"https://images.unsplash.com/photo-1618449622950-8919630c7e2b?q=80&w=400",lore:"Goans eat fish curry and rice for breakfast — a tradition from Portuguese colonial times when the workday started before dawn.",vlogs:[{title:"Traditional Goan Seafood Thali",author:"@GoaDiaries",url:"https://www.youtube.com/results?search_query=goan+fish+curry",thumb:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400"}],places:[{id:"ga1",name:"Ritz Classic",loc:"Panaji",lat:15.4909,lng:73.8278}]}]},
  "Gujarat":{desc:"Sweet, salty, sour — the vegetarian triumph of western India.",lore:"A Gujarati thali achieves perfect shadrasa — all six Ayurvedic tastes in one meal.",dishes:[{name:"Khaman Dhokla",desc:"Steamed, savory chickpea flour sponge — light, tangy, topped with mustard seeds.",spice:1,veg:true,img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400",lore:"Dhokla is fermented overnight. Ancient Ayurveda texts describe a nearly identical dish 2000 years ago.",vlogs:[{title:"Ahmedabad Street Food Tour",author:"@GujjuEats",url:"https://www.youtube.com/results?search_query=khaman+dhokla",thumb:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400"}],places:[{id:"gj1",name:"Das Khaman",loc:"Ahmedabad",lat:23.0225,lng:72.5714}]}]},
  "Rajasthan":{desc:"Desert cuisine — rich ghee, sun-dried ingredients, warrior-era Rajput recipes.",lore:"Laal Maas was originally made with wild boar hunted by Rajput soldiers. The scarlet comes from Mathania chillies, not tomatoes.",dishes:[{name:"Laal Maas",desc:"A fiery scarlet mutton curry made with Mathania chillies and yoghurt — born in Rajput hunting camps.",spice:5,veg:false,img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400",lore:"Mathania chillies grow in a single village near Jodhpur. No other chilli produces the same depth of burgundy colour.",vlogs:[{title:"Fiery Rajputana Mutton Curry",author:"@RajwadiFlavors",url:"https://www.youtube.com/results?search_query=laal+maas",thumb:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=400"}],places:[{id:"rj1",name:"Handi Restaurant",loc:"Jaipur",lat:26.9124,lng:75.7873}]}]},
  "Punjab":{desc:"Tandoors blazing at dawn, dairy rivers, the boldest buttered flavours anywhere.",lore:"The makhani sauce was invented accidentally by Kundan Lal Gujral of Moti Mahal in 1947 — using leftover tandoori chicken.",dishes:[{name:"Butter Chicken",desc:"Tandoori chicken in a creamy makhani gravy — gentle heat, royal richness.",spice:2,veg:false,img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400",lore:"Butter Chicken was voted the world's most popular Indian dish in 2023.",vlogs:[{title:"Dhaba Style Butter Chicken",author:"@PunjabiTadka",url:"https://www.youtube.com/results?search_query=punjabi+butter+chicken",thumb:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400"}],places:[{id:"pb1",name:"Kesar Da Dhaba",loc:"Amritsar",lat:31.634,lng:74.8723}]}]},
  "West Bengal":{desc:"Mustard oil, freshwater fish, and the world's finest tradition of sweet-making.",lore:"Bengali mishti use chhena — fresh cottage cheese — a technique introduced by Portuguese traders in the 17th century.",dishes:[{name:"Kosha Mangsho",desc:"Slow-cooked mutton in a deep velvety dark gravy — cooked until the fat separates.",spice:3,veg:false,img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400",lore:"Kosha means to sauté very slowly. A proper kosha can take 3 hours over wood fire. The patience is the recipe.",vlogs:[{title:"Sunday Mutton Curry — Bengali Style",author:"@BongEats",url:"https://www.youtube.com/results?search_query=kosha+mangsho",thumb:"https://images.unsplash.com/photo-1589302168068-964664d93cb0?q=80&w=400"}],places:[{id:"wb1",name:"Golbari",loc:"Shyambazar, Kolkata",lat:22.5949,lng:88.3683}]}]},
  "Odisha":{desc:"Ancient temple food, banana flower curries, and the quietest genius in Indian cuisine.",lore:"The Jagannath Temple in Puri cooks for up to 10,000 pilgrims daily — the world's largest operating temple kitchen.",dishes:[{name:"Dalma",desc:"Lentils cooked with raw papaya, banana, and yam — a temple-food staple of extraordinary simplicity.",spice:1,veg:true,img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400",lore:"Dalma has been cooked as prasad for Lord Jagannath for over 800 years. The recipe has never changed.",vlogs:[{title:"Temple Food of Puri",author:"@KalingaKitchen",url:"https://www.youtube.com/results?search_query=odisha+dalma",thumb:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400"}],places:[{id:"od1",name:"Wildgrass Restaurant",loc:"Bhubaneswar",lat:20.2961,lng:85.8245}]}]},
  "Assam":{desc:"Indigenous herbs, bamboo shoot, and the sourness of elephant apple in a green and misty landscape.",lore:"Assam's 'tenga' (sour) flavour is unique in all of Indian cuisine — said to aid digestion in the tropical heat.",dishes:[{name:"Masor Tenga",desc:"A light, clean, sour fish curry with elephant apple or tomato. Assam's most beloved dish.",spice:2,veg:false,img:"https://images.unsplash.com/photo-1618449622950-8919630c7e2b?q=80&w=400",lore:"Masor Tenga is Assam's de facto state dish. The sourness is not a flavour — it's a philosophy of lightness.",vlogs:[{title:"Cooking with Elephant Apple",author:"@NENorthEast",url:"https://www.youtube.com/results?search_query=masor+tenga",thumb:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400"}],places:[{id:"as1",name:"Paradise Restaurant",loc:"Guwahati",lat:26.1445,lng:91.7362}]}]},
  "Bihar":{desc:"Rustic, earthy cooking forged in the Indo-Gangetic plains — ancient, honest, enduring.",lore:"Litti Chokha was food of Bihari soldiers — cooked over dung fire, surviving days of travel without spoiling.",dishes:[{name:"Litti Chokha",desc:"Roasted wheat balls stuffed with sattu, served with fire-roasted vegetable mash.",spice:3,veg:true,img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400",lore:"Litti can be stored 3–4 days without refrigeration — the original travel food of ancient India.",vlogs:[{title:"Authentic Litti Chokha Making",author:"@DesiZaika",url:"https://www.youtube.com/results?search_query=litti+chokha",thumb:"https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=400"}],places:[{id:"bh1",name:"DK Litti Chokha",loc:"Patna",lat:25.5941,lng:85.1376}]}]},
  "Uttar Pradesh":{desc:"Awadhi slow-cooking, Tunday kebabs, the most refined flatbread culture in the world.",lore:"The dum pukht technique — sealed pressure cooking over slow fire — was perfected in Lucknow's Nawabi kitchens.",dishes:[{name:"Tunday Kabab",desc:"Silk-smooth galawat kebabs made with 160 secret spices — guarded for 170 years.",spice:2,veg:false,img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400",lore:"Haji Murad Ali invented this in 1905 for the toothless Nawab of Awadh. The 160-spice recipe is still secret.",vlogs:[{title:"The Secret of Tunday Kabab",author:"@LucknowiBawarchi",url:"https://www.youtube.com/results?search_query=tunday+kabab+lucknow",thumb:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=400"}],places:[{id:"up1",name:"Tunday Kababi",loc:"Aminabad, Lucknow",lat:26.8467,lng:80.9462}]}]},
  "Madhya Pradesh":{desc:"Malwa spice, tribal jungle flavours, and Indore's legendary street food.",lore:"Indore's Sarafa Bazaar has operated as a street food market since the 17th century under the Holkar kings.",dishes:[{name:"Poha Jalebi",desc:"Flattened rice with turmeric, served alongside crispy syrup-soaked jalebi spirals. MP's morning ritual.",spice:1,veg:true,img:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=400",lore:"Indore's poha-jalebi is the most iconic food pairing in Central India. The jalebi must be hot from the kadhai.",vlogs:[{title:"Indore Food Trail — Poha Jalebi",author:"@MalwaEats",url:"https://www.youtube.com/results?search_query=indore+poha+jalebi",thumb:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=400"}],places:[{id:"mp1",name:"Shree Bajrang Poha",loc:"Sarafa, Indore",lat:22.7193,lng:75.8577}]}]},
  "Jammu & Kashmir":{desc:"Wazwan feasts, Pampore saffron, the most ceremonially regal culinary tradition in India.",lore:"A Kashmiri Wazwan feast has 36 courses served on one platter shared by four guests — an act of communal intimacy.",dishes:[{name:"Rogan Josh",desc:"Kashmiri lamb slow-cooked in a scarlet sauce of Kashmiri chillies and maval flower.",spice:3,veg:false,img:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400",lore:"Rogan means clarified fat in Persian. The dish arrived with Emperor Akbar and was absorbed into Wazwan tradition over 400 years.",vlogs:[{title:"Wazwan — Kashmir's Royal Feast",author:"@ValleyFlavours",url:"https://www.youtube.com/results?search_query=kashmiri+rogan+josh",thumb:"https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=400"}],places:[{id:"jk1",name:"Ahdoos Hotel",loc:"Lal Chowk, Srinagar",lat:34.0837,lng:74.7973}]}]}
};

// ── GROUPS ──
const FG={all:Object.keys(db),south:SOUTH,north:NORTH,coastal:COASTAL,veg:Object.keys(db)};
let activeFilter='all',vegOnly=false,activeState=null;

// ── MAP ──
const map=L.map('yatraMap',{center:[20.59,78.96],zoom:5,zoomControl:false,attributionControl:false});
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
L.control.zoom({position:'bottomright'}).addTo(map);
let activeMarkers=[];
function clearPins(){activeMarkers.forEach(m=>map.removeLayer(m));activeMarkers=[];}
function makePin(lat,lng,name,loc){
  const ic=L.divIcon({className:'',html:`<div class="ayyo-pin"><div class="pin-pulse"></div><div class="pin-core"></div></div>`,iconSize:[44,44],iconAnchor:[22,22]});
  return L.marker([lat,lng],{icon:ic}).addTo(map).bindPopup(`<div class="popup-name">${name}</div><div class="popup-loc"><i class="fa-solid fa-location-dot" style="color:var(--gold);margin-right:3px"></i>${loc}</div>`);
}
window.locate=function(lat,lng,name,loc){clearPins();map.flyTo([lat,lng],14,{duration:1.5});setTimeout(()=>{const m=makePin(lat,lng,name,loc);activeMarkers.push(m);m.openPopup();},1200);};

// ── YATRA ──
let yatraData=[],yatraLine=null,yatraRMarkers=[];
function updateBadge(){
  document.getElementById('yatraNum').textContent=yatraData.length;
  document.getElementById('ywCount').textContent=`${yatraData.length} stop${yatraData.length!==1?'s':''} planned`;
  document.getElementById('yatraPill').classList.toggle('has-stops',yatraData.length>0);
}
function renderList(){
  const l=document.getElementById('yatraList');l.innerHTML='';
  yatraData.forEach((s,i)=>{const li=document.createElement('li');li.className='yatra-stop';li.innerHTML=`<span class="stop-n">${i+1}</span><span style="flex:1">${s.name}</span><button class="stop-del" onclick="removeStop('${s.id}')"><i class="fa-solid fa-xmark"></i></button>`;l.appendChild(li);});
}
window.addYatra=function(id,name,lat,lng){
  if(yatraData.some(s=>s.id===id)){toast('fa-solid fa-circle-info',`${name} already in Yatra`,'var(--cream-dim)');return;}
  yatraData.push({id,name,lat,lng});
  document.getElementById('yatraWidget').classList.add('active');
  renderList();updateBadge();syncBtns();
  toast('fa-solid fa-plus',`<b>${name}</b> added to Yatra`);
};
window.removeStop=function(id){yatraData=yatraData.filter(s=>s.id!==id);renderList();updateBadge();syncBtns();if(yatraData.length===0)document.getElementById('yatraWidget').classList.remove('active');};
window.clearYatra=function(){yatraData=[];renderList();updateBadge();syncBtns();if(yatraLine){map.removeLayer(yatraLine);yatraLine=null;}yatraRMarkers.forEach(m=>map.removeLayer(m));yatraRMarkers=[];document.getElementById('yatraWidget').classList.remove('active');toast('fa-solid fa-trash-can','Yatra cleared','var(--terra)');};
window.drawRoute=function(){
  if(yatraData.length<2){toast('fa-solid fa-triangle-exclamation','Add at least 2 stops','var(--terra)');return;}
  if(yatraLine)map.removeLayer(yatraLine);yatraRMarkers.forEach(m=>map.removeLayer(m));clearPins();
  const ll=yatraData.map(s=>[s.lat,s.lng]);
  yatraLine=L.polyline(ll,{color:'#C8930A',weight:3,opacity:.85,dashArray:'8 8'}).addTo(map);
  yatraData.forEach((s,i)=>{const ic=L.divIcon({className:'',html:`<div class="route-dot">${i+1}</div>`,iconSize:[24,24],iconAnchor:[12,12]});yatraRMarkers.push(L.marker([s.lat,s.lng],{icon:ic}).addTo(map).bindPopup(`<div class="popup-name">${s.name}</div>`));});
  map.fitBounds(yatraLine.getBounds(),{padding:[60,60],duration:1.5});
  toast('fa-solid fa-route',`Route mapped — ${yatraData.length} stops`);
};
function syncBtns(){
  document.querySelectorAll('[id^="ab-"],[id^="mab-"]').forEach(b=>{b.classList.remove('added');b.innerHTML='<i class="fa-solid fa-plus"></i>';});
  yatraData.forEach(s=>{['ab-','mab-'].forEach(p=>{const b=document.getElementById(p+s.id);if(b){b.classList.add('added');b.innerHTML='<i class="fa-solid fa-check"></i>';}});});
}
window.toggleYatraWidget=function(){if(yatraData.length===0){toast('fa-solid fa-route','Add stops to start','var(--cream-dim)');return;}document.getElementById('yatraWidget').classList.toggle('active');};

// ── SPICE METER ──
function updateSpice(lvl){document.querySelectorAll('.sp-pip').forEach((p,i)=>{p.className='sp-pip';if(i<lvl)p.classList.add(lvl>=4?'fire':'lit');});}

// ── HELPERS ──
function pips(lvl){let h='<div class="spice-pips">';for(let i=1;i<=5;i++)h+=`<div class="spip${i<=lvl?(lvl>=4?' on hot':' on'):''}"></div>`;return h+'</div>';}

// ── RENDER ──
function renderResults(stateName){
  activeState=stateName;const data=db[stateName];if(!data)return;
  const isSouth=SOUTH.includes(stateName);
  document.getElementById('mapStateTxt').textContent=stateName;
  const avg=Math.round(data.dishes.reduce((a,d)=>a+d.spice,0)/data.dishes.length);
  updateSpice(avg);
  if(data.dishes[0]?.places[0]){const p=data.dishes[0].places[0];map.flyTo([p.lat,p.lng],7,{duration:1.5});}

  const dishes=vegOnly?data.dishes.filter(d=>d.veg):data.dishes;
  let html=`<div class="region-intro">
    <div class="region-flag">${isSouth?'★ SOUTH INDIA · ':''}${stateName.toUpperCase()}</div>
    <div class="region-name">${stateName}</div>
    <p class="region-desc">${data.desc}</p>
  </div>
  ${data.lore?`<div class="lore-box">${data.lore}</div>`:''}`;

  if(!dishes.length){html+=`<div class="empty-state" style="padding:2rem"><p class="empty-title">No Veg Dishes</p><p class="empty-sub">Disable the veg filter to see all dishes</p></div>`;}

  dishes.forEach((dish,di)=>{
    let vlH=`<div class="exp-sub"><i class="fa-brands fa-youtube"></i> Creator Vlogs</div><div class="vlog-row">`;
    dish.vlogs.forEach(v=>{vlH+=`<a href="${v.url}" target="_blank" class="vlog-card" onclick="event.stopPropagation()"><img src="${v.thumb}" alt="${v.title}" class="vlog-thumb" loading="lazy"><div class="vlog-overlay"><div class="vlog-title">${v.title}</div><div class="vlog-author">${v.author}</div></div><div class="play-btn"><i class="fa-solid fa-circle-play"></i></div></a>`;});
    vlH+=`</div>`;
    let plH=`<div class="exp-sub"><i class="fa-solid fa-map-pin"></i> Where to Eat</div>`;
    dish.places.forEach(pl=>{plH+=`<div class="place-card"><div class="place-info"><h5>${pl.name}</h5><div class="place-loc"><i class="fa-solid fa-location-dot"></i>${pl.loc}</div></div><div class="place-btns"><button class="pbtn" onclick="locate(${pl.lat},${pl.lng},'${pl.name}','${pl.loc}');event.stopPropagation()"><i class="fa-solid fa-crosshairs"></i></button><button class="pbtn" id="ab-${pl.id}" onclick="addYatra('${pl.id}','${pl.name}',${pl.lat},${pl.lng});event.stopPropagation()"><i class="fa-solid fa-plus"></i></button></div></div>`;});
    const lH=dish.lore?`<div class="exp-sub" style="margin-top:.8rem"><i class="fa-solid fa-scroll"></i> Lore</div><div class="lore-box" style="margin:0 0 .5rem">${dish.lore}</div>`:'';
    const b1=`<span class="badge b-spice">${pips(dish.spice)} ${dish.spice}/5</span>`;
    const b2=dish.veg?`<span class="badge b-veg"><i class="fa-solid fa-leaf"></i> Pure Veg</span>`:`<span class="badge b-nonveg"><i class="fa-solid fa-drumstick-bite"></i> Non-Veg</span>`;
    const b3=dish.spice>=4?`<span class="badge b-fire"><i class="fa-solid fa-fire"></i> Fiery</span>`:'';
    html+=`<div class="dish-card" data-state="${stateName}" data-dish="${di}" onclick="dishTap(this,event)">
      <div class="dish-header">
        <div class="dish-thumb"><img src="${dish.img}" alt="${dish.name}" loading="lazy"></div>
        <div class="dish-info">
          <div class="dish-name">${dish.name}</div>
          <p class="dish-desc">${dish.desc}</p>
          <div class="badges">${b1}${b2}${b3}</div>
        </div>
        <i class="fa-solid fa-chevron-down dish-chevron"></i>
        <i class="fa-solid fa-arrow-up-right-from-square mobile-arrow"></i>
      </div>
      <div class="expanded-content"><div class="expanded-inner">${lH}${vlH}${plH}</div></div>
    </div>`;
  });

  const rc=document.getElementById('resultsContainer');
  rc.innerHTML=html;syncBtns();

  // Auto-open panel on mobile
  if(window.innerWidth<=900&&!panelOpen){panelOpen=true;document.getElementById('discPanel').classList.add('open');const tb=document.getElementById('ptBtn');if(tb)tb.innerHTML='<i class="fa-solid fa-xmark"></i><span>Close</span>';}

  rc.style.opacity='0';rc.style.transform='translateY(10px)';
  setTimeout(()=>{rc.style.transition='opacity .4s ease,transform .4s ease';rc.style.opacity='1';rc.style.transform='translateY(0)';},40);
}

// ── DISH TAP ──
window.dishTap=function(card,e){
  if(e.target.closest('.place-btns')||e.target.closest('.vlog-card')||e.target.closest('a'))return;
  if(window.innerWidth<=900){openModal(card.dataset.state,parseInt(card.dataset.dish));return;}
  document.querySelectorAll('.dish-card').forEach(c=>{if(c!==card)c.classList.remove('open');});
  card.classList.toggle('open');
};

// ── MODAL ──
function openModal(sn,di){
  const dish=db[sn].dishes[di];if(!dish)return;
  const b1=`<span class="badge b-spice">${pips(dish.spice)} Spice ${dish.spice}/5</span>`;
  const b2=dish.veg?`<span class="badge b-veg"><i class="fa-solid fa-leaf"></i> Pure Veg</span>`:`<span class="badge b-nonveg"><i class="fa-solid fa-drumstick-bite"></i> Non-Veg</span>`;
  const b3=dish.spice>=4?`<span class="badge b-fire"><i class="fa-solid fa-fire"></i> Fiery</span>`:'';
  let vlH='<div class="vlog-row">';
  dish.vlogs.forEach(v=>{vlH+=`<a href="${v.url}" target="_blank" class="vlog-card" style="min-width:160px"><img src="${v.thumb}" alt="${v.title}" class="vlog-thumb" loading="lazy"><div class="vlog-overlay"><div class="vlog-title">${v.title}</div><div class="vlog-author">${v.author}</div></div><div class="play-btn"><i class="fa-solid fa-circle-play"></i></div></a>`;});
  vlH+='</div>';
  let plH='';
  dish.places.forEach(pl=>{plH+=`<div class="place-card"><div class="place-info"><h5>${pl.name}</h5><div class="place-loc"><i class="fa-solid fa-location-dot"></i>${pl.loc}</div></div><div class="place-btns"><button class="pbtn" onclick="locate(${pl.lat},${pl.lng},'${pl.name}','${pl.loc}');closeModal()"><i class="fa-solid fa-crosshairs"></i></button><button class="pbtn" id="mab-${pl.id}" onclick="addYatra('${pl.id}','${pl.name}',${pl.lat},${pl.lng});syncBtns()"><i class="fa-solid fa-plus"></i></button></div></div>`;});
  document.getElementById('modalContent').innerHTML=`<img src="${dish.img}" alt="${dish.name}" class="modal-hero" loading="lazy">
  <div class="modal-body">
    <div class="modal-region"><i class="fa-solid fa-fire" style="color:var(--gold)"></i>${sn}${SOUTH.includes(sn)?' · South India':''}</div>
    <h2 class="modal-title">${dish.name}</h2>
    <p class="modal-desc">${dish.desc}</p>
    <div class="modal-badges">${b1}${b2}${b3}</div>
    ${dish.lore?`<div class="modal-lore">${dish.lore}</div>`:''}
    <div class="modal-sub"><i class="fa-brands fa-youtube"></i> Creator Vlogs</div>${vlH}
    <div class="modal-sub"><i class="fa-solid fa-map-pin"></i> Where to Eat</div>${plH}
    <div class="modal-actions">
      <button class="mbtn-p" onclick="addYatra('${dish.places[0].id}','${dish.places[0].name}',${dish.places[0].lat},${dish.places[0].lng});syncBtns()"><i class="fa-solid fa-plus"></i> Add to Yatra</button>
      <button class="mbtn-g" onclick="shareIt('${dish.name}','${sn}')"><i class="fa-solid fa-share-nodes"></i></button>
      <button class="mbtn-g" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
  </div>`;
  setTimeout(()=>syncBtns(),50);
  document.getElementById('modalOverlay').classList.add('open');document.body.style.overflow='hidden';
  const sheet=document.getElementById('modalSheet');let mty=0;
  sheet.addEventListener('touchstart',e=>{mty=e.touches[0].clientY;},{passive:true});
  sheet.ontouchend=e=>{if(e.changedTouches[0].clientY-mty>80)closeModal();};
}
window.closeModal=function(){document.getElementById('modalOverlay').classList.remove('open');document.body.style.overflow='';};
window.shareIt=function(name,state){const txt=`🪔 ${name} from ${state} — discover it on AYYO, the Pan-Indian Culinary Atlas!`;if(navigator.share)navigator.share({title:name,text:txt});else navigator.clipboard.writeText(txt).then(()=>toast('fa-solid fa-check','Copied!'));};

// ── SURPRISE ME ──
window.surpriseMe=function(){
  const states=Object.keys(db);const s=states[Math.floor(Math.random()*states.length)];
  const di=Math.floor(Math.random()*db[s].dishes.length);
  document.querySelector('[onclick="surpriseMe()"]')?.classList.add('s-flash');
  setTimeout(()=>document.querySelector('[onclick="surpriseMe()"]')?.classList.remove('s-flash'),600);
  renderResults(s);
  document.querySelectorAll('.schip').forEach(c=>c.classList.toggle('active',c.textContent===s));
  setTimeout(()=>openModal(s,di),350);
  toast('fa-solid fa-shuffle',`<b>${db[s].dishes[di].name}</b> — ${s}`);
};

// ── VEG ──
window.toggleVeg=function(){vegOnly=!vegOnly;document.getElementById('vegBtn').classList.toggle('veg-on',vegOnly);if(activeState)renderResults(activeState);};

// ── FILTERS ──
window.setFilter=function(f,btn){activeFilter=f;document.querySelectorAll('.fchip').forEach(c=>c.classList.remove('active'));btn.classList.add('active');let states=FG[f]||Object.keys(db);if(f==='veg'){states=Object.keys(db).filter(s=>db[s].dishes.some(d=>d.veg));vegOnly=true;}else vegOnly=false;buildCarousel(states);if(activeState&&states.includes(activeState))renderResults(activeState);else if(activeState){activeState=null;showEmpty();}};
function showEmpty(){document.getElementById('resultsContainer').innerHTML=`<div class="empty-state"><div class="empty-lotus"><svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="46" stroke="rgba(200,147,10,0.12)" stroke-width="0.5"/><circle cx="50" cy="50" r="32" stroke="rgba(200,147,10,0.1)" stroke-width="0.5"/><circle cx="50" cy="50" r="18" stroke="rgba(200,147,10,0.12)" stroke-width="0.5"/><circle cx="50" cy="50" r="7" fill="rgba(200,147,10,0.12)"/></svg><div class="el-icon">🪔</div></div><p class="empty-title">Namaskaram</p><p class="empty-sub">Select a state to begin your culinary pilgrimage</p></div>`;}

// ── CAROUSEL ──
function buildCarousel(states){
  const c=document.getElementById('stateCarousel');c.innerHTML='';
  states.forEach(n=>{const b=document.createElement('button');b.className='schip'+(SOUTH.includes(n)?' south':'');b.textContent=n;if(n===activeState)b.classList.add('active');b.onclick=()=>{document.querySelectorAll('.schip').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderResults(n);};c.appendChild(b);});
}

// ── SEARCH ──
document.getElementById('searchBox').addEventListener('input',function(){
  const q=this.value.trim().toLowerCase();
  document.getElementById('searchClear').classList.toggle('vis',q.length>0);
  if(!q){buildCarousel(FG[activeFilter]||Object.keys(db));return;}
  const m=Object.keys(db).filter(n=>n.toLowerCase().includes(q)||db[n].dishes.some(d=>d.name.toLowerCase().includes(q)||d.desc.toLowerCase().includes(q)));
  buildCarousel(m);
  if(m.length===1)renderResults(m[0]);else if(m.length>0&&!m.includes(activeState))renderResults(m[0]);
});
window.clearSearch=function(){document.getElementById('searchBox').value='';document.getElementById('searchClear').classList.remove('vis');buildCarousel(FG[activeFilter]||Object.keys(db));};

// ── MOBILE PANEL ──
let panelOpen=false;
const discPanel=document.getElementById('discPanel');
const ptBtn=document.getElementById('ptBtn');
window.togglePanel=function(){panelOpen=!panelOpen;discPanel.classList.toggle('open',panelOpen);if(ptBtn)ptBtn.innerHTML=panelOpen?'<i class="fa-solid fa-xmark"></i><span>Close</span>':'<i class="fa-solid fa-fire"></i><span>Explore Dishes</span>';};
let swY=0;
discPanel.addEventListener('touchstart',e=>{swY=e.touches[0].clientY;},{passive:true});
discPanel.addEventListener('touchend',e=>{if(e.changedTouches[0].clientY-swY>65){panelOpen=false;discPanel.classList.remove('open');if(ptBtn)ptBtn.innerHTML='<i class="fa-solid fa-fire"></i><span>Explore Dishes</span>';}},{passive:true});
document.getElementById('yatraMap').addEventListener('click',()=>{if(window.innerWidth<=900&&panelOpen){panelOpen=false;discPanel.classList.remove('open');if(ptBtn)ptBtn.innerHTML='<i class="fa-solid fa-fire"></i><span>Explore Dishes</span>';}});

// ── INIT ──
buildCarousel(Object.keys(db));
updateBadge();
