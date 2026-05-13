window.SMM.bindMenu = function(){
  var button = window.SMM.$('[data-menu]');
  var nav = window.SMM.$('[data-nav]');
  if (!button || !nav) return;
  button.addEventListener('click', function(){
    nav.classList.toggle('open');
  });
  window.SMM.$$('.nav a').forEach(function(link){
    link.addEventListener('click', function(){ nav.classList.remove('open'); });
  });
  document.addEventListener('click', function(e){
    if (!e.target.closest('.nav-wrap')) nav.classList.remove('open');
  });
};
