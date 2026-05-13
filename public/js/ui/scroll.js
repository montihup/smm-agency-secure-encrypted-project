window.SMM.bindScroll = function(){
  var top = window.SMM.$('[data-top]');
  var header = window.SMM.$('[data-header]');
  window.addEventListener('scroll', function(){
    top.classList.toggle('show', window.scrollY > 500);
    header.classList.toggle('scrolled', window.scrollY > 20);
    window.SMM.highlightNav();
  });
  top.addEventListener('click', function(){ window.scrollTo({ top: 0, behavior: 'smooth' }); });
};
window.SMM.highlightNav = function(){
  var links = window.SMM.$$('.nav a');
  var current = '';
  links.forEach(function(link){
    var section = document.querySelector(link.getAttribute('href'));
    if (section && section.offsetTop - 120 <= window.scrollY) current = link.getAttribute('href');
  });
  links.forEach(function(link){ link.classList.toggle('active', link.getAttribute('href') === current); });
};
window.SMM.observeReveal = function(){
  var items = window.SMM.$$('.reveal');
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){ if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: .12 });
  items.forEach(function(item){ observer.observe(item); });
};
