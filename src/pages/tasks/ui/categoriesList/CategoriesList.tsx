import { ITaskCategory } from '@entities/taskCategory/model'
// import home from '@assets/icons/category-icons/briefcase.svg'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { ChipComponent } from '@shared/ui'
import { Box, BoxProps } from '@mui/material'
import SVG from 'react-inlinesvg'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { getAllTaskCategories } from '@entities/taskCategory/model/selectors'
import { fetchTaskCategories } from '@entities/taskCategory/api'

interface IProps extends BoxProps {
    onSelectCategory: (categoryId?: string) => void
}

// const data: ITaskCategory[] = [
//     {
//         id: '1',
//         name: 'Работа',
//         color: '#88A4C9',
//         icon: home,
//     },
//     {
//         id: '2',
//         name: 'Дом',
//         color: '#88A4C9',
//         icon: home,
//     },
//     {
//         id: '3',
//         name: 'Здоровье',
//         color: '#88A4C9',
//         icon: home,
//     },
// ]

function CategoriesList({ onSelectCategory, sx, ...props }: IProps) {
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
                    onDelete={isActive ? handleDelete : undefined}
                    icon={<SVG src={icon} />}
                    isActive={isActive}
                    activeColor={color}
                    contrastColor={'#FFF'}
                />
            )
        })
    }, [categories, handleDelete, handleSelect])

    return (
        <Box
            {...props}
            sx={{
                ...sx,
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-around',
                gap: '32px',
            }}
        >
            {items}
        </Box>
    )
}

export default CategoriesList
