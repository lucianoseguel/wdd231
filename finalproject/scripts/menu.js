
const mainnav = document.querySelector('.navigation')
const hambutton = document.querySelector('#menu');

hambutton.addEventListener('click', () => {
	mainnav.classList.toggle('displayflex');
	hambutton.classList.toggle('show');
});


//Current year function

const current_year = document.getElementById("currentyear");


current_year.textContent = new Date().getFullYear()
