window.SMM.bindCaseFilters = function(){
  window.SMM.$$('[data-case-filter]').forEach(function(button){
    button.addEventListener('click', function(){
      window.SMM.state.activeCase = button.dataset.caseFilter;
      window.SMM.$$('[data-case-filter]').forEach(function(item){ item.classList.remove('active'); });
      button.classList.add('active');
      window.SMM.$('[data-case-grid]').innerHTML = window.SMM.renderCaseCards();
      window.SMM.bindModalButtons();
      window.SMM.observeReveal();
    });
  });
};
window.SMM.applyPromo = function(){
  var input = window.SMM.$('[data-promo-input]');
  var code = (input && input.value || '').trim().toUpperCase();
  var map = { START10: 10, GROWTH15: 15 };
  window.SMM.state.promo.code = code;
  window.SMM.state.promo.discount = map[code] || 0;
  window.SMM.state.promo.text = code && !map[code] ? 'Promo code not found' : '';
  if (map[code]) window.SMM.state.promo.text = map[code] + '% discount applied';
  window.SMM.updatePricing();
};
window.SMM.bindPricing = function(){
  window.SMM.$$('[data-bill]').forEach(function(button){
    button.addEventListener('click', function(){
      window.SMM.state.billing = button.dataset.bill;
      window.SMM.updatePricing();
    });
  });
  var apply = window.SMM.$('[data-apply-promo]');
  if (apply) apply.addEventListener('click', window.SMM.applyPromo);
  window.SMM.$$('[data-buy-plan]').forEach(function(button){
    button.addEventListener('click', function(){
      var plan = button.dataset.buyPlan;
      window.SMM.state.selectedPlan = plan;
      window.SMM.prefillLead('Buy a Plan', 'I would like to buy the ' + plan + ' plan. Please contact me to discuss the details.', {
        plan: plan,
        source: 'Plan purchase button'
      });
    });
  });
};
window.SMM.bindCookie = function(){
  var button = window.SMM.$('[data-accept-cookie]');
  if (!button) return;
  button.addEventListener('click', function(){
    localStorage.setItem('smm-cookie', 'yes');
    window.SMM.state.cookie = true;
    window.SMM.$('[data-cookie]').classList.remove('show');
  });
};
