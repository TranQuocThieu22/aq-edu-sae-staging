import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface StoreState<T> {
    data: T[];
    add: (item: T) => void;
    setState: (items: T[]) => void
    update: (id: keyof T, updatedItem: Partial<T>) => void;
    remove: (id: keyof T, value: T[keyof T]) => void;
    clear: () => void;
    getByField: (field: keyof T, value: T[keyof T]) => T[];
};

export function useS_GenericList<T>(storageKey: string) {
    return create(persist<StoreState<T>>((set, get) => ({
        data: [],
        add: (item: T) => {
            set((state) => ({
                data: [...state.data, item],
            }))
        },
        setState: (items: T[]) => {
            set(() => ({
                data: items,
            }));
        },
        update: (id, updatedItem) => {
            set((state) => ({
                data: state.data.map((item) =>
                    item[id] === updatedItem[id] ? { ...item, ...updatedItem } : item
                ),
            }))
        },
        remove: (id, value) => {
            set((state) => ({
                data: state.data.filter((item) => item[id] !== value),
            }))
        },
        clear: () => {
            set(() => ({ data: [] }))
        },
        getByField: (field, value) => {
            return get().data.filter((item) => item[field] === value)
        },
    }),
        {
            name: storageKey
        }
    ));
};