import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { Arrival } from './components/sections/Arrival'
import { WhoIAm } from './components/sections/WhoIAm'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Arrival />
        <WhoIAm />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
