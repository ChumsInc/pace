import {createSelector} from "@reduxjs/toolkit";
import {selectDivisionStatus} from "@/ducks/division";
import {selectCustomerPaceStatus} from "@/ducks/customer";
import {selectSegmentStatus} from "@/ducks/segment";

export const selectPaceLoading = createSelector(
    [selectDivisionStatus, selectCustomerPaceStatus, selectSegmentStatus],
    (divisionStatus, customerPaceStatus, segmentStatus) => {
        return divisionStatus === 'loading'
            || customerPaceStatus === 'loading'
            || segmentStatus === 'loading'
    }
)
