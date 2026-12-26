/* Si ya se vio la animación de entrada en esta visita, no se repite. */
try{if(sessionStorage.getItem('lili-intro'))document.documentElement.classList.add('ya-visto');}catch(e){}
