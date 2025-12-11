function pad2(num){return num.toString().padStart(2,'0');}

function diffBetweenDates(from,to){const ms=to-from;const totalSeconds=Math.floor(ms/1000);const totalMinutes=Math.floor(totalSeconds/60);const totalHours=Math.floor(totalMinutes/60);const totalDays=Math.floor(totalHours/24);return{days:totalDays,hours:totalHours%24,minutes:totalMinutes%60,seconds:totalSeconds%60};}

const targetInput=document.getElementById('targetDateTime');const calcDiffBtn=document.getElementById('calcDiff');const toNewYearBtn=document.getElementById('toNewYear');const out1=document.getElementById('out1');

if(calcDiffBtn){calcDiffBtn.addEventListener('click',()=>{const now=new Date();if(!targetInput.value){out1.textContent='Спочатку оберіть дату та час.';return;}const targetDate=new Date(targetInput.value);if(targetDate<=now){out1.textContent='Обрана дата вже минула або дорівнює поточній.';return;}const diff=diffBetweenDates(now,targetDate);out1.textContent='До обраної дати залишилось:\n'+`${diff.days} днів, ${diff.hours} годин, ${diff.minutes} хвилин, ${diff.seconds} секунд.`;});}

if(toNewYearBtn){toNewYearBtn.addEventListener('click',()=>{const now=new Date();const nextYear=now.getFullYear()+1;const newYear=new Date(nextYear,0,1,0,0,0);const diff=diffBetweenDates(now,newYear);out1.textContent=`До Нового року (${nextYear}) залишилось:\n`+`${diff.days} днів, ${diff.hours} годин, ${diff.minutes} хвилин, ${diff.seconds} секунд.`;});}

const showNowFormatsBtn=document.getElementById('showNowFormats');const out2=document.getElementById('out2');

if(showNowFormatsBtn){showNowFormatsBtn.addEventListener('click',()=>{const now=new Date();const options={year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'};const ua=now.toLocaleString('uk-UA',options);const us=now.toLocaleString('en-US',options);const de=now.toLocaleString('de-DE',options);const fr=now.toLocaleString('fr-FR',options);out2.textContent='Поточна дата та час у різних локалях:\n'+`uk-UA: ${ua}\n`+`en-US: ${us}\n`+`de-DE: ${de}\n`+`fr-FR: ${fr}`;});}

const yearInput=document.getElementById('yearInput');const findFridaysBtn=document.getElementById('findFridays');const out3=document.getElementById('out3');

if(findFridaysBtn){findFridaysBtn.addEventListener('click',()=>{const year=Number(yearInput.value);if(!year||Number.isNaN(year)){out3.textContent='Введіть коректний рік.';return;}const months=[];const monthNames=['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];for(let month=0;month<12;month++){const date=new Date(year,month,13);if(date.getDay()===5){months.push(monthNames[month]);}}if(!months.length){out3.textContent=`У ${year} році немає п’ятниць 13-го.`;}else{out3.textContent=`У ${year} році п’ятниця 13-го випадає у місяцях:\n`+months.join(', ');}});}

const outInd=document.getElementById('outInd');

const showCustomDateBtn=document.getElementById('showCustomDate');if(showCustomDateBtn){showCustomDateBtn.addEventListener('click',()=>{const d=new Date(2021,1,20,3,12);const str=`Об’єкт Date(2021, 1, 20, 3, 12):\n`+d.toString()+'\n'+'Локальний формат: '+d.toLocaleString('uk-UA');outInd.textContent=str;});}

function getWeekDay(date){const days=['НД','ПН','ВТ','СР','ЧТ','ПТ','СБ'];return days[date.getDay()];}

const showWeekDayBtn=document.getElementById('showWeekDay');const weekDayInput=document.getElementById('weekDayDate');

if(showWeekDayBtn){showWeekDayBtn.addEventListener('click',()=>{if(!weekDayInput.value){outInd.textContent='Оберіть дату для визначення дня тижня.';return;}const date=new Date(weekDayInput.value);const wd=getWeekDay(date);outInd.textContent=`Обрана дата: ${weekDayInput.value}\n`+`День тижня (скорочено): ${wd}`;});}

function getLastDayOfMonth(year,month){const date=new Date(year,month+1,0);return date.getDate();}

const showLastDayBtn=document.getElementById('showLastDay');const lastDayYearInput=document.getElementById('lastDayYear');const lastDayMonthInput=document.getElementById('lastDayMonth');

if(showLastDayBtn){showLastDayBtn.addEventListener('click',()=>{const year=Number(lastDayYearInput.value);const month=Number(lastDayMonthInput.value);if(Number.isNaN(year)||Number.isNaN(month)||month<0||month>11){outInd.textContent='Введіть коректний рік і місяць (0–11).';return;}const lastDay=getLastDayOfMonth(year,month);outInd.textContent=`Останній день місяця для ${year}, місяць ${month} (0–11): ${lastDay}`;});}

function getSecondsToTomorrow(){const now=new Date();const tomorrow=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);const diffMs=tomorrow-now;return Math.round(diffMs/1000);}

const showSecondsToTomorrowBtn=document.getElementById('showSecondsToTomorrow');if(showSecondsToTomorrowBtn){showSecondsToTomorrowBtn.addEventListener('click',()=>{const seconds=getSecondsToTomorrow();outInd.textContent=`До завтрашнього дня (00:00) залишилось приблизно ${seconds} секунд.`;});}

function formatDate(date){const now=new Date();const diffMs=now-date;const diffSec=Math.round(diffMs/1000);const diffMin=Math.round(diffSec/60);if(diffSec<1){return'прямо зараз';}else if(diffSec<60){return`${diffSec} сек. назад`;}else if(diffMin<60){return`${diffMin} хв. назад`;}else{const d=pad2(date.getDate());const m=pad2(date.getMonth()+1);const y=date.getFullYear().toString().slice(-2);const h=pad2(date.getHours());const min=pad2(date.getMinutes());return`${d}.${m}.${y} ${h}:${min}`;}}

const showFormattedDatesBtn=document.getElementById('showFormattedDates');

if(showFormattedDatesBtn){showFormattedDatesBtn.addEventListener('click',()=>{const now=new Date();const oneSecAgo=new Date(now.getTime()-1000);const thirtySecAgo=new Date(now.getTime()-30*1000);const fiveMinAgo=new Date(now.getTime()-5*60*1000);const yesterday=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1,12,0);const outputs=[`Date now: ${formatDate(now)}`,`1 сек. тому: ${formatDate(oneSecAgo)}`,`30 сек. тому: ${formatDate(thirtySecAgo)}`,`5 хв. тому: ${formatDate(fiveMinAgo)}`,`Учора, 12:00: ${formatDate(yesterday)}`];outInd.textContent=outputs.join('\n');});}
