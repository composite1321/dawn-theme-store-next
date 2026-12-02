import Image from 'next/image';
import React from 'react'

interface SubFeatureProps{
    logo:string;
    content:string;
}
const SubFeature:React.FC<SubFeatureProps> = ({logo,content}) => {
  return (
    <div className='home-sub-feature'>
      <Image className='block mx-auto my-2 w-[30%]' src={logo} alt='logo' width={400} height={200} />
      <p className="css-text-body text-center w-4/5 mx-auto">{content}</p>
    </div>
  )
}

export default SubFeature
