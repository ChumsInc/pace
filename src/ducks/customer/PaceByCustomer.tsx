import {startTransition, useCallback, useEffect, useRef} from 'react';
import {useAppDispatch} from "@/app/configureStore";
import {useSelector} from "react-redux";
import {useParams} from "react-router";
import type {PaceArgs} from "../../types";
import {loadCustomers} from "./actions";
import {selectDivisionsLastUpdated} from "@/ducks/division";
import {loadByDivision} from "../division/actions";
import CustomerAlerts from "@/ducks/customer/CustomerAlerts.tsx";
import CustomerPaceTable from "@/ducks/customer/CustomerPaceTable.tsx";
import {usePaceDate} from "@/components/pace-date/usePaceDate.ts";
import {useProfile} from "@/components/profile/useProfile.ts";
import {useRefreshCounter} from "@/components/refresh/useRefreshCounter.ts";


const PaceByCustomer = () => {
    const dispatch = useAppDispatch();
    const {paceYear, paceMonth, isCurrentPace} = usePaceDate();
    const {valid} = useProfile();
    const {setUpdated, getCounter} = useRefreshCounter();
    const {arDivisionNo} = useParams<'arDivisionNo' | 'segment'>();
    const divisionsLoaded = useSelector(selectDivisionsLastUpdated);
    const timer = useRef<number>(0)

    const loadHandler = useCallback((args: PaceArgs) => {
        if (!divisionsLoaded) {
            dispatch(loadByDivision(args));
        }
        dispatch(loadCustomers(args));
        setUpdated();
    }, [dispatch, divisionsLoaded, setUpdated]);

    useEffect(() => {
        startTransition(() => {
            loadHandler({
                ARDivisionNo: arDivisionNo,
                year: paceYear,
                month: paceMonth
            });
        })
    }, [arDivisionNo, paceYear, paceMonth, isCurrentPace, loadHandler])

    useEffect(() => {
        if (!valid) {
            return;
        }
        timer.current = window.setInterval(() => {
            loadHandler({
                year: paceYear,
                month: paceMonth,
                ARDivisionNo: arDivisionNo,
                refresh: getCounter()
            });
        }, 10 * 60 * 1000);
        return () => {
            window.clearInterval(timer.current);
        }
    }, [valid, arDivisionNo, paceYear, paceMonth, isCurrentPace, loadHandler, getCounter]);

    return (
        <div className="mt-5">
            <CustomerAlerts/>
            <CustomerPaceTable/>
        </div>
    )
}

export default PaceByCustomer;
