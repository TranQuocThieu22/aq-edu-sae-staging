import { create } from "zustand";

interface I {
    userId?: number,
    oldAdress?: string[],

    setUserId?: (id: number) => void
    setOldAddress?: (adress: string[]) => void
}

const useS_Template = create<I>((set, get) => ({
    userId: 0,
    setUserId: (id) => set({ userId: id }),

    setOldAddress: (adress) => {
        set({ oldAdress: adress })
    }
}))