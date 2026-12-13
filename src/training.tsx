/**
 * The pizza training page (formation-pizza/index.html and its translations): the same
 * fonts, colours and language dial as the home, its own content (src/components/training/).
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource-variable/geist'
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import './index.css'
import { TrainingPage } from './components/training/TrainingPage'
import { restoreScroll, settleLang } from './lib/lang'

if (settleLang()) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <TrainingPage />
    </StrictMode>,
  )
  restoreScroll()
}
