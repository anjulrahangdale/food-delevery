import React from 'react'
import "./menu.css"
import {menu_list} from "../../../assets/assets.js"

const Menu = ({category,setCategory}) => {
  return (
    <div className='explore-menu' id='explore-menu'>
      <h1>Explore our menu</h1>
      <p className='explore-menu-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque hic, dolorum consequatur deserunt iste provident officiis molestias distinctio reprehenderit adipisci!</p>

      <div className="explore-menu-list">
       {menu_list.map((iteam,index)=>{
        return(
          <div  onClick={()=>setCategory(prev=>prev===iteam.menu_name?"All":iteam.menu_name)} key={index} className="explore-menu-list-iteam">
             <img className={category===iteam.menu_name?"active":""} src={iteam.menu_image} alt="" />
             <p>{iteam.menu_name}</p>
          </div>
        )
       })}
      </div>
      <hr />
    </div>
  )
}

export default Menu
