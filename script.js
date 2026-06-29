(function() {
//Cerrar menú hamburguesa al hacer clic en enlace 
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const collapse = document.querySelector('.nav-bar-collapse');
        if (collapse?.classList.contains('show')) document.querySelector('.navbar-toggler')?.click();
});
});

