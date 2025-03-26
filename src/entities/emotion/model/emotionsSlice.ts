import {
    fetchEmotions,
    // createEmotion,
    // updateEmotion,
    // deleteEmotion
} from '../api'

import {
    IDefaultInitialSliceState,
    IResponse,
    StateMachineStatuses,
} from '@shared/model'

import { createSlice } from '@reduxjs/toolkit'
import { getDefaultExtraReducers } from '@shared/lib/reduxSliceHelpers'
import { IEmotion } from './index'

const initialState: IDefaultInitialSliceState<IEmotion[]> = {
    data: [],
    status: StateMachineStatuses.Idle,
}

const emotionsSlice = createSlice({
    name: 'emotions',
    initialState,
    reducers: {
        setEmotionsStatus: (
            state,
            action: { payload: StateMachineStatuses }
        ) => {
            state.status = action.payload
        },
    },
    extraReducers: (builder) => {
        getDefaultExtraReducers<
            typeof initialState,
            IResponse<IEmotion[]>,
            typeof fetchEmotions
        >(builder, fetchEmotions)
        // .addCase(createEmotion.fulfilled, (state, action) => {
        //     state.data.push(action.payload)
        // })
        // .addCase(updateEmotion.fulfilled, (state, action) => {
        //     const updatedEmotion = action.payload
        //     state.data = state.data.map((emotion) => {
        //         if (emotion.id === updatedEmotion.id) {
        //             return updatedEmotion
        //         }
        //         return emotion
        //     })
        // })
        // .addCase(deleteEmotion.fulfilled, (state, action) => {
        //     const emotionId = action.payload
        //     state.data = state.data.filter((emotion) => emotion.id !== emotionId)
        // })
    },
})

const { reducer, actions } = emotionsSlice
export const { setEmotionsStatus } = actions

export default reducer
