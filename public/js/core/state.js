window.SMM = window.SMM || {};
window.SMM.state = {
  billing: "month",
  activeCase: "all",
  theme: localStorage.getItem("smm-theme") || "light",
  cookie: localStorage.getItem("smm-cookie") === "yes",
  lead: { name: "", phone: "", service: "", message: "" },
  selectedPlan: "",
  promo: { code: "", discount: 0, text: "" },
  advisor: { niche: "ecommerce", goal: "sales", budget: "growth" },
  booking: { slot: "" },
  calc: { platforms: 2, posts: 12, ads: 300, strategy: true, reels: true }
};
window.SMM_DATA = window.SMM_DATA || {};
