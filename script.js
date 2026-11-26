const $=id=>document.getElementById(id), codes=["DGA","DGD","IGD","AFX","DEN"];
const info={
DGA:{name:"นักรังสรรค์จินตนาการ",district:"ย่านศิลป์: ตรอกจินตนาการ",major:"Digital Arts",story:"ภาพวาดของคุณเติมชีวิตให้เมือง สร้างตัวละคร เรื่องราว และโลกที่คนอื่นอยากเข้าไปอยู่",glyph:"✳",careers:["Illustrator","Concept Artist","Character Designer","Webtoon / Comic Artist","Storyboard Artist","Background Artist","Art Toy Designer","Sticker / LINE Creator","Children’s Book Illustrator","Visual Development Artist"]},
DGD:{name:"นักสร้างอัตลักษณ์แห่งธานี",district:"ย่านดีไซน์: ถนนเอกลักษณ์",major:"Digital Graphic Design",story:"คุณทำให้เมืองมีหน้าตาและตัวตน เปลี่ยนความคิดให้เป็นภาพที่สื่อสารได้อย่างมีพลัง",glyph:"▧",careers:["Graphic Designer","Brand Identity Designer","Art Director","UI Designer","Packaging Designer","Editorial Designer","Social Media Designer","Motion Graphic Designer","Poster / Key Visual Designer","Creative Director"]},
IGD:{name:"นักสร้างสนามเล่น",district:"ย่านเกม: สนามแห่งการเล่น",major:"Interactive and Game Design",story:"คุณเปลี่ยนไอเดียให้เป็นประสบการณ์ที่ผู้คนได้ลงมือเล่น สำรวจ และค้นพบด้วยตัวเอง",glyph:"⌘",careers:["Game Designer","Level Designer","Game Artist","UI/UX Designer for Games","VR / AR Designer","Game Producer","Narrative Designer","Technical Artist","Playtest Designer","Esports Content Producer"]},
AFX:{name:"ผู้มอบชีวิตแด่ภาพ",district:"ย่านภาพยนตร์: กำแพงแห่งเรื่องราว",major:"Computer Animation and Visual Effects",story:"คุณทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง สร้างภาพเคลื่อนไหวที่มีชีวิตและความรู้สึก",glyph:"◉",careers:["3D Animator","3D Modeler","VFX Artist","Compositor","Rigging Artist","Lighting Artist","Texture Artist","Motion Capture Artist","Layout / Previs Artist","Visual Effects Supervisor"]},
DEN:{name:"ผู้รวมใจให้เป็นหนึ่ง",district:"ย่านบันเทิง: เวทีแห่งตัวตน",major:"Digital Entertainment",story:"คุณทำให้ผู้คนมารวมกัน สร้างประสบการณ์และช่วงเวลาที่ทุกคนมีส่วนร่วมและอยากจดจำ",glyph:"♫",careers:["Content Creator","Event / Show Producer","Streaming Producer","VTuber / Virtual Talent Producer","Entertainment Marketer","Social Media Manager","Video Producer","Community Manager","Scriptwriter","Brand Experience Designer"]}};
const scenes=[
["CHAPTER 01 / THE GREY CITY","ตื่นขึ้นในเมืองไร้สี","ดวงไฟลอยมาใกล้ ๆ แล้วกระซิบว่า “เหลือเวลาถึงคืนนี้เท่านั้นนะ ช่วยเมืองนี้ด้วย”","สิ่งแรกที่คุณทำคือ…","✳",[["หยิบชอล์กขึ้นมาแล้วลงสีบนกำแพง","DGA"],["จัดป้ายที่ตัวอักษรซีดให้อ่านง่ายขึ้น","DGD"],["ถามดวงไฟว่าเมืองนี้มีกติกาอะไร","IGD"],["ลองดันของรอบตัวว่าทำไมทุกอย่างนิ่งสนิท","AFX"],["เรียกคนในเมืองให้มารวมกันที่จัตุรัส","DEN"]]],
["CHAPTER 01 / THE GREY CITY","ของติดตัว","ดวงไฟบอกว่าพกไปได้แค่ชิ้นเดียว","คุณเลือกหยิบอะไรติดตัวไป?","✧",[["สมุดสเก็ตช์ที่วาดได้ไม่รู้จบ","DGA"],["ชุดสกรีนตัวอักษรวิเศษ","DGD"],["ตลับเกมเก่าที่ยังไม่มีใครรู้วิธีเล่น","IGD"],["กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้","AFX"],["ไมโครโฟนที่เสียงดังไปทั่วเมือง","DEN"]]],
["CHAPTER 01 / THE GREY CITY","ทางแยกห้าสาย","ปลายจัตุรัสมีถนนห้าสาย แต่ละสายมีกลิ่นกับเสียงไม่เหมือนกัน","คุณเดินเข้าสายไหนก่อน?","⌁",[["สายที่ผนังเต็มไปด้วยภาพวาด","DGA"],["สายที่เต็มไปด้วยป้ายร้านและโลโก้","DGD"],["สายที่มีเสียงเกมกับแสงไฟหลากสี","IGD"],["สายที่มีเสียงเครื่องฉายหนังและควันเอฟเฟกต์","AFX"],["สายที่มีเสียงเพลงและผู้คน","DEN"]]],
["CHAPTER 02 / CITY NEEDS YOU","สะพานที่พังครึ่งหนึ่ง","สะพานข้ามแม่น้ำพังไปครึ่งทาง ฝั่งโน้นมีคนรออยู่","คุณจะช่วยให้ทุกคนข้ามไปได้อย่างไร?","⌗",[["วาดสะพานขึ้นมาใหม่ด้วยเส้นและสี","DGA"],["ทำป้ายเตือนและป้ายบอกทางอ้อม","DGD"],["ไขกลไกของสะพานให้กลับมาทำงาน","IGD"],["ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเอง","AFX"],["ชวนชาวเมืองมาช่วยซ่อมแล้วจัดงานฉลอง","DEN"]]],
["CHAPTER 02 / CITY NEEDS YOU","เด็กน้อยร้องไห้","เด็กคนหนึ่งร้องไห้เพราะตัวการ์ตูนที่รักหายไปจากเมือง","คุณจะช่วยหนูน้อยอย่างไร?","♡",[["วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่","DGA"],["ทำสติกเกอร์ โปสเตอร์ และของที่ระลึก","DGD"],["สร้างเกมเล็ก ๆ ให้เล่นกับตัวการ์ตูน","IGD"],["ทำให้ตัวการ์ตูนมีชีวิต เดินและพูดได้","AFX"],["ชวนเด็ก ๆ มาล้อมวงฟังเรื่องของตัวการ์ตูน","DEN"]]],
["CHAPTER 02 / CITY NEEDS YOU","ร้านเก่าแก่ที่ใกล้ปิด","เจ้าของร้านเก่าแก่เล่าว่าไม่มีใครรู้จักร้านเขาแล้ว","คุณจะช่วยร้านนี้อย่างไร?","⌂",[["วาดภาพให้ร้านมีเอกลักษณ์","DGA"],["ทำแบรนด์ใหม่ตั้งแต่โลโก้ถึงป้ายร้าน","DGD"],["ทำให้การเข้าร้านเหมือนเล่นเกม","IGD"],["ทำคลิปแนะนำร้านที่ดูแล้วขนลุก","AFX"],["จัดงานและช่วยโปรโมตให้คนมาร้าน","DEN"]]],
["CHAPTER 03 / THE GATE OF SKILLS","ด่านทดสอบหน้าประตูหิน","ประตูหินถามว่า “เธอพร้อมฝึกอะไรทุกวัน”","ทักษะไหนที่คุณอยากฝึกฝนมากที่สุด?","⬡",[["วาดรูปและสังเกตโลกรอบตัว","DGA"],["จัดองค์ประกอบ สี และตัวอักษร","DGD"],["คิดเป็นระบบ เป็นขั้นเป็นตอน","IGD"],["ทำให้ภาพเคลื่อนไหวและดูสมจริง","AFX"],["พูด เล่าเรื่อง และประสานคน","DEN"]]],
["CHAPTER 04 / THE CREATIVE CREW","เจอเพื่อนสี่คน","ที่ลานน้ำพุ คุณเจอนักเดินทางอีกสี่คน แต่ละคนมีทักษะต่างกัน","คุณเลือกเป็นคนที่…","✣",[["ช่วยวาดภาพให้ทุกคนเห็นตรงกัน","DGA"],["ทำไกด์ให้ทุกอย่างลงตัวและเป็นระเบียบ","DGD"],["คิดวิธีให้ทุกคนทำงานด้วยกันอย่างสนุก","IGD"],["ทำตัวอย่างสั้น ๆ ให้เห็นภาพแผน","AFX"],["เป็นคนกลางที่ทำให้ทุกคนอยากไปต่อ","DEN"]]],
["CHAPTER 04 / THE CREATIVE CREW","เพื่อนเห็นไม่ตรงกัน","ทีมเถียงกันว่าจะไปทางไหน","คุณจะจัดการสถานการณ์นี้อย่างไร?","⇄",[["วาดแผนที่ให้เห็นว่าแต่ละทางไปไหน","DGA"],["ทำตารางเปรียบเทียบให้ตัดสินใจง่าย","DGD"],["ลองไปทั้งสองทางแล้วดูผลลัพธ์","IGD"],["ทำภาพจำลองปลายทางของแต่ละทาง","AFX"],["ฟังทุกคนแล้วหาจุดที่ยอมรับร่วมกัน","DEN"]]],
["CHAPTER 05 / THE LAST NIGHT","ขึ้นเวที","ฟ้ามืดลง ไฟทั่วเมืองเริ่มติด เหลือเวทีใหญ่ที่ยังว่าง","ไฮไลต์ที่คุณอยากมอบให้ทั้งเมืองคือ…","✹",[["ภาพวาดขนาดยักษ์ที่คนทั้งเมืองมอง","DGA"],["ภาพลักษณ์ใหม่ของเมืองที่มีสไตล์เดียวกัน","DGD"],["เกมที่คนทั้งเมืองเล่นพร้อมกัน","IGD"],["โชว์ภาพเคลื่อนไหวและเอฟเฟกต์","AFX"],["การแสดงสดที่ทุกคนมีส่วนร่วม","DEN"]]],
["CHAPTER 05 / THE LAST NIGHT","สีกลับมาแล้ว","เมื่อสีค่อย ๆ กลับมาทั่วเมือง ผู้คนหันมามองคุณ","คุณอยากให้พวกเขาจำคุณว่าเป็นใคร?","☼",[["คนที่ให้กำเนิดตัวละครที่ทุกคนรัก","DGA"],["คนที่ทำให้เมืองดูดีและมีเอกลักษณ์","DGD"],["คนที่สร้างโลกให้ทุกคนเข้ามาเล่น","IGD"],["คนที่ทำให้สิ่งที่เป็นไปไม่ได้เป็นจริง","AFX"],["คนที่ทำให้ทุกคนมารวมกันได้","DEN"]]]];
const districtJobs={DGA:[["สร้างตัวละครให้โลกจำได้","Character Designer"],["วาดโลกและฉากหลัง","Concept Artist / Background Artist"],["เล่าเรื่องด้วยภาพหลายช่อง","Webtoon / Comic / Storyboard Artist"],["ทำภาพวาดเป็นสินค้าหรือของสะสม","Illustrator / Art Toy / Sticker Creator"]],DGD:[["ป้ายและโลโก้","Brand Identity Designer"],["หน้าจอแอปและเว็บไซต์","UI Designer"],["กล่องและแพ็กเกจ","Packaging Designer"],["โปสเตอร์ใหญ่กลางเมือง","Art Director / Key Visual Designer"]],IGD:[["คิดกติกาและระบบเกม","Game Designer / Level Designer"],["ออกแบบฉากและตัวละคร","Game Artist"],["สร้างโลกเสมือน","VR / AR Designer"],["ดูแลทีมสร้างเกม","Game Producer"]],AFX:[["ตัวละครขยับเหมือนมีชีวิต","3D Animator / Rigging Artist"],["ปั้นโมเดลและตัวละคร","3D Modeler / Texture Artist"],["ฉากระเบิด ไฟ น้ำ ควัน","VFX Artist"],["รวมชั้นภาพให้เหมือนถ่ายจริง","Compositor"]],DEN:[["คิดรายการและคอนเทนต์","Content Creator / Scriptwriter"],["จัดงานและประสบการณ์","Event / Show Producer"],["ดูแลตัวตนเสมือนและสตรีมเมอร์","Virtual Talent / Streaming Producer"],["สร้างชุมชนแฟนคลับ","Entertainment Marketer / Community Manager"]]};
const mixed={"DGA-DGD":"นักออกแบบที่เล่าเรื่องด้วยภาพวาด","AFX-DGD":"นักออกแบบที่ทำให้ภาพขยับ","DGD-IGD":"นักออกแบบประสบการณ์","DEN-DGD":"นักออกแบบที่เล่าเรื่องเก่ง","AFX-DGA":"นักวาดที่ทำให้ภาพมีชีวิต","DGA-IGD":"นักวาดโลกของเกม","DGA-DEN":"ครีเอเตอร์สายวาด","AFX-IGD":"นักสร้างโลกเสมือนจริง","AFX-DEN":"นักเล่าเรื่องด้วยภาพยนตร์","DEN-IGD":"นักสร้างสนามเล่นให้คนมารวมกัน"};
let answers=[],idx=0,scores={},district=[],districtCareer={},selectedDistrictCode=null;
function resetScores(){scores=Object.fromEntries(codes.map(c=>[c,0]));answers.forEach(c=>{if(c)scores[c]++})}
function rank(){return [...codes].sort((a,b)=>scores[b]-scores[a]||codes.indexOf(a)-codes.indexOf(b))}
function show(id){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));$(id).classList.add("active");scrollTo(0,0)}

function cityIllustration(){
 const buildings=[[0,76,116],[38,58,172],[91,66,130],[145,78,204],[213,58,148],[260,74,178],[326,60,132],[370,78,194],[438,58,150],[482,48,174]];
 const cool=["#b8d9e8","#8fc9d1","#a9b9df","#91b7d2","#b8c5e7","#80c4c4","#a8d4df","#8daed0","#b8c8df","#8bc3c6"];
 const gray=["#c7d0d5","#bfcbd0","#cbd1d5","#bcc8ce","#c9d0d4","#b9c7cc","#c8d0d3","#bdc9cf","#cbd2d5","#bdc9ce"];
 const rays=Array.from({length:17},(_,i)=>{const a=(-164+i*19.5)*Math.PI/180,b=a+8*Math.PI/180;const x1=265+Math.cos(a)*700,y1=148+Math.sin(a)*700,x2=265+Math.cos(b)*700,y2=148+Math.sin(b)*700;return `<path d="M265 148 L${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}Z"/>`}).join("");
 const skyline=(palette,stroke)=>buildings.map(([x,w,h],i)=>{const y=246-h,top=x+w*.18,tw=w*.64;let wins="";for(let row=0;row<Math.floor((h-25)/19);row++){for(let col=0;col<Math.max(2,Math.floor(w/17));col++){const wx=x+8+col*15,wy=y+18+row*19;if(wx<x+w-7)wins+=`<rect x="${wx}" y="${wy}" width="6" height="9" rx=".7"/>`;}}return `<g><path d="M${x} 246V${y+12}L${top} ${y}H${top+tw}L${x+w} ${y+12}V246Z" fill="${palette[i]}" stroke="${stroke}" stroke-width="3"/><path d="M${top} ${y}V${y-8}H${top+tw*.55}V${y}" fill="none" stroke="${stroke}" stroke-width="3"/><g fill="#f4f7dc" opacity=".92">${wins}</g></g>`}).join("");
 const scene=(isColor)=>`<rect width="530" height="300" fill="${isColor?'#dcecf3':'#e4e8e9'}"/><g opacity=".96" fill="${isColor?'#8daed0':'#c6cdd1'}">${rays}</g><circle cx="265" cy="148" r="42" fill="${isColor?'#e8f2d9':'#d6dcde'}" opacity=".8"/><path d="M0 248Q135 231 265 247T530 244V300H0Z" fill="${isColor?'#9bc9ca':'#c7d0d2'}"/><g>${skyline(isColor?cool:gray,isColor?'#314e68':'#7e9099')}</g><path d="M0 248Q130 235 265 249T530 246" fill="none" stroke="${isColor?'#456e83':'#8c9ba2'}" stroke-width="4"/><path d="M0 267H530" stroke="${isColor?'#6e9eaa':'#a6b3b8'}" stroke-width="3"/>`;
 return `<svg class="city-art" viewBox="0 0 530 300" role="img" aria-label="เมือง Imagine City กำลังค่อย ๆ ฟื้นคืนสีสัน"><defs><linearGradient id="skyBloom" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#b8d9e8"/><stop offset="1" stop-color="#eaf3f7"/></linearGradient><filter id="softBloom"><feGaussianBlur stdDeviation="12"/></filter></defs><g class="city-gray">${scene(false)}</g><g class="city-color">${scene(true)}</g><g class="city-atmosphere"><circle cx="265" cy="148" r="68" fill="#f4f7d9" opacity=".25" filter="url(#softBloom)"/><path d="M265 26v24M253 38h24M84 75v14M77 82h14M447 66v14M440 73h14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/></g><text x="265" y="288" text-anchor="middle" class="label">IMAGINE CITY · COLOR RESTORATION</text></svg>`;
}
function updateCityProgress(progress){
 const amount=Math.max(0,Math.min(11,progress))/11;
 const quiz=$("quiz");
 if(quiz){
   quiz.style.setProperty("--restore",`${Math.round(5+amount*145)}%`);
   quiz.style.setProperty("--color-opacity",(0.08+amount*.92).toFixed(3));
   quiz.setAttribute("aria-label",`เมือง Imagine City ฟื้นคืนสีสันแล้ว ${Math.round(amount*100)} เปอร์เซ็นต์`);
 }
 const art=$("symbol")?.querySelector(".city-art");
 if(art){
   art.style.setProperty("--restore",`${Math.round(5+amount*145)}%`);
   art.style.setProperty("--color-opacity",(0.08+amount*.92).toFixed(3));
   art.classList.toggle("is-restored",amount>=1);
 }
}
function endingArt(code){return `ending-${code.toLowerCase()}.png`;}
function renderEndingArt(codesToShow){
 const unique=[...new Set(codesToShow)];
 const html=unique.map(c=>`<img src="${endingArt(c)}" alt="ภาพประกอบตอนจบ ${info[c].name}" loading="eager" onerror="this.style.display='none'">`).join("");
 $("rsymbol").innerHTML=html;
 $("finaleArt").innerHTML=html;
 $("finaleArt").setAttribute("aria-label","ภาพประกอบบทสรุป Imagine City");
}

function render(){let s=scenes[idx];$("chapter").textContent=s[0];$("title").textContent=s[1];$("desc").textContent=s[2];$("question").textContent=s[3];if(!$("symbol").querySelector(".city-art"))$("symbol").innerHTML=cityIllustration();updateCityProgress(0);$("num").textContent=String(idx+1).padStart(2,"0");$("bar").style.width=(idx+1)/11*100+"%";$("back").disabled=idx===0;$("options").innerHTML="";[...s[5]].sort(()=>Math.random()-.5).forEach((o,i)=>{let b=document.createElement("button");b.className="option";b.innerHTML=`<span class="letter">${"ABCDE"[i]}</span>${o[0]}`;b.onclick=()=>answer(o[1]);$("options").append(b)});show("quiz");requestAnimationFrame(()=>updateCityProgress(idx+1))}
function answer(code){answers[idx]=code;resetScores();if(idx===2){idx++;renderDistrict();return}if(idx===10){result();return}idx++;render()}
function renderDistrict(){
 resetScores();
 const r=rank();
 district=[r[0]];
 if(scores[r[0]]-scores[r[1]]<=1)district.push(r[1]);
 districtCareer={};
 selectedDistrictCode=null;
 $("districts").innerHTML=district.map((c,i)=>`<button type="button" class="district-option ${i===0?"primary":""}" data-code="${c}"><span class="district-kicker">${i===0?"ตัวเลือกที่ 1":"ตัวเลือกที่ 2"}</span><strong>${i===0?"เลือกกลุ่มตัวเลือก A":"เลือกกลุ่มตัวเลือก B"}</strong><span class="district-hint">กดเพื่อดูตัวเลือกด้านใน 4 แบบ</span></button>`).join("");
 $("jobpanel").hidden=true;
 $("jobpanel").innerHTML="";
 document.querySelectorAll(".district-option").forEach(b=>b.onclick=()=>{
   selectedDistrictCode=b.dataset.code;
   districtCareer={};
   document.querySelectorAll(".district-option").forEach(x=>x.classList.toggle("selected",x===b));
   const jobs=districtJobs[selectedDistrictCode];
   $("jobpanel").hidden=false;
   $("jobpanel").innerHTML=`<p class="eyebrow">CHOOSE ONE OPTION</p><h3>เลือกสิ่งที่คุณสนใจมากที่สุด</h3><div class="jobchoices">${jobs.map((job,j)=>`<button type="button" class="jobpick" data-job="${j}"><span>${"ABCD"[j]}</span>${job[0]}</button>`).join("")}</div>`;
   document.querySelectorAll(".jobpick").forEach(x=>x.onclick=()=>{
     districtCareer[selectedDistrictCode]=Number(x.dataset.job);
     document.querySelectorAll(".jobpick").forEach(y=>y.classList.toggle("selected",y===x));
     $("continue").disabled=false;
   });
   $("continue").disabled=true;
 });
 $("continue").disabled=true;
 show("district");
}
function result(){resetScores();let r=rank(),top=r[0],second=r[1];if(scores[top]===scores[second]){top=answers[10]||top;second=r.find(c=>c!==top)}let pair=[top,second].sort(),isMixed=scores[r[0]]-scores[r[1]]<=1,chosen=isMixed?pair:[top];let primary=info[top];renderEndingArt(chosen);$("rname").textContent=isMixed?(mixed[pair.join("-")]||primary.name):primary.name;$("story").textContent=isMixed?`คุณมีความโดดเด่นจากสองโลกสร้างสรรค์ ทั้ง ${info[pair[0]].name} และ ${info[pair[1]].name} เป็นการผสมผสานทักษะที่ต่อยอดได้หลากหลาย`:primary.story;$("major").textContent=chosen.map(c=>info[c].major).join(" + ");let chosenDistrict=selectedDistrictCode||district[0]||top;let job=(districtJobs[chosenDistrict]||districtJobs[top])[districtCareer[chosenDistrict]??0][1];$("careers").innerHTML=[job,...chosen.flatMap(c=>info[c].careers)].filter((x,i,a)=>a.indexOf(x)===i).slice(0,9).map(x=>`<span>${x}</span>`).join("");$("scorebars").innerHTML=codes.map(c=>`<div class="scoreline"><b>${c}</b><div class="track"><i style="width:${scores[c]/11*100}%;background:${({DGA:"#9fc6df",DGD:"#80c9c4",IGD:"#a9bce0",AFX:"#8eb8ca",DEN:"#a8a9d1"})[c]}"></i></div><span>${scores[c]}</span></div>`).join("");show("result")}
$("start").onclick=()=>{answers=[];idx=0;render()};$("back").onclick=()=>{if(idx>0){idx--;render()}};$("skip").onclick=()=>{answers[idx]=null;resetScores();if(idx===2){idx++;renderDistrict()}else if(idx===10)result();else{idx++;render()}};$("continue").onclick=()=>{if(!selectedDistrictCode||districtCareer[selectedDistrictCode]===undefined){alert("เลือกหนึ่งใน 4 ตัวเลือกก่อนเดินทางต่อ");return}render()};$("toform").onclick=()=>show("formpage");$("formback").onclick=()=>show("result");
const factorList=["ค่าเทอม","ทุนการศึกษา","ชื่อเสียงมหาวิทยาลัย","อาชีพหลังเรียนจบ","ผลงานของรุ่นพี่","การเดินทาง","ความชอบของตัวเอง","ผู้ปกครองสนับสนุน"],expList=["วาดรูป","ออกแบบ","ตัดต่อวิดีโอ","ทำเกม","จัดกิจกรรม","ถ่ายคอนเทนต์","ยังไม่เคยเลย"];
function checks(id,arr,name,max=99){$(id).innerHTML=arr.map(x=>`<label><input type="checkbox" name="${name}" value="${x}">${x}</label>`).join("");$(id).querySelectorAll("input").forEach(el=>el.onchange=()=>{if($(id).querySelectorAll("input:checked").length>max)el.checked=false})}
checks("factors",factorList,"factor",2);checks("experiences",expList,"experience");
$("profile").onsubmit=e=>{e.preventDefault();$("ticketname").textContent=$("rname").textContent;$("ticketmajor").textContent=$("major").textContent;show("finale")};$("restart").onclick=()=>{answers=[];idx=0;district=[];districtCareer={};selectedDistrictCode=null;resetScores();show("intro")};