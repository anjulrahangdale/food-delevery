import React, { useContext } from 'react';
import "./fooditeam.css";
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/Context';

const Fooditeam = ({ id, name, price, description, image }) => {
  const { cartitems, addtocart, removefromcart } = useContext(StoreContext);

  return (
    <div className='food-iteam'>
      <div className="food-iteam-image-container">
        <img className='food-item-image' src={image} alt="" />

        {!cartitems[id]
          ? <img className='add' onClick={() => addtocart(id)} src={assets.add_icon_white} alt='' />
          : <div className='fooditem-counter'>
              <img onClick={() => removefromcart(id)} src={assets.remove_icon_red} alt="" />
              <p>{cartitems[id]}</p>
              <img onClick={() => addtocart(id)} src={assets.add_icon_green} alt="" />
            </div>
        }
      </div>

      <div className="food-item-info">
        <div className="food-itam-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-itam-discription">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default Fooditeam;
