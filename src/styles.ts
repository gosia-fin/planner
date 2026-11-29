import { createTheme } from '@mui/material'
import type { SxProps, Theme } from '@mui/material/styles'

export const colors = {
  cream: '#F8F5F0',
  white: '#fff',
  beige: '#F2ECE4',
  rose: '#F5EBE8',
  choc: '#2E2018',
  deep: '#1A110C',
  brown: '#7A4B2E',
  brownDark: '#633b23',
  gold: '#B8862F',
  goldHover: '#cb9a40',
  ink: '#2E2018',
  muted: '#5E4C41',
  onDark: '#F6EEE0',
  line: '#EADFD2',
  navLine: '#E6DCCD',
} as const

export const serif = '"Fraunces", Georgia, "Times New Roman", serif'
export const sans = '"Karla", "Segoe UI", Helvetica, Arial, sans-serif'

export const mq820 = '@media (max-width:820px)'
export const mq1000 = '@media (max-width:1000px)'

export const theme = createTheme({
  palette: {
    primary: { main: colors.brown, dark: colors.brownDark, contrastText: '#fff' },
    text: { primary: colors.ink, secondary: colors.muted },
    background: { default: colors.cream, paper: colors.white },
  },
  typography: {
    fontFamily: sans,
    body1: { fontSize: '1.0625rem', lineHeight: 1.6 },
    h1: { fontFamily: serif, fontWeight: 600, lineHeight: 1.15 },
    h2: { fontFamily: serif, fontWeight: 600, lineHeight: 1.15, letterSpacing: 'normal' },
    h3: { fontFamily: serif, fontWeight: 600, lineHeight: 1.15, letterSpacing: 'normal' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: 'smooth',
          scrollPaddingTop: 'calc(env(safe-area-inset-top, 0px) + 50px)',
        },
        body: { color: colors.ink, backgroundColor: colors.cream },
        'a:focus-visible, button:focus-visible': {
          outline: `3px solid ${colors.gold}`,
          outlineOffset: 3,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700,
          fontSize: '1.0625rem',
          lineHeight: 1.6,
          borderRadius: 999,
          padding: '15px 28px',
        },
      },
    },
  },
})

export const wrapSx = {
  width: '100%',
  maxWidth: 1200,
  mx: 'auto',
  px: '24px',
} satisfies SxProps<Theme>

export const sectionSx = { py: '40px', [mq820]: { py: '30px' } } satisfies SxProps<Theme>

export const h2Sx = {
  color: colors.choc,
  fontFamily: serif,
  fontWeight: 600,
  lineHeight: 1.15,
  letterSpacing: 'normal',
  fontSize: '40px',
  mb: '32px',
  [mq820]: { fontSize: '30px' },
} satisfies SxProps<Theme>

export const h3Sx = {
  fontFamily: serif,
  fontWeight: 600,
  lineHeight: 1.15,
  letterSpacing: 'normal',
  fontSize: '24px',
} satisfies SxProps<Theme>

export const btnBase = {
  bgcolor: colors.brown,
  color: '#fff',
  fontFamily: sans,
  fontSize: '16px',
  fontWeight: 700,
  lineHeight: 1.2,
  letterSpacing: 'normal',
  textTransform: 'none',
  borderRadius: '999px',
  p: '14px 20px',
  minWidth: 0,
  '&:hover': { bgcolor: colors.brownDark, boxShadow: 'none' },
} satisfies SxProps<Theme>

export const btnGold = {
  bgcolor: colors.gold,
  color: colors.deep,
  '&:hover': { bgcolor: colors.goldHover },
} satisfies SxProps<Theme>

export const btnGhost = {
  bgcolor: 'transparent',
  color: colors.onDark,
  border: `2px solid ${colors.onDark}`,
  p: '13px 26px',
  '&:hover': { bgcolor: 'rgba(246,238,224,.12)' },
} satisfies SxProps<Theme>

export const hrefLinkSx = {
  color: 'inherit',
  textDecorationColor: 'currentColor',
} satisfies SxProps<Theme>
