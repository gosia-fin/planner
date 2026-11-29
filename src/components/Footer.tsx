import logo from '../assets/logo-light.svg'

import { Box, Button, Link, Typography } from '@mui/material'
import {
  btnBase,
  btnGhost,
  btnGold,
  colors,
  h2Sx,
  hrefLinkSx,
  mq820,
  sectionSx,
  wrapSx,
} from '../styles'
import { PLANNER_INFO } from '../constants'
import { PhoneIcon } from './PhoneIcon'
import { MailIcon } from './MailIcon'

export type Props = {
  onPrivacyOpen: () => void
}

export const Footer = ({ onPrivacyOpen }: Props) => {
  return (
    <Box
      component="footer"
      id="contact"
      sx={{ ...sectionSx, bgcolor: colors.deep, color: colors.onDark }}
    >
      <Box
        sx={{
          ...wrapSx,
          display: 'flex',
          justifyContent: 'space-between',
          textAlign: 'start',
          [mq820]: { flexDirection: 'column' },
        }}
      >
        <Box sx={{ [mq820]: { textAlign: 'center' } }}>
          <Typography
            variant="inherit"
            component="h2"
            sx={{ ...h2Sx, mb: '12px', color: colors.white }}
          >
            Zróbmy pierwszy krok
          </Typography>
          <Typography variant="inherit" component="p" sx={{ mb: '36px', fontSize: '19px' }}>
            Zadzwoń lub napisz, a wspólnie ustalimy dogodny termin rozmowy.
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              mb: '30px',
              [mq820]: { justifyContent: 'center' },
            }}
          >
            <Button
              disableElevation
              href={`tel:+48${PLANNER_INFO.phone}`}
              startIcon={<PhoneIcon />}
              variant="contained"
              sx={[btnBase, btnGold]}
            >
              {PLANNER_INFO.phone.slice(0, 3)} {PLANNER_INFO.phone.slice(3, 6)}{' '}
              {PLANNER_INFO.phone.slice(6)}
            </Button>
            <Button
              disableElevation
              href={`mailto:${PLANNER_INFO.email}`}
              startIcon={<MailIcon />}
              sx={[btnBase, btnGhost]}
              variant="outlined"
            >
              {PLANNER_INFO.email}
            </Button>
          </Box>
          <Link
            component="button"
            type="button"
            onClick={onPrivacyOpen}
            sx={{ ...hrefLinkSx, font: 'inherit', p: 0, bgcolor: 'transparent' }}
          >
            Polityka prywatności
          </Link>
        </Box>
        <Box sx={{ [mq820]: { margin: '0 auto', mt: '30px' } }}>
          <Box
            alt=""
            aria-hidden="true"
            component="img"
            sx={{
              // borderRadius: '50%',
              width: 200,
              height: 200,
              [mq820]: { height: 160, width: 160 },
            }}
            src={logo}
          />
        </Box>
      </Box>
    </Box>
  )
}
