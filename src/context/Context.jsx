import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext =createContext(null)

const StoreContextProvider=(props)=>{

    const[cartitems,setcartiteams]=useState({})

    const addtocart=(iteamid)=>{
         if(!cartitems[iteamid]){
            setcartiteams((prev)=>({...prev,[iteamid]:1}))
         }
         else{
            setcartiteams((prev)=>({...prev,[iteamid]:prev[iteamid]+1}))
         }
    }

    const removefromcart=(iteamid)=>{
        setcartiteams((prev)=>({...prev,[iteamid]:prev[iteamid]-1}))
    }

 const gettotalcartamount=()=>{
    let totalamount=0;
    for(const user  in cartitems){

        if(cartitems[user]>0){
         
        let userinfo=food_list.find((product)=>product._id===user)
        totalamount+=userinfo.price*  cartitems[user]

        }
        
    }

    return totalamount;
 }

    const contextValue={
       food_list,
       cartitems,
       setcartiteams,
       addtocart,
       removefromcart,
       gettotalcartamount
    }
    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider