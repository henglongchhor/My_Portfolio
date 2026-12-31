import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Particles from '../components/Particles'
import GlowCursor from '../components/GlowCursor'

const particleColors = ['#2a34bb', '#5c6be8', '#3e1a74', '#6826a6', '#a25ce2']

const MainLayout = ({ children }) => {
  return (
    <div className="relative isolate min-h-screen bg-[var(--background)] text-[var(--text)] transition-colors duration-300">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-[#f6f7fd] via-primary-50/70 to-[#eceefe] dark:from-[#010104] dark:via-secondary-950/65 dark:to-[#010104]" />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary-500/10 blur-3xl dark:bg-primary-500/15" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl dark:bg-accent-500/15" />
        <Particles
          className="absolute inset-0 opacity-60 dark:opacity-90"
          particleCount={90}
          particleSpread={12}
          speed={0.08}
          particleColors={particleColors}
          alphaParticles
          particleBaseSize={200}
          sizeRandomness={1.4}
          cameraDistance={20}
          pixelRatio={0.75}
          maxFrameRate={30}
        />
        <div className="absolute inset-0 bg-[#f6f7fd]/20 dark:bg-[#010104]/15" />
      </div>
      <GlowCursor
        aria-hidden="true"
        global
        className="pointer-events-none z-60"
        color="#2a34bb"
        secondaryColor="#6826a6"
        trailLength={24}
        trailWidth={4}
        trailTaper={0.85}
        followSpeed={0.2}
        glowIntensity={2}
        glowSpread={1.2}
        brightness={1.3}
        opacity={1}
        pulseSpeed={0.8}
        noiseStrength={0.02}
        maxDevicePixelRatio={0.75}
        maxFrameRate={40}
        blendMode="normal"
      />
      <Navbar />
      <main className="relative z-10 pt-16">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
