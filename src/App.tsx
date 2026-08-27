import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { Arrival } from './components/sections/Arrival'
import { WhoIAm } from './components/sections/WhoIAm'
import { MyStory } from './components/sections/MyStory'
import { Motto } from './components/sections/Motto'
import { References } from './components/sections/References'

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
        <MyStory />
        <Motto />
        <References />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
