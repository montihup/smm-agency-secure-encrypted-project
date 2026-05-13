window.SMM.$ = function(selector, root){
  return (root || document).querySelector(selector);
};
window.SMM.$$ = function(selector, root){
  return Array.from((root || document).querySelectorAll(selector));
};
window.SMM.money = function(value){
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
};
window.SMM.html = function(strings){
  var values = Array.prototype.slice.call(arguments, 1);
  return strings.reduce(function(result, item, index){
    return result + item + (values[index] || "");
  }, "");
};
window.SMM.setHTML = function(selector, html){
  var node = window.SMM.$(selector);
  if (node) node.innerHTML = html;
};
window.SMM.createTagList = function(tags){
  return tags.map(function(tag){
    return '<span class="badge">' + tag + '</span>';
  }).join("");
};
window.SMM.scrollToId = function(id){
  var node = document.getElementById(id);
  if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
};
