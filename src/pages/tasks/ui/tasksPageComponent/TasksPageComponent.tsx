import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { ITask } from '@entities/task/model'

import { tasksCategories } from '@pages/tasks/config'

import { Typography } from '@mui/material'
import CategoriesList from '../categoriesList/CategoriesList'
import { TasksList } from '@widgets/task/ui'

// import { startOfToday, startOfTomorrow, startOfWeek } from 'date-fns'

// import Icon from '@assets/icons/category-icons/briefcase.svg'
import getTaskCategoryLabelByDate from '@pages/tasks/lib/tasks/getTaskCategoryByDate'
import { StateMachineStatuses } from '@shared/model'

const data: ITask[] = [
    {
        id: '1',
        date: '2025-02-24T09:42:36.266895',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '2',
        date: '2025-02-26T09:42:36.266930',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '3',
        date: '2025-02-19T09:42:36.266940',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '4',
        date: '2025-03-07T09:42:36.266949',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '5',
        date: '2025-02-22T09:42:36.266960',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '6',
        date: '2025-02-23T09:42:36.266966',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '7',
        date: '2025-02-16T09:42:36.266972',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '8',
        date: '2025-02-22T09:42:36.266980',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '9',
        date: '2025-02-24T09:42:36.266988',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '10',
        date: '2025-02-20T09:42:36.266995',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '11',
        date: '2025-03-03T09:42:36.267001',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '12',
        date: '2025-03-01T09:42:36.267007',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'study',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '13',
        date: '2025-02-19T09:42:36.267012',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '14',
        date: '2025-02-25T09:42:36.267018',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '15',
        date: '2025-02-16T09:42:36.267023',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '16',
        date: '2025-02-22T09:42:36.267028',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '17',
        date: '2025-03-01T09:42:36.267034',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '18',
        date: '2025-02-27T09:42:36.267039',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '19',
        date: '2025-03-06T09:42:36.267044',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '20',
        date: '2025-02-25T09:42:36.267050',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '21',
        date: '2025-02-20T09:42:36.267055',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '3',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '22',
        date: '2025-02-21T09:42:36.267060',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '23',
        date: '2025-02-17T09:42:36.267065',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '24',
        date: '2025-02-17T09:42:36.267070',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '25',
        date: '2025-03-02T09:42:36.267075',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '3',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '26',
        date: '2025-03-03T09:42:36.267081',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '27',
        date: '2025-02-24T09:42:36.267086',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '28',
        date: '2025-02-17T09:42:36.267091',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '3',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '29',
        date: '2025-02-18T09:42:36.267096',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '30',
        date: '2025-03-07T09:42:36.267102',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'study',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '31',
        date: '2025-02-28T09:42:36.267107',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'study',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '32',
        date: '2025-02-20T09:42:36.267112',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '33',
        date: '2025-02-24T09:42:36.267117',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '34',
        date: '2025-02-24T09:42:36.267122',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '35',
        date: '2025-03-02T09:42:36.267128',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '36',
        date: '2025-02-22T09:42:36.267133',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '1',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '37',
        date: '2025-02-19T09:42:36.267140',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '38',
        date: '2025-03-05T09:42:36.267159',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '39',
        date: '2025-02-25T09:42:36.267167',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '40',
        date: '2025-02-19T09:42:36.267172',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '41',
        date: '2025-02-20T09:42:36.267177',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '42',
        date: '2025-02-16T09:42:36.267183',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '43',
        date: '2025-02-23T09:42:36.267188',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '44',
        date: '2025-02-17T09:42:36.267193',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'study',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '45',
        date: '2025-02-24T09:42:36.267199',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '46',
        date: '2025-02-20T09:42:36.267204',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '47',
        date: '2025-03-05T09:42:36.267209',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '48',
        date: '2025-02-19T09:42:36.267214',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '1',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '49',
        date: '2025-02-18T09:42:36.267220',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '50',
        date: '2025-02-26T09:42:36.267226',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '51',
        date: '2025-02-15T09:42:36.267231',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '52',
        date: '2025-02-25T09:42:36.267237',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '53',
        date: '2025-02-20T09:42:36.267242',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '54',
        date: '2025-02-16T09:42:36.267247',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '55',
        date: '2025-02-22T09:42:36.267252',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'study',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '56',
        date: '2025-02-18T09:42:36.267262',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '57',
        date: '2025-02-28T09:42:36.267267',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '58',
        date: '2025-02-27T09:42:36.267273',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '59',
        date: '2025-03-06T09:42:36.267278',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '60',
        date: '2025-02-22T09:42:36.267284',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '61',
        date: '2025-02-24T09:42:36.267295',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '62',
        date: '2025-03-03T09:42:36.267301',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '63',
        date: '2025-03-07T09:42:36.267306',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '64',
        date: '2025-02-24T09:42:36.267311',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '65',
        date: '2025-02-18T09:42:36.267316',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '66',
        date: '2025-02-25T09:42:36.267322',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '1',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '67',
        date: '2025-02-18T09:42:36.267327',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '68',
        date: '2025-02-15T09:42:36.267437',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '69',
        date: '2025-02-15T09:42:36.267452',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '70',
        date: '2025-02-22T09:42:36.267461',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '3',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '71',
        date: '2025-03-04T09:42:36.267469',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '72',
        date: '2025-03-03T09:42:36.267477',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '73',
        date: '2025-02-16T09:42:36.267486',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '74',
        date: '2025-02-19T09:42:36.267508',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '75',
        date: '2025-03-07T09:42:36.267517',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '76',
        date: '2025-02-21T09:42:36.267525',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '77',
        date: '2025-02-16T09:42:36.267533',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '3',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '78',
        date: '2025-02-27T09:42:36.267544',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '79',
        date: '2025-02-19T09:42:36.267552',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '80',
        date: '2025-02-22T09:42:36.267561',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'study',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '81',
        date: '2025-02-23T09:42:36.267570',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '82',
        date: '2025-02-16T09:42:36.267579',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '83',
        date: '2025-02-23T09:42:36.267589',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '84',
        date: '2025-02-24T09:42:36.267598',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '3',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '85',
        date: '2025-03-01T09:42:36.267609',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '86',
        date: '2025-02-21T09:42:36.267618',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '87',
        date: '2025-02-25T09:42:36.267626',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '88',
        date: '2025-02-15T09:42:36.267636',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '89',
        date: '2025-02-24T09:42:36.267643',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '90',
        date: '2025-02-26T09:42:36.267651',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '91',
        date: '2025-02-17T09:42:36.267659',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '92',
        date: '2025-02-20T09:42:36.267667',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '93',
        date: '2025-03-02T09:42:36.267675',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'study',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '94',
        date: '2025-02-17T09:42:36.267684',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '95',
        date: '2025-03-01T09:42:36.267692',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '2',
            name: 'personal',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '96',
        date: '2025-03-03T09:42:36.267701',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '97',
        date: '2025-02-18T09:42:36.267709',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'study',
            color: '#8696FF',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '98',
        date: '2025-02-28T09:42:36.267718',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'personal',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '99',
        date: '2025-02-23T09:42:36.267726',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '3',
            name: 'study',
            color: '#FF8696',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
    {
        id: '100',
        date: '2025-03-03T09:42:36.267735',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: `<svg
    width="1em"
    height="1em"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
>
    <path
        d="M11.0773 27.9998H20.9227C25.87 27.9998 26.756 26.0678 27.0145 23.7158L27.9375 14.1158C28.2698 11.1878 27.4083 8.7998 22.1533 8.7998H9.84666C4.59171 8.7998 3.73024 11.1878 4.06252 14.1158L4.98552 23.7158C5.24396 26.0678 6.13004 27.9998 11.0773 27.9998Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M11.0774 8.8V7.84C11.0774 5.716 11.0774 4 15.0155 4H16.9846C20.9227 4 20.9227 5.716 20.9227 7.84V8.8"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M13.0823 17.7748C10.0138 17.4397 7.00229 16.3929 4.31134 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.978 17.7748C22.0466 17.4397 25.0581 16.3929 27.749 14.6665"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-miterlimit="10"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
    <path
        d="M18.6666 18.0002C18.6666 19.4729 17.4727 20.6668 16 20.6668C14.5272 20.6668 13.3333 19.4729 13.3333 18.0002C13.3333 16.5274 14.5272 15.3335 16 15.3335C17.4727 15.3335 18.6666 16.5274 18.6666 18.0002Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
    />
</svg>
`,
        },
    },
]

interface ITasks {
    [key: string]: {
        [key: string]: {
            [key: string]: ITask
        }
    }
}

const categoriesData = [
    {
        id: 'all',
    },
    {
        id: '1',
        name: 'Работа',
        color: '#88A4C9',
    },
    {
        id: '2',
        name: 'Дом',
        color: '#88A4C9',
    },
    {
        id: '3',
        name: 'Здоровье',
        color: '#88A4C9',
    },
]

function TasksPageComponent() {
    const oldTasks = useRef<ITasks>({})

    const [tasks, setTasks] = useState<ITasks>({})
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [status, setStatus] = useState<StateMachineStatuses>(
        StateMachineStatuses.Loading
    )

    const handleDestroy = useCallback((taskId: string) => {
        setTasks((tasks) => {
            const newTasks: ITasks = JSON.parse(JSON.stringify(tasks))

            Object.keys(newTasks).forEach((category) => {
                Object.keys(newTasks[category]).forEach((timeName) => {
                    delete newTasks[category][timeName][taskId]
                    delete oldTasks.current[category][timeName][taskId]
                })
            })

            return newTasks
        })
    }, [])

    const handleFilterTasksByCategory = useCallback((categoryId?: string) => {
        setSelectedCategory(categoryId ?? 'all')
    }, [])

    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)

        const categories: ITasks = {}

        data.forEach(({ date, id, ...task }) => {
            const categoryLabel = getTaskCategoryLabelByDate(new Date(date))

            categoriesData.forEach(({ id }) => {
                if (!categories[id]) {
                    categories[id] = {}
                }

                if (categories[id] && !categories[id][categoryLabel]) {
                    categories[id][categoryLabel] = {}
                }
            })

            if (
                categories[task.category.id] &&
                categories['all'] &&
                categories['all'][categoryLabel] &&
                categories[task.category.id][categoryLabel]
            ) {
                categories[task.category.id][categoryLabel][id] = {
                    ...task,
                    id,
                    date,
                }
                categories['all'][categoryLabel][id] = { ...task, id, date }
            }
        })

        setTasks(categories)
        oldTasks.current = categories

        setStatus(StateMachineStatuses.Idle)
    }, [])

    const items = useMemo(() => {
        if (status !== StateMachineStatuses.Idle) return null

        return tasksCategories.map(({ name, id }) => {
            return (
                <TasksList
                    handleDestroy={handleDestroy}
                    mt={'24px'}
                    key={id}
                    items={
                        tasks[selectedCategory][name]
                            ? Object.values(tasks[selectedCategory][name])
                            : []
                    }
                    label={name}
                />
            )
        })
    }, [status, handleDestroy, tasks, selectedCategory])

    return (
        <>
            <Typography
                textAlign={'center'}
                letterSpacing={0}
                fontWeight={700}
                variant="h5"
            >
                Дневник задач
            </Typography>
            <CategoriesList
                mt={'24px'}
                onSelectCategory={handleFilterTasksByCategory}
            />
            {items}
        </>
    )
}

export default TasksPageComponent
