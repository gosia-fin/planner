import { CssBaseline, ThemeProvider } from '@mui/material'

import '@fontsource/fraunces/400.css'
import '@fontsource/fraunces/600.css'
import '@fontsource/karla/400.css'
import '@fontsource/karla/500.css'
import '@fontsource/karla/700.css'
import { Navigation } from './components/Navigation'
import { theme } from './styles'
import { Hero } from './components/Hero'
import { Challenges } from './components/Challenges'
import { AboutMe } from './components/AboutMe'
import { Cooperation } from './components/Cooperation'
import { Fee } from './components/Fee'
import { Footer } from './components/Footer'
import { Benefits } from './components/Benefits'
import { useState } from 'react'
import { PrivacyPolicy } from './components/PrivacyPolicy'
import { FinishSlogan } from './components/FinishSlogan'

export const Planner = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PrivacyPolicy open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <Navigation />
      <main>
        <Hero />
        <Challenges />
        <Benefits />
        <AboutMe />
        <Cooperation />
        <Fee />
        <FinishSlogan />
      </main>
      <Footer onPrivacyOpen={() => setPrivacyOpen(true)} />
    </ThemeProvider>
  )
}
