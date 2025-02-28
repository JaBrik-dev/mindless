import { createSlice } from '@reduxjs/toolkit'

interface IInitialState {
    currScreenNum: number
}

const initialState: IInitialState = {
    currScreenNum: 0,
}

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        changeScreen: (state, action: { payload: number }) => {
            state.currScreenNum = action.payload
        },
    },
})

const { reducer, actions } = tasksSlice
export const { changeScreen } = actions

export default reducer
