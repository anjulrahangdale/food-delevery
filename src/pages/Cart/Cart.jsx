import React, { useContext } from 'react'
import "./cart.css"
import { StoreContext } from '/src/context/Context.jsx'; // ✅ correct
import { useNavigate } from 'react-router-dom'; 







const Cart = () => {
 
const {cartitems,food_list,removefromcart,gettotalcartamount}=useContext(StoreContext);

const navigate = useNavigate();

  
  return (
    <>
    <div className='cart'>

    <div className="cart-items-title">
        <p>Items</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
    </div>

    <br />
    <hr />
   
  {
  food_list.map((user,index)=>{

    if(cartitems[user._id]>0){
        return(  
      <>
       <div className="cart-items-title cart-items-item">
          <img src={user.image} alt="" />
          <p>{user.name}</p>
          <p>${user.price}</p>
          <p>{cartitems[user._id]}</p>
          <p>${user.price*cartitems[user._id]}</p>
          <p onClick={()=>removefromcart(user._id)} className='cross'>x</p>
       </div>
       <hr />
      </>
      
      )
    }
  
    })}
</div>

<div className="cart-bottom">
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
  <button onClick={ ()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
  </div>


<div className="cart-promo-code">
  <div>
    <p>if you have any promocode enter it here</p>
    <div className="cart-promocode-input">
      <input type="text " placeholder='promo code' />
      <button>Submit</button>
    </div>
  </div>
</div>
 
</div>





</>

  )
}

export default Cart
