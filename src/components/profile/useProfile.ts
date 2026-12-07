import {useContext} from "react";
import {ProfileContext} from "@/components/profile/ProfileContext.tsx";

export const useProfile = () => {
    const context = useContext(ProfileContext);
    if (!context) {
        throw new Error("useProfile must be used within a ProfileProvider");
    }
    return context;
}
