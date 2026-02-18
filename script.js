function setGrid() {
    let input = prompt("Enter number of squares on one side, e.g. 64");
    input = parseInt(input);
    const MAX = 100;
    const containerWidth = 500;

    if (isNaN(input) || input > MAX || input < 1) {
        input = MAX;
    }

    let width = containerWidth / input;
    width = width.toString();

    let body = document.querySelector('body');
    let container = document.querySelector('#container');
    container.remove();

    container = document.createElement('div');
    container.setAttribute('id', 'container');

    for (let i = 0; i < input * input; i++) {
        const div = document.createElement('div');
        div.classList.add('pixel');
        div.style.width = width + 'px';
        div.style.height = width + 'px';

        div.addEventListener('mouseenter', (event) => {
            const pixel = event.target;

            const random1 = Math.floor(Math.random() * 256);
            const random2 = Math.floor(Math.random() * 256);
            const random3 = Math.floor(Math.random() * 256);
            pixel.style.backgroundColor = `rgb(${random1}, ${random2}, ${random3})`;

            if (pixel.style.opacity < 1) {
                pixel.style.opacity = Number(pixel.style.opacity) + 0.1;
            }
        })

        container.appendChild(div);
        body.appendChild(container);
    }
}