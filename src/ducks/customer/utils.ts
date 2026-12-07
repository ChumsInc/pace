import type {CustomerFilter, CustomerKey} from "../../types";
import type {PaceCustomerRow} from "chums-types/sales";

export const customerKey = (row: CustomerKey) => `${row.ARDivisionNo}-${row.CustomerNo}`;


export const filterCustomerPace = (rows: PaceCustomerRow[], {arDivisionNo, segment}: CustomerFilter) => {
    return rows
        .filter(row => !arDivisionNo || row.ARDivisionNo === arDivisionNo)
        .filter(row => !segment || row.Segment === segment)

}
