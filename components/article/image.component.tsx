import Image from 'next/image';
import React from 'react'

interface MainImageProps{
    img:string;
}
const MainImage:React.FC<MainImageProps> = ({img}) => {
  return (
    <>
       {img && <Image className='w-[100%]' src={img} alt='image' width={900} height={900} />}
    </>
  )
}

export default MainImage
