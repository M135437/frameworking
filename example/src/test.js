import {
    createElement,
    createText,
    append,
    setAttribute,
    removeAttribute,
    setStyle,
    addEventListener
} from '../../framework/src/dom.js';


// Create the container
const container = createElement('div');
append(document.body, container);

// Create a button
const button = createElement('button');
const buttonText = createText('Click me!');

append(button, buttonText);
append(container, button);

// Define the event handler
function handleClick() {
    console.log('Button was clicked!');
}

// Register the event handler
addEventListener(button, 'click', handleClick);