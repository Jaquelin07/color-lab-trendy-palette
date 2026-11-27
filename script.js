const buttons = document.querySelectorAll('.palette-option');
const generateButton = document.querySelector('#generate-button');
const container = document.querySelector('#palette-container');

let selectedSize = 6; 

buttons.forEach(function(button) {

button.addEventListener('click', function() {
    selectedSize = parseInt(button.dataset.size);
 });
});


generateButton.addEventListener('click', function()  {  
container.innerHTML = '';

    for (let i = 0; i < selectedSize; i++) {
        const circle = document.createElement('div');
        const colorCode = document.createElement('p');
        const colorItem = document.createElement('div');
        colorItem.className = 'color-item';
        colorCode.className = 'hex-code';
       
        circle.className = 'color-circle';

        circle.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
        const color = circle.style.backgroundColor;
        const values = color.match(/\d+/g).map(Number);
colorCode.textContent = rgbToHex(values[0], values[1], values[2]);

        colorItem.appendChild(circle);
colorItem.appendChild(colorCode);

container.appendChild(colorItem);

     
    }
});
   function toHex(number) {
    return number.toString(16).padStart(2, '0');
}

function rgbToHex(r, g, b) {
    return "#" + toHex(r) + toHex(g) + toHex(b);
}
