import { Box, Typography } from '@mui/material'
import { colors, h2Sx, h3Sx, mq1000, mq820, sectionSx, wrapSx } from '../styles'
import type { TextItem } from './types'
import { Slogan } from './Slogan'

const BENEFITS: TextItem[] = [
  {
    title: 'Przejrzystość',
    text: 'Poznasz rzeczywisty obraz swoich finansów. Zobaczysz, dokąd trafiają Twoje pieniądze i na jakim etapie jesteś dziś.',
  },
  {
    title: 'Plan',
    text: 'Otrzymasz plan finansowy dopasowany do Twoich celów i możliwości. Będziesz wiedzieć, ile możesz odkładać i na co.',
  },
  {
    title: 'Działanie',
    text: 'Dostaniesz konkretne rekomendacje dopasowane do swojej sytuacji. Wspólnie przejdziemy od planu do pierwszych kroków.',
  },
  {
    title: 'Spokój',
    text: 'Będziesz wiedzieć, jakie decyzje podejmować. Mniej stresu o przyszłość, więcej pewności w codziennych wyborach.',
  },
]

export const Benefits = () => {
  return (
    <Box component="section" id="benefits" sx={{ ...sectionSx, bgcolor: colors.beige }}>
      <Box sx={wrapSx}>
        <Typography variant="inherit" component="h2" sx={h2Sx}>
          Co zyskasz?
        </Typography>
        <Box
          component="ul"
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '20px',
            listStyle: 'none',
            m: 0,
            p: 0,
          }}
        >
          {BENEFITS.map((b) => (
            <Box
              component="li"
              key={b.title}
              sx={{
                display: 'flex',
                flex: '1 1 calc(25% - 15px)',
                minWidth: 0,
                [mq1000]: { flex: '1 1 calc(50% - 10px)' },
                [mq820]: { flex: '1 1 100%' },
              }}
            >
              <Box
                sx={{
                  bgcolor: colors.white,
                  borderRadius: '50% 50% 24px 24px / 120px 120px 24px 24px',
                  flex: 1,
                  maxWidth: 420,
                  mx: 'auto',
                  p: '56px 26px 36px',
                  textAlign: 'center',
                  '&::before': {
                    bgcolor: colors.gold,
                    content: '""',
                    display: 'block',
                    height: 12,
                    mb: '22px',
                    mx: 'auto',
                    rotate: '45deg',
                    width: 12,
                  },
                }}
              >
                <Typography variant="inherit" component="h3" sx={{ ...h3Sx, mb: '12px' }}>
                  {b.title}
                </Typography>
                <Typography
                  variant="inherit"
                  component="p"
                  sx={{ color: colors.muted, fontSize: '16px' }}
                >
                  {b.text}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Slogan />
      </Box>
    </Box>
  )
}
