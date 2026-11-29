import { Box, Button, Typography } from '@mui/material'
import { colors, h2Sx, sectionSx, wrapSx } from '../styles'
import { PLANNER_INFO } from '../constants'

export const Contact = () => {
  return (
    <Box
      component="footer"
      id="contact"
      sx={{ ...sectionSx, bgcolor: colors.choc, color: colors.onDark }}
    >
      <Box sx={wrapSx}>
        <Typography variant="h2" sx={{ ...h2Sx, mb: '12px' }}>
          Zróbmy pierwszy krok
        </Typography>
        <Typography sx={{ mb: '36px', fontSize: '1.2rem' }}>
          Zadzwoń lub napisz, a wspólnie ustalimy dogodny termin rozmowy.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          <Button
            href="tel:+48000000000"
            variant="contained"
            sx={{
              bgcolor: colors.gold,
              color: colors.deep,
              '&:hover': { bgcolor: colors.goldHover },
            }}
          >
            Zadzwoń: +48 000 000 000
          </Button>
          <Button
            href={`mailto:${PLANNER_INFO.email}`}
            variant="outlined"
            sx={{
              bgcolor: 'transparent',
              border: `2px solid ${colors.onDark}`,
              color: colors.onDark,
              p: '13px 26px',
              '&:hover': {
                bgcolor: 'rgba(246,238,224,.12)',
                border: `2px solid ${colors.onDark}`,
              },
            }}
          >
            Napisz e-mail
          </Button>
        </Box>
      </Box>
    </Box>
  )
}
