import { create } from 'zustand';

type PhoneMode = 'idle' | 'focus' | 'rewards' | 'stats';

interface AppState {
    phoneMode: PhoneMode;
    setPhoneMode: (mode: PhoneMode) => void;
    scrollProgress: number;
    setScrollProgress: (progress: number) => void;
}

export const useStore = create<AppState>((set) => ({
    phoneMode: 'idle',
    setPhoneMode: (mode) => set({ phoneMode: mode }),
    scrollProgress: 0,
    setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));
