import type {Division, DivisionPaceRow, ExpandablePaceRow, PaceState} from "../../types";
import {createEntityAdapter, createSelector, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {loadByDivision} from "./actions";
import {localStorageKeys} from "../../api/preferences";
import {LocalStore} from "@chumsinc/ui-utils";
import {paceReducer, zeroTotal} from "@/src/utils.ts";

const adapter = createEntityAdapter<ExpandablePaceRow, string>({
    selectId: (arg) => arg.ARDivisionNo,
    sortComparer: (a, b) => a.ARDivisionNo.localeCompare(b.ARDivisionNo),
})

const selectors = adapter.getSelectors();


export interface ByDivisionState extends Omit<PaceState<DivisionPaceRow>, 'sort'> {
    expanded: {
        [key: string]: boolean;
    }
}

export const extraState: ByDivisionState = {
    year: null,
    month: null,
    status: 'idle',
    error: null,
    updated: null,
    expanded: {
        ...LocalStore.getItem(localStorageKeys.divisionExpanded, {})
    }
}

const divisionSlice = createSlice({
    name: 'division',
    initialState: adapter.getInitialState(extraState),
    reducers: {
        toggleExpanded: (state, action: PayloadAction<string>) => {
            const expanded = selectors.selectById(state, action.payload).expanded ?? false
            adapter.updateOne(state, {id: action.payload, changes: {expanded: !expanded}});
        },
        toggleAllExpanded: (state, action: PayloadAction<boolean>) => {
            const keys = selectors.selectIds(state);
            keys.forEach(key => adapter.updateOne(state, {id: key, changes: {expanded: action.payload}}));
        },
        dismissError: (state) => {
            state.error = null;
            state.status = 'idle';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadByDivision.pending, (state, action) => {
                if (action.meta.arg.year !== state.year || action.meta.arg.month !== state.month) {
                    adapter.removeAll(state);
                }
                state.year = action.meta.arg.year;
                state.month = action.meta.arg.month;
                state.status = 'loading';
                state.error = null;
            })
            .addCase(loadByDivision.fulfilled, (state, action) => {
                adapter.setAll(state, action.payload.pace);
                state.status = 'fulfilled';
            })
            .addCase(loadByDivision.rejected, (state, action) => {
                state.status = 'rejected';
                state.error = action.error?.message ?? null;
            })
    },
    selectors: {
        selectDivisionStatus: (state) => state.status,
        selectDivisionError: (state) => state.error,
        selectDivisionsLastUpdated: (state) => state.updated,
        selectPaceByDivision: (state) => selectors.selectAll(state),
        selectExpanded: (state) => state.expanded,
    }
})

export default divisionSlice;

export const {toggleExpanded, toggleAllExpanded, dismissError} = divisionSlice.actions;
export const {
    selectDivisionError,
    selectDivisionStatus,
    selectPaceByDivision,
    selectDivisionsLastUpdated,
    selectExpanded
} = divisionSlice.selectors;


export const selectDivisionPaceLoading = createSelector(
    [selectDivisionStatus],
    (fast) => fast === 'loading'
)

export const selectDivisions = createSelector(
    [selectPaceByDivision],
    (pace): Division[] => {
        return pace.map(div => {
            const {ARDivisionNo, ARDivisionDesc} = div;
            return {
                ARDivisionNo,
                ARDivisionDesc
            }
        })
    }
)

export const selectPaceTotal = createSelector(
    [selectPaceByDivision],
    (pace) => {
        return pace
            .filter(row => row.ARDivisionNo !== '10')
            .reduce(paceReducer, zeroTotal);
    }
)

export const selectIsExpanded = createSelector(
    [selectPaceByDivision],
    (pace) => pace.some(row => row.expanded)
)

