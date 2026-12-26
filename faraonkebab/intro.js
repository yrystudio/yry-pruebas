/* Si ya se vio la animación de entrada en esta visita, no se repite. */
try{if(sessionStorage.getItem('faraon-intro'))document.documentElement.classList.add('ya-visto');}catch(e){}
