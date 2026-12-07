import dayjs from "dayjs";
import relativeTime from 'dayjs/plugin/relativeTime';
import {useAppSelector} from "@/app/configureStore.ts";
import {selectUpdated} from "@/ducks/app";
import {startTransition, useEffect, useRef, useState} from "react";

dayjs.extend(relativeTime);

const PaceAsOfDate = () => {
    const updated = useAppSelector(selectUpdated);
    const [lastUpdated, setLastUpdated] = useState<string | null>(dayjs(updated).fromNow());
    const intervalRef = useRef<number>(0);

    useEffect(() => {
        startTransition(() => {
            setLastUpdated(dayjs(updated).fromNow());
            intervalRef.current = window.setInterval(() => {
                setLastUpdated(dayjs(updated).fromNow())
            }, 30 * 1000);
        })
        return () => {
            window.clearInterval(intervalRef.current)
        }
    }, [updated])

    if (!updated) {
        return null;
    }
    return (
        <div>
            <span className="me-3 text-secondary"> Last Updated:</span>
            <span>{lastUpdated ?? 'unknown'}</span>
        </div>
    )
}

export default PaceAsOfDate;
