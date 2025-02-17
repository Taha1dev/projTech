'use client'

import {
  GridPattern,
  Hero,
  Nav,
  Sponsers,
  StickyScroll,
  WhyChooseUs,
  ServicesSection,
  Blurlayer,
} from './constants/barel.components'

export default function Home() {
  return (
    <>
      <GridPattern />
      <Nav />
      <div className='container mx-auto flex flex-col gap-20 items-center relative mt-7 mb-14'>
        <Blurlayer />
        <Hero />
      </div>
      <Sponsers />
      <WhyChooseUs />
      <StickyScroll />
      <ServicesSection />
    </>
  )
}
