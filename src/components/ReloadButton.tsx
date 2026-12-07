import {startTransition, useCallback, useEffect, useRef} from 'react';
import {useSelector} from "react-redux";
import {useParams} from "react-router";
import Button from "react-bootstrap/Button";
import {loadCustomers} from "../ducks/customer/actions";
import {useAppDispatch, useAppSelector} from "../app/configureStore";
import {loadByDivision} from "../ducks/division/actions";
import {loadBySegment} from "../ducks/segment/actions";
import {selectIsExpanded} from "@/ducks/division";
import {usePaceDate} from "@/components/pace-date/usePaceDate.ts";
import {useProfile} from "@/components/profile/useProfile.ts";
import {selectPaceLoading} from "@/ducks/common-selectors.ts";

export default function ReloadButton() {
    const dispatch = useAppDispatch();
    const {paceYear, paceMonth, isCurrentPace} = usePaceDate();
    const {valid} = useProfile();
    const params = useParams<'arDivisionNo'>();
    const expanded = useSelector(selectIsExpanded);
    const intervalRef = useRef<number>(0);
    const loading = useAppSelector(selectPaceLoading);

    const reloadHandler = useCallback(() => {
        if (!valid) {
            return;
        }
        dispatch(loadByDivision({year: paceYear, month: paceMonth}));

        if (expanded) {
            dispatch(loadBySegment({year: paceYear, month: paceMonth}))
        }

        if (params.arDivisionNo) {
            dispatch(loadCustomers({year: paceYear, month: paceMonth, ARDivisionNo: params.arDivisionNo}));
        }

    }, [valid, dispatch, paceYear, paceMonth, params.arDivisionNo, expanded])

    useEffect(() => {
        startTransition(() => {
            if (valid && isCurrentPace()) {
                intervalRef.current = window.setInterval(reloadHandler, 15 * 60 * 1000);
            }
        })
        return () => {
            window.clearInterval(intervalRef.current);
        }
    }, [isCurrentPace, valid, loading, reloadHandler]);

    return (
        <Button type="button" disabled={!valid || loading}
                variant="primary"
                onClick={reloadHandler}>
            Reload
        </Button>
    )
}
