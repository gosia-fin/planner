import {
  Box,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import { colors, h2Sx, sectionSx, wrapSx } from '../styles'
import { DiamondSvgIcon } from './DiamondSvgIcon'

const FREE_TEXTS = [
  'Ponieważ nie pobieram wynagrodzenia bezpośrednio od Ciebie. Jeśli w ramach planu finansowego zdecydujesz się na konkretne rozwiązanie, wynagrodzenie otrzymuję od instytucji, która je oferuje. Mówię o tym, od początku, żeby zasady naszej współpracy były jasne, zanim zaczniemy.',
  'Pracuję dzięki zaufaniu i poleceniom osób, którym pomogłam, dlatego na każdym etapie naszej współpracy dbam o to, żeby traktować Cię uczciwie i z szacunkiem.',
  'Niczego nie musisz kupować, a decyzja zawsze należy do Ciebie. Dobre rozwiązanie nie zawsze oznacza wprowadzanie zmian. Czasem największą wartością jest potwierdzenie, że Twoje finanse zmierzają we właściwym kierunku.',
]

export const Fee = () => {
  return (
    <Box
      component="section"
      id="fee"
      sx={{
        ...sectionSx,
        bgcolor: colors.white,
        textAlign: 'center',
      }}
    >
      <Box sx={wrapSx}>
        <Typography variant="inherit" component="h2" sx={h2Sx}>
          Dlaczego nie płacisz za współpracę?
        </Typography>
        <List>
          {FREE_TEXTS.map((text) => (
            <ListItem
              key={text}
              disablePadding
              sx={{
                alignItems: 'flex-start',
                color: colors.muted,
                fontSize: '17px',
                m: '0 auto 16px',
                mb: 1.5,
                '&:last-child': { mb: 0 },
              }}
            >
              <ListItemIcon
                sx={{
                  alignItems: 'center',
                  color: 'primary.main',
                  display: 'flex',
                  height: '1.5em',
                  minWidth: 24,
                  mt: '2px',
                }}
              >
                <DiamondSvgIcon sx={{ color: colors.gold, fontSize: 14 }} />
              </ListItemIcon>
              <ListItemText primary={text} sx={{ m: 0 }} />
            </ListItem>
          ))}
        </List>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            alignItems: 'center',
            color: 'primary.main',
            maxWidth: 300,
            mx: 'auto',
            my: 4,
            width: '100%',
          }}
        >
          <DiamondSvgIcon sx={{ color: colors.gold, fontSize: 10 }} />
          <Divider sx={{ borderColor: '#B8862F', flexGrow: 1 }} />
          <DiamondSvgIcon sx={{ color: colors.gold, fontSize: 14 }} />
          <Divider sx={{ borderColor: '#B8862F', flexGrow: 1 }} />
          <DiamondSvgIcon sx={{ color: colors.gold, fontSize: 10 }} />
        </Stack>
      </Box>
    </Box>
  )
}
