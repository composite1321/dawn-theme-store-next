import Image from 'next/image';
import React, { useEffect } from 'react'
import gsap from 'gsap';

interface GalleryProps{
    imgs:string[];
}
const Gallery:React.FC<GalleryProps> = ({imgs}) => {

  const animateImages = () =>{
    gsap.fromTo('.gallery-header-items img',{y:-100,opacity:0},{y:0,opacity:1,duration:0.3,stagger:0.1})
  }

  useEffect(()=>{
    animateImages()
  },[])

  return (
    <div className='gallery-header-items flex gap-3'>
      {imgs && imgs.map((i:string) => <Image key={`gallery-item-key-${i}`} src={i} alt='gallery-img' width={600} height={600} />)}
    </div>
  )
}

export default Gallery
