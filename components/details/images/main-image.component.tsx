import Image from 'next/image';
import React from 'react'

interface MainImageProps{
    img:string;
    setCurrent?:(state:string) => any
}
const MainImage:React.FC<MainImageProps> = ({img,setCurrent}) => {

  const onClick = () =>{
    if(setCurrent){
        setCurrent(img)
    }
  }

  return (
    <div className='details-main-img my-3'>
      {img && <Image className='w-[100%]' src={img} alt='main-image' width={600} height={600} onClick={()=>onClick()} />}
    </div>
  )
}

export default MainImage
