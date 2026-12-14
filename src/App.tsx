import { Backstage } from './components/backstage/Backstage'
import { Contact } from './components/Contact'
import { Kitchen } from './components/kitchen/Kitchen'
import { Nav } from './components/Nav'
import { Offers } from './components/Offers'
import { Experience, Faq, Problem, Services } from './components/Pitch'
import { StackStage } from './components/stack/StackStage'
import { TerminalHost } from './components/terminal/TerminalHost'

export default function App() {
  return (
    <>
      <span id="top" />
      <Nav />
      <main>
        <Kitchen />
        <Problem />
        <Services />
        <Experience />
        <Offers />
        <StackStage />
        <Faq />
        <Contact />
      </main>
      <Backstage />
      <TerminalHost />
    </>
  )
}
