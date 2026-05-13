window.SMM.renderContacts = function(){
  window.SMM.setHTML("#contacts", `
    <div class="container contact-grid">
      <div class="section-head reveal">
        <span class="eyebrow">Request</span>
        <h2>Describe your task — we will suggest a promotion format</h2>
        <p class="lead">Leave your contact, choose a service or plan, and a manager will prepare a personalised offer.</p>
      </div>
      <form class="card form reveal" data-form novalidate>
        <div class="success" data-success>Thank you! Your request has been received.</div>
        <div class="form-note" data-form-note></div>
        <input type="hidden" name="plan"><input type="hidden" name="billing">
        <input type="hidden" name="promo"><input type="hidden" name="slot">
        <input type="hidden" name="budget"><input type="hidden" name="source">
        <div class="field"><label>Name</label><input name="name" placeholder="For example, Anna" /><span class="error">Enter your name</span></div>
        <div class="field"><label>Phone or messenger</label><input name="phone" placeholder="Phone, Telegram or another contact" /><span class="error">Enter your contact</span></div>
        <div class="field"><label>Service</label><select name="service"><option value="">Choose a service</option><option>Buy a Plan</option><option>Plan Selection</option><option>Consultation</option><option>SMM Strategy</option><option>Instagram Management</option><option>Targeted Advertising</option><option>Full Package</option></select><span class="error">Choose a service</span></div>
        <div class="field"><label>Briefly describe the task</label><textarea name="message" placeholder="Niche, goals, budget, deadline"></textarea><span class="error">Write at least 10 characters</span></div>
        <button class="btn primary" type="submit">Submit Request</button>
      </form>
    </div>`);
};
window.SMM.renderCookie = function(){
  if (window.SMM.state.cookie) return;
  var cookie = window.SMM.$('[data-cookie]');
  cookie.innerHTML = `<p>We use cookies to improve the website experience.</p><button class="btn primary" data-accept-cookie>Accept</button>`;
  cookie.classList.add('show');
};
