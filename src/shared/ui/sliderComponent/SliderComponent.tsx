import './sliderComponent.scss'

import { useMemo, useState } from 'react'

// import HabitTrackerWidget from '@pages/generalPage/ui/habitTrackerWidget/HabitTrackerWidget'

import useEmblaCarousel from 'embla-carousel-react'

import { Box, Button } from '@mui/material'

import RightArrow from '@assets/icons/slider-icons/chevron-right.svg?react'
import LeftArrow from '@assets/icons/slider-icons/chevron-left.svg?react'

interface IProps {
    slides: React.JSX.Element[]
    slideSpacing?: string
    slideSize?: string
}

function SliderComponent({ slides, slideSize, slideSpacing }: IProps) {
    const [emblaRef, emblaApi] = useEmblaCarousel({ slidesToScroll: 'auto' })

    const [isCanScrollNext, setIsCanScrollNext] = useState(true)
    const [isCanScrollPrev, setIsCanScrollPrev] = useState(false)

    const checkSideScrolls = () => {
        if (!emblaApi) return

        setIsCanScrollPrev(emblaApi.canScrollPrev())
        setIsCanScrollNext(emblaApi.canScrollNext())
    }

    const handleNextSlide = () => {
        if (!emblaApi) return

        emblaApi.scrollNext()
        checkSideScrolls()
    }

    const handlePrevSlide = () => {
        if (!emblaApi) return

        emblaApi.scrollPrev()
        checkSideScrolls()
    }

    const items = useMemo(() => {
        return slides.map((slide, index) => {
            return (
                <div key={index} className="embla__slide">
                    {slide}
                </div>
            )
        })
    }, [slides])

    return (
        <Box
            sx={{
                '--slide-spacing': slideSpacing ?? '50px',
                '--slide-size': slideSize ?? '28%',
            }}
            className="embla"
        >
            {isCanScrollPrev ? (
                <Button
                    variant="contained"
                    className="embla__button embla__button-left"
                    color="secondary"
                    onClick={handlePrevSlide}
                >
                    <LeftArrow />
                </Button>
            ) : null}
            <div className="embla__viewport" ref={emblaRef}>
                <div className="embla__container">{items}</div>
            </div>
            {isCanScrollNext ? (
                <Button
                    variant="contained"
                    className="embla__button embla__button-right"
                    color="secondary"
                    disabled
                    onClick={handleNextSlide}
                >
                    <RightArrow />
                </Button>
            ) : null}
        </Box>
    )
}

export default SliderComponent
