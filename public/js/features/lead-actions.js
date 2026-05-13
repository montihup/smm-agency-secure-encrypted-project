window.SMM.getLeadContext = function(){
  var c = window.SMM.state.calc;
  var budget = window.SMM.calculateBudget ? window.SMM.money(window.SMM.calculateBudget()) : '';
  return {
    plan: window.SMM.state.selectedPlan || '',
    billing: window.SMM.state.billing === 'quarter' ? 'Quarter' : 'Month',
    promo: window.SMM.state.promo.code || '',
    slot: window.SMM.state.booking.slot || '',
    budget: budget,
    source: '',
    calcDetails: c.platforms + ' social networks, ' + c.posts + ' posts, ads $' + c.ads
  };
};
window.SMM.setHidden = function(form, values){
  Object.keys(values).forEach(function(key){
    var input = form.elements[key];
    if (input) input.value = values[key] || '';
  });
};
window.SMM.updateFormNote = function(text){
  var note = window.SMM.$('[data-form-note]');
  if (!note) return;
  note.textContent = text;
  note.classList.add('show');
};
window.SMM.prefillLead = function(service, message, extra){
  var form = window.SMM.$('[data-form]');
  if (!form) return;
  var data = Object.assign(window.SMM.getLeadContext(), extra || {});
  form.elements.service.value = service || '';
  form.elements.message.value = message || '';
  window.SMM.setHidden(form, data);
  window.SMM.scrollToId('contacts');
  window.SMM.updateFormNote('Selected details were added to the form. Add your contact details and submit the request.');
};
window.SMM.bindLeadButtons = function(){
  document.addEventListener('click', function(e){
    var button = e.target.closest('[data-consultation-cta]');
    if (!button) return;
    window.SMM.prefillLead('Consultation', 'I would like to get a consultation about SMM promotion.', {
      source: button.dataset.source || 'Consultation button'
    });
  });
};
