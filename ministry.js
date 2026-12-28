
const meetingURL="https://meet.google.com/hyo-sked-xxa";
const studies=[]; // {date:"YYYY-MM-DD",title:"",summary:"",url:"",type:"video" | "audio" | "link"}
if(document.querySelector("#meeting")){const link=document.querySelector('#meeting');link.href=meetingURL;link.textContent="Join Google Meet ↗"}
if(document.querySelector('#empty'))document.querySelector('#empty').hidden=studies.length>0;
if(document.querySelector("#archive"))for(const study of studies.sort((a,b)=>b.date.localeCompare(a.date))){
 const card=document.createElement('article');card.className='card';
 function add(tag,value){const node=document.createElement(tag);node.textContent=value;card.append(node);return node}
 const date=add('time',new Date(study.date+'T19:30:00-04:00').toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'America/Barbados'}));date.dateTime=study.date;date.className='label';
 add('h3',study.title);add('p',study.summary);
 if(['video','audio'].includes(study.type)){const media=add(study.type,'');media.controls=true;media.preload='metadata';media.src=study.url}
 add('a','Open recording').href=study.url;
 document.querySelector('#archive').append(card);
}

const menu=document.querySelector('#menu'),links=document.querySelector('#links');
menu.addEventListener('click',()=>{const opened=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));

const $=id=>document.getElementById(id);
const zone='America/Barbados';
function nextTuesday(now){
 const d=new Date(now-14400000);
 const start=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+(9-d.getUTCDay())%7,23,30);
 return start<now?start+604800000:start
}
function stamp(ms){return new Date(ms).toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'}
function updateTime(){
 const now=Date.now(), next=nextTuesday(now),total=Math.ceil((next-now)/60000);
 $('count').textContent=[Math.floor(total/1440),Math.floor(total/60)%24,total%60].map((v,i)=>String(v).padStart(2,'0')+['d','h','m'][i]).join('  ');
 $('nextDate').textContent=new Date(next).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:zone});
 $('local').textContent='On your device · '+new Date(next).toLocaleString('en-GB',{weekday:'short',hour:'numeric',minute:'2-digit',hour12:true,timeZoneName:'short'});
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//PCLG Barbados//Bible study//EN','BEGIN:VEVENT','UID:tuesday@bishopjustinmcintosh.github.io','DTSTAMP:'+stamp(now),'DTSTART:'+stamp(next),'RRULE:FREQ=WEEKLY;BYDAY=TU','SUMMARY:Bible study with Bishop Justin McIntosh','URL:'+meetingURL,'DESCRIPTION:Join Google Meet '+meetingURL,'BEGIN:VALARM','TRIGGER:-PT15M','ACTION:DISPLAY','DESCRIPTION:Bible study begins in 15 minutes','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 $('calendar').href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics)
}
if($("calendar")){updateTime();setInterval(updateTime,15000);
$('share').onclick=async()=>{
 const url=meetingURL;
 const text='Join Bishop Justin McIntosh for Bible study every Tuesday at 7:30 pm Barbados time.';
 try{if(navigator.share)await navigator.share({text,url});else{await navigator.clipboard.writeText(text+' '+url);$('feedback').textContent='Invitation copied.'}}
 catch(e){if(e.name!=='AbortError')$('feedback').textContent=text+' '+url}
};
}
if($('search')){$('search').hidden=!studies.length;
$('query').oninput=()=>{
 let count=0;
 const q=$('query').value.trim().toLowerCase();
 [...$('archive').children].forEach((card,i)=>{
 card.hidden=![card.textContent,studies[i].date,studies[i].summary].join(' ').toLowerCase().includes(q);
 if(!card.hidden)count++
 });
 $('results').textContent=count?count+' recording'+(count===1?'':'s'):'No matches. Try another date or topic.'
};
}
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&links.classList.contains('open')){menu.click();menu.focus()}});
const wa='https://wa.me/12462674110';
if($('prayerForm'))$('prayerForm').onsubmit=e=>{
 e.preventDefault();const request=$('request').value.trim();
 if(!request){$('request').focus();return}
 location.href=wa+'?text='+encodeURIComponent('Bishop McIntosh, please pray for me. '+request)
};
if($('giving'))$('giving').onsubmit=e=>{
 e.preventDefault();
 location.href=wa+'?text='+encodeURIComponent('Hello Bishop McIntosh, I would like to give BBD $'+Number($('amount').value).toFixed(2)+' to '+$('recipient').value+'. Please send me the giving instructions.')
};
const today=new Date(Date.now()-14400000),day=Math.floor(today.getTime()/86400000);
if($('verse')){
 const readings=[
 ['Psalm 23:1','The LORD is my shepherd; I shall not want.'],
 ['John 14:18','I will not leave you comfortless: I will come to you.'],
 ['Psalm 56:3','What time I am afraid, I will trust in thee.'],
 ['1 John 4:19','We love him, because he first loved us.'],
 ['Psalm 119:105','Thy word is a lamp unto my feet, and a light unto my path.'],
 ['Matthew 5:9','Blessed are the peacemakers: for they shall be called the children of God.'],
 ['Philippians 4:13','I can do all things through Christ which strengtheneth me.'],
 ['Psalm 118:24','This is the day which the LORD hath made; we will rejoice and be glad in it.'],
 ['1 Thessalonians 5:17','Pray without ceasing.'],
 ['Proverbs 3:5','Trust in the LORD with all thine heart; and lean not unto thine own understanding.'],
 ['Psalm 121:2','My help cometh from the LORD, which made heaven and earth.'],
 ['1 Peter 5:7','Casting all your care upon him; for he careth for you.'],
 ['Psalm 46:1','God is our refuge and strength, a very present help in trouble.'],
 ['Matthew 11:28','Come unto me, all ye that labour and are heavy laden, and I will give you rest.']
 ];
 function daily(){let n=Math.floor((Date.now()-14400000)/86400000),[ref,v]=readings[n%readings.length];$('verse').textContent='“'+v+'”';$('ref').textContent=ref+' · KJV';$('date').textContent=new Date().toLocaleDateString('en-GB',{dateStyle:'full',timeZone:'America/Barbados'})}
 daily();setInterval(daily,30000)
}
if($('days')){
 const year=today.getUTCFullYear(),month=today.getUTCMonth();let offset=0;
 function draw(){
 const first=new Date(Date.UTC(year,month+offset,1));
 $('month').textContent=first.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
 $('days').replaceChildren();$('dates').replaceChildren();
 for(let i=1;i<=new Date(Date.UTC(year,month+offset+1,0)).getUTCDate();i++){
 const d=new Date(Date.UTC(year,month+offset,i)),sun=d.getUTCDay()===0,t=sun||d.getUTCDay()===2;
 const cell=document.createElement(t?'a':'span');cell.textContent=i;
 if(i===1)cell.style.gridColumnStart=first.getUTCDay()+1;
 if(d.getTime()===day*86400000)cell.setAttribute('aria-current','date');
 if(t){
 const title=sun?'Worship at all three churches · 10:30 am':'Bible study · 7:30 pm';
 cell.href=sun?'locations.html':'index.html#services';
 if(sun)cell.style.cssText='background:#e6cb97;color:#142d47';
 cell.setAttribute('aria-label',i+' '+$('month').textContent+' '+title);
 const item=document.createElement('a');item.href=cell.href;
 item.textContent=(sun?'Sun ':'Tue ')+i+' · '+title+' ↗';$('dates').append(item)
 }
 $('days').append(cell)
 }}
 $('prev').onclick=()=>{offset--;draw()};$('next').onclick=()=>{offset++;draw()};$('now').onclick=()=>{offset=0;draw()};draw()
}
if($('photos')){
 const photos=[];
 for(const {src,caption} of photos){const a=document.createElement('a'),img=new Image();img.src=src;img.alt=caption;a.href=src;a.append(img,caption);$('photos').append(a)}
 $('noPhotos').hidden=photos.length>0
}