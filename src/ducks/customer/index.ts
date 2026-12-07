import type {PaceState} from "../../types";
import {createEntityAdapter, createSelector, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {loadCustomers} from "./actions";
import {customerKey} from "./utils";
import type {SortProps} from "chums-types";
import {customerPaceSorter} from "@/src/utils.ts";
import type {PaceCustomerRow} from "chums-types/sales";


const adapter = createEntityAdapter<PaceCustomerRow, string>({
    selectId: (arg) => customerKey(arg),
    sortComparer: (a, b) => customerKey(a).localeCompare(customerKey(b))
})
const selectors = adapter.getSelectors();


export type CustomerState = PaceState<PaceCustomerRow>

const extraState: CustomerState = {
    year: null,
    month: null,
    status: 'idle',
    error: null,
    updated: null,
    sort: {
        field: 'PrevOpenOrderTotal',
        ascending: true,
    }
}

const customerSlice = createSlice({
    name: "customer",
    initialState: adapter.getInitialState(extraState),
    reducers: {
        setSort: (state, action: PayloadAction<SortProps<PaceCustomerRow>>) => {
            state.sort = action.payload;
        },
        dismissError: (state) => {
            state.error = null;
            state.status = 'idle';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadCustomers.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(loadCustomers.fulfilled, (state, action) => {
                state.status = 'fulfilled';
                state.error = null;
                adapter.setAll(state, action.payload.pace);
                state.updated = action.payload.timestamp;
            })
            .addCase(loadCustomers.rejected, (state, action) => {
                state.status = 'rejected';
                state.error = action.error?.message ?? null;
            })

    },
    selectors: {
        selectCustomerPaceStatus: (state) => state.status,
        selectCustomerPaceError: (state) => state.error,
        selectCustomersLastUpdated: (state) => state.updated,
        selectSort: (state) => state.sort,
        selectPace: (state) => selectors.selectAll(state),
    }
});

export const {setSort, dismissError} = customerSlice.actions;
export const {
    selectCustomerPaceStatus,
    selectCustomerPaceError,
    selectSort,
    selectCustomersLastUpdated,
    selectPace,
} = customerSlice.selectors;

export const selectCustomerPaceLoading = createSelector(
    [selectCustomerPaceStatus],
    (fast) => fast === 'loading'
)

export const selectSortedPace = createSelector(
    [selectPace, selectSort],
    (pace, sort) => {
        return [...pace].sort(customerPaceSorter(sort))
    }
)

export default customerSlice;
