import React, {type ReactNode, useCallback, useEffect, useMemo, useRef} from "react";
import DateContext, {type DateContextState} from "@/components/pace-date/DateContext.tsx";
import dayjs from "dayjs";

export interface DateProviderProps {
    children: ReactNode;
}

export default function DateProvider({children}:DateProviderProps) {
    const [currentYear, setCurrentYear] = React.useState<string>(dayjs().format('YYYY'));
    const [currentMonth, setCurrentMonth] = React.useState<string>(dayjs().format('MM'));
    const [paceYear, setPaceYear] = React.useState<string>(dayjs().format('YYYY'));
    const [paceMonth, setPaceMonth] = React.useState<string>(dayjs().format('MM'));
    const intervalRef = useRef<number>(0);

    useEffect(() => {
        intervalRef.current = window.setInterval(() => {
            setCurrentYear(dayjs().format('YYYY'));
            setCurrentMonth(dayjs().format('MM'));
        }, 15 * 60 * 1000);
        return () => {
            window.clearInterval(intervalRef.current);
        }
    }, [])

    const handleYearChange = useCallback((value?:string|null) => {
        setPaceYear(value ?? dayjs().format('YYYY'));
    }, [])

    const handleMonthChange = useCallback((value?:string|null) => {
        setPaceMonth(value ?? dayjs().format('MM'));
    }, []);

    const isCurrentPace = useCallback(() => {
        return paceYear === currentYear && paceMonth === currentMonth;
    }, [currentMonth, currentYear, paceMonth, paceYear])

    const dateContext:DateContextState = useMemo(() => {
        return {
            currentYear,
            currentMonth,
            paceYear,
            paceMonth,
            setPaceYear: handleYearChange,
            setPaceMonth: handleMonthChange,
            isCurrentPace
        }
    }, [currentYear, currentMonth, paceYear, paceMonth, handleYearChange, handleMonthChange, isCurrentPace]);

    return (
        <DateContext value={dateContext}>
            {children}
        </DateContext>
    );
}
