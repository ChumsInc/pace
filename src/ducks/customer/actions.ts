import {createAsyncThunk} from "@reduxjs/toolkit";
import type {CustomerPaceResponse, PaceArgs} from "../../types";
import {fetchByCustomer} from "../../api/by-customer";
import type {RootState} from "@/app/configureStore";
import {idleStates} from "@/app/constants.ts";
import {selectCustomerPaceStatus} from "@/ducks/customer/index.ts";

export const loadCustomers = createAsyncThunk<CustomerPaceResponse, PaceArgs>(
    'customers/load',
    async (arg) => {
        const {pace} = await fetchByCustomer(arg.year, arg.month, arg.ARDivisionNo ?? '00', arg.refresh);
        return {
            pace,
            timestamp: new Date().toISOString(),
        }
    },
    {
        condition: (_, {getState}) => {
            const state = getState() as RootState;
            const status = selectCustomerPaceStatus(state);
            return idleStates.includes(status);
        }
    }
)
