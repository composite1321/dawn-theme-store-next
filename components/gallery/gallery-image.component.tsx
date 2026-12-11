import Image from 'next/image';
import React from 'react'

interface GalleryImageProps{
  img:string;
  className:string;
  innerRef:any;
}
const GalleryImage:React.FC<GalleryImageProps> = ({img,className,innerRef}) => {
  return (
    <div ref={innerRef} className={`gallery-img-wrapper ${className}`}>
      <Image className="w-[100%]" src={img} alt='gallery-img' width={500} height={500} />
    </div>
  )
}

export default GalleryImage
