import React from 'react'

interface TextFeatureProps{
    title:string;
    content:string;
}
const TextFeature:React.FC<TextFeatureProps> = ({title,content}) => {
  return (
    <div className='deatails-text-feature px-6 py-12'>
      <h2 className="css-text-desktop-h3 my-4">{title}</h2>
      <p className="css-text-body-1 w-3/4">{content}</p>
    </div>
  )
}

export default TextFeature
