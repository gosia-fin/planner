import ownImage from '../assets/gosia.png'
import { Box, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material'
import { colors, h2Sx, mq1000, mq820, sectionSx, serif, wrapSx } from '../styles'
import { PhoneButton } from './PhoneButton'
import { DiamondSvgIcon } from './DiamondSvgIcon'
import { PLANNER_INFO } from '../constants'

const strengths = [
  'indywidualne podejście',
  'analiza sytuacji finansowej',
  'wsparcie w realizacji celów',
]

export const AboutMe = () => {
  return (
    <Box
      component="section"
      id="about-me"
      sx={{
        ...sectionSx,
        bgcolor: colors.white,
        overflow: 'hidden',
        position: 'relative',
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          ...wrapSx,
          alignItems: 'start',
          display: 'flex',
          flex: 1,
          gap: '48px',
          [mq820]: {
            alignItems: 'center',
            flex: 'none',
            flexDirection: 'column',
            gap: '36px',
            pt: '32px',
          },
        }}
      >
        <Box>
          <Box
            sx={{
              isolation: 'isolate',
              display: 'inline-block',
              position: 'relative',
              '&::before': {
                border: '2px solid #B8862F',
                borderRadius: '10%',
                content: '""',
                inset: 0,
                pointerEvents: 'none',
                position: 'absolute',
                transform: 'translate(10px, 10px)',
                zIndex: -1,
              },
            }}
          >
            <Box
              component="img"
              alt={PLANNER_INFO.name}
              src={ownImage}
              sx={{
                borderRadius: '10%',
                display: 'block',
                maxWidth: '100%',
                height: 240,
                objectFit: 'cover',
              }}
            />
          </Box>
          <List sx={{ mt: 3 }}>
            {strengths.map((text) => (
              <ListItem
                key={text}
                disablePadding
                sx={{
                  alignItems: 'flex-start',
                  color: colors.choc,
                  fontSize: '16px',
                  m: '0 auto 4px',
                  '&:last-child': { mb: 0 },
                }}
              >
                <ListItemIcon
                  sx={{
                    alignItems: 'center',
                    color: 'primary.main',
                    display: 'flex',
                    height: '21px',
                    minWidth: 24,
                    mt: '2px',
                  }}
                >
                  <DiamondSvgIcon sx={{ color: colors.gold, fontSize: 10 }} />
                </ListItemIcon>
                <ListItemText
                  primary={text}
                  sx={{ m: 0 }}
                  slotProps={{
                    primary: {
                      sx: { fontSize: '16px', fontWeight: 500 },
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
        <Box
          sx={{
            flex: '2.4 1 0',
            textAlign: 'start',
            [mq820]: { flex: 'none', textAlign: 'center' },
          }}
        >
          <Typography
            variant="inherit"
            component="h2"
            sx={{ ...h2Sx, color: colors.gold, fontSize: '16px', mb: 1 }}
          >
            O MNIE
          </Typography>
          <Typography
            variant="inherit"
            component="p"
            sx={{ fontFamily: serif, fontSize: '28px', mb: '4px' }}
          >
            {PLANNER_INFO.name}
          </Typography>
          <Typography
            variant="inherit"
            component="p"
            sx={{ color: colors.brown, fontSize: '16px', fontWeight: 700, mb: '24px' }}
          >
            Planer finansowy
          </Typography>
          <Typography
            variant="inherit"
            component="p"
            sx={{ maxWidth: '768px', fontSize: '18px', color: colors.muted }}
          >
            Zajmuję się finansami, bo wierzę, że każda osoba i każda rodzina zasługuje na wsparcie w
            budowaniu finansowej przyszłości. Świadome decyzje to nie tylko liczby, ale także
            większy spokój i poczucie bezpieczeństwa na co dzień.
          </Typography>
          {/* <Typography
            variant="inherit"
            component="p"
            sx={{
              maxWidth: '768px',
              fontSize: '18px',
              fontWeight: 700,
              color: colors.ink,
              mt: '6px',
            }}
          >
            Każdą osobę traktuję indywidualnie i angażuję z nią tyle czasu, ile potrzeba.
          </Typography> */}
          <Typography
            variant="inherit"
            component="p"
            sx={{
              maxWidth: '768px',
              fontSize: '18px',
              fontWeight: 400,
              color: colors.muted,
              mt: '6px',
            }}
          >
            Pomogę Ci uporządkować to, co ważne, i krok po kroku zbudujemy plan, który pasuje do
            Twojego życia. Bez oceniania i bez oczekiwania, że wszystko musisz już wiedzieć.
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px 28px',
              alignItems: 'center',
              mt: '36px',
              [mq820]: { justifyContent: 'center' },
            }}
          >
            <PhoneButton />
          </Box>
        </Box>
      </Box>
      <Box
        sx={{
          backgroundColor: colors.rose,
          borderRadius: 4,
          maxWidth: '90%',
          m: '48px auto 0',
          p: '26px 40px',
          [mq1000]: { mt: '40px', p: '24px' },
          textAlign: 'center',
          width: 'fit-content',
        }}
      >
        <Typography
          variant="body1"
          sx={{
            maxWidth: '768px',
            color: colors.choc,
            fontSize: '22px',
            fontWeight: 400,
            lineHeight: 1.3,
            mt: '6px',
          }}
        >
          "Nie ma znaczenia, skąd przychodzisz. Liczy się tylko to, dokąd zmierzasz."
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: colors.brown,
            fontSize: '18px',
            fontWeight: 500,
            mt: 0.5,
          }}
        >
          - Brian Tracy
        </Typography>
      </Box>
    </Box>
  )
}
