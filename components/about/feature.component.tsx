import React from 'react'

interface FeatureProps{
    title:string;
    content:string;
}
const Feature:React.FC<FeatureProps> = ({title,content}) => {
  return (
    <div className='p-12 mb-[150px] text-center bg-black text-white'>
      <h3 className="w-2/3 mx-auto css-text-desktop-h2 font-bold my-2">{title}</h3>
      <p className="w-1/2 mx-auto css-text-body-1">{content}</p>
    </div>
  )
}

export default Feature
