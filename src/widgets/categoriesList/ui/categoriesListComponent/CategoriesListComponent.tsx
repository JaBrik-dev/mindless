import { useCallback, useEffect, useMemo, useState } from 'react'

import { ITaskCategory } from '@entities/taskCategory/model'

import { Box, BoxProps } from '@mui/material'
import { ChipComponent } from '@shared/ui'
import SVG from 'react-inlinesvg'

import { getAllTaskCategories } from '@entities/taskCategory/model/selectors'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { fetchTaskCategories } from '@entities/taskCategory/api'

interface IProps extends BoxProps {
    onSelectCategory: (categoryId?: string) => void
    disableDelete?: boolean
}

function CategoriesListComponent({
    onSelectCategory,
    sx,
    disableDelete = false,
    ...props
}: IProps) {
    const dataCategories = useAppSelector(getAllTaskCategories)

    const dispatch = useAppDispatch()

    const [categories, setCategories] = useState<
        (ITaskCategory & { isActive: boolean })[]
    >([])

    useEffect(() => {
        if (dataCategories.length) return

        dispatch(fetchTaskCategories())
    }, [dataCategories.length, dispatch])

    useEffect(() => {
        if (!dataCategories.length) return

        const categoriesWithActiveProp = dataCategories.map((category) => ({
            ...category,
            isActive: false,
        }))

        setCategories(categoriesWithActiveProp)
    }, [dataCategories])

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
        return categories.map(({ isActive, title, color, icon, id }) => {
            return (
                <ChipComponent
                    key={id}
                    label={title}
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
