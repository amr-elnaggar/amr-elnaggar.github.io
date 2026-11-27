(function(){var lb=document.getElementById('lb'),im=lb.querySelector('img'),cap=lb.querySelector('p');
document.querySelectorAll('.shot').forEach(function(b){b.addEventListener('click',function(){im.src=b.dataset.full;cap.textContent=b.dataset.cap;lb.classList.add('open')})});
function c(){lb.classList.remove('open')}lb.addEventListener('click',function(e){if(e.target!==im)c()});document.addEventListener('keydown',function(e){if(e.key==='Escape')c()});
var L=[].slice.call(document.querySelectorAll('.side nav a')),S=L.map(function(a){return document.querySelector(a.getAttribute('href'))});
function s(){var p=window.scrollY+200,cur=0;S.forEach(function(x,i){if(x.offsetTop<=p)cur=i});L.forEach(function(a,i){a.classList.toggle('on',i===cur)})}
window.addEventListener('scroll',s,{passive:true});s()})();
