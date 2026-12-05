import React, { useEffect, useRef, useState } from 'react'
import View from './view.component'
import axios from 'axios';
import * as Interfaces from '@/controller/intefaces'
import Button from './button.component';
import gsap from 'gsap';
const Carousel = () => {

  const itemRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<HTMLDivElement | null>(null);
  const [products,setProducts] = useState<Interfaces.IProduct[]>([])
  const [count,setCount] = useState<number>(0);

  const tmpFetchProducts = async() =>{
    const res = await axios.get('/api/product?type=all')
    const data = await res.data
    setProducts(data.products)
  }

  const onCarouselButtonClickPrev = (isLeft:boolean) =>{
    if(count < 1){
      setCount(products.length - 4)
    }else{
      setCount(count - 1)
    }
  }
  const onCarouselButtonClickNext = (isLeft:boolean) =>{
    if(count > products.length - 5){
      setCount(0)
    }else{
      setCount(count + 1)
    }
  }

  useEffect(()=>{
    const mx = 40 
    gsap.to(viewRef.current,{ease:'power4.inOut', x:(itemRef.current?.clientWidth + mx) * count * (-1),duration:1})
  },[count])

  useEffect(()=>{
    setTimeout(() => {
      tmpFetchProducts()
    }, 100);
  },[])

  return (
    <div className='carousel relative top-0 left-0 w-[100%] overflow-hidden'>
      <Button 
        direction='prev' 
        onClick={onCarouselButtonClickPrev} 
      />
      <Button 
        direction='next' 
        onClick={onCarouselButtonClickNext} 
      />
      <View 
        viewRef={viewRef} 
        itemRef={itemRef}
        products={products} 
      />
    </div>
  )
}

export default Carousel
