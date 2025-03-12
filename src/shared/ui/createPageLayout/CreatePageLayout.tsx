import { PropsWithChildren, ReactNode } from 'react'

import { Box, IconButton } from '@mui/material'

import CloseIcon from '@assets/icons/close-icon.svg?react'
import { Link } from 'react-router'

interface IProps extends PropsWithChildren {
    btns?: ReactNode[]
}

function CreatePageLayout({ children, btns = [] }: IProps) {
    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: btns.length ? 'space-between' : 'flex-end',
                    alignItems: 'center',
                }}
            >
                {btns}
                <IconButton
                    component={Link}
                    to="/home"
                    sx={{
                        fontSize: '32px',
                    }}
                    color="primary"
                >
                    <CloseIcon
                        style={{
                            borderRadius: '100%',
                            boxShadow: `0px 0px 4px -2px #000000`,
                        }}
                    />
                </IconButton>
            </Box>
            {children}
        </>
    )
}

export default CreatePageLayout
