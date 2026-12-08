import React from 'react'
import Image from 'next/image';

interface FeatureProps{
    img:string;
    title:string;
    content:string;
}

const Feature:React.FC<FeatureProps> = ({img,title,content}) => {
  return (
    <div className='details-feature my-[100px]] flex'>
      <div className="details-feature-content flex flex-col justify-center items-start bg-neutral-200 lg:w-1/2 px-12">
        <h2 className="css-text-mobile-h1">{title}</h2>
        <p className="css-text-body-1">{content}</p>
        <button className="block py-2 px-6 my-4 border-2 border-neutral-600">Read More</button>
      </div>
      <Image className='lg:w-1/2 h-[300px]' src={img} alt='feature-img' width={600} height={600} />
    </div>
  )
}

export default Feature
