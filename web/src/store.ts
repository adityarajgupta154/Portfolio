import { create } from 'zustand'

// Site interaction state: active domain / hovered domain / entered status
interface StoreState {
  active: string | null // currently expanded domain id (null = overview)
  hovered: string | null // hovered domain id
  entered: boolean // whether entered
  setActive: (id: string | null) => void
  setHovered: (id: string | null) => void
  enter: () => void
}

export const useStore = create<StoreState>((set) => ({
  active: null,
  hovered: null,
  entered: false,
  setActive: (id) => set({ active: id }),
  setHovered: (id) => set({ hovered: id }),
  enter: () => set({ entered: true }),
}))

// Dev hook: use __store.getState().setActive('ads') in console
declare global {
  interface Window {
    __store?: typeof useStore
  }
}
if (import.meta.env.DEV) window.__store = useStore
