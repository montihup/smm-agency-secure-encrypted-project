window.SMM.renderIntegrations = function(){
  var cards = window.SMM_DATA.integrations.map(function(item){
    return `
      <article class="card integration-card reveal">
        <span class="integration-logo">${item[0]}</span>
        <div><h3>${item[1]}</h3><p class="text-muted">${item[2]}</p></div>
      </article>`;
  }).join("");
  var kpi = window.SMM_DATA.integrationKpi.map(function(item){
    return `<div><b>${item[0]}</b><span>${item[1]}</span></div>`;
  }).join("");
  window.SMM.setHTML("#integrations", `
    <div class="container grid grid-2">
      <div class="section-head reveal">
        <span class="eyebrow">Integrations</span>
        <h2>The website, ads and requests should work as one system</h2>
        <p class="lead">The website, advertising, CRM, analytics and reporting help track the client journey from first click to purchase.</p>
        <div class="mini-kpi">${kpi}</div>
      </div>
      <div class="grid grid-2">${cards}</div>
    </div>`);
};
