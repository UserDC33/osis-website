import React from 'react'
import Hero from '../components/home/Hero'
import Marquee from '../components/home/Marquee'
import AboutTeaser from '../components/home/AboutTeaser'
import ProgramCarousel from '../components/home/ProgramCarousel'
import NewsTeaser from '../components/home/NewsTeaser'
import GalleryTeaser from '../components/home/GalleryTeaser'
import PhotoStrip from '../components/home/PhotoStrip'
import StructureTeaser from '../components/home/StructureTeaser'
import ContactCta from '../components/home/ContactCta'

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutTeaser />
      <ProgramCarousel />
      <NewsTeaser />
      <GalleryTeaser />
      <StructureTeaser />
      <PhotoStrip />
      <ContactCta />
    </>
  )
}

export default Home
