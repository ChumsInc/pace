import {fetchJSON} from "@chumsinc/ui-utils";
import type {PaceCustomerRow, PaceResponse} from "chums-types/sales";
import type {ErrorResponse} from "chums-types";
import {isErrorResponse} from "@/src/utils.ts";
import type {CustomerPaceResponse} from "@/src/types.ts";


export async function fetchByCustomer(year: string, month: string, ARDivisionNo: string, refresh?: boolean | number): Promise<CustomerPaceResponse> {
    try {
        const params = new URLSearchParams();
        params.set('year', year);
        params.set('month', month);
        if (refresh) {
            params.set('refresh', String(+refresh))
        }
        const url = `/api/v2/sales/pace/:ARDivisionNo/customers.json?${params.toString()}`
            .replace(':ARDivisionNo', encodeURIComponent(ARDivisionNo));
        const response = await fetchJSON<PaceResponse<PaceCustomerRow> | ErrorResponse | null>(url);
        if (isErrorResponse(response) || !response) {
            return Promise.reject(new Error(response?.error ?? 'Unable to load customer pace'));
        }
        return {
            ...response,
            timestamp: new Date().toISOString()
        }
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchByCustomer()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchByCustomer()", err);
        return Promise.reject(new Error('Error in fetchByCustomer()'));
    }

}

