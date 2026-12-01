//the book returns handler function so that we can later remove the event listener using removeEventListener()

export function addEventListener(element, eventName, handler) {
    element.addEventListener(eventName, handler);
    return handler;
}

export function append (parent, child) {
    parent.appendChild(child);
}

export function replaceContent(root, element) {
    root.replaceChildren(element);
}

export function clear(root) {
    root.replaceChildren();
}

//goal is to wrap the borwsers native document.createElement() method

export function createElement (tagName) { 
    return document.createElement(tagName);

};export function createText(text) {
    return document.createTextNode(text);
}

export function removeAttribute (element, name) {
element.removeAttribute(name);
}

export function setAttribute (element, name, value) {
element.setAttribute(name, value);
}// native dom element does not have method, but style property, so it goes like this

export function setStyle (element, property,value) {
element.style[property] = value;
}
