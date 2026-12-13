"use strict";
/* Eagle BD — offline bilingual field guide. Facts checked 2026-12-13 (see README). */
const SPECIES=[
{id:"pallas",en:"Pallas's Fish Eagle",bn:"পাল্লাসের মাছ ঈগল",sci:"Haliaeetus leucoryphus",local:"কুড়া / বউলা / কোরাল",min:72,max:84,kind:"resident",hab:"water",status:"en",noteEn:"Bold white band across the tail in flight; sandy-brown hood. North-east haors may hold its largest global population.",noteBn:"ওড়ার সময় লেজে স্পষ্ট সাদা ব্যান্ড; বালি-বাদামি মাথা। উত্তর-পূর্বের হাওরেই হয়তো বিশ্বের সবচেয়ে বড় জনসংখ্যা।"},
{id:"whitebellied",en:"White-bellied Sea Eagle",bn:"সাদাপেট সিন্ধু ঈগল",sci:"Icthyophaga leucogaster",local:"সাদা ঈগল / সিন্ধু ঈগল",min:70,max:90,kind:"resident",hab:"coast",status:"lc",noteEn:"One of Bangladesh's most common eagles, in the south; flies high and lifts prey from the water.",noteBn:"বাংলাদেশের সবচেয়ে পরিচিত ঈগলদের একটি, দক্ষিণে; উঁচুতে উড়ে পানি থেকে শিকার তোলে।"},
{id:"greyheaded",en:"Grey-headed Fish Eagle",bn:"ধূসরমাথা মাছ ঈগল",sci:"Icthyophaga ichthyaetus",local:"মাছমোরল / উকোশ",min:61,max:75,kind:"resident",hab:"water",status:"nt",noteEn:"Dwindling across South and Southeast Asia; perches over rivers and wetlands waiting for fish.",noteBn:"দক্ষিণ ও দক্ষিণ-পূর্ব এশিয়াজুড়ে কমছে; নদী-জলাভূমির ধারে বসে মাছের অপেক্ষা করে।"},
{id:"serpent",en:"Crested Serpent Eagle",bn:"তিলা বাজ",sci:"Spilornis cheela",local:"তিলা বাজ / সাপখেকো বাজ",min:55,max:76,kind:"resident",hab:"forest",status:"lc",noteEn:"The other most-common eagle; perches on treetops around forests and rural areas, specialising in snakes.",noteBn:"অন্য সবচেয়ে পরিচিত ঈগল; বন ও গ্রামাঞ্চলে গাছের মাথায় বসে, সাপ শিকারে বিশেষজ্ঞ।"},
{id:"changeable",en:"Changeable Hawk-Eagle",bn:"পরিবর্তনশীল বাজ-ঈগল",sci:"Nisaetus cirrhatus",local:"—",min:51,max:77,kind:"resident",hab:"forest",status:"lc",noteEn:"Forest and woodland hunter with highly variable plumage — hence 'changeable'.",noteBn:"বন-জঙ্গলের শিকারি; পালকের রঙ খুবই পরিবর্তনশীল বলেই এই নাম।"},
{id:"shorttoed",en:"Short-toed Snake Eagle",bn:"খাটোআঙুল সাপ ঈগল",sci:"Circaetus gallicus",local:"—",min:62,max:69,kind:"resident",hab:"forest",status:"lc",noteEn:"Banglapedia lists it for the forests of Sylhet, Chattogram and the Chattogram Hill Tracts.",noteBn:"বাংলাপিডিয়া অনুযায়ী সিলেট, চট্টগ্রাম ও পার্বত্য চট্টগ্রামের বনে পাওয়া যায়।"},
{id:"greaterspotted",en:"Greater Spotted Eagle",bn:"বড় তিলা ঈগল",sci:"Clanga clanga",local:"—",min:59,max:71,kind:"migrant",hab:"water",status:"vu",noteEn:"Winter visitor to wetlands; globally Vulnerable.",noteBn:"জলাভূমিতে শীতের অতিথি; বিশ্বব্যাপী সংকটাপন্ন (Vulnerable)।"},
{id:"indianspotted",en:"Indian Spotted Eagle",bn:"ভারতীয় তিলা ঈগল",sci:"Clanga hastata",local:"—",min:60,max:72,kind:"migrant",hab:"open",status:"vu",noteEn:"Within its normal range in Bangladesh per the Encyclopedia of Flora and Fauna; globally Vulnerable.",noteBn:"ফ্লোরা ও ফনা বিশ্বকোষ অনুযায়ী বাংলাদেশ তার স্বাভাবিক বিস্তারের মধ্যে; বিশ্বব্যাপী সংকটাপন্ন।"},
{id:"imperial",en:"Eastern Imperial Eagle",bn:"পূর্ব সাম্রাজ্য ঈগল",sci:"Aquila heliaca",local:"—",min:72,max:83,kind:"migrant",hab:"open",status:"vu",noteEn:"Large dark winter visitor of open country; globally Vulnerable.",noteBn:"খোলা এলাকার বড় গাঢ় শীতের অতিথি; বিশ্বব্যাপী সংকটাপন্ন।"},
{id:"steppe",en:"Steppe Eagle",bn:"স্তেপ ঈগল",sci:"Aquila nipalensis",local:"—",min:60,max:89,kind:"migrant",hab:"open",status:"en",noteEn:"Broad-winged migrant of open land; globally Endangered.",noteBn:"খোলা জমির চওড়া-ডানার পরিযায়ী; বিশ্বব্যাপী বিপন্ন (Endangered)।"},
{id:"booted",en:"Booted Eagle",bn:"বুট ঈগল",sci:"Hieraaetus pennatus",local:"—",min:40,max:51,kind:"migrant",hab:"open",status:"lc",noteEn:"The smallest eagle on this list — barely bigger than a kite, with feathered 'booted' legs.",noteBn:"এই তালিকার সবচেয়ে ছোট ঈগল — চিলের চেয়ে সামান্য বড়, পায়ে পালকের 'বুট'।"}
];
const FACTS=[
{n:"15",en:"eagle species recorded in Bangladesh — 6 resident, 9 migratory (Banglapedia)",bn:"বাংলাদেশে নথিভুক্ত ঈগল প্রজাতি — ৬টি আবাসিক, ৯টি পরিযায়ী (বাংলাপিডিয়া)"},
{n:"10 + 5",en:"of the 15, ten count Bangladesh in their normal range; five are vagrants (Encyclopedia of Flora and Fauna, via The Daily Star)",bn:"১৫টির মধ্যে ১০টির স্বাভাবিক বিস্তারে বাংলাদেশ, ৫টি অনিয়মিত অতিথি (ফ্লোরা ও ফনা বিশ্বকোষ, ডেইলি স্টার)"},
{n:"53",en:"Pallas's fish eagle breeding pairs found in north-east Bangladesh, 2017–2020 survey of 4,150 km² (Chowdhury et al., Oryx 2022)",bn:"উত্তর-পূর্ব বাংলাদেশে পাল্লাসের মাছ ঈগলের প্রজনন জুটি, ২০১৭–২০২০ জরিপে ৪,১৫০ বর্গকিমিতে (চৌধুরী প্রমুখ, Oryx ২০২২)"},
{n:"1.2",en:"mean nests per 100 km² in that survey; priority areas reached 3.7–4.8 per 100 km²",bn:"সেই জরিপে প্রতি ১০০ বর্গকিমিতে গড় বাসা; অগ্রাধিকার এলাকায় ৩.৭–৪.৮"},
{n:"< 2,500",en:"mature Pallas's fish eagles estimated worldwide; Endangered since 2017 (IUCN / BirdLife)",bn:"বিশ্বে প্রাপ্তবয়স্ক পাল্লাসের মাছ ঈগলের আনুমানিক সংখ্যা; ২০১৭ থেকে বিপন্ন (IUCN / BirdLife)"},
{n:"62.2%",en:"of surveyed nests sat on tall open-canopy trees, within 500 m of wetlands or rivers — felling nest trees is a main threat",bn:"জরিপের বাসা উঁচু খোলা-ছাউনি গাছে, জলাভূমি/নদীর ৫০০ মিটারের মধ্যে — বাসার গাছ কাটাই প্রধান হুমকি"}
];
const QUIZ=[
{qEn:"How many eagle species does Banglapedia record in Bangladesh?",qBn:"বাংলাপিডিয়া অনুযায়ী বাংলাদেশে কত প্রজাতির ঈগল নথিভুক্ত?",optsEn:["5","10","15","30"],optsBn:["৫","১০","১৫","৩০"],a:2,whyEn:"15 — six resident, nine migratory.",whyBn:"১৫ — ছয়টি আবাসিক, নয়টি পরিযায়ী।"},
{qEn:"Which two eagles are Bangladesh's most common?",qBn:"বাংলাদেশের সবচেয়ে পরিচিত দুই ঈগল কোনগুলো?",optsEn:["Steppe + Imperial","White-bellied Sea + Crested Serpent","Booted + Short-toed","Pallas's + Grey-headed"],optsBn:["স্তেপ + সাম্রাজ্য","সাদাপেট সিন্ধু + তিলা বাজ","বুট + খাটোআঙুল","পাল্লাসের + ধূসরমাথা"],a:1,whyEn:"White-bellied Sea Eagle (south) and Crested Serpent Eagle.",whyBn:"সাদাপেট সিন্ধু ঈগল (দক্ষিণে) ও তিলা বাজ।"},
{qEn:"How do you recognise a Pallas's fish eagle in flight?",qBn:"ওড়ন্ত পাল্লাসের মাছ ঈগল চিনবেন কীভাবে?",optsEn:["Red head","Bold white band across the tail","Forked tail","White wings"],optsBn:["লাল মাথা","লেজে স্পষ্ট সাদা ব্যান্ড","দ্বিধাবিভক্ত লেজ","সাদা ডানা"],a:1,whyEn:"The bold white tail band (The Daily Star).",whyBn:"লেজের স্পষ্ট সাদা ব্যান্ড (ডেইলি স্টার)।"},
{qEn:"How many Pallas's breeding pairs did the 2017–2020 north-east survey find?",qBn:"২০১৭–২০২০ উত্তর-পূর্ব জরিপে কত জুটি পাওয়া গেছে?",optsEn:["12","53","250","955"],optsBn:["১২","৫৩","২৫০","৯৫৫"],a:1,whyEn:"53 pairs; 955 was the number of interviews.",whyBn:"৫৩ জুটি; ৯৫৫ ছিল সাক্ষাৎকারের সংখ্যা।"},
{qEn:"What is the Pallas's fish eagle's global IUCN status?",qBn:"পাল্লাসের মাছ ঈগলের বিশ্ব IUCN অবস্থা কী?",optsEn:["Least Concern","Near Threatened","Vulnerable","Endangered"],optsBn:["ন্যূনতম উদ্বেগ","প্রায় হুমকিগ্রস্ত","সংকটাপন্ন","বিপন্ন"],a:3,whyEn:"Endangered since its 2017 recategorisation.",whyBn:"২০১৭ সালের পুনঃশ্রেণিবিন্যাসের পর থেকে বিপন্ন।"},
{qEn:"Which is the smallest eagle in this guide?",qBn:"এই গাইডের সবচেয়ে ছোট ঈগল কোনটি?",optsEn:["Booted Eagle","Steppe Eagle","Imperial Eagle","Sea Eagle"],optsBn:["বুট ঈগল","স্তেপ ঈগল","সাম্রাজ্য ঈগল","সিন্ধু ঈগল"],a:0,whyEn:"Booted Eagle, about 40–51 cm.",whyBn:"বুট ঈগল, প্রায় ৪০–৫১ সেমি।"},
{qEn:"Most surveyed Pallas's nests were within what distance of wetlands/rivers?",qBn:"জরিপের বেশিরভাগ বাসা জলাভূমি/নদী থেকে কত দূরে ছিল?",optsEn:["50 m","500 m","5 km","50 km"],optsBn:["৫০ মি","৫০০ মি","৫ কিমি","৫০ কিমি"],a:1,whyEn:"Within 500 m (Chowdhury et al. 2022).",whyBn:"৫০০ মিটারের মধ্যে (চৌধুরী প্রমুখ ২০২২)।"},
{qEn:"What is a main threat named by the north-east survey?",qBn:"উত্তর-পূর্ব জরিপে উল্লেখিত প্রধান হুমকি কোনটি?",optsEn:["Felling nest trees","Too many fish","Cold winters","Other eagles"],optsBn:["বাসার গাছ কাটা","অতিরিক্ত মাছ","ঠান্ডা শীত","অন্য ঈগল"],a:0,whyEn:"Nest-tree felling, nest removal and wetland loss.",whyBn:"বাসার গাছ কাটা, বাসা সরানো ও জলাভূমি হারানো।"}
];
const T={
en:{sub:"Offline field guide to the eagles of Bangladesh — species, identification, the haor stronghold, your sightings and a quiz. No network needed.",tabs:["Overview","Species","Identify","Haor Stronghold","My Sightings","Quiz"],
factsH:"Six sourced facts",sizeH:"Typical length (approx. cm)",sizeNote:"Ranges are typical published lengths, shown for comparison — not measurements of Bangladeshi birds.",
search:"Search name / বাংলা / scientific / local name",all:"All",resident:"Resident",migrant:"Migrant",water:"Water / haor",coast:"Coast / Sundarbans",forest:"Forest",open:"Open land",
fav:"★ Favourite",favOnly:"Favourites only",empty:"No eagle matches. Try clearing the search or filters.",cm:"cm",
idH:"Which eagle did you see?",idNote:"Pick what you noticed. This ranks likely matches from this guide only — a shortlist, not a certain ID. Juveniles and distant birds can mislead.",
hab:"Where was it?",clue:"Strongest clue",clueTail:"White band across tail",clueWhite:"White head and belly",clueGrey:"Grey head, fish hunter",clueCrest:"Crest, snake hunter",clueDark:"Large and mostly dark",clueSmall:"Small, kite-sized",clueNone:"Not sure",
len:"Approx. length (cm, optional)",go:"Rank matches",score:"match points",
haorH:"The haor stronghold, by numbers",haorP:"Chowdhury, Foysal & Khan (Oryx 2022) interviewed 955 people across 4,150 km² of north-east haor country (2017–2020) and found 53 breeding pairs — a mean of 1.2 nests per 100 km², rising to 3.7–4.8 in priority areas. They conclude these wetlands possibly hold the largest Pallas's fish eagle population on Earth. Try the density maths yourself:",
pairs:"Breeding pairs / nests",area:"Survey area (km²)",calc:"Calculate density",density:"nests per 100 km²",compareMean:"Survey mean was 1.2; priority areas 3.7–4.8.",
badCalc:"Enter pairs ≥ 0 and an area greater than 0.",protect:"Protect the nest tree: most nests were on tall open-canopy trees near settlements and within 500 m of water. Never share an exact nest location publicly.",
sightH:"My sightings",species:"Species",unknown:"Unknown eagle",date:"Date",place:"Place (district / haor / river)",note:"Note (optional)",add:"Add sighting",del:"Delete",
noSight:"No sightings yet. Add your first above — it stays on this device only.",total:"sightings",export:"Export JSON",import:"Import JSON",erase:"Erase all",eraseAsk:"Type DELETE to erase all sightings",badImport:"Import failed: not a valid Eagle BD export.",imported:"Imported.",erased:"All sightings erased.",
errSpecies:"Choose a valid species.",errDate:"Enter a real date, not in the future.",errPlace:"Place is required.",
quizH:"Eagle quiz",quizP:"Eight questions from the facts in this guide.",start:"Start quiz",submit:"Check answers",best:"Best score",scoreIs:"Your score",
foot:"Eagle BD · MUSE Project Factory Ω run #621 · Offline, localStorage only, zero network requests. Facts: Banglapedia, The Daily Star, Chowdhury et al. Oryx 2022, IUCN/BirdLife — checked 2026-12-13. Not a substitute for expert ID."},
bn:{sub:"বাংলাদেশের ঈগলের অফলাইন ফিল্ড গাইড — প্রজাতি, শনাক্তকরণ, হাওরের শক্তঘাঁটি, আপনার দেখা ও কুইজ। নেটওয়ার্ক লাগবে না।",tabs:["সংক্ষেপ","প্রজাতি","শনাক্ত করুন","হাওরের শক্তঘাঁটি","আমার দেখা","কুইজ"],
factsH:"উৎসসহ ছয়টি তথ্য",sizeH:"সাধারণ দৈর্ঘ্য (আনুমানিক সেমি)",sizeNote:"পরিসরগুলো প্রকাশিত সাধারণ দৈর্ঘ্য, তুলনার জন্য — বাংলাদেশি পাখির মাপ নয়।",
search:"নাম / বাংলা / বৈজ্ঞানিক / স্থানীয় নাম খুঁজুন",all:"সব",resident:"আবাসিক",migrant:"পরিযায়ী",water:"পানি / হাওর",coast:"উপকূল / সুন্দরবন",forest:"বন",open:"খোলা জমি",
fav:"★ প্রিয়",favOnly:"শুধু প্রিয়",empty:"কোনো ঈগল মেলেনি। খোঁজ বা ফিল্টার মুছে দেখুন।",cm:"সেমি",
idH:"কোন ঈগল দেখলেন?",idNote:"যা লক্ষ্য করেছেন বাছুন। এটি শুধু এই গাইড থেকে সম্ভাব্য মিল সাজায় — সংক্ষিপ্ত তালিকা, নিশ্চিত শনাক্তকরণ নয়। অপ্রাপ্তবয়স্ক ও দূরের পাখি বিভ্রান্ত করতে পারে।",
hab:"কোথায় ছিল?",clue:"সবচেয়ে শক্ত সূত্র",clueTail:"লেজে সাদা ব্যান্ড",clueWhite:"সাদা মাথা ও পেট",clueGrey:"ধূসর মাথা, মাছ শিকারি",clueCrest:"ঝুঁটি, সাপ শিকারি",clueDark:"বড় ও বেশিরভাগ গাঢ়",clueSmall:"ছোট, চিলের মতো",clueNone:"নিশ্চিত নই",
len:"আনুমানিক দৈর্ঘ্য (সেমি, ঐচ্ছিক)",go:"মিল সাজান",score:"মিল পয়েন্ট",
haorH:"সংখ্যায় হাওরের শক্তঘাঁটি",haorP:"চৌধুরী, ফয়সাল ও খান (Oryx ২০২২) ২০১৭–২০২০ সালে উত্তর-পূর্ব হাওর এলাকার ৪,১৫০ বর্গকিমিতে ৯৫৫ জনের সাক্ষাৎকার নিয়ে ৫৩টি প্রজনন জুটি পেয়েছেন — প্রতি ১০০ বর্গকিমিতে গড় ১.২ বাসা, অগ্রাধিকার এলাকায় ৩.৭–৪.৮। তাদের মতে এই জলাভূমিতেই হয়তো পৃথিবীর সবচেয়ে বড় পাল্লাসের মাছ ঈগলের জনসংখ্যা। নিজে ঘনত্বের হিসাব করে দেখুন:",
pairs:"প্রজনন জুটি / বাসা",area:"জরিপ এলাকা (বর্গকিমি)",calc:"ঘনত্ব হিসাব করুন",density:"প্রতি ১০০ বর্গকিমিতে বাসা",compareMean:"জরিপের গড় ছিল ১.২; অগ্রাধিকার এলাকায় ৩.৭–৪.৮।",
badCalc:"জুটি ≥ ০ এবং এলাকা ০-এর বেশি দিন।",protect:"বাসার গাছ রক্ষা করুন: বেশিরভাগ বাসা ছিল বসতির কাছে উঁচু খোলা-ছাউনি গাছে, পানির ৫০০ মিটারের মধ্যে। বাসার সঠিক অবস্থান কখনো প্রকাশ্যে জানাবেন না।",
sightH:"আমার দেখা",species:"প্রজাতি",unknown:"অজানা ঈগল",date:"তারিখ",place:"জায়গা (জেলা / হাওর / নদী)",note:"নোট (ঐচ্ছিক)",add:"দেখা যোগ করুন",del:"মুছুন",
noSight:"এখনো কোনো দেখা নেই। উপরে প্রথমটি যোগ করুন — এটি শুধু এই ডিভাইসেই থাকে।",total:"টি দেখা",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",eraseAsk:"সব মুছতে DELETE লিখুন",badImport:"আমদানি ব্যর্থ: বৈধ Eagle BD রপ্তানি নয়।",imported:"আমদানি হয়েছে।",erased:"সব দেখা মুছে গেছে।",
errSpecies:"বৈধ প্রজাতি বাছুন।",errDate:"আসল তারিখ দিন, ভবিষ্যতের নয়।",errPlace:"জায়গা আবশ্যক।",
quizH:"ঈগল কুইজ",quizP:"এই গাইডের তথ্য থেকে আটটি প্রশ্ন।",start:"কুইজ শুরু করুন",submit:"উত্তর যাচাই করুন",best:"সেরা স্কোর",scoreIs:"আপনার স্কোর",
foot:"Eagle BD · MUSE Project Factory Ω রান #৬২১ · অফলাইন, শুধু localStorage, শূন্য নেটওয়ার্ক অনুরোধ। তথ্য: বাংলাপিডিয়া, ডেইলি স্টার, চৌধুরী প্রমুখ Oryx ২০২২, IUCN/BirdLife — যাচাই ২০২৬-১২-১৩। বিশেষজ্ঞ শনাক্তকরণের বিকল্প নয়।"}
};
const STATUS={lc:["Least Concern","ন্যূনতম উদ্বেগ",""],nt:["Near Threatened","প্রায় হুমকিগ্রস্ত","warn"],vu:["Vulnerable","সংকটাপন্ন","warn"],en:["Endangered","বিপন্ন","danger"]};
function bnNum(v,lang){const s=String(v);return lang==="bn"?s.replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]):s;}
function searchSpecies(q,kind,hab,favs,favOnly){q=(q||"").trim().toLowerCase();return SPECIES.filter(s=>{
 if(kind!=="all"&&s.kind!==kind)return false; if(hab!=="all"&&s.hab!==hab)return false;
 if(favOnly&&!favs.includes(s.id))return false;
 if(!q)return true; return [s.en,s.bn,s.sci,s.local].join(" ").toLowerCase().includes(q);});}
const CLUES={tail:["pallas"],white:["whitebellied"],grey:["greyheaded"],crest:["serpent","changeable"],dark:["imperial","steppe","greaterspotted","indianspotted"],small:["booted"],none:[]};
function identify(o){return SPECIES.map(s=>{let sc=0;
 if(o.hab&&o.hab!=="all"&&s.hab===o.hab)sc+=3;
 if((CLUES[o.clue]||[]).includes(s.id))sc+=5;
 const cm=Number(o.cm); if(cm>0){if(cm>=s.min&&cm<=s.max)sc+=3;else if(cm>=s.min-8&&cm<=s.max+8)sc+=1;}
 return{id:s.id,score:sc};}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));}
function density(pairs,area){pairs=Number(pairs);area=Number(area);
 if(!isFinite(pairs)||!isFinite(area)||pairs<0||area<=0)return null; return pairs/area*100;}
function validDateStr(d,today){if(!/^\d{4}-\d{2}-\d{2}$/.test(d||""))return false;
 const[y,m,dd]=d.split("-").map(Number);const dt=new Date(Date.UTC(y,m-1,dd));
 if(dt.getUTCFullYear()!==y||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==dd)return false;
 return d<=today;}
function validateSighting(s,today){today=today||new Date().toISOString().slice(0,10);
 if(s.species!=="unknown"&&!SPECIES.some(x=>x.id===s.species))return"errSpecies";
 if(!validDateStr(s.date,today))return"errDate";
 if(!s.place||!String(s.place).trim())return"errPlace"; return null;}
function validateImport(data){if(!data||data.app!=="eagle-bd"||!Array.isArray(data.sightings))return null;
 for(const s of data.sightings){if(validateSighting(s,"9999-12-31"))return null;}
 return data.sightings;}
function quizScore(ans){return QUIZ.reduce((n,q,i)=>n+(ans[i]===q.a?1:0),0);}
if(typeof module!=="undefined"&&module.exports){module.exports={SPECIES,FACTS,QUIZ,T,STATUS,bnNum,searchSpecies,identify,density,validateSighting,validateImport,quizScore};}
/* ---- UI ---- */
if(typeof document!=="undefined"){
let lang=localStorage.getItem("eagle-lang")||"en",tab=0;
let favs=JSON.parse(localStorage.getItem("eagle-favs")||"[]");
let sights=JSON.parse(localStorage.getItem("eagle-sightings")||"[]");
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const t=()=>T[lang],N=v=>bnNum(v,lang);
function save(){localStorage.setItem("eagle-favs",JSON.stringify(favs));localStorage.setItem("eagle-sightings",JSON.stringify(sights));}
function render(){document.documentElement.lang=lang;$("hSub").textContent=t().sub;$("langBtn").textContent=lang==="en"?"বাংলা":"English";$("foot").textContent=t().foot;
 $("tabs").innerHTML=t().tabs.map((x,i)=>`<button class="${i===tab?"on":""}" data-tab="${i}">${x}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
 [vOverview,vSpecies,vIdentify,vHaor,vSight,vQuiz][tab]();}
function vOverview(){$("app").innerHTML=`<h2>${t().factsH}</h2><div class="grid">${FACTS.map(f=>`<div class="card"><div class="big">${N(f.n)}</div><p>${lang==="bn"?f.bn:f.en}</p></div>`).join("")}</div>
 <h2>${t().sizeH}</h2><div class="card">${[...SPECIES].sort((a,b)=>b.max-a.max).map(s=>`<div class="bar-row"><span>${lang==="bn"?s.bn:s.en}</span><span class="bar"><i style="width:${Math.round(s.max/90*100)}%"></i></span><span>${N(s.min)}–${N(s.max)} ${t().cm}</span></div>`).join("")}<p class="src">${t().sizeNote}</p></div>`;}
function spCard(s){const st=STATUS[s.status];return`<div class="card"><h3>${lang==="bn"?s.bn:s.en}</h3><div class="sci">${s.sci}</div>
 <div><span class="tag">${t()[s.kind]}</span><span class="tag">${t()[s.hab]}</span><span class="tag ${st[2]}">IUCN: ${lang==="bn"?st[1]:st[0]}</span></div>
 <p class="muted">${N(s.min)}–${N(s.max)} ${t().cm} · ${esc(s.local)}</p><p>${lang==="bn"?s.noteBn:s.noteEn}</p>
 <button class="btn alt" data-fav="${s.id}">${favs.includes(s.id)?"★":"☆"} ${t().fav.slice(2)}</button></div>`;}
function vSpecies(){$("app").innerHTML=`<input id="q" placeholder="${t().search}" aria-label="${t().search}">
 <div class="row"><select id="fKind" style="width:auto"><option value="all">${t().all}</option><option value="resident">${t().resident}</option><option value="migrant">${t().migrant}</option></select>
 <select id="fHab" style="width:auto"><option value="all">${t().all}</option><option value="water">${t().water}</option><option value="coast">${t().coast}</option><option value="forest">${t().forest}</option><option value="open">${t().open}</option></select>
 <label><input type="checkbox" id="fFav" style="width:auto"> ${t().favOnly}</label></div><div class="grid" id="spGrid"></div><p id="spEmpty" class="muted"></p>`;
 const draw=()=>{const r=searchSpecies($("q").value,$("fKind").value,$("fHab").value,favs,$("fFav").checked);
  $("spGrid").innerHTML=r.map(spCard).join("");$("spEmpty").textContent=r.length?"":t().empty;
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];save();draw();});};
 ["q","fKind","fHab","fFav"].forEach(id=>$(id).addEventListener("input",draw));draw();}
function vIdentify(){$("app").innerHTML=`<h2>${t().idH}</h2><p class="muted">${t().idNote}</p><div class="card">
 <label>${t().hab}</label><select id="iHab"><option value="all">${t().all}</option><option value="water">${t().water}</option><option value="coast">${t().coast}</option><option value="forest">${t().forest}</option><option value="open">${t().open}</option></select>
 <label>${t().clue}</label><select id="iClue"><option value="tail">${t().clueTail}</option><option value="white">${t().clueWhite}</option><option value="grey">${t().clueGrey}</option><option value="crest">${t().clueCrest}</option><option value="dark">${t().clueDark}</option><option value="small">${t().clueSmall}</option><option value="none">${t().clueNone}</option></select>
 <label>${t().len}</label><input id="iCm" type="number" min="0" max="200" placeholder="75">
 <button class="btn" id="iGo">${t().go}</button><ol class="rank" id="iOut"></ol></div>`;
 $("iGo").onclick=()=>{const r=identify({hab:$("iHab").value,clue:$("iClue").value,cm:$("iCm").value}).slice(0,5);
  $("iOut").innerHTML=r.map(x=>{const s=SPECIES.find(y=>y.id===x.id);return`<li><strong>${lang==="bn"?s.bn:s.en}</strong> <span class="sci">${s.sci}</span> — ${N(x.score)} ${t().score}</li>`;}).join("");};}
function vHaor(){$("app").innerHTML=`<h2>${t().haorH}</h2><div class="card"><p>${t().haorP}</p>
 <label>${t().pairs}</label><input id="hPairs" type="number" min="0" value="53">
 <label>${t().area}</label><input id="hArea" type="number" min="0" value="4150">
 <button class="btn" id="hGo">${t().calc}</button><p id="hOut" aria-live="polite"></p><p class="muted">${t().compareMean}</p></div>
 <div class="card"><p>🌳 ${t().protect}</p></div>`;
 $("hGo").onclick=()=>{const d=density($("hPairs").value,$("hArea").value);
  $("hOut").innerHTML=d===null?`<span class="err">${t().badCalc}</span>`:`<span class="big">${N(d.toFixed(2))}</span> ${t().density}`;};}
function vSight(){const today=new Date().toISOString().slice(0,10);
 $("app").innerHTML=`<h2>${t().sightH}</h2><div class="card">
 <label>${t().species}</label><select id="sSp"><option value="unknown">${t().unknown}</option>${SPECIES.map(s=>`<option value="${s.id}">${lang==="bn"?s.bn:s.en}</option>`).join("")}</select>
 <label>${t().date}</label><input id="sDate" type="date" value="${today}" max="${today}">
 <label>${t().place}</label><input id="sPlace" placeholder="Tanguar Haor, Sunamganj">
 <label>${t().note}</label><input id="sNote">
 <button class="btn" id="sAdd">${t().add}</button><p id="sMsg" aria-live="polite"></p></div>
 <p><strong>${N(sights.length)}</strong> ${t().total}</p><div class="grid" id="sList"></div>
 <div class="card"><div class="row"><button class="btn alt" id="sExport">${t().export}</button>
 <label class="btn alt" style="cursor:pointer">${t().import}<input type="file" id="sImport" accept=".json,application/json" hidden></label></div>
 <label>${t().eraseAsk}</label><input id="sErase" placeholder="DELETE"><button class="btn danger" id="sEraseBtn">${t().erase}</button><p id="sMsg2"></p></div>`;
 const draw=()=>{$("sList").innerHTML=sights.length?sights.map((s,i)=>{const sp=SPECIES.find(x=>x.id===s.species);
   return`<div class="card"><h3>${sp?(lang==="bn"?sp.bn:sp.en):t().unknown}</h3><p>${N(s.date)} · ${esc(s.place)}</p><p class="muted">${esc(s.note||"")}</p><button class="btn alt" data-del="${i}">${t().del}</button></div>`;}).join("")
  :`<p class="muted">${t().noSight}</p>`;
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{sights.splice(+b.dataset.del,1);save();render();});};
 draw();
 $("sAdd").onclick=()=>{const s={species:$("sSp").value,date:$("sDate").value,place:$("sPlace").value.trim(),note:$("sNote").value.trim()};
  const e=validateSighting(s);if(e){$("sMsg").innerHTML=`<span class="err">${t()[e]}</span>`;return;}
  sights.unshift(s);save();render();};
 $("sExport").onclick=()=>{const blob=new Blob([JSON.stringify({app:"eagle-bd",sightings:sights},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="eagle-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);};
 $("sImport").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(txt=>{let ok=null;
   try{ok=validateImport(JSON.parse(txt));}catch(_){}
   if(!ok){$("sMsg2").innerHTML=`<span class="err">${t().badImport}</span>`;return;}
   sights=ok;save();render();});};
 $("sEraseBtn").onclick=()=>{if($("sErase").value!=="DELETE")return;sights=[];save();render();};}
function vQuiz(){const best=localStorage.getItem("eagle-best");
 $("app").innerHTML=`<h2>${t().quizH}</h2><p class="muted">${t().quizP}${best!==null?` ${t().best}: ${N(best)}/${N(QUIZ.length)}.`:""}</p>
 <button class="btn" id="qStart">${t().start}</button><div id="qBody"></div>`;
 $("qStart").onclick=()=>{const ans=Array(QUIZ.length).fill(-1);
  $("qBody").innerHTML=QUIZ.map((q,i)=>`<div class="card"><h3>${N(i+1)}. ${lang==="bn"?q.qBn:q.qEn}</h3>
   ${(lang==="bn"?q.optsBn:q.optsEn).map((o,j)=>`<button class="btn alt quiz-opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}
   <p class="muted" id="why${i}"></p></div>`).join("")+`<button class="btn" id="qSubmit">${t().submit}</button><p id="qOut" aria-live="polite"></p>`;
  document.querySelectorAll(".quiz-opt").forEach(b=>b.onclick=()=>{ans[+b.dataset.q]=+b.dataset.o;
   document.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach(x=>x.classList.toggle("on",x===b));b.style.background="#f2c14e";});
  $("qSubmit").onclick=()=>{const sc=quizScore(ans);
   QUIZ.forEach((q,i)=>{$("why"+i).textContent=(ans[i]===q.a?"✓ ":"✗ ")+(lang==="bn"?q.whyBn:q.whyEn);});
   const prev=+localStorage.getItem("eagle-best")||0;if(sc>prev)localStorage.setItem("eagle-best",sc);
   $("qOut").innerHTML=`<span class="big">${N(sc)}/${N(QUIZ.length)}</span> ${t().scoreIs}`;};};}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("eagle-lang",lang);render();};
render();
}
