import React, { useState } from 'react'
import "./home.css"
import Header from '../../components/header/Header'
import Menu from '../../components/Header/exploremenu/Menu'
import Fooddisplay from '../../../Fooddisplay'
import Appdownload from '../../components/appdownload/Appdownload'

const Home = () => {
 
  const [category,setCategory]=useState("All")

  return (
    <div>
      <Header/>
      <Menu category={category} setCategory={setCategory}/>
      <Fooddisplay category={category}/>
      <Appdownload/>
    </div>
  )
}

export default Home