import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import React from 'react'

interface ItemProps{
  id:number;
  img:string;
  name:string;
  color:string;
  price:number;
}
const Item:React.FC<ItemProps> = ({img,name,color,price}) => {
  return (
    <div className='cart-item my-2 flex justify-between items-center'>
      <div className='cart-item-product-wrapper flex gap-5 items-center'>
        <div className="cart-item-img-wrapper w-1/3">
          <Image src="/assets/cart-1.png" alt='cart-product-img' width={300} height={300} />
        </div>
        <div>
          <p className='font-bold css-text-body-1 w-[100%]'>Naomi Mini Wallet</p>
          <p className='flex gap-5 items-center'>Color: Concrete Blue <span className='w-8 h-8' style={{backgroundColor:'blue '}}></span></p>
        </div>
      </div>
      <div className="cart-quantity flex items-center gap-1">
        <div className='border-1 border-neutral-300 flex justify-center items-center w-12 h-12 hover:bg-neutral-100 cursor-pointer'>-</div>
        <div className='border-1 border-neutral-300 flex justify-center items-center w-12 h-12 hover:bg-neutral-100 cursor-pointer'>1</div>
        <div className='border-1 border-neutral-300 flex justify-center items-center w-12 h-12 hover:bg-neutral-100 cursor-pointer'>+</div>
        <FontAwesomeIcon className='cart-item-icon cursor-pointer' icon={faTrash} />
      </div>
      <p className='css-text-body-1'>100$</p>
    </div>
  )
}

export default Item
