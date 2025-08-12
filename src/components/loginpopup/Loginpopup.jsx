import React, { useState } from 'react'
import "./loginpopup.css"
import { assets } from '../../assets/assets'

const loginpopup = ({setshowLogin}) => {
const [currstate, setcurrstate] = useState("sign up")

  return (
    <div className='login-popup'>
      <form className='login-popup-container'>
        <div className="loginpopup-title">
            <h2>{currstate}</h2>
            <img onClick={()=>setshowLogin(false)} src={assets.cross_icon} alt=""/>
        </div>

        <div className="login-popup-inputs">
        {currstate==="login"?<></>:<input type="text"  placeholder='your name' required/>}
        <input type="text" placeholder='your email'  required/>
        <input type="text" placeholder='password' required /> 
       </div>

       <button>{currstate==="sign up"?"create account":"login"}</button>
        
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>by continuing i agree to terms of use & privecy policy</p>
        </div>

        {currstate==="login"?<p>create your new accounnt? <span onClick={()=>setcurrstate("sign up")}>Click here</span></p>
        :<p>Already have an account ? <span onClick={()=>setcurrstate ("login")}>Login here</span></p>
        }

     
    


      </form>
    </div>
  )
}

export default loginpopup
