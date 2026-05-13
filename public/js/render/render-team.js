window.SMM.renderTeamExtra = function(){
  var block = document.createElement("div");
  block.className = "container";
  block.innerHTML = "";
};
window.SMM.teamSkills = [
  "strategy",
  "copywriting",
  "design",
  "targeting",
  "analytics",
  "moderation"
];
window.SMM.renderSkillLine = function(){
  return window.SMM.teamSkills.map(function(skill){
    return '<span class="badge">' + skill + '</span>';
  }).join("");
};
