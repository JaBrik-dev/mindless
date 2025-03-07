import { useCallback, useEffect, useMemo, useState } from 'react'

import { IHabitCategory } from '@entities/habitCategory/model'

import { Box, BoxProps } from '@mui/material'
import { RoundedButton } from '@shared/ui'
import SVG from 'react-inlinesvg'

import home from '@assets/icons/category-icons/briefcase.svg'

interface IProps extends BoxProps {
    onSelectCategory?: (categoryId?: string) => void
    disableDelete?: boolean
}

const data: IHabitCategory[] = [
    {
        id: '1',
        name: 'Работа',
        color: '#88A4C9',
        icon: home,
    },
    {
        id: '2',
        name: 'Дом',
        color: '#88A4C9',
        icon: home,
    },
    {
        id: '3',
        name: 'Здоровье',
        color: '#88A4C9',
        icon: home,
    },
    {
        id: '4',
        name: 'Здоровье',
        color: '#88A4C9',
        icon: home,
    },
    {
        id: '5',
        name: 'Здоровье',
        color: '#88A4C9',
        icon: home,
    },
    {
        id: '6',
        name: 'Здоровье',
        color: '#88A4C9',
        icon: home,
    },
    {
        id: '7',
        name: 'Здоровье',
        color: '#88A4C9',
        icon: home,
    },
    {
        id: '8',
        name: 'Здоровье',
        color: '#88A4C9',
        icon: home,
    },
]

function HabitCategoriesList({ onSelectCategory, sx, ...props }: IProps) {
    const [categories, setCategories] = useState<
        (IHabitCategory & { isActive: boolean })[]
    >([])

    useEffect(() => {
        const categoriesWithActiveProp = data.map((category) => ({
            ...category,
            isActive: false,
        }))

        setCategories(categoriesWithActiveProp)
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

    const items = useMemo(() => {
        return categories.map(({ isActive, color, icon, id }) => {
            return (
                <RoundedButton
                    onClick={() => handleSelect(id)}
                    activeColor={color}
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
