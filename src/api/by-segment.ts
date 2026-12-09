import type {LocalPaceResponse} from "../types";
import {fetchJSON} from "@chumsinc/ui-utils";
import type {CustomerTypeCount, PaceResponse, PaceSegmentRow} from "chums-types/sales";
import {isErrorResponse} from "@/src/utils.ts";
import type {ErrorResponse} from "chums-types";


export async function fetchSegments(): Promise<CustomerTypeCount[]> {
    try {
        const response = await fetchJSON<CustomerTypeCount[] | ErrorResponse | null>('/api/v2/sales/customers/customer-types.json');
        if (isErrorResponse(response)) {
            return Promise.reject(new Error(response.error));
        }
        if (!response) {
            return Promise.reject(new Error('Error in fetchSegments()'));
        }
        return response;
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchSegments()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchSegments()", err);
        return Promise.reject(new Error('Error in fetchSegments()'));
    }
}

export async function fetchBySegment(year: string, month: string, ARDivisionNo: string = '%', refresh?: boolean | number): Promise<LocalPaceResponse<PaceSegmentRow>> {
    try {
        const params = new URLSearchParams();
        params.set('year', year);
        params.set('month', month);
        if (ARDivisionNo) {
            params.set('arDivisionNo', ARDivisionNo);
        }
        if (refresh) {
            params.set('refresh', String(+refresh))
        }
        const url = `/api/v2/sales/pace/segments.json?${params.toString()}`;
        const response = await fetchJSON<PaceResponse<PaceSegmentRow>>(url);
        if (isErrorResponse(response) || !response) {
            return Promise.reject(new Error(response?.error ?? 'Unable to load segment pace'));
        }
        return {
            ...response,
            timestamp: new Date().toISOString()
        };

    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchByDivision()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchByDivision()", err);
        return Promise.reject(new Error('Error in fetchByDivision()'));
    }
}
