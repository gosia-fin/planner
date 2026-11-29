import { Box, Button, IconButton, Link } from '@mui/material'
import { useState } from 'react'
import { btnBase, colors, mq820, serif, wrapSx } from '../styles'
import { MenuIcon } from './MenuIcon'
import { CloseIcon } from './CloseIcon'
import type { NavLink } from './types'
import { PLANNER_INFO } from '../constants'

const NAV_LINKS: NavLink[] = [
  { label: 'W czym pomagam', href: '#challenges' },
  { label: 'Korzyści', href: '#benefits' },
  { label: 'O mnie', href: '#about-me' },
  { label: 'Współpraca', href: '#cooperation' },
]

export const Navigation = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 'env(safe-area-inset-top, 0px)',
        zIndex: 50,
        bgcolor: colors.cream,
      }}
    >
      <Box sx={wrapSx}>
        <Box
          component="nav"
          aria-label="Główna nawigacja"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            py: '12px',
            borderBottom: `1px solid ${colors.navLine}`,
            position: 'relative',
            [mq820]: { py: '8px' },
          }}
        >
          <Link
            href="#hero"
            underline="none"
            sx={{ fontFamily: serif, fontSize: '21px', fontWeight: 600, color: colors.ink }}
          >
            {PLANNER_INFO.name}
          </Link>

          <IconButton
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((o) => !o)}
            sx={{ display: 'none', color: colors.ink, [mq820]: { display: 'inline-flex' } }}
          >
            {menuOpen ? <MenuIcon /> : <CloseIcon />}
          </IconButton>

          <Box
            component="ul"
            id="nav-links"
            sx={{
              display: 'flex',
              gap: '28px',
              alignItems: 'center',
              listStyle: 'none',
              m: 0,
              p: 0,
              [mq820]: {
                display: menuOpen ? 'flex' : 'none',
                position: 'absolute',
                top: '100%',
                left: '-24px',
                right: '-24px',
                flexDirection: 'column',
                alignItems: 'stretch',
                gap: 0,
                bgcolor: colors.cream,
                p: '8px 24px 20px',
                borderBottom: `1px solid ${colors.navLine}`,
                boxShadow: '0 14px 24px rgba(46,32,24,.08)',
              },
            }}
          >
            {NAV_LINKS.map((l) => (
              <Box component="li" key={l.href}>
                <Link
                  href={l.href}
                  onClick={closeMenu}
                  underline="none"
                  sx={{
                    color: colors.ink,
                    fontWeight: 500,
                    '&:hover': { color: colors.brown },
                    [mq820]: {
                      display: 'block',
                      py: '14px',
                      borderBottom: `1px solid ${colors.navLine}`,
                    },
                  }}
                >
                  {l.label}
                </Link>
              </Box>
            ))}
            <Box component="li">
              <Button
                href="#contact"
                variant="contained"
                disableElevation
                onClick={closeMenu}
                sx={[
                  btnBase,
                  { p: '10px 22px', [mq820]: { display: 'flex', mt: '14px', p: '14px 22px' } },
                ]}
              >
                Kontakt
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
