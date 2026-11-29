import { Box, Typography } from '@mui/material'
import { colors, h2Sx, h3Sx, mq820, sectionSx, serif, wrapSx } from '../styles'
import type { TextItem } from './types'
import { PhoneButton } from './PhoneButton'

const STEPS: TextItem[] = [
  {
    title: 'Rozmowa',
    text: 'Podczas około 30-minutowej rozmowy online lub na żywo porozmawiamy o Twoich celach, potrzebach i obecnej sytuacji, aby wspólnie wyznaczyć najlepszy kierunek dalszych działań.',
  },
  {
    title: 'Analiza',
    text: 'Uporządkujemy dane i wyciągniemy wnioski. Dzięki temu zobaczysz, dokąd trafiają Twoje pieniądze i ile naprawdę możesz odkładać.',
  },
  {
    title: 'Plan finansowy',
    text: 'Na podstawie rozmowy i analizy przygotuję Twój plan finansowy. Pokażę Ci dostępne ścieżki i możliwości, które się z nimi wiążą. Dzięki temu łatwiej będzie Ci podjąć świadome decyzje.',
  },
  {
    title: 'Wdrożenie',
    text: 'Przechodzimy od pomysłu do realizacji. Robimy to w Twoim tempie, a gdy zmieni się Twoje życie, wspólnie dostosujemy do niego plan.',
  },
]

export const Cooperation = () => {
  return (
    <Box
      component="section"
      id="cooperation"
      sx={{
        ...sectionSx,
        bgcolor: colors.rose,
      }}
    >
      <Box
        sx={{
          ...wrapSx,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Typography variant="inherit" component="h2" sx={h2Sx}>
          4 kroki do większego spokoju finansowego
        </Typography>
        <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            gap: '40px',
            [mq820]: { alignItems: 'stretch', flexDirection: 'column', gap: 0 },
          }}
        >
          <Box
            component="ol"
            sx={{
              alignItems: 'start',
              display: 'flex',
              flex: 1,
              flexDirection: 'column',
              listStyle: 'none',
              m: 0,
              p: 0,
              [mq820]: { flex: 'none' },
              '& > li': {
                alignItems: 'flex-start',
                columnGap: '20px',
                display: 'flex',
                pb: '36px',
                position: 'relative',
              },
              '& > li:not(:last-child)::after': {
                bgcolor: colors.brown,
                bottom: 4,
                content: '""',
                left: 27,
                opacity: 0.35,
                position: 'absolute',
                top: 56,
                width: 2,
              },
            }}
          >
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <Box
                  component="span"
                  sx={{
                    flex: 'none',
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    bgcolor: colors.brown,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: serif,
                    fontSize: '24px',
                  }}
                >
                  {i + 1}
                </Box>
                <Box sx={{ flex: 1, minWidth: 0, textAlign: 'start' }}>
                  <Typography variant="inherit" component="h3" sx={{ ...h3Sx, m: '8px 0 4px' }}>
                    {s.title}
                  </Typography>
                  <Typography
                    variant="inherit"
                    component="p"
                    sx={{ color: colors.muted, fontSize: '16px' }}
                  >
                    {s.text}
                  </Typography>
                </Box>
              </li>
            ))}
          </Box>
          <Box
            aria-label="Schody z cyframi 1–4 i flagą na szczycie"
            component="svg"
            role="img"
            viewBox="0 60 420 460"
            sx={{
              flex: '0 0 220px',
              width: 220,
              maxWidth: 220,
              height: 'auto',
              [mq820]: {
                flex: 'none',
                width: '100%',
                maxWidth: 240,
                alignSelf: 'center',
                mt: '36px',
              },
            }}
          >
            <rect y="60" width="420" height="460" rx="20" fill="#fff" />
            <rect x="60" y="490" width="300" height="6" rx="3" fill="#D9C9B3" />
            <rect x="70" y="420" width="70" height="70" fill="#E3D2BC" />
            <rect x="140" y="350" width="70" height="140" fill="#D2B48C" />
            <rect x="210" y="280" width="70" height="210" fill="#B8862F" />
            <rect x="280" y="210" width="70" height="280" fill="#7A4B2E" />
            <g
              fontFamily="Fraunces, Georgia, serif"
              fontSize={30}
              fontWeight={600}
              textAnchor="middle"
            >
              <text x="105" y="464" fill="#2E2018">
                1
              </text>
              <text x="175" y="394" fill="#2E2018">
                2
              </text>
              <text x="245" y="324" fill="#fff">
                3
              </text>
              <text x="315" y="254" fill="#fff">
                4
              </text>
            </g>
            <path d="M300 210V135" stroke="#2E2018" strokeWidth={4} strokeLinecap="round" />
            <polygon points="302,137 348,153 302,169" fill="#B8862F" />
          </Box>
        </Box>
        <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            mt: '48px',
            textAlign: 'start',
            [mq820]: { flexDirection: 'column', textAlign: 'center' },
          }}
        >
          <PhoneButton />
          <Box
            component="strong"
            sx={{
              display: 'block',
              fontFamily: serif,
              fontWeight: 600,
              fontSize: '21px',
              ml: '100px',
              mt: 0,
              textAlign: 'center',
              [mq820]: { ml: 0, mt: 3 },
            }}
          >
            Wystarczy punkt, w którym jesteś dziś. Resztę wypracujemy razem.
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
