import {createContext} from "react";

export interface RefreshContextState {
    setUpdated: () => void;
    resetCounter: () => void;
    getCounter: () => number;
}

export const RefreshContext = createContext<RefreshContextState | null>(null);
