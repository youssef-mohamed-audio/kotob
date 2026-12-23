
document.addEventListener('keydown', function(e){
  var els = Array.prototype.slice.call(document.querySelectorAll('[tabindex="0"]'));
  if(!els.length) return;
  var i = els.indexOf(document.activeElement);
  if(e.key === 'ArrowDown'){ e.preventDefault(); if(i<0){els[0].focus();} else if(i<els.length-1){els[i+1].focus();} }
  else if(e.key === 'ArrowUp'){ e.preventDefault(); if(i>0){els[i-1].focus();} else if(i<0){els[0].focus();} }
  else if(e.key === 'Home'){ e.preventDefault(); els[0].focus(); }
  else if(e.key === 'End'){ e.preventDefault(); els[els.length-1].focus(); }
  else if(e.key === 'PageDown'){ e.preventDefault(); if(i<0){els[0].focus();} else if(i+10<els.length){els[i+10].focus();} else {els[els.length-1].focus();} }
  else if(e.key === 'PageUp'){ e.preventDefault(); if(i>10){els[i-10].focus();} else {els[0].focus();} }
});
