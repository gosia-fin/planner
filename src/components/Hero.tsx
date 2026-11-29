import logo from '../assets/logo-dark.svg'

import { Box, Link, Typography } from '@mui/material'
import { colors, mq820, sectionSx, serif, wrapSx } from '../styles'
import { PhoneButton } from './PhoneButton'
import { PLANNER_INFO } from '../constants'

export const Hero = () => {
  return (
    <Box
      component="section"
      id="hero"
      sx={{
        ...sectionSx,
        bgcolor: colors.cream,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        sx={{
          ...wrapSx,
          alignItems: 'center',
          display: 'flex',
          flex: 1,
          gap: '48px',
          [mq820]: {
            flexDirection: 'column',
            flex: 'none',
            gap: '36px',
            pt: '32px',
          },
        }}
      >
        <Box
          sx={{
            flex: '2.4 1 0',
            textAlign: 'start',
            [mq820]: { flex: 'none', textAlign: 'center' },
          }}
        >
          <Typography
            variant="inherit"
            component="h1"
            sx={{
              color: colors.choc,
              fontFamily: serif,
              fontSize: '48px',
              fontWeight: 600,
              letterSpacing: '-0.5px',
              lineHeight: 1.15,
              mb: '20px',
              [mq820]: { fontSize: '34px' },
            }}
          >
            Indywidualny plan finansowy dla Ciebie i Twoich bliskich
          </Typography>
          <Typography
            variant="inherit"
            component="p"
            sx={{ fontFamily: serif, fontSize: '24px', mb: '4px' }}
          >
            {PLANNER_INFO.name}
          </Typography>
          <Typography
            variant="inherit"
            component="p"
            sx={{ color: colors.brown, fontSize: '16px', fontWeight: 700, mb: '24px' }}
          >
            Planer finansowy • Przejrzystość, plan, działanie, spokój
          </Typography>
          <Typography
            variant="inherit"
            component="p"
            sx={{ color: colors.muted, fontSize: '20px', maxWidth: '768px' }}
          >
            Pomagam spojrzeć na pieniądze z szerszej perspektywy i stworzyć plan dopasowany do
            Twoich celów oraz wartości.
          </Typography>
          <Typography
            variant="inherit"
            component="p"
            sx={{
              color: colors.ink,
              fontSize: '20px',
              fontWeight: 700,
              mt: '6px',
            }}
          >
            Uporządkuj to, co ważne.
          </Typography>
          <Typography
            variant="inherit"
            component="p"
            sx={{
              fontSize: '20px',
              fontWeight: 400,
              color: colors.muted,
              mt: '6px',
            }}
          >
            Krok po kroku, bez oceniania, w ramach bezpłatnej współpracy.
          </Typography>
          <Box
            sx={{
              alignItems: 'center',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px 28px',
              mt: '36px',
              [mq820]: { justifyContent: 'center' },
            }}
          >
            <PhoneButton />
            <Link
              href="#cooperation"
              sx={{
                color: colors.brown,
                fontSize: '17px',
                fontWeight: 700,
                textDecorationColor: 'currentColor',
                textDecorationThickness: '2px',
                textUnderlineOffset: '5px',
                '&:hover': { color: colors.brownDark },
              }}
            >
              Zobacz, jak wygląda współpraca
            </Link>
          </Box>
        </Box>
        <Box
          alt=""
          aria-hidden="true"
          component="img"
          sx={{
            height: 320,
            width: 320,
            [mq820]: { height: 160, width: 160 },
          }}
          src={logo}
        />
      </Box>
    </Box>
  )
}
