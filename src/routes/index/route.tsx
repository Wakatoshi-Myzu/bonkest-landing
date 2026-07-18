import { createFileRoute } from '@tanstack/react-router'
import HeroSection from './_partials/-hero-section'
import AboutSection from './_partials/-about-section'
import MarqueeHowToBuySection from './_partials/-marquee-howtobuy-section'
import TokenomicsSection from './_partials/-tokenomics-section'
import RoadmapSection from './_partials/-roadmap-section'
import FAQSection from './_partials/-faq-section'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <MarqueeHowToBuySection />
      <TokenomicsSection />
      <RoadmapSection />
      <FAQSection />
    </main>
  )
}
