import {createSlice} from "@reduxjs/toolkit";
import {loadByDivision} from "@/ducks/division/actions.ts";
import {loadCustomers} from "@/ducks/customer/actions.ts";
import {loadBySegment} from "@/ducks/segment/actions.ts";

export interface AppState {
    updated: null | string;
}

export const initialAppState: AppState = {
    updated: null,
}

const appSlice = createSlice({
    name: 'app',
    initialState: initialAppState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadByDivision.fulfilled, (state, action) => {
                state.updated = action.payload.timestamp;
            })
            .addCase(loadCustomers.fulfilled, (state, action) => {
                state.updated = action.payload.timestamp;
            })
            .addCase(loadBySegment.fulfilled, (state, action) => {
                state.updated = action.payload.timestamp;
            })
    },
    selectors: {
        selectUpdated: (state) => state.updated,
    }
})

export const {selectUpdated} = appSlice.selectors;

export default appSlice;
