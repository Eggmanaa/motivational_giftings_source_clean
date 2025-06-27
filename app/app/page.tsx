
import { HeroSection } from '@/components/hero-section'
import { TrinityGifts } from '@/components/trinity-gifts'
import { GiftsGrid } from '@/components/gifts-grid'
import { CallToAction } from '@/components/call-to-action'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <TrinityGifts />
      <GiftsGrid />
      <CallToAction />
    </div>
  )
}
