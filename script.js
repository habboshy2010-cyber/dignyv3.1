// فلوس و XP
let money = 0;
let xp = 0;

const moneyText =
document.getElementById("money");

const xpText =
document.getElementById("xp");

const inventory =
document.getElementById(
"inventory-list"
);

const message =
document.getElementById(
"message"
);


// إشعار
function showToast(text){

message.innerText = text;

message.style.top = "20px";

setTimeout(()=>{

message.style.top = "-100px";

},2500);

}


// تحديث
function updateUI(){

moneyText.innerText =
money.toLocaleString();

xpText.innerText =
xp.toLocaleString();

}


// الأقسام
function showSection(id){

const sections =
document.querySelectorAll(
".content-section"
);

sections.forEach(section=>{

section.classList.remove(
"active-section"
);

});

document.getElementById(id)
.classList.add(
"active-section"
);


// إصلاح الخريطة
if(id === "map-section"){

setTimeout(()=>{

map.invalidateSize();

},300);

}

}


// المهام
const tasks = [

{
question:"ما ناتج 7 + 8 ؟",
answer:"15",
reward:25000,
xp:10
},

{
question:"ما عاصمة العراق ؟",
answer:"بغداد",
reward:45000,
xp:20
},

{
question:"كم عدد أشهر السنة ؟",
answer:"12",
reward:20000,
xp:10
},

{
question:"ما ناتج 12 × 9 ؟",
answer:"108",
reward:35000,
xp:15
},

{
question:"ما ناتج 81 ÷ 9 ؟",
answer:"9",
reward:25000,
xp:10
},

{
question:"ما ناتج 25 + 75 ؟",
answer:"100",
reward:30000,
xp:15
},

{
question:"كم عدد أيام الأسبوع ؟",
answer:"7",
reward:25000,
xp:10
}

];

const taskQuestion =
document.getElementById(
"task-question"
);

const taskInput =
document.getElementById(
"task-input"
);

const taskBtn =
document.getElementById(
"task-btn"
);

let currentTask;

let usedQuestions = [];


// سؤال جديد
function newTask(){

let available =
tasks.filter(task =>
!usedQuestions.includes(
task.question
)
);

if(available.length === 0){

usedQuestions = [];

available = tasks;

}

currentTask =
available[
Math.floor(
Math.random() *
available.length
)
];

usedQuestions.push(
currentTask.question
);

if(usedQuestions.length > 4){

usedQuestions.shift();

}

taskQuestion.innerText =
currentTask.question;

taskInput.value = "";

}

newTask();


// تحقق
taskBtn.onclick = ()=>{

const ans =
taskInput.value.trim();

if(ans ==
currentTask.answer){

money +=
currentTask.reward;

xp +=
currentTask.xp;

updateUI();

showToast(
`ربحت ${currentTask.reward} IQD 🎉`
);

}else{

showToast(
"غلط ❌"
);

}

newTask();

};


// الأسلحة
const prices = [
100000,
125000,
350000
];

const names = [
"نص اخمص",
"M4",
"ميمي"
];

const cards =
document.querySelectorAll(
".weapon-card"
);

cards.forEach((card,index)=>{

const openBtn =
card.querySelector(".open-btn");

const page =
card.querySelector(".weapon-page");

const plus =
card.querySelector(".plus");

const minus =
card.querySelector(".minus");

const countText =
card.querySelector(".count");

const totalPrice =
card.querySelector(".total-price");

const buyBtn =
card.querySelector(".buy-btn");

let count = 0;


// تحديث السعر
function updatePrice(){

const total =
count * prices[index];

totalPrice.innerText =
`${total.toLocaleString()} IQD`;

}


// فتح
openBtn.onclick = ()=>{

page.style.display =
page.style.display === "block"
? "none"
: "block";

};


// زيادة
plus.onclick = ()=>{

count++;

countText.innerText =
count;

updatePrice();

};


// نقصان
minus.onclick = ()=>{

if(count > 0){

count--;

countText.innerText =
count;

updatePrice();

}

};


// شراء
buyBtn.onclick = ()=>{

const total =
count * prices[index];

if(count <= 0){

showToast("حدد الكمية");

return;

}

if(money >= total){

money -= total;

xp += 30;

updateUI();

showToast("تم الشراء ✅");

const item =
document.createElement("div");

item.className =
"inventory-item";

item.innerText =
`${names[index]} × ${count}`;

inventory.appendChild(item);

}else{

showToast(
"فلوسك غير كافية 💸"
);

}

};

});


// لعبة التخمين
const guessBtn =
document.getElementById(
"guess-btn"
);

guessBtn.onclick = ()=>{

const random =
Math.floor(
Math.random() * 15
) + 1;

const userGuess =
parseInt(
document.getElementById(
"guess-input"
).value
);

if(userGuess === random){

money += 100000;

xp += 40;

updateUI();

showToast("فزت 🎉");

}else{

showToast(
`خسرت 😢 الرقم كان ${random}`
);

}

};


// =====================
// الخريطة الجديدة
// =====================

const map = L.map('map',{

zoomControl:true,

attributionControl:false

}).setView(
[33.3152,44.3661],
5
);


// طبقة الخريطة
L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
maxZoom:19
}
).addTo(map);


// تحديد أماكن
map.on('click',function(e){

L.circleMarker(
e.latlng,
{
radius:10,

fillColor:"#ff9800",

color:"#fff",

weight:3,

fillOpacity:1
}
).addTo(map);

showToast(
"تم تحديد الموقع 📍"
);

});


// إصلاح تلقائي
window.addEventListener(
"load",
()=>{

setTimeout(()=>{

map.invalidateSize();

},500);

}
);