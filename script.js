function setGrid() {
    let input = prompt("Enter number of squares on one side, e.g. 64");
    input = parseInt(input);
    const MAX = 100;
    const containerWidth = 500;

    if(isNaN(input) || input > MAX || input < 1) {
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
            event.target.style.backgroundColor = 'black';
        })

        container.appendChild(div);
        body.appendChild(container);
    }
}