import { Box, Typography } from '@mui/material'
import { colors, mq820, sectionSx, serif, wrapSx } from '../styles'

export const FinishSlogan = () => {
  return (
    <Box
      component="section"
      id="finish-slogan"
      sx={{ ...sectionSx, bgcolor: colors.beige, textAlign: 'center' }}
    >
      <Box sx={wrapSx}>
        <Typography
          variant="inherit"
          component="p"
          sx={{
            fontFamily: serif,
            fontSize: '28px',
            lineHeight: 1.35,
            mx: 'auto',
            [mq820]: { fontSize: '22px' },
          }}
        >
          Niepewność nie oznacza, że jesteś na złej drodze.
          <br />
          Często jest sygnałem, że właśnie zaczynasz coś zmieniać na lepsze.
        </Typography>
      </Box>
    </Box>
  )
}
