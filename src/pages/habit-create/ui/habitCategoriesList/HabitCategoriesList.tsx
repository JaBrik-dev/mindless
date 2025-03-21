import { useCallback, useEffect, useMemo, useState } from 'react'

import { IHabitCategory } from '@entities/habitCategory/model'

import { Box, BoxProps } from '@mui/material'
import { RoundedButton, StatusRenderer } from '@shared/ui'
import SVG from 'react-inlinesvg'

import home from '@assets/icons/category-icons/briefcase.svg'
import { StateMachineStatuses } from '@shared/model'

interface IProps extends BoxProps {
    onSelectCategory?: (categoryId?: string) => void
    disableDelete?: boolean
}

const data: IHabitCategory[] = [
    {
        id: '1',
        icon: home,
    },
    {
        id: '2',
        icon: home,
    },
    {
        id: '3',
        icon: home,
    },
    {
        id: '4',
        icon: home,
    },
    {
        id: '5',
        icon: home,
    },
    {
        id: '6',
        icon: home,
    },
    {
        id: '7',
        icon: home,
    },
    {
        id: '8',
        icon: home,
    },
]

type HabitCategoryWithActive = IHabitCategory & { isActive: boolean }

function HabitCategoriesList({ onSelectCategory, ...props }: IProps) {
    const [categories, setCategories] = useState<HabitCategoryWithActive[]>([])
    const [status, setStatus] = useState<StateMachineStatuses>(
        StateMachineStatuses.Loading
    )

    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)

        const categoriesWithActiveProp = data.map((category) => ({
            ...category,
            isActive: false,
        }))

        setCategories(categoriesWithActiveProp)

        setStatus(StateMachineStatuses.Idle)
    }, [])

    const handleSelect = useCallback(
        (categoryId: string) => {
            setCategories((categories) =>
                categories.map(({ id, ...category }) => {
                    return { ...category, id, isActive: id === categoryId }
                })
            )

            if (onSelectCategory) {
                onSelectCategory(categoryId)
            }
        },
        [onSelectCategory]
    )

    return (
        <StatusRenderer
            status={status}
            component={
                <View
                    categories={categories}
                    {...props}
                    handleSelect={handleSelect}
                />
            }
        />
    )
}

interface IViewProps extends BoxProps {
    categories: HabitCategoryWithActive[]
    handleSelect: (id: string) => void
}

function View({ categories, handleSelect, sx, ...props }: IViewProps) {
    const items = useMemo(() => {
        return categories.map(({ isActive, icon, id }) => {
            return (
                <RoundedButton
                    onClick={() => handleSelect(id)}
                    activeColor={'#88A4C9'}
                    key={id}
                    isActive={isActive}
                >
                    <SVG src={icon} />
                </RoundedButton>
            )
        })
    }, [categories, handleSelect])

    return (
        <Box
            {...props}
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '12px',
                ...sx,
            }}
        >
            {items}
        </Box>
    )
}

export default HabitCategoriesList
