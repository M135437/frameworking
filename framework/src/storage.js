export function saveState(key, state) {
    const serializedState = JSON.stringify(state);
    if (serializedState === undefined) {
        throw new TypeError('State must be JSON serializable');
    }

    localStorage.setItem(key, serializedState);
}

export function loadState(key, initialState) {
    try {
        const serializedState = localStorage.getItem(key);

        if (serializedState === null) {
            return initialState;
        }

        return JSON.parse(serializedState);
    } catch {
        return initialState;
    }
}
