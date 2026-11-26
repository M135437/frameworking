// native dom element does not have method, but style property, so it goes like this

export function setStyle (element, property,value) {
element.style[property] = value;
}