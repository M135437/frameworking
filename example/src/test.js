import { createElement } from "../../framework/src/dom/createElement.js";
import { append } from '../../framework/src/dom/append.js';
import { createText } from '../../framework/src/dom/createText.js';
import { setAttribute } from '../../framework/src/dom/setAttribute.js';
import { setStyle } from '../../framework/src/dom/setStyle.js';
import { addEventListener } from '../../framework/src/dom/addEventListener.js';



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