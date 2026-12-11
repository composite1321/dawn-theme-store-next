import Image from 'next/image'
import React from 'react'

interface ImagesProps{
    img:string;
}
const Images:React.FC<ImagesProps> = ({img}) => {
  return (
    <>
        {img && <Image className='w-[100%]' src={img} alt='' width={900} height={900} />}
    </>
  )
}

export default Images
