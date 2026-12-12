import { GlobalComponents } from '@/components/global'
import { GalleryComponents } from '@/components/gallery'
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import * as Interfaces from '@/controller/interfaces'

const Page:React.FC<Interfaces.IPageProps> = ({jwt}) => {

  const row1Ref = useRef<HTMLDivElement | null>(null)
  const row2Ref = useRef<HTMLDivElement | null>(null)
  const row3Ref = useRef<HTMLDivElement | null>(null)
  const row4Ref = useRef<HTMLDivElement | null>(null)
  const row5Ref = useRef<HTMLDivElement | null>(null)


  const img1Ref = useRef<HTMLDivElement | null>(null)
  const img2Ref = useRef<HTMLDivElement | null>(null)
  const img3Ref = useRef<HTMLDivElement | null>(null)
  const img4Ref = useRef<HTMLDivElement | null>(null)
  const img5Ref = useRef<HTMLDivElement | null>(null)
  const img6Ref = useRef<HTMLDivElement | null>(null)
  const img7Ref = useRef<HTMLDivElement | null>(null)
  const img8Ref = useRef<HTMLDivElement | null>(null)
  const img9Ref = useRef<HTMLDivElement | null>(null)
  const img10Ref = useRef<HTMLDivElement | null>(null)
  const img11Ref = useRef<HTMLDivElement | null>(null)

  const animateGallery = () =>{
    gsap.fromTo(img1Ref.current,{x:-1000,opacity:0},{x:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row1Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img2Ref.current,{x:1000,opacity:0},{x:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row1Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img3Ref.current,{x:1000,opacity:0},{x:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row2Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img4Ref.current,{y:1000,opacity:0},{y:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row2Ref.current,
      start:'-1000px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img5Ref.current,{y:-1000,opacity:0},{y:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row3Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img5Ref.current,{x:1000,opacity:0},{x:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row3Ref.current,
      start:'-=550px',
      end:'-=100px', 
      scrub:6
    }})
    gsap.fromTo(img6Ref.current,{y:-1000,opacity:0},{y:0,opacity:1,duration:0.3,delay:0.3,scrollTrigger:{
      trigger:row3Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img7Ref.current,{y:1000,opacity:0},{y:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row3Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img8Ref.current,{x:-1000,opacity:0},{x:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row4Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img9Ref.current,{x:1000,opacity:0},{x:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row4Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img10Ref.current,{x:1000,opacity:0},{x:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row5Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
    gsap.fromTo(img11Ref.current,{x:-1000,opacity:0},{x:0,opacity:1,duration:0.3,scrollTrigger:{
      trigger:row5Ref.current,
      start:'-=550px',
      end:'-=100px',
      scrub:6
    }})
  }

  useEffect(()=>{
    setTimeout(() => {
      animateGallery()
    }, 100);
  },[])

  return (
    <GlobalComponents.Layout jwt={jwt}>
      <div ref={row1Ref} className="gallery-row px-[80px] flex gap-3">
        <GalleryComponents.GalleryImage innerRef={img1Ref} className='gsap-left lg:w-3/4 2xl:h-[600px] overflow-hidden' img='/assets/gallery-1.png'/>
        <GalleryComponents.GalleryImage innerRef={img2Ref} className='gsap-right lg:w-1/4 2xl:h-[600px] overflow-hidden' img='/assets/gallery-2.png'/>
      </div>
      <div ref={row2Ref} className="gallery-row mt-3 px-[80px] flex gap-3">
        <GalleryComponents.GalleryImage innerRef={img3Ref} className='gsap-left lg:w-1/3 2xl:h-[600px] overflow-hidden' img='/assets/gallery-3.png'/>
        <GalleryComponents.GalleryImage innerRef={img4Ref} className='gsap-right lg:w-2/3 2xl:h-[600px] overflow-hidden' img='/assets/gallery-4.png'/>
      </div>
      <div ref={row3Ref} className="gallery-row mt-3 px-[80px] flex gap-3">
        <GalleryComponents.GalleryImage innerRef={img5Ref} className='gsap-left 2xl:w-3/4 2xl:h-[600px] overflow-hidden' img='/assets/gallery-5.png'/>
        <div className='gallery-row gsap-right 2xl:w-1/4 flex justify-center flex-col gap-3'>
          <GalleryComponents.GalleryImage innerRef={img6Ref} className='2xl:w-[100%] 2xl:h-[295px] overflow-hidden' img='/assets/gallery-6.png'/>
          <GalleryComponents.GalleryImage innerRef={img7Ref} className='2xl:w-[100%] 2xl:h-[295px] overflow-hidden' img='/assets/gallery-7.png'/>
        </div>
      </div>
      <div ref={row4Ref} className="gallery-row mt-3 px-[80px] flex gap-3">
        <GalleryComponents.GalleryImage innerRef={img8Ref} className='gsap-left lg:w-3/4 2xl:h-[350px] overflow-hidden' img='/assets/gallery-8.png'/>
        <GalleryComponents.GalleryImage innerRef={img9Ref} className='gsap-right lg:w-1/4 2xl:h-[350px] overflow-hidden' img='/assets/gallery-9.png'/>
      </div>
      <div ref={row5Ref} className="gallery-row mt-3 px-[80px] flex gap-3">
        <GalleryComponents.GalleryImage innerRef={img10Ref} className='gsap-left lg:w-1/3 2xl:h-[350px] overflow-hidden' img='/assets/gallery-10.png'/>
        <GalleryComponents.GalleryImage innerRef={img11Ref} className='gsap-right lg:w-2/3 2xl:h-[350px] overflow-hidden' img='/assets/gallery-11.png'/>
      </div>
    </GlobalComponents.Layout>
  )
}

export default Page
