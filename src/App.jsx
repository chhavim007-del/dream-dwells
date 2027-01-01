import { useEffect, useState } from 'react'
import { Link, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react'
import { PropertyCard } from './components'
import HomePage from './pages/HomePage'
import StaysPage from './pages/StaysPage'
import PropertyPage from './pages/PropertyPage'
import ManagementPage from './pages/ManagementPage'
import AboutPage from './pages/AboutPage'
import ExperiencesPage from './pages/ExperiencesPage'
import ContactPage from './pages/ContactPage'
import ThankYouPage from './pages/ThankYouPage'

const navItems = [
  ['Home', '/'],
  ['Our stays', '/stays'],
  ['Property management', '/management'],
  ['About us', '/about'],
  ['Experiences', '/experiences'],
  ['Contact', '/contact'],
]

export function useFavourites() {
  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('dream-dwells-favourites') || '[]')
      const legacySlugMap = { 'villa-solara': 'cosy-casa', 'casa-verde': 'quiet-palm', 'pink-retreat': 'urban-oasis' }
      return [...new Set(saved.map((slug) => legacySlugMap[slug] || slug))]
    }
    catch { return [] }
  })
  useEffect(() => localStorage.setItem('dream-dwells-favourites', JSON.stringify(favourites)), [favourites])
  const toggle = (slug) => setFavourites((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug])
  return { favourites, toggle }
}

export function Brand({ light = false }) {
  return <Link to="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Dream Dwells home">
    <svg viewBox="0 0 40 24" aria-hidden="true"><path d="M3 21 20 4l17 17M9 15h22" /></svg>
    <span className="brand-name">DREAM DWELLS</span>
    <span className="brand-tag">COME IN · FEEL HOME</span>
  </Link>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  return <header className={`site-header ${location.pathname === '/' ? 'home-header' : ''}`}>
    <Brand />
    <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>
      {open ? <X size={22} /> : <Menu size={22} />}
    </button>
    <nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
      {navItems.map(([label, path]) => <Link key={path} to={path} className={location.pathname === path || (path === '/stays' && location.pathname.startsWith('/property')) ? 'active' : ''}>{label}</Link>)}
    </nav>
    <Link to="/stays" className="button button-small header-cta">Book your stay <ArrowRight size={14} /></Link>
  </header>
}

export function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Brand light /><p>Thoughtful stays, considered living.<br />A little more room to feel at home.</p></div>
      <div><span className="footer-heading">Explore</span>{navItems.slice(0, 5).map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}</div>
      <div><span className="footer-heading">Get in touch</span><a href="tel:+919829855053">+91 9829855053</a><a href="https://wa.me/919829855053?text=Hello%20Dream%20Dwells%2C%20I%27d%20love%20to%20know%20more." target="_blank" rel="noreferrer">WhatsApp us</a></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Dream Dwells. All rights reserved.</span><span>Made for the moments that matter.</span></div>
  </footer>
}

export function useReveal() {
  const location = useLocation()
  useEffect(() => {
    const items = document.querySelectorAll('.reveal:not(.revealed)')
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('revealed'))
      return
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    }), { threshold: 0.12 })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [location.pathname])
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

function PageShell() {
  return <><Header /><main><Outlet /></main><Footer /><a className="whatsapp-float" href="https://wa.me/919829855053?text=Hello%20Dream%20Dwells%2C%20I%27d%20love%20to%20know%20more." target="_blank" rel="noreferrer" aria-label="Chat with Dream Dwells on WhatsApp"><MessageCircle size={23} /></a></>
}

export default function App() {
  const favouriteState = useFavourites()
  useReveal()
  return <>
    <ScrollToTop />
    <Routes>
      <Route path="/thank-you" element={<ThankYouPage />} />
      <Route element={<PageShell />}>
        <Route index element={<HomePage {...favouriteState} />} />
        <Route path="stays" element={<StaysPage {...favouriteState} />} />
        <Route path="property/:slug" element={<PropertyPage {...favouriteState} />} />
        <Route path="management" element={<ManagementPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="experiences" element={<ExperiencesPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </>
}

function NotFound() {
  return <section className="not-found"><span className="eyebrow">A little detour</span><h1>We couldn’t find that page.</h1><Link className="button button-dark" to="/">Return home <ArrowRight size={16} /></Link></section>
}
