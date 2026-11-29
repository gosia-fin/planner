import { Button } from '@mui/material'
import { btnBase } from '../styles'

export const PhoneButton = () => {
  return (
    <Button disableElevation sx={btnBase} href="#contact" variant="contained">
      Zacznij od rozmowy
    </Button>
  )
}
