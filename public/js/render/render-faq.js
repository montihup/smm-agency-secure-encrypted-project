window.SMM.renderFAQ = function(){
  var list = window.SMM_DATA.faq.map(function(item, index){
    return `
      <div class="faq-item reveal ${index === 0 ? "open" : ""}">
        <button class="faq-q" type="button" data-faq>
          <span>${item[0]}</span><b>+</b>
        </button>
        <div class="faq-a">${item[1]}</div>
      </div>`;
  }).join("");
  window.SMM.setHTML("#faq", `
    <div class="container grid grid-2">
      <div class="section-head reveal">
        <span class="eyebrow">FAQ</span>
        <h2>Questions clients usually ask before starting</h2>
        <p class="lead">These answers explain the cooperation format, budget and expected result timeline.</p>
      </div>
      <div class="faq-list">${list}</div>
    </div>`);
};
window.SMM.bindFAQ = function(){
  window.SMM.$$('[data-faq]').forEach(function(button){
    button.addEventListener('click', function(){
      button.closest('.faq-item').classList.toggle('open');
    });
  });
};
