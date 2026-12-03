import { clear, replaceContent } from './dom.js';
import { delegateEvents } from './events.js';
import { createStore } from './state.js';
import { loadState, saveState } from './storage.js';

export function createApp({ initialState, view, storageKey }) {
    const shouldPersist = storageKey !== undefined;
    const startingState = shouldPersist ? loadState(storageKey, initialState) : initialState;
    const store = createStore(startingState);

    if (shouldPersist) {
        store.subscribe((state) => {
            try {
                saveState(storageKey, state);
            } catch (error) {
                console.warn('Could not save application state.', error);
            }
        });
    }

    let dispose;

    function mount(root) {
        unmount();

        function render() {
            replaceContent(root, view(store.getState(), store.setState));
        }

        render();
        const removeEventListeners = delegateEvents(root);
        const unsubscribe = store.subscribe(render);
        dispose = () => {
            unsubscribe();
            removeEventListeners();
            clear(root);
        };
    }

    function unmount() {
        const cleanup = dispose;
        dispose = undefined;
        cleanup?.();
    }

    return { store, mount, unmount };
}
