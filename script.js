const container = document.querySelector('#container');
for(let i = 0; i < 16 * 16; i++) {
    const div = document.createElement('div');
    div.classList.add('pixel');
    div.style.width = '30px';
    div.style.height = '30px';
    container.appendChild(div);

    div.addEventListener('mouseenter', (event) => {
        event.target.style.backgroundColor = 'black';
    })
}