import React from 'react'
import "./footer.css"
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                 <img src={assets.logo} alt="" />
                 <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Possimus atque quas odio quo, adipisci error culpa obcaecati enim autem quod!</p>
                 <div className="footer-social-icons">
                        <img src={assets.facebook_icon} alt="" />
                        <img src={assets.twitter_icon} alt="" />
                        <img src={assets.linkedin_icon} alt="" />
                 </div>
            </div>

            <div className=" footer-content-center">
                <h2>COMPONY</h2>

                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delevery</li>
                    <li>Privecy policy</li>
                </ul>
            </div>

            <div className="footer-content-right">
                 <h2>GET IN TOUCH</h2>

                 <ul>
                    <li>7666912263</li>
                    <li>anjulrahangdale@gmail.com</li>
                 </ul>
            </div>
        </div>
     <hr />

            <p className="footer-copyright">
          
              copyright 2024 © tomato.com - All rights are reserved

            </p>
    </div>
  )
}

export default Footer
