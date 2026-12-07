import {createContext} from "react";

export interface ProfileContextState {
    valid: boolean;
    loading: boolean;
    error: string|null;
}

export const ProfileContext = createContext<ProfileContextState | null>(null);
