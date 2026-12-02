import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import gsap from 'gsap';

interface FeatureProps{
  img1:string;
  img2:string;
  img3:string;
}
const Feature:React.FC<FeatureProps> = ({img1,img2,img3}) => {

  const animateFootIn = (e:any) =>{
    const target = e.target.querySelector('svg') as HTMLElement
    gsap.to(target,{x:10,duration:0.5})
    target?.parentElement?.classList.remove('bg-neutral-300')
    target?.parentElement?.classList.add('bg-neutral-500')
  }

  const animateFootOut = (e:any) =>{ 
    const targets = e.target.querySelectorAll('.home-feature-img-foot svg') as NodeListOf<HTMLElement>
    gsap.to('.home-feature-img-foot svg',{x:0,duration:0.5})
      targets.forEach(t =>{
        t?.parentElement?.classList.remove('bg-neutral-500')
        t?.parentElement?.classList.add('bg-neutral-300')
      })

  }
  return (
    <div className='home-feature my-[150px] pl-8 pr-2'>
      <Link  href="/products" className="home-feature-link css-text-desktop-h3 my-4 block">
        Back To Store 
        <FontAwesomeIcon className='ml-2' icon={faArrowRight} />
      </Link>
      <div className='home-feature-main-wrapper flex gap-3'>
      <div className="home-feature-main lg:w-2/3">
        <div className="home-feature-main-img-wrapper cursor-pointer" onMouseEnter={(e)=>animateFootIn(e)} onMouseLeave={(e)=>animateFootOut(e)}>
          <Image className='w-[100%] pointer-events-none' src={img1} alt='home-feature-main-img' width={900} height={600}/>
          <div   className="home-feature-img-foot pointer-events-none p-5 bg-neutral-300 transition-all">
            Bags 
            <FontAwesomeIcon className='ml-2' icon={faArrowRight} />
          </div>
        </div>
      </div>
      <div className="home-fearure-imgs-wrapper lg:w-1/3 flex flex-col justify-center gap-3">
        <div className="home-feature-sub-img-wrapper cursor-pointer" onMouseEnter={(e)=>animateFootIn(e)} onMouseLeave={(e)=>animateFootOut(e)}> 
          <Image className='w-[93.5%] pointer-events-none' src={img2} alt='home-feature-main-img' width={700} height={600}/>
          <div   className="home-feature-img-foot pointer-events-none w-[93.5%] p-5 bg-neutral-300 transition-all">
            Bags
            <FontAwesomeIcon className='ml-2' icon={faArrowRight} />
          </div>
        </div>
        <div className="home-feature-sub-img-wrapper cursor-pointer" onMouseEnter={(e)=>animateFootIn(e)} onMouseLeave={(e)=>animateFootOut(e)}> 
          <Image className='w-[93.5%] pointer-events-none ' src={img3} alt='home-feature-main-img' width={700} height={600}/>
          <div   className="home-feature-img-foot  pointer-events-none w-[93.5%] p-5 bg-neutral-300 transition-all">
            Bags
            <FontAwesomeIcon className='ml-2' icon={faArrowRight} />
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Feature
