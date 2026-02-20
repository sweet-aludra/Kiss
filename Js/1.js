
var escS = window.document.getElementById('escS')
var escN = window.document.getElementById('escN')
const parag = window.document.getElementById('parag')

escS.addEventListener('click', () => {
    if (parag.style.display === 'none') {
        parag.style.display = 'block';
    } else {
        parag.style.display = 'none';
    }
})

escN.addEventListener('click', () => {
    window.close();
})