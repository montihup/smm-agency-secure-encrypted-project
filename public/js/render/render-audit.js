window.SMM.renderAudit = function(){
  var items = window.SMM_DATA.audit.map(function(item){
    return `
      <div class="audit-item reveal">
        <div><b>${item[0]}</b><p class="text-muted">${item[2]}</p></div>
        <span class="audit-score">${item[1]}/100</span>
      </div>`;
  }).join("");
  var tips = window.SMM_DATA.auditTips.map(function(tip){
    return `<li>${tip}</li>`;
  }).join("");
  window.SMM.setHTML("#audit", `
    <div class="container audit-grid">
      <div class="section-head reveal">
        <span class="eyebrow">Mini Audit</span>
        <h2>A demonstration block for evaluating a brand's SMM state</h2>
        <p class="lead">This block shows that the agency works with diagnosis, not only with post design.</p>
        <ul class="features card">${tips}</ul>
      </div>
      <div class="audit-list">${items}</div>
    </div>`);
};
