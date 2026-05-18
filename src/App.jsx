import { Routes, Route, useLocation } from 'react-router-dom'
import SideNav from './components/SideNav'
import Home from './pages/Home'
import GraphicDesign from './pages/GraphicDesign'
import WebDesign from './pages/WebDesign'
import UXDev from './pages/UXDev'
import Contact from './pages/Contact'
import ThoughtsTalks from './pages/ThoughtsTalks'
import ProjectDetail from './pages/ProjectDetail'
import NotFound from './pages/NotFound'
import CircumventingDarkSide from './pages/articles/CircumventingDarkSide'
import WorkshopFacilitation from './pages/articles/WorkshopFacilitation'
import TransferableSoftSkills from './pages/articles/TransferableSoftSkills'
import FigmaShortcuts from './pages/articles/FigmaShortcuts'
import AvoidUXShortcuts from './pages/articles/AvoidUXShortcuts'

export default function App() {
  const location = useLocation()

  return (
    <div className="flex min-h-screen w-full" style={{ backgroundColor: 'var(--bg-primary)' }}>

      {/* Skip to main content — visible only on keyboard focus */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Animated blueprint dot-grid background */}
      <div
        className="fixed inset-0 dot-grid pointer-events-none"
        aria-hidden="true"
        style={{ zIndex: 0 }}
      />

      {/* Side navigation */}
      <SideNav />

      {/* Main content area — pt-14 clears the fixed mobile header.
          tabIndex="-1" lets the skip link programmatically move focus here (C2). */}
      <main
        id="main-content"
        tabIndex="-1"
        className="relative flex-1 overflow-y-auto pt-14 md:pt-0 outline-none"
        style={{ zIndex: 1, minHeight: '100vh' }}
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/"                element={<Home />} />
          <Route path="/graphic"         element={<GraphicDesign />} />
          <Route path="/web"             element={<WebDesign />} />
          <Route path="/ux"              element={<UXDev />} />
          <Route path="/thoughts"         element={<ThoughtsTalks />} />
          <Route path="/contact"         element={<Contact />} />
          <Route path="/project/:slug"   element={<ProjectDetail />} />
          <Route path="/article/circumventing-dark-side"        element={<CircumventingDarkSide />} />
          <Route path="/article/workshop-facilitation-nerves"   element={<WorkshopFacilitation />} />
          <Route path="/article/transferable-soft-skills"       element={<TransferableSoftSkills />} />
          <Route path="/article/figma-shortcuts"                element={<FigmaShortcuts />} />
          <Route path="/article/avoid-ux-shortcuts"             element={<AvoidUXShortcuts />} />
          <Route path="*"               element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
