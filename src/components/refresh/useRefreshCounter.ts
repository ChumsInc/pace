import {useContext} from "react";
import {RefreshContext} from "@/components/refresh/RefreshContext.tsx";

export const useRefreshCounter = () => {
    const context = useContext(RefreshContext);
    if (!context) {
        throw new Error("useRefreshCounter must be used within a RefreshProvider");
    }
    return context;
}
