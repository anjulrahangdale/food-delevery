import React from 'react'
import "./appdownload.css"
import { assets } from '../../assets/assets'



const Appdownload = () => {
  return (
    <div className='appdownload' id='app-download'>
      <p>for   better experience download  <br /> tomato app</p>
      <div className="app-download-platforms">
      <img src={assets.app_store} alt="" />
      <img src={assets.play_store} alt="" />
     
      </div>
    </div>
  )
}

export default Appdownload
