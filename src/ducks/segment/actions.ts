import {createAsyncThunk} from "@reduxjs/toolkit";
import type {PaceArgs, SegmentPaceResponse} from "../../types";
import {fetchBySegment} from "../../api/by-segment";
import type {RootState} from "@/app/configureStore";
import {idleStates} from "@/app/constants.ts";
import {selectSegmentsStatus} from "@/ducks/segment-list";

export const loadBySegment = createAsyncThunk<SegmentPaceResponse, PaceArgs>(
    'by-segment/load',
    async (arg) => {
        const {pace} = await fetchBySegment(arg.year, arg.month, arg.ARDivisionNo, arg.refresh);
        return {
            pace,
            timestamp: new Date().toISOString(),
        }
    },
    {
        condition: (_, {getState}) => {
            const state = getState() as RootState;
            const status = selectSegmentsStatus(state);
            return idleStates.includes(status);
        }
    }
)
