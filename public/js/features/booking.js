window.SMM.renderBooking = function(){
  var active = window.SMM.state.booking.slot;
  var slots = window.SMM_DATA.booking.map(function(slot){
    var cls = active === slot ? 'slot active' : 'slot';
    return `<button class="${cls}" data-slot="${slot}">${slot}</button>`;
  }).join('');
  window.SMM.setHTML('#booking', `
    <div class="container grid grid-2">
      <div class="section-head reveal"><span class="eyebrow">Consultation</span><h2>Choose a convenient time to talk</h2><p class="lead">A scheduled consultation helps us understand the task, budget and package faster.</p></div>
      <div class="card booking-card reveal" data-booking>
        <h3>Available Slots</h3>
        <div class="slot-grid">${slots}</div>
        <button class="btn primary" data-booking-apply>Book a Consultation</button>
        <p class="text-muted">The selected time will be added to the request form.</p>
      </div>
    </div>`);
};
window.SMM.fillBookingLead = function(slot, source){
  window.SMM.prefillLead('Consultation', 'I would like to book a consultation. Selected time: ' + slot + '.', {
    slot: slot,
    source: source
  });
};
window.SMM.bindBooking = function(){
  var root = window.SMM.$('[data-booking]');
  if (!root) return;
  root.addEventListener('click', function(e){
    if (e.target.matches('[data-slot]')) {
      var slot = e.target.dataset.slot;
      window.SMM.state.booking.slot = slot;
      window.SMM.renderBooking();
      window.SMM.bindBooking();
      window.SMM.fillBookingLead(slot, 'Consultation slot selection');
    }
    if (e.target.matches('[data-booking-apply]')) {
      var selected = window.SMM.state.booking.slot || 'a convenient time by agreement';
      window.SMM.fillBookingLead(selected, 'Consultation booking button');
    }
  });
};
