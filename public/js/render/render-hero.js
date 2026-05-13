window.SMM.renderHero = function(){
  window.SMM.setHTML("#hero", `
    <div class="container hero-grid">
      <div class="hero-copy reveal">
        <span class="eyebrow">Full-cycle SMM Agency</span>
        <h1>Social media that works as a <span>sales system</span></h1>
        <p class="lead">We build strategy, content, advertising and analytics for brands that need leads, trust and growth.</p>
        <div class="hero-actions">
          <button class="btn primary" data-consultation-cta data-source="Hero section">Get a Consultation</button>
          <a class="btn soft" href="#cases">View Cases</a>
        </div>
        <div class="cluster">
          <span class="badge">Meta Ads</span><span class="badge">TikTok</span>
          <span class="badge">Instagram</span><span class="badge">LinkedIn</span>
        </div>
      </div>
      <div class="hero-visual reveal">
        <span class="orb one"></span><span class="orb two"></span>
        <div class="dashboard card">
          <div class="between"><b>Growth dashboard</b><span class="badge">Live</span></div>
          <div class="dash-row"><div class="bar"><span style="width:82%"></span></div><b>+82%</b></div>
          <div class="dash-row"><div class="bar"><span style="width:64%"></span></div><b>+64%</b></div>
          <div class="dash-row"><div class="bar"><span style="width:91%"></span></div><b>+91%</b></div>
        </div>
        <div class="phone"><div class="phone-screen">
          <div class="post-img"></div><div class="post-line"></div><div class="post-line"></div>
          <button class="btn primary" data-consultation-cta data-source="Visual block">Book Now</button>
        </div></div>
      </div>
    </div>`);
};
window.SMM.renderMetrics = function(){
  var cards = window.SMM_DATA.metrics.map(function(item){
    return `<article class="metric card reveal"><strong>${item[0]}</strong><span>${item[1]}</span></article>`;
  }).join("");
  window.SMM.setHTML("#metrics", `<div class="container metric-strip">${cards}</div>`);
};
