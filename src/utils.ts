import Decimal from "decimal.js";
import {customerKey} from "./ducks/customer/utils";
import type {ErrorResponse, SortProps} from "chums-types";
import type {PaceCustomerRow, PaceRow} from 'chums-types/sales'

export function paceReducer(pv: PaceRow, cv: PaceRow):PaceRow {
    return {
        InvoiceTotal: new Decimal(pv.InvoiceTotal).add(cv.InvoiceTotal).toString(),
        PrevOpenOrderTotal: new Decimal(pv.PrevOpenOrderTotal).add(cv.PrevOpenOrderTotal).toString(),
        OpenOrderTotal: new Decimal(pv.OpenOrderTotal).add(cv.OpenOrderTotal).toString(),
        HeldOrderTotal: new Decimal(pv.HeldOrderTotal).add(cv.HeldOrderTotal).toString(),
        Pace: new Decimal(pv.Pace).add(cv.Pace).toString(),
        goal: new Decimal(pv.goal ?? 0).add(cv.goal ?? 0).toString(),
    }
}

export const customerPaceSorter = (sort: SortProps<PaceCustomerRow>) => (a: PaceCustomerRow, b: PaceCustomerRow): number => {
    const {field, ascending} = sort;
    const sortMod = ascending ? 1 : -1;
    switch (field) {
        case 'CustomerNo':
        case 'CustomerName':
            return (
                a[field].toLowerCase() === b[field].toLowerCase()
                    ? (customerKey(a) > customerKey(b) ? 1 : -1)
                    : (a[field].toLowerCase() > b[field].toLowerCase() ? 1 : -1)

            ) * sortMod;
        case 'InvoiceTotal':
        case 'OpenOrderTotal':
        case 'PrevOpenOrderTotal':
        case 'HeldOrderTotal':
        case 'Pace':
            return (
                new Decimal(a[field]).eq(b[field])
                    ? (
                        new Decimal(a.Pace).eq(b.Pace)
                            ? (customerKey(a) > customerKey(b) ? 1 : -1)
                            : (new Decimal(a.Pace).gt(b.Pace) ? 1 : -1)
                    )
                    : (new Decimal(a[field]).gt(b[field]) ? 1 : -1)
            ) * -sortMod;
        default:
            return customerKey(a) > customerKey(b) ? 1 : -1;
    }
}

export const zeroTotal: PaceRow = {
    InvoiceTotal: 0,
    PrevOpenOrderTotal: 0,
    OpenOrderTotal: 0,
    HeldOrderTotal: 0,
    Pace: 0,
    goal: 0,
}

export function isErrorResponse<T = unknown>(arg:T|ErrorResponse|null):arg is ErrorResponse {
    return (arg as ErrorResponse).error !== undefined;
}
