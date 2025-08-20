import React, { useState } from 'react'
import Navbar from './navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Cart from './pages/Cart/Cart'
import Order from './pages/placeorder/Order'
import Footer from './components/footer/Footer'
import Appdownload from './components/appdownload/Appdownload'
import Loginpopup from "./components/loginpopup/Loginpopup"

const App = () => {
   
  const [showLogin,setshowLogin] = useState(false)

  return (
    <>
     {showLogin?<Loginpopup setshowLogin={setshowLogin}/>:<></>}
    <div className='app'>
      <Navbar setshowLogin={setshowLogin}/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Cart' element={<Cart/>} />
        <Route path='/order' element={<Order/>} />
      </Routes>
    </div>
      <Footer/>
    

    </>

  )
}

export default App
