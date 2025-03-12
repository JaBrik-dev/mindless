import { Box } from '@mui/material'

import { NavigateButton } from './styles'

import SVG from 'react-inlinesvg'

import { menuPages } from '@shared/model'

interface IProps {
    children: React.ReactNode
}

function MenuLayout({ children }: IProps) {
    const items = menuPages.map(({ id, icon, href }) => {
        return (
            <NavigateButton key={id} to={href}>
                <SVG src={icon} />
            </NavigateButton>
        )
    })

    return (
        <Box paddingBottom={'106px'}>
            {children}
            <Box
                sx={(theme) => ({
                    position: 'fixed',
                    height: '84px',
                    bottom: '0',
                    left: '0',
                    borderRadius: '40px 40px 0 0',
                    backgroundColor: theme.palette.primary.main,
                    width: '100%',
                    zIndex: 2,
                    boxShadow: `0px 3px 10px -1px #000`,
                    display: 'flex',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                })}
            >
                {items}
            </Box>
        </Box>
    )
}

export default MenuLayout
