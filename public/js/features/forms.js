window.SMM.validateField = function(field){
  var input = field.querySelector('input, select, textarea');
  var value = (input.value || '').trim();
  var valid = true;
  if (input.name === 'name') valid = value.length >= 2;
  if (input.name === 'phone') valid = value.length >= 4;
  if (input.name === 'service') valid = value.length > 0;
  if (input.name === 'message') valid = value.length >= 10;
  field.classList.toggle('invalid', !valid);
  return valid;
};
window.SMM.showFormStatus = function(text, type){
  var box = window.SMM.$('[data-success]');
  if (!box) return;
  box.textContent = text;
  box.classList.toggle('is-error', type === 'error');
  box.classList.add('show');
  setTimeout(function(){ box.classList.remove('show'); }, 5200);
};
window.SMM.collectLead = function(form){
  var data = new FormData(form);
  var lead = Object.fromEntries(data.entries());
  lead.page = document.title;
  lead.url = location.href;
  lead.createdAt = new Date().toLocaleString('en-US');
  return lead;
};
window.SMM.sendLead = function(lead){
  return fetch('/api/lead', {
    method:'POST',
    headers:{ 'Content-Type':'application/json' },
    body:JSON.stringify(lead)
  }).then(function(res){
    return res.json().then(function(body){
      if (!res.ok || !body.ok) throw new Error(body.error || 'The request could not be sent');
      return body;
    });
  });
};
window.SMM.bindForm = function(){
  var form = window.SMM.$('[data-form]');
  if (!form) return;
  form.addEventListener('input', function(e){
    var field = e.target.closest('.field');
    if (field) window.SMM.validateField(field);
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var ok = window.SMM.$$('.field', form).map(window.SMM.validateField).every(Boolean);
    if (!ok) return;
    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = 'Sending...';
    window.SMM.sendLead(window.SMM.collectLead(form)).then(function(){
      window.SMM.showFormStatus('Thank you! Your request has been received. A manager will contact you.', 'ok');
      form.reset();
      var note = window.SMM.$('[data-form-note]');
      if (note) note.classList.remove('show');
    }).catch(function(){
      window.SMM.showFormStatus('The request could not be sent. Please try again.', 'error');
    }).finally(function(){
      button.disabled = false;
      button.textContent = 'Submit Request';
    });
  });
};
