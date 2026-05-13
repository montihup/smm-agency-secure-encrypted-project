window.SMM.openModal = function(type, title){
  var modal = window.SMM.$('[data-modal]');
  var heading = title || 'Free Consultation';
  var text = 'Leave a request through the form and a manager will suggest an SMM format for your budget and goals.';
  if (type === 'case') text = 'This case shows the workflow: audit, strategy, launch, optimisation and performance evaluation.';
  if (type === 'plan') text = 'The package can be adapted: publications, channels, advertising or analytics can be adjusted.';
  if (type === 'calc') text = 'The calculator provides an estimate. The final budget depends on the niche, content, ads and deadlines.';
  modal.innerHTML = `
    <div class="modal-panel" role="dialog" aria-modal="true">
      <div class="modal-head"><h3>${heading}</h3><button class="modal-close" data-close-modal>×</button></div>
      <div class="modal-body"><p>${text}</p></div>
      <div class="modal-actions"><a class="btn primary" href="#contacts" data-close-modal>Go to Request Form</a><button class="btn soft" data-close-modal>Close</button></div>
    </div>`;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lock');
};
window.SMM.closeModal = function(){
  var modal = window.SMM.$('[data-modal]');
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lock');
};
window.SMM.bindModalButtons = function(){
  window.SMM.$$('[data-open-modal]').forEach(function(button){
    button.addEventListener('click', function(){
      window.SMM.openModal(button.dataset.openModal, button.dataset.title);
    });
  });
};
window.SMM.bindModalClose = function(){
  document.addEventListener('click', function(e){
    if (e.target.matches('[data-close-modal]')) window.SMM.closeModal();
    if (e.target.matches('[data-modal]')) window.SMM.closeModal();
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') window.SMM.closeModal();
  });
};
