import About from '@/components/About'
import Art from '@/components/Art'
import Cocktails from '@/components/Cocktails'
import Hero from '@/components/Hero'
import React from 'react'

const Page = () => {
  return (
    <div className=''>
      <Hero />
      <Cocktails />
      <About />
      <Art />
    </div>
  )
}

export default Page