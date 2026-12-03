import React, { useRef, useState } from 'react'
import gsap from 'gsap';
import Image from 'next/image';

interface FootProps{
    logos:string[];
}

interface ICurrency{
    name:string;
    val:string;
}

const Foot:React.FC<FootProps> = ({logos}) => {

  const [activeRegion,setActiveRegion] = useState<ICurrency>({name:'CA - CAD',val:"CAD"})
  const [activeLanguage,setActiveLanguage] = useState<string>('English')
  const regionMenuRef = useRef<HTMLDivElement | null>(null)
  const languageMenuRef = useRef<HTMLDivElement | null>(null)

  const handleMenu = (ref:HTMLDivElement | null) =>{
    if(ref){
        if(!ref.classList.contains('--open')){
            ref.classList.remove('hidden')
            ref.classList.add('--open')
            gsap.fromTo(ref,{y:50,opacity:0,rotateY:60},{y:0,rotateY:0,opacity:1,duration:0.3})
        }else{
            gsap.fromTo(ref,{y:0,opacity:1,rotateY:0},{y:50,rotateY:60,opacity:0,duration:0.3,onComplete:()=>{
                ref.classList.add('hidden')
                ref.classList.remove('--open')
            }})
        }
    }
  }

  return (
    <div className='footer-foot flex justify-between items-center'>
      <div className="footer-foot-menus w-1/4 flex gap-5    ">
        <div className="footer-foot-menu-wrapper relative top-0 left-0 w-[100%]">
            <div onClick={()=>handleMenu(regionMenuRef.current)} className="footer-foot-menu-header cursor-pointer hover:bg-neutral-300 transition-all p-3 border-1 border-neutral-300">{activeRegion.name}</div>
            <div ref={regionMenuRef} className="footer-foot-menu hidden w-[100%] absolute top-14 left-1/2 -translate-x-1/2 p-3">
                <div onClick={(e:any)=>{
                    setActiveRegion({
                    name:e.target.textContent,
                    val:e.target.dataset.val
                })
                handleMenu(regionMenuRef.current    )
                }} data-val="EU" className="footer-foot-menu-item p-3 transition-all hover:bg-neutral-300 cursor-pointer">EU - EURO </div>
                <div onClick={(e:any)=>{
                    setActiveRegion({
                    name:e.target.textContent,
                    val:e.target.dataset.val
                })
                handleMenu(regionMenuRef.current    )
                }} data-val="USD" className="footer-foot-menu-item p-3 transition-all hover:bg-neutral-300 cursor-pointer">US - USD</div>
                <div onClick={(e:any)=>{
                    setActiveRegion({
                    name:e.target.textContent,
                    val:e.target.dataset.val
                })
                handleMenu(regionMenuRef.current    )
                }} data-val="CAD" className="footer-foot-menu-item p-3 transition-all hover:bg-neutral-300 cursor-pointer">CA - CAD</div>
            </div>
        </div>
        <div className="footer-foot-menu-wrapper relative top-0 left-0 w-[100%]">
            <div onClick={()=>handleMenu(languageMenuRef.current)} className="footer-foot-menu-header cursor-pointer hover:bg-neutral-300 transition-all p-3 border-1 border-neutral-300">{activeLanguage}</div>
            <div ref={languageMenuRef} className="footer-foot-menu hidden w-[100%] absolute top-14 left-1/2 -translate-x-1/2 p-3">
                <div onClick={(e:any)=>{
                    setActiveLanguage(e.target.textContent)
                    handleMenu(languageMenuRef.current)
                    }} className="footer-foot-menu-item cursor-pointer transition-all p-2 hover:bg-neutral-300">English</div>
                <div onClick={(e:any)=>{
                    setActiveLanguage(e.target.textContent)
                    handleMenu(languageMenuRef.current)
                    }} className="footer-foot-menu-item cursor-pointer transition-all p-2 hover:bg-neutral-300">US English</div>
                <div onClick={(e:any)=>{
                    setActiveLanguage(e.target.textContent)
                    handleMenu(languageMenuRef.current)
                    }} className="footer-foot-menu-item cursor-pointer transition-all p-2 hover:bg-neutral-300">France</div>
            </div>
        </div>
      </div>
      <div className="footer-foot-logos w-1/4 xl:pr-12 flex justify-end gap-3">
            {logos && logos.map((l:string) => <Image key={l} src={l} alt='logo' width={40} height={10} />)}
      </div>
    </div>
  )
}

export default Foot
