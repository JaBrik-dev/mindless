import {
    fetchMoods,
    fetchMoodHistory,
    trackMood,
    updateMoodRecord,
    deleteMoodRecord
} from '../api'

import { IDefaultInitialSliceState, StateMachineStatuses } from '@shared/model'
import { createSlice } from '@reduxjs/toolkit'
import { getDefaultExtraReducers } from '@shared/lib/reduxSliceHelpers'
import { IMood } from './index'
import IMoodRecord from './IMoodRecord.interface'

interface IMoodsState {
    moods: IDefaultInitialSliceState<IMood[]>,
    moodHistory: IDefaultInitialSliceState<IMoodRecord[]>
}

const initialState: IMoodsState = {
    moods: {
        data: [],
        status: StateMachineStatuses.Idle,
    },
    moodHistory: {
        data: [],
        status: StateMachineStatuses.Idle,
    }
}

const moodsSlice = createSlice({
    name: 'moods',
    initialState,
    reducers: {
        setMoodsStatus: (state, action: { payload: StateMachineStatuses }) => {
            state.moods.status = action.payload
        },
        setMoodHistoryStatus: (state, action: { payload: StateMachineStatuses }) => {
            state.moodHistory.status = action.payload
        }
    },
    extraReducers: (builder) => {
        // Handle mood list fetching
        builder
            .addCase(fetchMoods.pending, (state) => {
                state.moods.status = StateMachineStatuses.Loading
            })
            .addCase(fetchMoods.fulfilled, (state, action) => {
                state.moods.data = action.payload
                state.moods.status = StateMachineStatuses.Success
            })
            .addCase(fetchMoods.rejected, (state) => {
                state.moods.status = StateMachineStatuses.Error
            })
        
        // Handle mood history fetching
        builder
            .addCase(fetchMoodHistory.pending, (state) => {
                state.moodHistory.status = StateMachineStatuses.Loading
            })
            .addCase(fetchMoodHistory.fulfilled, (state, action) => {
                state.moodHistory.data = action.payload
                state.moodHistory.status = StateMachineStatuses.Success
            })
            .addCase(fetchMoodHistory.rejected, (state) => {
                state.moodHistory.status = StateMachineStatuses.Error
            })
        
        // Handle creating a new mood record
        builder.addCase(trackMood.fulfilled, (state, action) => {
            state.moodHistory.data.push(action.payload)
        })
        
        // Handle updating a mood record
        builder.addCase(updateMoodRecord.fulfilled, (state, action) => {
            const updatedRecord = action.payload
            state.moodHistory.data = state.moodHistory.data.map((record) => {
                if (record.id === updatedRecord.id) {
                    return updatedRecord
                }
                return record
            })
        })
        
        // Handle deleting a mood record
        builder.addCase(deleteMoodRecord.fulfilled, (state, action) => {
            const recordId = action.payload
            state.moodHistory.data = state.moodHistory.data.filter(
                (record) => record.id !== recordId
            )
        })
    },
})

const { reducer, actions } = moodsSlice
export const { setMoodsStatus, setMoodHistoryStatus } = actions

export default reducer