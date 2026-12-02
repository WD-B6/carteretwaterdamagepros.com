(function(){
  var t=document.getElementById("menu-toggle"),m=document.getElementById("mobile-menu");
  if(!t||!m)return;
  t.addEventListener("click",function(){
    var open=m.classList.toggle("open");
    t.setAttribute("aria-expanded",open?"true":"false");
    t.textContent=open?"Close":"Menu";
  });
})();
