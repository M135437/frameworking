//the book returns handler function so that we can later remove the event listener using removeEventListener()

export function addEventListener(element, eventName, handler) {
    element.addEventListener(eventName, handler);
    return handler;
}