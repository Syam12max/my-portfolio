import Navbar from './components/Navbar.jsx'
import { Hero, About, Skills, Projects, Education, Contact, Footer } from './components/Sections.jsx'
import { useTheme, usePage } from './hooks.js'
import { navItems } from './data.js'

const ids = navItems.map(([id]) => id)

// Each nav item is its own page; only the selected one is rendered.
const pages = {
  home: Hero,
  about: About,
  skills: Skills,
  projects: Projects,
  education: Education,
  contact: Contact,
}

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const page = usePage(ids)
  const Page = pages[page]

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar active={page} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        {/* key makes the page re-mount so its fade-in animation plays on every switch */}
        <Page key={page} />
      </main>
      <Footer />
    </>
  )
}
