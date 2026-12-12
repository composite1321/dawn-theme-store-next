import React, { useEffect, useRef, useState } from 'react'
import { GlobalComponents } from '..'
import { useSelector } from 'react-redux'
import { State } from '@/controller/reducers/root.reducer'
import * as Intefaces from '@/controller/interfaces'
import gsap from 'gsap'
const Products = () => {

  const { products } = useSelector((state:State) => state.api)
  const productsRef = useRef<HTMLDivElement | null>(null)
  const [isClient,setIsClient] = useState<boolean>(false)

  const animateProductsWithScrollTrigger = () =>{
    gsap.fromTo('.products .product',{ y:50 , opacity:0 ,scale:0.9 },{ y:0,opacity:1,scale:1,duration:0.3,stagger:0.15,scrollTrigger:{
      trigger:productsRef.current,
      start:'-=200px',  
      end:'0px',
    }})
  }

  useEffect(()=>{
    setTimeout(() => {
      setIsClient(true)
    }, 100);
    animateProductsWithScrollTrigger()
  },[isClient])

  return (
    <div ref={productsRef} className='products md:flex md:justify-center md:items-start md:flex-wrap md:gap-3 xl:px-12'>
      {products && products.map((p:Intefaces.IProduct) => <GlobalComponents.ProductsComponents.Item 
                            key={`product-key-${p.id}`} 
                            in_stock={p.in_stock}
                            img_url={p.img_url} 
                            name={p.name} 
                            price={p.price} 
                          />)}
    </div>
  )
}

export default Products
