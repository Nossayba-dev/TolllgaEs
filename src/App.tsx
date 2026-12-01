import { Advantages } from './components/Advantages'
import { BackToTop } from './components/BackToTop'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { News } from './components/News'
import { Sectors } from './components/Sectors'
import { Showcase } from './components/Showcase'
import { Solutions } from './components/Solutions'
import { useActiveSection } from './hooks/useActiveSection'
import { useReveal } from './hooks/useReveal'

const SECTION_IDS = ['accueil', 'a-propos', 'solutions', 'secteurs', 'expertise', 'projet', 'actualites', 'contact']

export default function App() {
  const activeId = useActiveSection(SECTION_IDS)
  useReveal()

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <Header activeId={activeId} />
      <main id="contenu">
        <Hero />
        <Intro />
        <Solutions />
        <Sectors />
        <Advantages />
        <Showcase />
        <News />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
