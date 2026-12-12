import Image from 'next/image'
import React, { useRef } from 'react'
import * as Iterfaces from '@/controller/interfaces'
import gsap from 'gsap'


const Item:React.FC<Iterfaces.IProduct> = ({id,name,price,in_stock,img_url,description}) => {

  const productRef = useRef<HTMLDivElement>(null)
  const breadcrumbRef = useRef<HTMLDivElement>(null)

  const animateOnHover = () =>{
    gsap.to(productRef.current,{y:-30,duration:0.3})
    gsap.to(breadcrumbRef.current,{translateX:0,duration:0.3})

  }
  const animateOnLeave = () =>{
    gsap.to(productRef.current,{y:0,duration:0.3})
    gsap.to(breadcrumbRef.current,{translateX:'110%',duration:0.3})
  }

  return (
    <div onMouseEnter={()=>animateOnHover()} onMouseLeave={()=>animateOnLeave()} ref={productRef} className='product overflow-hidden hover:z-10 relative top-0 left-0 lg:w-[20%]'>
      <div className="product-img-wrapper relative top-0 left-0">
        {img_url && <Image src={img_url} width={400} height={400} alt='product-img' />}
        <div ref={breadcrumbRef} className="product-breadcrumb translate-x-[110%] bg-neutral-600 text-white p-2 font-bold rounded-l-lg absolute top-12 right-0">In Stock {in_stock}</div>
      </div>
      <h3 className="css-text-desktop-h3 font-bold">{name}</h3>
      <h3 className="css-text-desktop-h3 text-neutral-600">{price}$</h3>
      <button className="block w-[100%] py-2 bg-neutral-600 rounded-md hover:bg-neutral-300 hover:text-black  transition-all font-bold text-white cursor-pointer">Buy</button>
    </div>
  )
} 

export default Item
