declare global {
    // fsd required
    declare type RootState = import('../app/config/redux/store').RootState
    declare type AppDispatch = import('../app/config/redux/store').AppDispatch
}

declare module '@mui/system' {
    interface BreakpointOverrides {
        // Your custom breakpoints
        smallMobile: true
        mobile: true
        tablet: true
        desktop: true
        // Remove default breakpoints
        xs: false
        sm: false
        md: false
        lg: false
        xl: false
    }
}

export {}
