window.SMM.renderCalculator = function(){
  var c = window.SMM.state.calc;
  window.SMM.setHTML("#calculator", `
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Calculator</span><h2>Estimated SMM support budget</h2>
        <p class="lead">Calculate an approximate monthly budget for SMM promotion and advertising.</p>
      </div>
      <div class="calc-box">
        <div class="card form reveal" data-calc>
          <div class="range-row"><label>Social networks: <b data-platforms>${c.platforms}</b></label><input type="range" min="1" max="4" value="${c.platforms}" data-calc-platforms></div>
          <div class="range-row"><label>Posts per month: <b data-posts>${c.posts}</b></label><input type="range" min="8" max="40" step="4" value="${c.posts}" data-calc-posts></div>
          <div class="range-row"><label>Ad budget: <b data-ads>${c.ads}</b> $</label><input type="range" min="100" max="3000" step="100" value="${c.ads}" data-calc-ads></div>
          <label class="check"><input type="checkbox" data-calc-strategy ${c.strategy ? 'checked' : ''}> Strategy and content pillars</label>
          <label class="check"><input type="checkbox" data-calc-reels ${c.reels ? 'checked' : ''}> Reels scripts</label>
        </div>
        <aside class="card result-card reveal">
          <span class="eyebrow">Estimate</span><div class="result-value" data-calc-result>$0</div>
          <p class="text-muted">This includes team work. The ad budget is shown separately.</p>
          <button class="btn primary" data-calc-apply>Discuss Budget</button>
        </aside>
      </div>
    </div>`);
};
window.SMM.calculateBudget = function(){
  var c = window.SMM.state.calc;
  var base = 260 + c.platforms * 130 + c.posts * 18 + c.ads * 0.12;
  if (c.strategy) base += 180;
  if (c.reels) base += 220;
  return Math.round(base / 10) * 10;
};
window.SMM.updateCalculator = function(){
  var c = window.SMM.state.calc;
  window.SMM.$('[data-platforms]').textContent = c.platforms;
  window.SMM.$('[data-posts]').textContent = c.posts;
  window.SMM.$('[data-ads]').textContent = c.ads;
  window.SMM.$('[data-calc-result]').textContent = window.SMM.money(window.SMM.calculateBudget());
};
window.SMM.bindCalculator = function(){
  var root = window.SMM.$('[data-calc]');
  if (!root) return;
  root.addEventListener('input', function(e){
    var c = window.SMM.state.calc;
    if (e.target.matches('[data-calc-platforms]')) c.platforms = Number(e.target.value);
    if (e.target.matches('[data-calc-posts]')) c.posts = Number(e.target.value);
    if (e.target.matches('[data-calc-ads]')) c.ads = Number(e.target.value);
    if (e.target.matches('[data-calc-strategy]')) c.strategy = e.target.checked;
    if (e.target.matches('[data-calc-reels]')) c.reels = e.target.checked;
    window.SMM.updateCalculator();
  });
  var apply = window.SMM.$('[data-calc-apply]');
  if (apply) apply.addEventListener('click', function(){
    var budget = window.SMM.money(window.SMM.calculateBudget());
    var c = window.SMM.state.calc;
    window.SMM.prefillLead('Consultation', 'I would like to discuss an SMM promotion budget. Estimate: ' + budget + '.', { budget: budget + ' / ' + c.platforms + ' social networks, ' + c.posts + ' posts, ads $' + c.ads, source: 'Budget calculator' });
  });
  window.SMM.updateCalculator();
};
