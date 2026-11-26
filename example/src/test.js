import { createElement } from "../../framework/src/dom/createElement.js";
import { append } from '../../framework/src/dom/append.js';
import { createText } from '../../framework/src/dom/createText.js';
import { setAttribute } from '../../framework/src/dom/setAttribute.js';
import { setStyle } from '../../framework/src/dom/setStyle.js';

// 1. Create the elements
const container = createElement('div');
const heading = createElement('h1');
const headingText = createText('Hello Dot.js!');

// 2. Put the text inside the heading
append(heading, headingText);

// 3. Put the heading inside the container
append(container, heading);

// 4. Put the container into the browser document
append(document.body, container);

// 5. Apply styles to the container
setStyle(container, 'backgroundColor', 'lightblue');
setStyle(container, 'padding', '20px');
