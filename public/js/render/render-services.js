window.SMM.renderServices = function(){
  var items = window.SMM_DATA.services.map(function(service){
    return `
      <article class="card service-card reveal">
        <span class="icon-box">${service.icon}</span>
        <h3>${service.title}</h3>
        <p class="text-muted">${service.text}</p>
        <div class="cluster">${window.SMM.createTagList(service.tags)}</div>
        <button class="btn soft service-cta" data-service-buy="${service.title}">Buy a Plan</button>
      </article>`;
  }).join("");
  window.SMM.setHTML("#services", `
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Services</span>
        <h2>We cover the full SMM cycle — from idea to lead</h2>
        <p class="lead">We do not stop at a pretty feed. Every channel must have a role in the sales funnel.</p>
      </div>
      <div class="grid grid-3">${items}</div>
    </div>`);
};
window.SMM.renderProcess = function(){
  var items = window.SMM_DATA.process.map(function(step){
    return `<div class="timeline-item card reveal"><div><h3>${step[0]}</h3><p class="text-muted">${step[1]}</p></div></div>`;
  }).join("");
  window.SMM.setHTML("#process", `
    <div class="container grid grid-2">
      <div class="section-head reveal">
        <span class="eyebrow">Process</span>
        <h2>We work in stages so the result can be measured</h2>
        <p class="lead">Every stage has a clear output: a document, content, creative, report or tested hypothesis.</p>
      </div>
      <div class="timeline">${items}</div>
    </div>`);
};
window.SMM.bindServiceButtons = function(){
  window.SMM.$$('[data-service-buy]').forEach(function(button){
    button.addEventListener('click', function(){
      var title = button.dataset.serviceBuy;
      window.SMM.prefillLead(title, 'I am interested in the service: ' + title + '. I would like to receive an offer and cooperation terms.', { source: 'Services block' });
    });
  });
};
