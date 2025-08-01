import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Store<T> {
    data: T;
    setData: (data: T) => void;
    resetData: () => void;
    setProperty: <K extends keyof T>(key: K, value: T[K]) => void;
}

export function createGenericStore<T>(initialState: T, storageKey: string) {
    return create(persist<Store<T>>((set) => ({
        data: initialState,
        setData: (data: T) => set({ data }),
        resetData: () => set({ data: undefined }),
        setProperty<K extends keyof T>(key: K, value: T[K]) {
            set((state) => ({ data: { ...state.data, [key]: value } }))
        },
    }), {
        name: storageKey
    }));
}