import React, { useEffect, useRef } from 'react'
import gsap from 'gsap';

interface ArticleProps{
    title:string;
    content:string[];
}
const Article:React.FC<ArticleProps> = ({title,content}) => {

  const articleRef = useRef<HTMLDivElement | null>(null)

  const animateParagraps = () =>{
    gsap.fromTo('.about-article h1',{x:-500, opacity:0},{x:0,opacity:1,duration:1,stagger:0.2,scrollTrigger:{
        trigger:articleRef.current,
        start:'-=200px',
        end:'-=0px'
    }})
    gsap.fromTo('.about-article p',{x:-500, opacity:0},{x:0,opacity:1,duration:1,stagger:0.2,scrollTrigger:{
        trigger:articleRef.current,
        start:'-=200px',
        end:'-=0px'
    }})
  }

  useEffect(()=>{
    setTimeout(() => {
        animateParagraps()
    }, 100);
  },[])

  return (
    <div className='about-article w-2/5 mx-auto my-[100px]'>
      <h1 ref={articleRef} className="css-text-desktop-h0">{title}</h1>
      {content && content.map((l:string) => <p key={`about-paragraph-key-${l}`} className='my-12'>{l}</p>)}
    </div>
  )
}

export default Article
