import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Services from '../components/Services'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>NexAI — THE BEST AI PLATFORM EVER. Scalable.</title>
      </Head>

      <div className="min-h-screen bg-brand-dark">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Services />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  )
}
