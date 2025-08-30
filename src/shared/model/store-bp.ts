import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import { recursiveMerge } from '@/shared/lib/object';

interface State {}
interface Action {
    setState: <T extends keyof State>(key: T, value: State[T]) => void;
    setState2: (value: DeepPartial<State>) => void;
}

const useStateStore = create<State & Action>()(
        persist(
            immer((set, _get) => ({
                setState: (key, value) => set((prev) => ({ ...prev, [key]: value })),
                setState2: (value) => {
                    set((state) => {
                        recursiveMerge(state, value);
                    });
                },
            })),
            { name: 'state-store', storage: createJSONStorage(() => sessionStorage) }
        )
     
);

export { useStateStore };
