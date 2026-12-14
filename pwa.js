(()=>{
  window.addEventListener('beforeinstallprompt', e => e.preventDefault());
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(console.warn);
})();
