import {createAsyncThunk, createEntityAdapter, createSlice} from "@reduxjs/toolkit";
import {fetchSegments} from "../../api/by-segment";
import type {RootState} from "@/app/configureStore";
import type {CustomerTypeCount} from "chums-types/sales";

export interface SegmentsState {
    status: 'idle' | 'loading' | 'rejected';
    error: string | null;
}

const adapter = createEntityAdapter<CustomerTypeCount, string>({
    selectId: (segment) => segment.CustomerType,
    sortComparer: (a, b) => a.CustomerType.localeCompare(b.CustomerType),
});
const selectors = adapter.getSelectors();
export const initialSegmentState: SegmentsState = {
    status: 'idle',
    error: null,
}

const segmentListSlice = createSlice({
    name: 'segments',
    initialState: adapter.getInitialState(initialSegmentState),
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loadSegments.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(loadSegments.fulfilled, (state, action) => {
                state.status = 'idle';
                adapter.setAll(state, action.payload);
            })
            .addCase(loadSegments.rejected, (state, action) => {
                state.status = 'rejected';
                state.error = action.error?.message ?? 'Unexpected error loading segments';
            })

    },
    selectors: {
        selectSegmentsList: (state) => selectors.selectAll(state),
        selectSegmentsStatus: (state) => state.status,
    }
})

export default segmentListSlice;
export const {selectSegmentsList, selectSegmentsStatus} = segmentListSlice.selectors;

export const loadSegments = createAsyncThunk<CustomerTypeCount[], void, { state: RootState }>(
    'segment-list/load',
    async () => {
        return await fetchSegments();
    },
    {
        condition: (_, {getState}) => {
            const state = getState();
            return selectSegmentsStatus(state) === 'idle';
        }
    }
)

