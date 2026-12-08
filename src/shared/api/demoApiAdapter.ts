import type { AxiosAdapter, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { addDays, addMonths, startOfToday } from 'date-fns'
import briefcaseIcon from '@assets/icons/category-icons/briefcase.svg'
import heartIcon from '@assets/icons/category-icons/heart.svg'
import homeIcon from '@assets/icons/category-icons/home.svg'
import goodIcon from '@assets/icons/moods/good.svg'
import normalIcon from '@assets/icons/moods/normal.svg'
import sadIcon from '@assets/icons/moods/sad.svg'
import terribleIcon from '@assets/icons/moods/terrible.svg'
import academicHatIcon from '@assets/icons/habit-category-icons/academic-hat.svg'
import airpodsIcon from '@assets/icons/habit-category-icons/airpods.svg'
import alarmIcon from '@assets/icons/habit-category-icons/alarm.svg'
import archiveIcon from '@assets/icons/habit-category-icons/archive.svg'
import babyIcon from '@assets/icons/habit-category-icons/baby.svg'
import bookIcon from '@assets/icons/habit-category-icons/book.svg'
import dribbbleIcon from '@assets/icons/habit-category-icons/brand-dribbble.svg'
import controllerIcon from '@assets/icons/habit-category-icons/controller.svg'
import type { ITask } from '@entities/task/model'
import type { ITaskCategory } from '@entities/taskCategory/model'
import type { IHabit } from '@entities/habit/model'
import type { IHabitCategory } from '@entities/habitCategory/model'
import type { IMood, IMoodTrack } from '@entities/mood/model'
import type { IEmotion } from '@entities/emotion/model'
import type { IEmotionCalendar } from '@entities/emotionCalendar/model'
import type { IEmotionContainer } from '@entities/emotionContainer/model'
import type { IResponse } from '@shared/model'

// v2: habit icons switched from emoji to SVG urls, old saved state is dropped
const STORAGE_KEY = 'mindless-demo-state-v2'
const LEGACY_STORAGE_KEYS = ['mindless-demo-state']
interface DemoState {
    tasks: ITask[]
    taskCategories: ITaskCategory[]
    habits: IHabit[]
    habitIcons: IHabitCategory[]
    moods: IMood[]
    emotions: Record<string, IEmotion[]>
    moodHistory: IMoodTrack[]
    emotionCalendar: IEmotionCalendar[]
    emotionContainers: IEmotionContainer[]
    categoryContainers: IEmotionContainer[]
}
const apiResponse = <T>(data: T): IResponse<T> => ({ status: 'success', message: '', data })
const date = (offset: number, hour: number) => {
    const value = addDays(startOfToday(), offset)
    value.setHours(hour, 0, 0, 0)
    return value.toISOString()
}
const createInitialState = (): DemoState => {
    const taskCategories: ITaskCategory[] = [
        { id: 'personal', title: 'Личное', color: '#96FF86', icon: homeIcon },
        { id: 'study', title: 'Учёба', color: '#8696FF', icon: heartIcon },
        { id: 'work', title: 'Работа', color: '#FF8696', icon: briefcaseIcon },
    ]
    const category = (id: string) => taskCategories.find((item) => item.id === id) ?? taskCategories[0]
    const habitIcons: IHabitCategory[] = [
        { id: 'book', icon: bookIcon },
        { id: 'alarm', icon: alarmIcon },
        { id: 'academic-hat', icon: academicHatIcon },
        { id: 'airpods', icon: airpodsIcon },
        { id: 'archive', icon: archiveIcon },
        { id: 'baby', icon: babyIcon },
        { id: 'brand-dribbble', icon: dribbbleIcon },
        { id: 'controller', icon: controllerIcon },
    ]
    return {
        taskCategories,
        habitIcons,
        tasks: [
            { id: 'demo-task-today', expire_date: date(0, 18), title: 'Подготовить презентацию', description: 'Собрать финальные слайды для демонстрации', is_favorite: true, is_checked: false, base_category: category('work') },
            { id: 'demo-task-tomorrow', expire_date: date(1, 10), title: 'Запланировать неделю', description: 'Разложить задачи по приоритетам', is_favorite: false, is_checked: false, base_category: category('personal') },
            { id: 'demo-task-week', expire_date: date(3, 12), title: 'Прочитать главу книги', description: 'Продолжить книгу о продуктивности', is_favorite: false, is_checked: false, base_category: category('study') },
            { id: 'demo-task-later', expire_date: addMonths(new Date(), 1).toISOString(), title: 'Подготовить отчёт', description: 'Собрать данные за месяц', is_favorite: true, is_checked: false, base_category: category('work') },
            { id: 'demo-task-completed', expire_date: date(-1, 16), title: 'Разобрать входящие письма', description: 'Закрыть все срочные вопросы', is_favorite: false, is_checked: true, base_category: category('work') },
        ],
        habits: [
            { id: 'demo-habit-wakeup', desired_number_of_injections: 8, current_number_of_injections: 5, color: '#4397CC', icon: alarmIcon },
            { id: 'demo-habit-reading', desired_number_of_injections: 1, current_number_of_injections: 1, color: '#B576C4', icon: bookIcon },
        ],
        moods: [
            { id: 'good', name: 'Отличное', color: '#E98900', icon: goodIcon },
            { id: 'normal', name: 'Хорошее', color: '#FED101', icon: normalIcon },
            { id: 'sad', name: 'Грустное', color: '#3997CA', icon: sadIcon },
            { id: 'terrible', name: 'Ужасное', color: '#9358A0', icon: terribleIcon },
        ],
        emotions: {
            good: [{ id: 'joy', title: 'Радость' }, { id: 'energy', title: 'Энергия' }, { id: 'inspiration', title: 'Вдохновение' }],
            normal: [{ id: 'calm', title: 'Спокойствие' }, { id: 'focus', title: 'Сосредоточенность' }],
            sad: [{ id: 'tired', title: 'Усталость' }, { id: 'anxiety', title: 'Тревога' }],
            terrible: [{ id: 'anger', title: 'Злость' }, { id: 'fear', title: 'Страх' }],
        },
        moodHistory: [
            { id: 'good', name: 'Отличное', color: '#E98900', percents: 70 },
            { id: 'normal', name: 'Хорошее', color: '#FED101', percents: 100 },
            { id: 'sad', name: 'Грустное', color: '#3997CA', percents: 45 },
            { id: 'terrible', name: 'Ужасное', color: '#9358A0', percents: 20 },
        ],
        emotionCalendar: [
            { id: 'demo-calendar-1', date: date(-2, 12), colors: ['#E98900', '#FED101'] },
            { id: 'demo-calendar-2', date: date(-1, 12), colors: ['#3997CA'] },
            { id: 'demo-calendar-3', date: date(0, 12), colors: ['#E98900'] },
        ],
        emotionContainers: [
            { id: 'demo-container-1', label: 'Работа', value: 80, colors: ['#FF9600', '#FED101'] },
            { id: 'demo-container-2', label: 'Дом', value: 65, colors: ['#3997CA', '#9358A0'] },
        ],
        categoryContainers: [
            { id: 'demo-category-1', label: 'Продуктивность', value: 75, colors: ['#9370DB', '#4B0082'] },
            { id: 'demo-category-2', label: 'Отдых', value: 55, colors: ['#00FFFF', '#008B8B'] },
        ],
    }
}
let state: DemoState | null = null
const getState = () => {
    if (state) return state
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        state = saved ? (JSON.parse(saved) as DemoState) : createInitialState()
    } catch { state = createInitialState() }
    return state
}
const persist = () => { if (state) localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }
export const resetDemoData = () => {
    state = createInitialState()
    for (const key of [STORAGE_KEY, ...LEGACY_STORAGE_KEYS]) localStorage.removeItem(key)
}
const parseBody = (config: InternalAxiosRequestConfig) => {
    if (!config.data) return {} as Record<string, unknown>
    if (typeof config.data === 'string') {
        try { return JSON.parse(config.data) as Record<string, unknown> } catch { return {} as Record<string, unknown> }
    }
    return config.data as Record<string, unknown>
}
const requestUrl = (config: InternalAxiosRequestConfig) => new URL(config.url ?? '', config.baseURL ?? window.location.origin)
const makeResponse = <T>(config: InternalAxiosRequestConfig, data: T): AxiosResponse<T> => ({ data, status: 200, statusText: 'OK', headers: {}, config })
const handleRequest = (config: InternalAxiosRequestConfig) => {
    const demo = getState()
    const method = (config.method ?? 'get').toLowerCase()
    const url = requestUrl(config)
    const path = url.pathname.replace(/^\/api\/v1\//, '/')
    const params = url.searchParams
    const body = parseBody(config)
    if (path === '/authorization' && method === 'post') return apiResponse({ access_token: 'demo-token', refresh_token: 'demo-refresh' })
    if (path === '/tasks' && method === 'get') return apiResponse(demo.tasks)
    if (path === '/tasks' && method === 'post') {
        const category = demo.taskCategories.find((item) => item.id === body.category_id) ?? demo.taskCategories[0]
        const task: ITask = { id: 'demo-task-' + Date.now(), expire_date: String(body.expire_date ?? new Date().toISOString()), title: String(body.title ?? 'Новая задача'), description: String(body.description ?? ''), is_favorite: false, is_checked: false, base_category: category }
        demo.tasks.push(task); persist(); return apiResponse(task)
    }
    if (path === '/tasks' && method === 'patch') {
        const task = demo.tasks.find((item) => item.id === params.get('id'))
        if (task && params.has('favorite')) task.is_favorite = params.get('favorite') === 'true'
        if (task && params.has('realized')) task.is_checked = params.get('realized') === 'true'
        persist(); return apiResponse(task ?? null)
    }
    if (path === '/base_categories' && method === 'get') return apiResponse(demo.taskCategories)
    if (path === '/base_categories' && method === 'post') {
        const category = { ...body, id: 'demo-category-' + Date.now() } as ITaskCategory
        demo.taskCategories.push(category); persist(); return apiResponse(category)
    }
    if (path === '/habits' && method === 'get') return apiResponse(demo.habits)
    if (path === '/habits' && method === 'post') {
        // the client sends the id of the chosen icon, the backend answers with its url
        const icon = (demo.habitIcons.find((item) => item.id === body.icon) ?? demo.habitIcons[0]).icon
        const habit: IHabit = { id: 'demo-habit-' + Date.now(), desired_number_of_injections: Number(body.desired_number_of_injections ?? 1), current_number_of_injections: 0, color: '#4397CC', icon }
        demo.habits.push(habit); persist(); return apiResponse(habit)
    }
    if (path === '/habits' && method === 'delete') {
        const id = params.get('id') ?? ''; demo.habits = demo.habits.filter((item) => item.id !== id); persist(); return apiResponse({ habit_id: id })
    }
    if (path === '/habits' && method === 'patch') {
        const habit = demo.habits.find((item) => item.id === params.get('id'))
        if (habit) habit.current_number_of_injections = Number(params.get('number_of_injections') ?? habit.current_number_of_injections)
        persist(); return apiResponse(habit ?? null)
    }
    if (path === '/habits/icons' && method === 'get') return apiResponse(demo.habitIcons)
    if (path === '/emotions/mood/categories' && method === 'get') return apiResponse(demo.moods)
    if (path === '/emotions/statistic' && method === 'get') return apiResponse(demo.moodHistory)
    if (path === '/emotions/history' && method === 'get' && params.get('calendar') === 'true') return apiResponse(demo.emotionCalendar)
    if (path === '/emotions/history' && method === 'get') return apiResponse(demo.emotionContainers)
    if (path === '/emotions/history' && method === 'post') return apiResponse(null)
    if (path === '/emotions' && method === 'get') return apiResponse(demo.emotions[params.get('mood_id') ?? 'normal'] ?? [])
    if (path === '/base_categories/statistic' && method === 'get') return apiResponse(demo.categoryContainers)
    return apiResponse(null)
}
export const demoApiAdapter: AxiosAdapter = async (config) => {
    await new Promise((resolve) => setTimeout(resolve, 200 + Math.round(Math.random() * 200)))
    // Copy the data: Redux (Immer) deep-freezes what it stores, and sharing objects
    // with the demo state would make every later mutation here throw.
    return makeResponse(config, structuredClone(handleRequest(config)))
}
