// Keep whole topic links within three rows and reserve room for an ellipsis.
(function () {
  'use strict';
  var groups=Array.from(document.querySelectorAll('.discovery-tags-limited'));
  if(!groups.length)return;
  function limit(group){
    if(!group.getBoundingClientRect().width)return;
    var links=Array.from(group.querySelectorAll('a'));
    var more=group.querySelector('.discovery-tags-more');
    if(!more)return;
    links.forEach(function(link){link.hidden=false;});more.hidden=true;
    var rows=[];
    links.forEach(function(link){if(rows.indexOf(link.offsetTop)<0)rows.push(link.offsetTop);});
    if(rows.length<=3)return;
    var third=rows[2];
    var tops=links.map(function(link){return link.offsetTop;});
    links.forEach(function(link,index){if(tops[index]>third)link.hidden=true;});
    more.hidden=false;
    var visible=links.filter(function(link){return !link.hidden;});
    while(more.offsetTop>third&&visible.length)visible.pop().hidden=true;
  }
  function all(){groups.forEach(limit);}
  all();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(all);
  if(window.ResizeObserver){
    var widths=new WeakMap();
    var observer=new ResizeObserver(function(entries){entries.forEach(function(entry){
      var width=entry.contentRect.width;
      if(width&&widths.get(entry.target)!==width){widths.set(entry.target,width);limit(entry.target);}
    });});
    groups.forEach(function(group){observer.observe(group);});
  }else window.addEventListener('resize',all);
})();
