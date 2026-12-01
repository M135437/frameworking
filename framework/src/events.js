import { addEventListener } from './dom.js';

export function withEvents(element, handlers) {
    for (const [eventName, handler] of Object.entries(handlers)) {
        addEventListener(element, eventName, handler);
    }

    return element;
}
