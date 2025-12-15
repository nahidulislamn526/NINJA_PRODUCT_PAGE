import React from 'react'
import { Outlet } from 'react-router'
import Header from '../Pagas/Header'
import Footer2 from '../Pagas/Footer2'
import Footer from '../Pagas/Footer'

const Rootlayout = () => {
  return (
    <>
      <Header/>
      <Outlet/>
      <Footer2/>
    <Footer/>
    </>
  )
}

export default Rootlayout
