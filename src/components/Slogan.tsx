import { Box, Typography } from '@mui/material'
import { colors, mq820, serif, wrapSx } from '../styles'

export const Slogan = () => {
  return (
    <Box id="slogan" sx={{ bgcolor: colors.beige, pt: '52px', textAlign: 'center' }}>
      <Box sx={wrapSx}>
        <Typography
          variant="inherit"
          component="p"
          sx={{
            fontFamily: serif,
            fontSize: '22px',
            lineHeight: 1.35,
            mx: 'auto',
            '&::before': {
              bgcolor: colors.gold,
              borderRadius: '2px',
              content: '""',
              display: 'block',
              height: 3,
              mb: '22px',
              mx: 'auto',
              width: 44,
            },
            [mq820]: { fontSize: '18px' },
          }}
        >
          Bo tak naprawdę siłą każdego planu jest zaplanowanie, co zrobisz,
          <br />
          gdy nie wszystko pójdzie zgodnie z planem.
        </Typography>
      </Box>
    </Box>
  )
}
