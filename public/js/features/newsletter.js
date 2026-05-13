window.SMM.renderNewsletterBox = function(){
  var footer = window.SMM.$('.footer .container');
  if (!footer) return;
  var box = document.createElement('form');
  box.className = 'newsletter';
  box.setAttribute('data-newsletter', '');
  box.innerHTML = [
    '<input type="email" name="email" placeholder="Email for the SMM checklist" required>',
    '<button class="btn primary" type="submit">Get Checklist</button>',
    '<small data-newsletter-status></small>'
  ].join('');
  footer.appendChild(box);
};
window.SMM.newsletterLead = function(email){
  return {
    name: 'Checklist Subscriber',
    phone: email,
    service: 'Get SMM Checklist',
    message: 'The user submitted an email through the SMM checklist form.',
    source: 'Footer form',
    page: document.title,
    url: location.href,
    createdAt: new Date().toLocaleString('en-US')
  };
};
window.SMM.bindNewsletter = function(){
  var form = window.SMM.$('[data-newsletter]');
  if (!form) return;
  var input = form.querySelector('input');
  var button = form.querySelector('button');
  var status = form.querySelector('[data-newsletter-status]');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'Enter a valid email.';
      status.className = 'is-error';
      return;
    }
    button.disabled = true;
    button.textContent = 'Sending...';
    window.SMM.sendLead(window.SMM.newsletterLead(email)).then(function(){
      status.textContent = 'Done. The manager will receive your request.';
      status.className = 'is-ok';
      input.value = '';
    }).catch(function(){
      status.textContent = 'Could not send. Please try again.';
      status.className = 'is-error';
    }).finally(function(){
      button.disabled = false;
      button.textContent = 'Get Checklist';
    });
  });
};
