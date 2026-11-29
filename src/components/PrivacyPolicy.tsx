import type { ReactNode } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Link } from '@mui/material'
import { colors, mq820, sans, serif } from '../styles'
import { PLANNER_INFO } from '../constants'

const emailLink = (
  <Link
    href={`mailto:${PLANNER_INFO.email}`}
    sx={{ color: colors.brown, textDecorationColor: 'currentColor' }}
  >
    {PLANNER_INFO.email}
  </Link>
)

const POINTS: ReactNode[] = [
  <>
    Administratorem Twoich danych osobowych podanych w trakcie kontaktu telefonicznego lub mailowego
    jest {PLANNER_INFO.name}, zamieszkała w {PLANNER_INFO.city}, e-mail: {emailLink}.
  </>,
  'Twoje dane przetwarzane są wyłącznie w celu udzielenia odpowiedzi na przesłane zapytanie, przedstawienia oferty oraz ewentualnego nawiązania współpracy (podstawa prawna: art. 6 ust. 1 lit. b oraz lit. f RODO).',
  'Dane będą przechowywane przez okres prowadzenia korespondencji lub do czasu realizacji zlecenia i wygaśnięcia ewentualnych roszczeń.',
  'Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, wniesienia sprzeciwu oraz złożenia skargi do Prezesa Urzędu Ochrony Danych Osobowych (UODO).',
  'Podanie danych jest dobrowolne, ale niezbędne do nawiązania kontaktu i odpowiedzi na wiadomość.',
]

export type Props = {
  open: boolean
  onClose: () => void
}

export const PrivacyPolicy = ({ open, onClose }: Props) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      scroll="paper"
      fullWidth
      maxWidth="sm"
      aria-labelledby="privacy-title"
      slotProps={{
        paper: {
          sx: {
            bgcolor: colors.white,
            color: colors.ink,
            borderRadius: '24px',
            m: '16px',
            width: 'calc(100% - 32px)',
            maxHeight: 'calc(100% - 32px)',
            [mq820]: {
              m: '12px',
              width: 'calc(100% - 24px)',
              maxHeight: 'calc(100% - 24px)',
              borderRadius: '20px',
            },
          },
        },
      }}
    >
      <DialogTitle
        id="privacy-title"
        sx={{
          fontFamily: serif,
          fontWeight: 600,
          fontSize: '26px',
          lineHeight: 1.2,
          color: colors.choc,
          p: '28px 32px 16px',
          [mq820]: { fontSize: '22px', p: '22px 20px 14px' },
        }}
      >
        Informacja o przetwarzaniu danych osobowych (RODO)
      </DialogTitle>

      <DialogContent
        dividers
        sx={{ borderColor: colors.line, p: '20px 32px', [mq820]: { p: '16px 20px' } }}
      >
        <Box
          component="ol"
          sx={{
            m: 0,
            pl: '22px',
            wordBreak: 'break-word',
            fontFamily: sans,
            fontSize: '16px',
            lineHeight: 1.6,
            color: colors.muted,
            '& li': { pl: '6px', mb: '14px' },
            '& li:last-child': { mb: 0 },
          }}
        >
          {POINTS.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </Box>

        <Box
          sx={{
            mt: '22px',
            fontFamily: sans,
            fontSize: '16px',
            lineHeight: 1.6,
            color: colors.ink,
          }}
        >
          Mój adres e-mail to: {emailLink}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: '16px 32px 24px', [mq820]: { p: '14px 20px 20px' } }}>
        <Button
          onClick={onClose}
          variant="contained"
          disableElevation
          sx={{
            bgcolor: colors.brown,
            color: '#fff',
            fontFamily: sans,
            fontSize: '17px',
            fontWeight: 700,
            textTransform: 'none',
            borderRadius: '999px',
            p: '12px 28px',
            '&:hover': { bgcolor: colors.brownDark },
            [mq820]: { width: '100%' },
          }}
        >
          Zamknij
        </Button>
      </DialogActions>
    </Dialog>
  )
}
