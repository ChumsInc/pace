import type {DivisionPaceResponse} from "../types";
import {fetchJSON} from "@chumsinc/ui-utils";
import type {PaceDivisionRow} from "chums-types/sales";
import type {ErrorResponse} from "chums-types";
import {isErrorResponse} from "@/src/utils.ts";

export async function fetchByDivision(year: string, month: string, refresh?: boolean | number): Promise<DivisionPaceResponse> {
    try {
        const params = new URLSearchParams();
        params.set('year', year);
        params.set('month', month);
        if (refresh) {
            params.set('refresh', `${refresh ?? 1}`)
        }
        const url = `/api/v2/sales/pace.json?${params.toString()}`;
        const response = await fetchJSON<{ pace: PaceDivisionRow[] } | ErrorResponse>(url);
        if (isErrorResponse(response) || !response) {
            return Promise.reject(new Error(response?.error ?? 'Unable to load division pace'));
        }
        return {
            pace: response.pace ?? [],
            timestamp: new Date().toISOString()
        }
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchByDivision()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchByDivision()", err);
        return Promise.reject(new Error('Error in fetchByDivision()'));
    }
}
