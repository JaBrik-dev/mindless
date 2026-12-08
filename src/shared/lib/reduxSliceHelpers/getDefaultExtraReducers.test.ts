import { describe, expect, it } from 'vitest'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

import { IDefaultInitialSliceState, IResponse, StateMachineStatuses } from '@shared/model'

import getDefaultExtraReducers from './getDefaultExtraReducers'

type Data = { items: string[] }
type State = IDefaultInitialSliceState<Data>

const fetchData = createAsyncThunk<IResponse<Data>, void>('test/fetch', async () => ({
    status: 'success',
    message: '',
    data: { items: [] },
}))

const initialState: State = {
    data: { items: ['initial'] },
    status: StateMachineStatuses.Idle,
}

const { reducer } = createSlice({
    name: 'test',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        getDefaultExtraReducers(builder, fetchData)
    },
})

describe('getDefaultExtraReducers', () => {
    it('pending → статус Loading, данные не меняются', () => {
        const state = reducer(initialState, fetchData.pending('req'))

        expect(state.status).toBe(StateMachineStatuses.Loading)
        expect(state.data).toEqual(initialState.data)
    })

    it('fulfilled → записывает payload.data и статус Idle', () => {
        const loading = { ...initialState, status: StateMachineStatuses.Loading }
        const payload: IResponse<Data> = { status: 'success', message: 'ok', data: { items: ['a', 'b'] } }

        const state = reducer(loading, fetchData.fulfilled(payload, 'req'))

        expect(state.status).toBe(StateMachineStatuses.Idle)
        expect(state.data).toEqual({ items: ['a', 'b'] })
    })

    it('rejected с объектом в payload → записывает payload и статус Error', () => {
        const errorPayload = { status: 'error', message: 'fail', errors: null }

        const state = reducer(initialState, fetchData.rejected(null, 'req', undefined, errorPayload))

        expect(state.status).toBe(StateMachineStatuses.Error)
        expect(state.data).toEqual(errorPayload)
    })

    it('rejected без payload → данные не меняются, статус Error', () => {
        const state = reducer(initialState, fetchData.rejected(new Error('fail'), 'req'))

        expect(state.status).toBe(StateMachineStatuses.Error)
        expect(state.data).toEqual(initialState.data)
    })
})
