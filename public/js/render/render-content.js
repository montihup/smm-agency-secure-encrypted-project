window.SMM.renderContentPlan = function(){
  var days = window.SMM_DATA.contentDays.map(function(item){
    return `<div class="day reveal"><b>${item.day}</b><h3>${item.title}</h3><p class="text-muted">${item.text}</p></div>`;
  }).join("");
  window.SMM.setHTML("#content-plan", `
    <div class="container">
      <div class="section-head reveal">
        <span class="eyebrow">Content Plan</span>
        <h2>An example of weekly content logic</h2>
        <p class="lead">Content should guide a person from first contact with the brand to trust, request and repeat contact.</p>
      </div>
      <div class="calendar">${days}</div>
    </div>`);
};
window.SMM.renderTeam = function(){
  var cards = window.SMM_DATA.team.map(function(item){
    return `
      <article class="card team-card reveal">
        <div class="avatar">${item[0]}</div>
        <h3>${item[1]}</h3>
        <b class="text-muted">${item[2]}</b>
        <p class="text-muted">${item[3]}</p>
      </article>`;
  }).join("");
  window.SMM.setHTML("#team", `
    <div class="container">
      <div class="section-head reveal"><span class="eyebrow">Team</span><h2>Specialists for key SMM tasks</h2></div>
      <div class="grid grid-4">${cards}</div>
    </div>`);
};
window.SMM.renderTestimonials = function(){
  var cards = window.SMM_DATA.testimonials.map(function(item){
    return `<article class="card quote reveal"><div class="stars">★★★★★</div><p>“${item.text}”</p><b>${item.name}</b></article>`;
  }).join("");
  window.SMM.setHTML("#testimonials", `
    <div class="container"><div class="section-head reveal"><span class="eyebrow">Testimonials</span><h2>What clients value in our work</h2></div><div class="grid grid-3">${cards}</div></div>`);
};
