import {createSelector} from "@reduxjs/toolkit";
import {selectDivisionError, selectDivisionStatus} from "@/ducks/division";
import {selectCustomerPaceError, selectCustomerPaceStatus} from "@/ducks/customer";
import {selectSegmentError, selectSegmentStatus} from "@/ducks/segment";

export const selectPaceLoading = createSelector(
    [selectDivisionStatus, selectCustomerPaceStatus, selectSegmentStatus],
    (divisionStatus, customerPaceStatus, segmentStatus) => {
        return divisionStatus === 'loading'
            || customerPaceStatus === 'loading'
            || segmentStatus === 'loading'
    }
)

export const selectPaceErrors = createSelector(
    [selectDivisionError, selectSegmentError, selectCustomerPaceError],
    (divisionError, segmentError, customerPaceError) => {
        const errors:string[] = [];
        if (divisionError) {
            errors.push(`Pace by division: ${divisionError}`);
        }
        if (segmentError) {
            errors.push(`Pace by segment: ${segmentError}`);
        }
        if (customerPaceError) {
            errors.push(`Pace by customer: ${customerPaceError}`);
        }
        return errors.join(';\n');
    }
)
