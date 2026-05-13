window.SMM.applyTheme = function(){
  document.body.classList.toggle('dark', window.SMM.state.theme === 'dark');
};
window.SMM.bindTheme = function(){
  var button = window.SMM.$('[data-theme]');
  if (!button) return;
  button.addEventListener('click', function(){
    window.SMM.state.theme = window.SMM.state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('smm-theme', window.SMM.state.theme);
    window.SMM.applyTheme();
  });
  window.SMM.applyTheme();
};
