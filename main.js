let paragrafi = document.querySelectorAll('.paragrafo');
let btnColore = document.querySelector('#colore');
let btnGrassetto = document.querySelector('#grassetto');
let btnMostra = document.querySelector('#mostra');

btnColore.addEventListener('click', () => {
    paragrafi.forEach((paragrafo) => {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        paragrafo.style.color = `rgb(${r}, ${g}, ${b})`;
    });
});

btnGrassetto.addEventListener('click', () => {
    paragrafi.forEach((paragrafo) => {
        paragrafo.style.fontWeight = 'bold';
    });
});

btnMostra.addEventListener('click', () => {
    paragrafi.forEach((paragrafo) => {
        if (paragrafo.style.display == 'none') {
            paragrafo.style.display = 'block';
        } else {
            paragrafo.style.display = 'none';
        }
    });
});
