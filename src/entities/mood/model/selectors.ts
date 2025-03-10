import { createSelector } from '@reduxjs/toolkit'
import { format, isToday } from 'date-fns'

export const getMoodsState = (state: RootState) => state.moods

// Mood list selectors
export const getAllMoods = createSelector(
    getMoodsState,
    (state) => state.moods.data
)

export const getMoodsStatus = createSelector(
    getMoodsState,
    (state) => state.moods.status
)

export const getMoodById = createSelector(
    [getAllMoods, (_: RootState, moodId: string) => moodId],
    (moods, moodId) => moods.find((mood) => mood.id === moodId)
)

// Mood history selectors
export const getMoodHistory = createSelector(
    getMoodsState,
    (state) => state.moodHistory.data
)

export const getMoodHistoryStatus = createSelector(
    getMoodsState,
    (state) => state.moodHistory.status
)

export const getTodayMood = createSelector(
    getMoodHistory,
    (moodHistory) => {
        return moodHistory.find(record => {
            const recordDate = new Date(record.date)
            return isToday(recordDate)
        })
    }
)

export const getMoodsByDate = createSelector(
    [getMoodHistory, (_: RootState, date: Date) => date],
    (moodHistory, date) => {
        const dateString = format(date, 'yyyy-MM-dd')
        return moodHistory.filter(record => {
            return record.date.startsWith(dateString)
        })
    }
)

// Combined selectors
export const getMoodStatsForPeriod = createSelector(
    [getMoodHistory, getAllMoods],
    (moodHistory, moods) => {
        // Count occurrences of each mood
        const moodCounts: Record<string, number> = {}
        
        // Initialize counts for all mood types
        moods.forEach(mood => {
            moodCounts[mood.id] = 0
        })
        
        // Count occurrences
        moodHistory.forEach(record => {
            moodCounts[record.moodId] = (moodCounts[record.moodId] || 0) + 1
        })
        
        const total = moodHistory.length || 1 // Avoid division by zero
        
        // Calculate percentages and create IMoodTrack objects
        return moods.map(mood => ({
            id: mood.id,
            name: mood.name,
            color: mood.color,
            percents: (moodCounts[mood.id] / total) * 100
        }))
    }
)