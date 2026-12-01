import { delegateEvents } from './events.js';
import { createStore } from './state.js';

export function createApp({ initialState, view }) {
    const store = createStore(initialState);
    let dispose;

    function mount(root) {
        unmount();

        function render() {
            root.replaceChildren(view(store.getState(), store.setState));
        }

        render();
        const removeEventListeners = delegateEvents(root);
        const unsubscribe = store.subscribe(render);
        dispose = () => {
            unsubscribe();
            removeEventListeners();
            root.replaceChildren();
        };
    }

    function unmount() {
        const cleanup = dispose;
        dispose = undefined;
        cleanup?.();
    }

    return { store, mount, unmount };
}
