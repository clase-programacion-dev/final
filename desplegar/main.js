const btnHamburguesa = document.getElementById('btn-hamburguesa')
const menu = document.getElementById('menu')

btnHamburguesa.addEventListener('click', () => {
    menu.classList.toggle('active')
})

const btn = document.getElementById('btn-hamburguesa');
const icono = document.querySelector('.icono-hamburguesa');
btn.addEventListener('click', function() {
    icono.classList.toggle('girar')
})