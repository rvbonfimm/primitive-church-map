import { create } from 'zustand';

interface MapState {
    viagemSelecionada: number;
    passoAtual: number;
    modoGps: boolean;
    setViagemSelecionada: (index: number) => void;
    setPassoAtual: (passo: number) => void;
    setModoGps: (status: boolean) => void;
    proximoPasso: (totalParadas: number) => void;
    passoAnterior: () => void;
}

export const useMapStore = create<MapState>((set) => ({
    viagemSelecionada: 0,
    passoAtual: 0,
    modoGps: false,

    setViagemSelecionada: (index) => set({ viagemSelecionada: index, passoAtual: 0, modoGps: false }),
    setPassoAtual: (passo) => set({ passoAtual: passo }),
    setModoGps: (status) => set({ modoGps: status }),

    proximoPasso: (totalParadas) => set((state) => ({
        passoAtual: state.passoAtual < totalParadas - 1 ? state.passoAtual + 1 : state.passoAtual
    })),

    passoAnterior: () => set((state) => ({
        passoAtual: state.passoAtual > 0 ? state.passoAtual - 1 : state.passoAtual
    })),
}));