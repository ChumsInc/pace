import {type ReactNode, startTransition, useCallback, useEffect, useMemo, useRef, useState} from "react";
import {ProfileContext, type ProfileContextState} from "@/components/profile/ProfileContext.tsx";
import {fetchUserValidation} from "@/src/api/user.ts";


export interface ProfileProviderProps {
    children: ReactNode;
}

export default function ProfileProvider({children}: ProfileProviderProps) {
    const [valid, setValid] = useState<boolean>(true);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const intervalRef = useRef<number>(0);
    const updateProfile = useCallback(async () => {
        if (valid) {
            try {
                setLoading(true);
                const res = await fetchUserValidation();
                setValid(res?.valid ?? false);
                setLoading(false);
            } catch (_err: unknown) {
                if (_err instanceof Error) {
                    console.debug("()", _err);
                    setError(_err.message);
                }
                console.debug("()", _err);
                setValid(false);
                setLoading(false);
            }
        }
    }, [valid])

    useEffect(() => {
        startTransition(async () => {
            await updateProfile();
            intervalRef.current = setInterval(updateProfile, 30 * 60 * 1000);
        })
        return () => clearInterval(intervalRef.current);
    }, [updateProfile])

    const state = useMemo<ProfileContextState>(() => ({
        valid,
        loading,
        error,
    }), [valid, loading, error]);

    return (
        <ProfileContext value={state}>
            {children}
        </ProfileContext>
    )
}
