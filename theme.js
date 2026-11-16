(function(){
  var value='light';
  try { value=localStorage.getItem('ceskacan-theme')||'light'; } catch (_) {}
  document.documentElement.dataset.theme=value==='dark'?'dark':'light';
})();
