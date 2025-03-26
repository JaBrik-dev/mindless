import { ActionReducerMapBuilder, createAsyncThunk } from '@reduxjs/toolkit'

import {
    IDefaultInitialSliceState,
    IResponse,
    StateMachineStatuses,
} from '@shared/model'

function isObject(value: unknown): value is object {
    if ((typeof value === 'object' && value) || Array.isArray(value)) {
        return true
    }

    return false
}

function getDefaultExtraReducers<
    T extends IDefaultInitialSliceState<object>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    G extends IResponse<any>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    S extends ReturnType<typeof createAsyncThunk<G, any>>
>(builder: ActionReducerMapBuilder<T>, fetch: S) {
    return builder
        .addCase(fetch.pending, (state) => {
            state.status = StateMachineStatuses.Loading
        })
        .addCase(fetch.fulfilled, (state, action) => {
            if (isObject(action.payload)) {
                state.data = action.payload.data
            }
            state.status = StateMachineStatuses.Idle
        })
        .addCase(fetch.rejected, (state, action) => {
            if (isObject(action.payload)) {
                state.data = action.payload
            }

            state.status = StateMachineStatuses.Error
        })
}

export default getDefaultExtraReducers
