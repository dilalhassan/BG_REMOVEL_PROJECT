import React from 'react'
import Hero from '../components/Hero'
import Step from '../components/Step'
import Testimonials from '../components/Testimonials'
import UploadSection from '../components/UploadSection'
import BgSlider from '../components/BgSlider'

const Home = () => {
  return (
    <>
      <div>
        <Hero />
        <Step />
        <BgSlider />
        <Testimonials />
        <UploadSection />
      </div>
    </>
  )
}

export default Home