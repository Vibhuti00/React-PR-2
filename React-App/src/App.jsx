import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section1 from './components/Section1'
import Card from './components/Card'
import Section2 from './components/Section2'
import Cardsection from './components/Cardsection'

function App() {
  return (
    <>
    <Navbar/>
    <Main>
      <Hero/>
      <Section1/>
      <Card/>
      <Section2/>
        <Cardsection/>
    </Main>
    </>
  )
}

export default App


