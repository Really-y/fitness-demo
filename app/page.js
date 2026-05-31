import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Membership from '@/components/Membership'
import Trainers from '@/components/Trainers'
import Facilities from '@/components/Facilities'
import Schedule from '@/components/Schedule'
import Transformations from '@/components/Transformations'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Membership />
      <Trainers />
      <Facilities />
      <Schedule />
      <Transformations />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact />
      <Footer />
    </main>
  )
}
