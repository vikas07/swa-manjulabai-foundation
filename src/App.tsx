import { Box, Flex } from '@chakra-ui/react'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { PageLoader } from './components/PageLoader'
import { ScrollToTop } from './components/ScrollToTop'
import { Seo } from './components/Seo'
import { Provider } from './components/ui/provider'

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })))
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })))
const Projects = lazy(() => import('./pages/Projects').then((m) => ({ default: m.Projects })))
const Gallery = lazy(() => import('./pages/Gallery').then((m) => ({ default: m.Gallery })))
const Donate = lazy(() => import('./pages/Donate').then((m) => ({ default: m.Donate })))
const DonateSuccess = lazy(() =>
  import('./pages/Donate').then((m) => ({ default: m.DonateSuccess })),
)
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))

export default function App() {
  return (
    <Provider>
      <ErrorBoundary>
        <BrowserRouter>
          <ScrollToTop />
          <Seo />
          <Flex direction="column" minH="100dvh">
            <Header />
            <Box as="main" flex="1">
              <ErrorBoundary compact>
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/donate" element={<Donate />} />
                    <Route path="/donate/success" element={<DonateSuccess />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
            </Box>
            <Footer />
          </Flex>
          <Analytics />
          <SpeedInsights />
        </BrowserRouter>
      </ErrorBoundary>
    </Provider>
  )
}
