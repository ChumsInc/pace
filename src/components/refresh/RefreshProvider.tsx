import {type ReactNode, useCallback, useMemo, useRef} from "react";
import {RefreshContext, type RefreshContextState} from "@/components/refresh/RefreshContext.tsx";


export interface RefreshProviderProps {
    children: ReactNode;
}

export default function RefreshProvider({children}: RefreshProviderProps) {
    const counterRef = useRef<number>(0);
    const setUpdated = useCallback(() => {
        counterRef.current += 1;
    }, []);

    const resetCounter = useCallback(() => {
        counterRef.current = 0;
    }, []);

    const getCounter = useCallback(() => {
        return counterRef.current;
    }, []);

    const state = useMemo<RefreshContextState>(() => ({
        getCounter,
        setUpdated,
        resetCounter,
    }), [getCounter, setUpdated, resetCounter]);

    return (
        <RefreshContext value={state}>
            {children}
        </RefreshContext>
    )
}
