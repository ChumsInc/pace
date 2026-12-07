import {createAsyncThunk} from "@reduxjs/toolkit";
import type {DivisionPaceResponse, PaceArgs} from "../../types";
import {fetchByDivision} from "../../api/by-division";
import type {RootState} from "@/app/configureStore";
import {selectDivisionStatus} from "./index";
import {idleStates} from "@/app/constants.ts";

export const loadByDivision = createAsyncThunk<DivisionPaceResponse, PaceArgs>(
    'by-division/load',
    async (arg) => {
        return await fetchByDivision(arg.year, arg.month, arg.refresh);
    },
    {
        condition: (_, {getState}) => {
            const state = getState() as RootState;
            const status = selectDivisionStatus(state);
            return idleStates.includes(status);
        }
    }
)
