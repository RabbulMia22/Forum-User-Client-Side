import React from 'react'
import Banner from '../Banner/Banner'
import HomePage from '../Homepage/Homepage'
import TagFilter from '../TagFilter/TagFilter'



function Home() {
  return (
    <div>
        <Banner />
        <TagFilter />
        <HomePage />
    </div>
  )
}

export default Home