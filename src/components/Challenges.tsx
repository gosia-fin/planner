import { Box, Typography } from '@mui/material'
import { colors, h2Sx, mq1000, sectionSx, serif, wrapSx } from '../styles'

const CHALLENGES = [
  'pieniądze rozchodzą się same, a Ty nie masz czasu, by się temu przyjrzeć',
  'brakuje Ci finansowego drogowskazu',
  'chcesz zapewnić sobie i bliskim większe poczucie bezpieczeństwa',
  'trudno Ci podjąć decyzje dotyczące oszczędzania czy inwestowania',
  'masz obawy o swoją finansową przyszłość',
]

export const Challenges = () => {
  return (
    <Box
      component="section"
      id="challenges"
      sx={{
        ...sectionSx,
        bgcolor: colors.white,
      }}
    >
      <Box
        sx={{
          ...wrapSx,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Typography variant="inherit" component="h2" sx={{ ...h2Sx }}>
          Który z tych obszarów jest Ci dziś{' '}
          <Box component="br" sx={{ [mq1000]: { display: 'none' } }} />
          szczególnie bliski?
        </Typography>

        <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            gap: '40px',
            [mq1000]: { alignItems: 'stretch', flexDirection: 'column', gap: 0 },
          }}
        >
          <Box
            component="ul"
            sx={{
              display: 'flex',
              flex: 1,
              flexDirection: 'column',
              gap: '14px',
              listStyle: 'none',
              m: 0,
              p: 0,
              '& li': {
                alignItems: 'baseline',
                borderBottom: `1px solid ${colors.line}`,
                display: 'flex',
                fontSize: '18px',
                gap: '16px',
                pb: '14px',
              },
              '& li::before': {
                color: colors.gold,
                content: '"✓"',
                fontWeight: 700,
                flex: 'none',
              },
              [mq1000]: { flex: 'none' },
            }}
          >
            {CHALLENGES.map((t) => (
              <li key={t} style={{ textAlign: 'start' }}>
                {t}
              </li>
            ))}
          </Box>

          <Box
            component="svg"
            viewBox="0 0 400 420"
            role="img"
            aria-label="Drogowskaz z kierunkami: plan, cele, spokój"
            sx={{
              flex: '0 0 280px',
              height: 'auto',
              maxWidth: 280,
              width: 280,
              [mq1000]: {
                alignSelf: 'center',
                flex: 'none',
                maxWidth: 200,
                width: '100%',
              },
            }}
          >
            <path d="M50 420V210a150 150 0 0 1 300 0v210z" fill="#F5EBE8" />
            <ellipse cx="200" cy="400" rx="95" ry="10" fill="#D9C9B3" />
            <rect x="191" y="90" width="18" height="310" rx="9" fill="#2E2018" />
            <polygon points="115,125 275,125 302,150 275,175 115,175" fill="#B8862F" />
            <polygon points="285,190 125,190 98,215 125,240 285,240" fill="#7A4B2E" />
            <polygon points="115,255 265,255 292,280 265,305 115,305" fill="#E3D2BC" />
            <g fontFamily="Fraunces, Georgia, serif" fontSize={24} fontWeight={600}>
              <text x="135" y="158" fill="#fff">
                Plan
              </text>
              <text x="270" y="223" fill="#fff" textAnchor="end">
                Cele
              </text>
              <text x="135" y="288" fill="#2E2018">
                Spokój
              </text>
            </g>
            <circle cx="200" cy="82" r="14" fill="#B8862F" />
          </Box>
        </Box>
        <Box
          sx={{
            bgcolor: colors.rose,
            borderRadius: 4,
            m: '48px auto 0',
            maxWidth: '90%',
            p: '26px 40px',
            textAlign: 'center',
            width: 'fit-content',
            [mq1000]: { mt: '40px', p: '24px' },
          }}
        >
          <Typography
            variant="inherit"
            component="p"
            sx={{ fontFamily: serif, fontSize: '22px', lineHeight: 1.35 }}
          >
            Lepsza sytuacja finansowa nie zawsze zaczyna się od większych zarobków.
            <br />
            Zaczyna się od planu.
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
