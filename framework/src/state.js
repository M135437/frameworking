export function createStore(initialState) {
    let state = initialState;
    const listeners = new Set();

    function getState() {
        return state;
    }

    function setState(update) {
        const nextState = typeof update === 'function' ? update(state) : update;
        if (Object.is(state, nextState)) return;

        state = nextState;
        for (const listener of [...listeners]) {
            if (listeners.has(listener)) listener(state);
        }
    }

    function subscribe(listener) {
        listeners.add(listener);
        return () => {
            listeners.delete(listener);
        };
    }

    return { getState, setState, subscribe };
}
