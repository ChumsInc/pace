import {useContext} from "react";
import DateContext, {type DateContextState} from "@/components/pace-date/DateContext.tsx";

export const usePaceDate = ():DateContextState => {
    const context = useContext(DateContext);
    if (!context) {
        throw new Error("usePaceDate must be used within a DateProvider");
    }
    return context;
}
