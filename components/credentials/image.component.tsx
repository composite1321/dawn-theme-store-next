import Image from 'next/image';
import React from 'react'

interface CredentialsImageProps{
    img:string;
}
const CredentialsImage:React.FC<CredentialsImageProps> = ({img}) => {
  return (
    <Image className='block mx-auto w-[80%]' src={img} alt='credentials-image' width={900} height={900} />
  )
}

export default CredentialsImage
