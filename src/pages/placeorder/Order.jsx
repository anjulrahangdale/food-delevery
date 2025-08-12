import React, { useContext } from 'react'
import "./order.css"
import { StoreContext } from '/src/context/Context.jsx';



const Order = () => {
  
  const {gettotalcartamount} = useContext(StoreContext)

  return (
    <form className='place-order'>
    <div className="place-order-left">
       <p className='title'>Delevery information</p>
       <div className="multi-fields">
        <input type="text" placeholder='first name' />
        <input type="text" placeholder='last name' />
       </div>

       <input type="email"  placeholder='email address'/>
       <input type="text" placeholder='street' />

       <div className="multi-fields">
        <input type="text"  placeholder='city' />
        <input type="text"  placeholder='state' />
       </div>


       <div className="multi-fields">
        <input type="text"  placeholder='zip-code' />
        <input type="text"  placeholder='country' />
       </div>

       <input type="text"  placeholder='phone'/>
    </div>



  <div className="place-order-right">

    <div className="cart-total">
      <h2>cart Total</h2>

  <div className="cart-total-details">
   <p>Subtotal</p>
   <p>${gettotalcartamount()}</p>
  </div>
  <hr />

  <div className="cart-total-details">
    <p>Delevery Fee</p>
    <p>${gettotalcartamount()===0?0:2}</p>
  </div>
  <hr />

  <div className="cart-total-details">
    <b>Total</b>
    <b>${gettotalcartamount()===0?0: gettotalcartamount()+2}</b>
  </div>
    <button>PROCEED TO PAYMENT</button>
  </div>
  </div>
      
  </form>
  )
}

export default Order
