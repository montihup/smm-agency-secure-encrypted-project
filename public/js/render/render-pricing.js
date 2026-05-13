window.SMM.priceWithPromo = function(price){
  var discount = window.SMM.state.promo.discount || 0;
  return Math.round(price * (100 - discount) / 100);
};
window.SMM.renderPlanCard = function(plan){
  var billing = window.SMM.state.billing;
  var features = plan.features.map(function(item){ return `<li>${item}</li>`; }).join("");
  var note = billing === "quarter" ? " / month, billed quarterly" : " / month";
  var price = window.SMM.priceWithPromo(plan[billing]);
  var old = price < plan[billing] ? `<small class="old-price">${window.SMM.money(plan[billing])}</small>` : "";
  return `
    <article class="card plan-card ${plan.popular ? "popular" : ""} reveal">
      ${plan.popular ? '<span class="badge">Most Popular</span>' : '<span class="badge">Package</span>'}
      <h3>${plan.name}</h3>
      <p class="text-muted">${plan.text}</p>
      <div class="price">${old}${window.SMM.money(price)}<small>${note}</small></div>
      <ul class="features">${features}</ul>
      <button class="btn primary" data-buy-plan="${plan.name}">Buy a Plan</button>
      <button class="btn soft" data-open-modal="plan" data-title="${plan.name}">Package Details</button>
    </article>`;
};
window.SMM.renderPricing = function(){
  var billing = window.SMM.state.billing;
  var cards = window.SMM_DATA.plans.map(window.SMM.renderPlanCard).join("");
  var promo = window.SMM.state.promo;
  window.SMM.setHTML("#pricing", `
    <div class="container">
      <div class="between section-head reveal">
        <div><span class="eyebrow">Pricing</span><h2>Packages for different levels of business needs</h2></div>
        <div class="toggle" data-billing>
          <button class="${billing === "month" ? "active" : ""}" data-bill="month">Monthly</button>
          <button class="${billing === "quarter" ? "active" : ""}" data-bill="quarter">Quarterly</button>
        </div>
      </div>
      <div class="promo-box card reveal">
        <div><b>Promo Code</b><p class="text-muted">Enter START10 or GROWTH15 to recalculate the price.</p></div>
        <div class="promo-actions"><input data-promo-input placeholder="Your promo code" value="${promo.code}"><button class="btn soft" data-apply-promo>Apply</button></div>
        <span class="promo-status">${promo.text}</span>
      </div>
      <div class="grid grid-3" data-plan-grid>${cards}</div>
    </div>`);
};
window.SMM.updatePricing = function(){
  window.SMM.renderPricing();
  window.SMM.bindPricing();
  window.SMM.bindModalButtons();
  window.SMM.observeReveal();
};
