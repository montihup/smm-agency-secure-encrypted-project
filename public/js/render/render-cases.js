window.SMM.renderCaseFilters = function(){
  var buttons = window.SMM_DATA.caseFilters.map(function(filter){
    var active = filter[0] === window.SMM.state.activeCase ? "active" : "";
    return `<button class="pill ${active}" data-case-filter="${filter[0]}">${filter[1]}</button>`;
  }).join("");
  return `<div class="filters">${buttons}</div>`;
};
window.SMM.renderCaseCards = function(){
  var active = window.SMM.state.activeCase;
  return window.SMM_DATA.cases.filter(function(item){
    return active === "all" || item.type === active;
  }).map(function(item){
    var stats = item.stats.map(function(stat){
      return `<div><b>${stat[0]}</b><span>${stat[1]}</span></div>`;
    }).join("");
    return `
      <article class="case-card card reveal">
        <div class="case-cover"><div><span class="badge">${item.subtitle}</span><h3>${item.title}</h3></div></div>
        <div class="case-body">
          <p class="text-muted">${item.text}</p>
          <div class="case-stats">${stats}</div>
          <button class="btn soft" data-open-modal="case" data-title="${item.title}">Details</button>
        </div>
      </article>`;
  }).join("");
};
window.SMM.renderCases = function(){
  window.SMM.setHTML("#cases", `
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Cases</span>
        <h2>Examples where SMM was tied to business outcomes</h2>
        <p class="lead">Filter cases by business type and see how leads, sales and cost per lead changed.</p>
      </div>
      ${window.SMM.renderCaseFilters()}
      <div class="grid grid-3" data-case-grid>${window.SMM.renderCaseCards()}</div>
    </div>`);
};
