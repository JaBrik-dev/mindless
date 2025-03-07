import { useCallback, useEffect, useMemo, useState } from 'react'

import { ITaskCategory } from '@entities/taskCategory/model'

import { Box, BoxProps } from '@mui/material'
import { ChipComponent } from '@shared/ui'
import SVG from 'react-inlinesvg'

import home from '@assets/icons/category-icons/briefcase.svg'

interface IProps extends BoxProps {
    onSelectCategory: (categoryId?: string) => void
    disableDelete?: boolean
}

const data: ITaskCategory[] = [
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
]

function CategoriesListComponent({
    onSelectCategory,
    sx,
    disableDelete = false,
    ...props
}: IProps) {
    const [categories, setCategories] = useState<
        (ITaskCategory & { isActive: boolean })[]
    >([])

    useEffect(() => {
        const categoriesWithActiveProp = data.map((category) => ({
            ...category,
            isActive: false,
        }))

        setCategories(categoriesWithActiveProp)
    }, [])

    const handleDelete = useCallback(() => {
        setCategories((categories) =>
            categories.map(({ ...category }) => {
                return { ...category, isActive: false }
            })
        )
        onSelectCategory()
    }, [onSelectCategory])

    const handleSelect = useCallback(
        (categoryId: string) => {
            setCategories((categories) =>
                categories.map(({ id, ...category }) => {
                    return { ...category, id, isActive: id === categoryId }
                })
            )

            onSelectCategory(categoryId)
        },
        [onSelectCategory]
    )

    const items = useMemo(() => {
        return categories.map(({ isActive, name, color, icon, id }) => {
            return (
                <ChipComponent
                    key={id}
                    label={name}
                    onClick={() => handleSelect(id)}
                    onDelete={
                        !disableDelete && isActive ? handleDelete : undefined
                    }
                    icon={<SVG src={icon} />}
                    isActive={isActive}
                    activeColor={color}
                    contrastColor={'#FFF'}
                />
            )
        })
    }, [categories, disableDelete, handleDelete, handleSelect])

    return (
        <Box
            {...props}
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-around',
                gap: '32px',
                ...sx,
            }}
        >
            {items}
        </Box>
    )
}

export default CategoriesListComponent
