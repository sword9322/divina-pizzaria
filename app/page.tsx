import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { ValueProps } from '@/components/value-props'
import { MenuPreview } from '@/components/menu-preview'
import { LocationsSection } from '@/components/locations-section'
import { GallerySection } from '@/components/gallery-section'
import { TripadvisorReviews } from '@/components/tripadvisor-reviews'
import { AllergenInfo } from '@/components/allergen-info'
import { FinalCTA } from '@/components/final-cta'
import { SiteFooter } from '@/components/site-footer'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ValueProps />
        <MenuPreview />
        <LocationsSection />
        <GallerySection />
        <TripadvisorReviews />
        <AllergenInfo />
        <FinalCTA />
      </main>
      <SiteFooter />
    </>
  )
}
