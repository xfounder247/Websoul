var P="919289269655",$=function(i){return document.getElementById(i)};
function L(t){return"https://wa.me/"+P+"?text="+encodeURIComponent(t)}
var mn=$("mn");$("bg").onclick=function(){mn.classList.toggle("o")};
document.querySelectorAll(".dd>span").forEach(function(e){e.onclick=function(){e.parentNode.classList.toggle("o")}});
mn.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){mn.classList.remove("o")})});
addEventListener("scroll",function(){$("nv").classList.toggle("sc",scrollY>10)},{passive:true});
$("fsub").onclick=function(){var n=$("fn").value.trim(),p=$("fp").value.trim();if(!n||!p){(n?$("fp"):$("fn")).focus();return}
window.open(L("Hello WebSoul! Name: "+n+", Mobile: "+p+", Service: "+$("fs").value+", Budget: "+$("fb2").value+", City: "+$("fc").value+", Project: "+$("fm").value),"_blank")};
function cnt(e){var t=+e.dataset.n,s=null;function f(ts){s=s||ts;var k=Math.min((ts-s)/1400,1);e.textContent=Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
if("IntersectionObserver"in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");e.target.querySelectorAll("[data-n]").forEach(cnt);o.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll(".rv").forEach(function(e){o.observe(e)})}else{document.querySelectorAll(".rv").forEach(function(e){e.classList.add("in")});document.querySelectorAll("[data-n]").forEach(function(e){e.textContent=e.dataset.n})}
