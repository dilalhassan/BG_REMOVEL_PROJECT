import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Result from './pages/Result'
import BuyCredit from './pages/BuyCredit'

const App = () => {
  return (
    <>
      <div className='min-h-screen bg-slate-50'>
        <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/result" element={<Result />} />
          <Route path="/buycredit" element={<BuyCredit />} />
          <Route path="*" element={<h1>404 Page not found</h1>} />
        </Routes>
        <Footer />
      </BrowserRouter>
      </div>
    </>
  )
}

export default App