import Image from 'next/image';
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';

interface FeatureProps{
    img:string;
    title:string;
    date:string;
    content:string;
    className:string;
}
const Feature:React.FC<FeatureProps> = ({img,title,date,content,className}) => {

  const featureRef = useRef<HTMLDivElement | null>(null)

  const animate = () =>{
    gsap.from(featureRef.current,{y:100,opacity:0,scrollTrigger:{
        trigger:featureRef.current,
        start:'-=200px',
        end:'0px'
    }})
  }

  useEffect(()=>{
    setTimeout(() => {
        animate()
    }, 0);
  },[])

  return (
    <div ref={featureRef} className={className}>
      <Image className='w-[100%]' src={img} alt='feature-img' width={600} height={600} />
      <div className="bg-neutral-100 2xl:h-[220px] p-8">
        <h3 className="css-text-desktop-h3 my-2 font-bold">{title}</h3>
        <p className="css-text-body-1 my-2 font-bold">{date}</p>
        <p className="css-text-body-1">{content}</p>
      </div>
    </div>
  )
}

export default Feature
