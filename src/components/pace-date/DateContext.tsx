import {createContext} from "react";

export interface DateContextState {
    currentYear: string;
    currentMonth: string;
    paceYear: string;
    paceMonth: string;
    setPaceYear: (year?: string | null) => void;
    setPaceMonth: (month?: string | null) => void;
    isCurrentPace: () => boolean;
}

const DateContext = createContext<DateContextState | null>(null);
export default DateContext;
