window.SMM.optionList = function(items, active, name){
  return items.map(function(item){
    var checked = active === item[0] ? 'checked' : '';
    return `<label class="choice"><input type="radio" name="${name}" value="${item[0]}" ${checked}><span>${item[1]}</span></label>`;
  }).join('');
};
window.SMM.getAdvicePlan = function(){
  var a = window.SMM.state.advisor;
  if (a.budget === 'scale' || a.goal === 'brand') return 'Scale';
  if (a.budget === 'growth' || a.goal === 'leads') return 'Growth';
  return 'Start';
};
window.SMM.renderAdvisorResult = function(){
  var plan = window.SMM.getAdvicePlan();
  var text = 'Recommended package: ' + plan + '. It matches your goals, budget and promotion format.';
  var node = window.SMM.$('[data-advisor-result]');
  if (node) node.innerHTML = `<b>${plan}</b><p>${text}</p><button class="btn primary" data-advisor-apply>Buy a Plan</button>`;
};
window.SMM.renderAdvisor = function(){
  var data = window.SMM_DATA.advisor;
  var a = window.SMM.state.advisor;
  window.SMM.setHTML('#advisor', `
    <div class="container grid grid-2">
      <div class="section-head reveal"><span class="eyebrow">Package Advisor</span><h2>Choose a plan in 30 seconds</h2><p class="lead">Select your niche, goal and budget — the site will suggest the most logical package.</p></div>
      <div class="card advisor-card reveal" data-advisor>
        <h3>Mini Brief</h3>
        <p class="text-muted">Answers can be moved directly into the lead form.</p>
        <div><b>Niche</b><div class="choice-grid">${window.SMM.optionList(data.niches, a.niche, 'niche')}</div></div>
        <div><b>Goal</b><div class="choice-grid">${window.SMM.optionList(data.goals, a.goal, 'goal')}</div></div>
        <div><b>Budget</b><div class="choice-grid">${window.SMM.optionList(data.budgets, a.budget, 'budget')}</div></div>
        <div class="advisor-result" data-advisor-result></div>
      </div>
    </div>`);
  window.SMM.renderAdvisorResult();
};
window.SMM.bindAdvisor = function(){
  var root = window.SMM.$('[data-advisor]');
  if (!root) return;
  root.addEventListener('change', function(e){
    if (e.target.name) window.SMM.state.advisor[e.target.name] = e.target.value;
    window.SMM.renderAdvisorResult();
  });
  root.addEventListener('click', function(e){
    if (!e.target.matches('[data-advisor-apply]')) return;
    var plan = window.SMM.getAdvicePlan();
    window.SMM.state.selectedPlan = plan;
    window.SMM.prefillLead('Plan Selection', 'The ' + plan + ' plan looks suitable for me. I would like to receive a consultation and final offer.', { plan: plan, source: 'Package advisor mini brief' });
  });
};
