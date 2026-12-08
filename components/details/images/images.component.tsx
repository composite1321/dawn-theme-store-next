import React, { useState } from 'react'
import Img from './image.component'
import MainImage from './main-image.component'

interface ImagesProps{
    imgs:string[]
}
const Images:React.FC<ImagesProps> = ({imgs}) => {

  const [current,setCurrent] = useState<string>('/assets/details-1.png')

  return (
    <div className='details-images lg:pl-12 lg:w-1/2'>
      <MainImage img={current} />
      <div className='flex flex-wrap gap-3'>
        {imgs && imgs.map((i:string) => <Img key={`details-images-key-${i}`} img={i} setCurrent={setCurrent} />)}
      </div>
      <MainImage img='/assets/details-main-2.png' setCurrent={setCurrent} />
    </div>
  )
}

export default Images
