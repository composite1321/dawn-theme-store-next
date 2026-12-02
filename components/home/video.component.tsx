import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image'
import React from 'react'

interface VideoProps{
  img:string;
}

const Video:React.FC<VideoProps> = ({img}) => {
  return (
    <div className='relative top-0 left-0'>
      <Image className='w-[100%]' src={img} alt='video-img' width={1920} height={1080} />
      <div className="p-5 bg-neutral-300 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -transalte-y-1/2">
        <FontAwesomeIcon icon={faPlay} />
      </div>
    </div>
  )
}

export default Video
