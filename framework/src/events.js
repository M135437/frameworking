import { addEventListener } from './dom.js';

const delegatedHandlers = new Map([
    ['click', new WeakMap()],
    ['submit', new WeakMap()],
]);
const activeRoots = new WeakSet();

export function withEvents(element, handlers) {
    for (const [eventName, handler] of Object.entries(handlers)) {
        const handlersForEvent = delegatedHandlers.get(eventName);

        if (!handlersForEvent) {
            addEventListener(element, eventName, handler);
        } else if (handler != null) {
            const callbacks = handlersForEvent.get(element) ?? new Set();
            callbacks.add(handler);
            handlersForEvent.set(element, callbacks);
        }
    }

    return element;
}

export function delegateEvents(root) {
    function dispatch(event) {
        if (!root.contains(event.target)) return;

        const path = event.composedPath();
        if (path.find((element) => activeRoots.has(element)) !== root) return;

        const handlersForEvent = delegatedHandlers.get(event.type);

        for (const element of path) {
            const callbacks = handlersForEvent.get(element);
            if (callbacks) {
                for (const callback of [...callbacks]) {
                    if (typeof callback === 'function') {
                        callback.call(element, event, element);
                    } else {
                        callback.handleEvent(event, element);
                    }
                }
            }

            if (element === root || event.cancelBubble) return;
        }
    }

    activeRoots.add(root);
    for (const eventName of delegatedHandlers.keys()) {
        root.addEventListener(eventName, dispatch);
    }

    return () => {
        activeRoots.delete(root);
        for (const eventName of delegatedHandlers.keys()) {
            root.removeEventListener(eventName, dispatch);
        }
    };
}
