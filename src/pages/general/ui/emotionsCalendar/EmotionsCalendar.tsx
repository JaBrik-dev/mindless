import { IEmotionListProps } from '@widgets/emotionsList/model'
import { EmotionsListComponent } from '@widgets/emotionsList/ui'

const emotions = [
    {
        id: '1',
        label: 'Пн',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        id: '2',
        label: 'Вт',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        id: '3',
        label: 'Ср',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        id: '4',
        label: 'Чт',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        id: '5',
        label: 'Пт',
        value: 0,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        id: '6',
        label: 'Сб',
        value: 0,
        colors: [],
    },
    {
        id: '7',
        label: 'Вс',
        value: 0,
        colors: [],
    },
]

function EmotionsCalendar({ ...props }: Omit<IEmotionListProps, 'emotions'>) {
    return <EmotionsListComponent {...props} emotions={emotions} />
}

export default EmotionsCalendar
