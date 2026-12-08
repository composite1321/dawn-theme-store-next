import React from 'react'
import Image from 'next/image';

interface ImageProps{
    img:string;
    setCurrent:(state:string) => any
}

const Img:React.FC<ImageProps> = ({img,setCurrent}) => {

  return (
    <div className='details-sub-img min-w-[49.3 %]'>
      {img && <Image className='w-[100%]' src={img} alt="sub-img" width={400} height={400} onClick={()=>setCurrent(img)} />}
    </div>
  )
}

export default Img
