import type {PaceState, SegmentPaceRow} from "../../types";
import {createEntityAdapter, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {loadBySegment} from "./actions";
import {segmentKey} from "@/ducks/segment/utils.ts";
import type {SortProps} from "chums-types";

const adapter = createEntityAdapter<SegmentPaceRow, string>({
    selectId: (arg) => segmentKey(arg),
    sortComparer: (a, b) => segmentKey(a).localeCompare(segmentKey(b))
});

const selectors = adapter.getSelectors();


export type BySegmentState = PaceState<SegmentPaceRow>;

export const initialBySegmentState: BySegmentState = {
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

const segmentSlice = createSlice({
    name: 'segment',
    initialState: adapter.getInitialState(initialBySegmentState),
    reducers: {
        dismissAlert: (state) => {
            state.error = null;
            state.status = 'idle';
        },
        setSort: (state, action: PayloadAction<SortProps<SegmentPaceRow>>) => {
            state.sort = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadBySegment.pending, (state, action) => {
                if (action.meta.arg.year !== state.year || action.meta.arg.month !== state.month) {
                    adapter.removeAll(state);
                }
                state.year = action.meta.arg.year;
                state.month = action.meta.arg.month;
                state.status = 'loading';
            })
            .addCase(loadBySegment.fulfilled, (state, action) => {
                adapter.setMany(state, action.payload.pace);
                state.status = 'fulfilled';
                state.updated = action.payload.timestamp;
            })
            .addCase(loadBySegment.rejected, (state, action) => {
                state.status = 'rejected';
                state.error = action.error?.message ?? null;
            })
    },
    selectors: {
        selectSegmentStatus: (state) => state.status,
        selectSegmentError: (state) => state.error,
        selectSegmentsLastUpdated: (state) => state.updated,
        selectSort: (state) => state.sort,
        selectPace: (state) => selectors.selectAll(state),
    }
});

export default segmentSlice;

export const {dismissAlert, setSort} = segmentSlice.actions;
export const {
    selectSegmentError,
    selectSegmentStatus,
    selectSegmentsLastUpdated,
    selectSort,
    selectPace,
} = segmentSlice.selectors;
