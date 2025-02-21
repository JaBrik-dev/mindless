import { Box, Button, IconButton } from '@mui/material'

import EmotionsCalendar from '../emotionsCalendar/EmotionsCalendar'
import CalendarComponent from '@features/calendar/ui/calendarComponent/CalendarComponent'
import TasksList from '../tasksList/TasksList'
import { SliderComponent } from '@shared/ui'
import HabitTrackerWidget from '../habitTrackerWidget/HabitTrackerWidget'
import AddButton from '@assets/icons/add-icon.svg?react'

import RightArrow from '@assets/icons/slider-icons/chevron-right.svg?react'

function GeneralPageComponent() {
    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    width: '100%',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                }}
            >
                <IconButton
                    sx={{
                        // position: 'absolute',
                        // left: '20px',
                        // top: '50px',
                        fontSize: '36px',
                    }}
                >
                    <AddButton />
                </IconButton>
                <SliderComponent
                    slides={[
                        <HabitTrackerWidget habitId="1" />,
                        <HabitTrackerWidget habitId="1" />,
                        <HabitTrackerWidget habitId="1" />,
                        <HabitTrackerWidget habitId="1" />,
                    ]}
                />
                <Button
                    variant="contained"
                    sx={{
                        fontSize: '20px !important',
                        minWidth: '36px !important',
                        height: '36px',
                    }}
                    color="secondary"
                    disabled
                >
                    <RightArrow />
                </Button>
            </Box>
            <Button
                sx={{
                    mt: '24px',
                }}
                fullWidth
                color="secondary"
                variant="contained"
            >
                Какое настроение у тебя сейчас?
            </Button>
            <EmotionsCalendar mt={'24px'} />
            <Button
                sx={{
                    mt: '24px',
                }}
                fullWidth
                color="secondary"
                variant="contained"
            >
                Новая задача
            </Button>
            <Box mt={'24px'}>
                <CalendarComponent width={'100%'} isWeeklyCalendar nobg />
            </Box>
            <TasksList mt={'34px'} />
        </>
    )
}

export default GeneralPageComponent
