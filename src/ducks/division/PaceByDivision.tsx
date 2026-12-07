import {useCallback, useEffect, useRef} from 'react';
import {useAppDispatch} from "@/app/configureStore.ts";
import {loadByDivision} from "./actions";
import {loadBySegment} from "../segment/actions";
import DivisionAlerts from "@/ducks/division/DivisionAlerts.tsx";
import NonRevenueSales from "@/ducks/division/NonRevenueSales.tsx";
import DivisionTable from "@/ducks/division/DivisionTable.tsx";
import type {PaceArgs} from "@/src/types.ts";
import {usePaceDate} from "@/components/pace-date/usePaceDate.ts";
import {useProfile} from "@/components/profile/useProfile.ts";
import {useRefreshCounter} from "@/components/refresh/useRefreshCounter.ts";

export default function PaceByDivision() {
    const dispatch = useAppDispatch();
    const {valid} = useProfile();
    const {getCounter, setUpdated} = useRefreshCounter();
    const {paceYear, paceMonth, isCurrentPace} = usePaceDate();
    const timerRef = useRef<number>(0);

    const loadHandler = useCallback((args: PaceArgs) => {
        dispatch(loadByDivision({...args}));
        dispatch(loadBySegment({...args}));
        setUpdated();
    }, [dispatch, setUpdated]);

    useEffect(() => {
        if (!valid) {
            return;
        }
        loadHandler({
            year: paceYear,
            month: paceMonth,
        });
        timerRef.current = window.setInterval(() => {
            loadHandler({
                year: paceYear,
                month: paceMonth,
                refresh: getCounter()
            });
        }, 10 * 60 * 1000); // 10 minutes
        return () => {
            window.clearInterval(timerRef.current);
        }
    }, [valid, paceYear, paceMonth, isCurrentPace, loadHandler, getCounter]);


    return (
        <div className="mt-5">
            <DivisionAlerts/>
            <DivisionTable/>
            <NonRevenueSales/>
        </div>
    )
}
